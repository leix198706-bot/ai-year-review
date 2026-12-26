"""Read-only adapters. Persist aggregates, never chat, absolute paths, or message identifiers."""
import os,csv,sys,json,subprocess,tempfile
from pathlib import Path
from collections import Counter,defaultdict
from datetime import date,datetime,timedelta,timezone
ZONE=timezone(timedelta(hours=8))
NAMES={'codex':'Codex','claude':'Claude Code','workbuddy':'WorkBuddy','doubao':'豆包'}
BASE=Path(__file__).resolve().parent

def natural(x):
    if type(x) is not int or not 0<=x<2**53: raise ValueError('用量须为非负整数')
    return x

def dayof(x):
    if isinstance(x,(int,float)):
        t=datetime.fromtimestamp(x/(1000 if x>10**11 else 1),ZONE)
    else:
        t=datetime.fromisoformat(x.replace('Z','+00:00'))
        if not t.tzinfo: raise ValueError('时间缺少时区')
    return t.astimezone(ZONE).date()

def event(platform,d):
    # Return only activity flag, stable response ID, total, and cache reads.
    m=d.get('message') if isinstance(d.get('message'),dict) else {}
    if platform=='claude':
        if d.get('type')=='user':
            content=m.get('content')
            real=isinstance(content,str) or (isinstance(content,list) and any(isinstance(i,dict) and i.get('type')=='text' for i in content))
            return bool(real and not d.get('isMeta') and not d.get('isSidechain')),None,None,None
        if d.get('type')!='assistant':return None
        u=m.get('usage')
        if not u:return None
        if 'input_tokens' not in u or 'output_tokens' not in u:raise ValueError('不完整的 Claude 用量')
        n=sum(natural(u.get(k,0)) for k in ('input_tokens','cache_creation_input_tokens','cache_read_input_tokens','output_tokens'))
        return False,m.get('id') or d.get('requestId'),n,u.get('cache_read_input_tokens')
    pd=d.get('providerData') or {}
    if d.get('type')=='message' and d.get('role')=='user':
        real=not any(pd.get(x) for x in ('isMeta','skipRun','isCompactInternal','isCompacted','isSubAgent'))
        return real,None,None,None
    raw=pd.get('rawUsage') or {}
    usage=pd.get('usage') or {}; native=m.get('usage') or {}
    counts=[natural(x) for x in (raw.get('total_tokens'),usage.get('totalTokens'),native.get('total_tokens')) if x is not None]
    if not counts:return None
    if len(set(counts))!=1:raise ValueError('WorkBuddy 同条记录存在不同总量')
    cache=(raw.get('prompt_tokens_details') or {}).get('cached_tokens',native.get('cache_read_input_tokens'))
    return False,pd.get('messageId') or m.get('id') or d.get('id'),counts[0],cache

def logs(platform,root,year,end):
    records={};activity=set();audit=Counter()
    for f in sorted(root.rglob('*.jsonl')):
        if not f.is_file() or f.is_symlink() or not f.resolve().is_relative_to(root.resolve()): continue
        audit['文件']+=1
        with f.open('rb') as stream:
            for line in stream:
                if not line.strip():continue
                try:
                    row=json.loads(line)
                    if not isinstance(row,dict):continue
                    e=event(platform,row)
                    if not e:continue
                    isuser,key,n,cache=e
                    if not isuser and not n:continue
                    day=dayof(row.get('timestamp'))
                    if not year==day.year or day>end:continue
                    if isuser:activity.add(day);continue
                    if not key:audit['缺少消息ID']+=1;continue
                    if cache is not None and natural(cache)>n:raise ValueError('缓存超出用量')
                    if key in records:
                        audit['重复消息']+=1
                        prev=records[key]
                        if prev[1]!=n:audit['同一消息用量更新']+=1
                        day=min(prev[0],day)
                        if prev[1]>=n:n,cache=prev[1:]
                    records[key]=(day,n,cache)
                except (ValueError,KeyError,TypeError,AttributeError,OSError,OverflowError):
                    audit['异常行']+=1
    totals=Counter();cache_sum=Counter();missing=set()
    for day,n,cache in records.values():
        totals[day]+=n
        if cache is not None:cache_sum[day]+=cache
        else:missing.add(day)
    audit['有效消息']=len(records)
    audit['仅活动日']=len(activity-set(totals))
    return {d:(totals.get(d),cache_sum[d] if d in totals and d not in missing else None) for d in activity|set(totals)},audit,set(records)

def read_table(path,year,end,legacy=False):
    by=defaultdict(dict)
    with path.open(encoding='utf-8-sig',newline='') as f:
        reader=csv.DictReader(f)
        fields=['日期','总计'] if legacy else ['platform','date','tokens']
        if not all(k in (reader.fieldnames or []) for k in fields):raise ValueError('CSV 缺列 '+','.join(fields))
        for i,r in enumerate(reader,2):
            key='codex' if legacy else r['platform'].strip().lower()
            if key not in NAMES:raise ValueError('未知平台，第 %s 行'%i)
            d=date.fromisoformat(r['日期' if legacy else 'date'])
            if d.year!=year or d>end:continue
            def opt(k):
                v=(r.get(k) or '').strip()
                return natural(int(v)) if v else None
            n=opt('总计' if legacy else 'tokens');c=opt('缓存输入' if legacy else 'cached')
            if c is not None and (n is None or c>n):raise ValueError('无效缓存数')
            if legacy and not n:raise ValueError('Codex 统计无有效总量')
            if d in by[key]:raise ValueError('同平台同日只允许一行，避免重复累加')
            by[key][d]=(n,c)
    return dict(by)

def summary(by):
    days=defaultdict(list);platforms=[]
    for k,name in NAMES.items():
        if not by.get(k):continue
        rows=by[k]
        known=[x for x,_ in rows.values() if x is not None]
        for d,item in rows.items():days[d].append(item)
        platforms.append(dict(id=k,name=name,days=len(rows),measured=len(known),tokens=sum(known) if known else None,start=min(rows).isoformat(),end=max(rows).isoformat()))
    if not days:raise ValueError('所选时段没有可用记录，请检查数据目录或导入 CSV')
    values={d:sum(n for n,_ in vs if n is not None) for d,vs in sorted(days.items())}
    overlap=sum(len(v)>1 for v in days.values())
    cached=[c for vs in days.values() for n,c in vs if n is not None]
    dates=sorted(days)
    return dict(platforms=platforms,overlap=overlap,uniqueDays=len(dates),partial=any(x['measured']<x['days'] for x in platforms),
        cached=sum(cached) if cached and None not in cached else None,total=natural(sum(values.values())) if cached else None),values

def write_stats(folder,by,audit,end):
    meta,values=summary(by)
    folder.mkdir(parents=True,mode=0o700,exist_ok=False)
    with (folder/'平台每日.csv').open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.writer(f);w.writerow(['platform','date','tokens','cached'])
        for k in NAMES:
            for day,(total,cache) in sorted(by.get(k,{}).items()):w.writerow([k,day,total,cache])
    with (folder/'每日用量.csv').open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.writer(f);w.writerow(['日期','总计','缓存输入','平台数','有用量的平台数'])
        for day,n in values.items():
            items=[row[day] for row in by.values() if day in row]
            known=[c for x,c in items if x is not None]
            w.writerow([day,n if known else None,sum(known) if known and None not in known else None,len(items),len(known)])
    (folder/'截止日.txt').write_text(end.isoformat(),encoding='utf-8')
    (folder/'核对.json').write_text(json.dumps(dict(**meta,through=str(end),audit=audit),indent=2,ensure_ascii=False),encoding='utf-8')
    return meta

def gather(a,folder,end):
    by={};audit={};ids=set()
    for path in a.csv:
        table=read_table(path,a.year,end)
        if not table:raise ValueError('CSV 在所选期间无可用记录')
        if set(table)&set(by):raise ValueError('同一平台不可导入两次')
        by.update(table)
        for k in table:audit[k]={'来源':'CSV'}
    selected=a.platforms.split(',') if a.platforms else ([] if by else ['codex','claude','workbuddy'])
    if len(set(selected))!=len(selected) or set(selected)-set(NAMES):raise ValueError('平台参数应为 codex,claude,workbuddy,doubao 的无重复子集')
    if a.snapshot and 'codex' not in selected:raise ValueError('--snapshot 需要选择 codex')
    for k in selected:
        if k in by:raise ValueError('同一平台不能同时导入和采集')
        if k=='doubao':
            raise ValueError('豆包仅支持 CSV，请用 --csv 指定日表，--platforms 只列本机采集源')
        if k=='codex':
            if a.snapshot:
                root=a.snapshot
                cutoff=date.fromisoformat((root/'截止日.txt').read_text().strip())
                if cutoff.year!=a.year or cutoff<end:raise ValueError('快照截止日不足，请指定 --through')
                rows=read_table(root/'每日用量.csv',a.year,end,True).get(k,{})
                audit[k]={'来源':'已有快照','截止':str(cutoff)}
            else:
                home=Path(os.environ.get('CODEX_HOME',Path.home()/'.codex'))
                if not any(any((home/x).rglob('rollout-*.jsonl*')) for x in ('sessions','archived_sessions')):
                    audit[k]={'状态':'未找到本地日志'};continue
                with tempfile.TemporaryDirectory() as td:
                    root=Path(td)/'stats'
                    proc=subprocess.run([sys.executable,BASE/'collect.py',str(a.year),root,'--through',str(end)],capture_output=True,text=True)
                    if proc.returncode:
                        if '没有有效 Token' in proc.stderr:audit[k]={'状态':'本年无记录'};continue
                        raise ValueError('Codex 扫描失败，请检查 Node.js 24、索引和日志格式')
                    rows=read_table(root/'每日用量.csv',a.year,end,True).get(k,{})
                    audit[k]={'来源':'本机增量'}
        else:
            root=getattr(a,k+'_dir') or Path(os.environ.get('CLAUDE_CONFIG_DIR' if k=='claude' else 'WORKBUDDY_HOME',Path.home()/('.'+k)))/'projects'
            rows,counts,keys=logs(k,root,a.year,end)
            if ids&keys:raise ValueError('跨平台存在相同消息 ID，请核实镜像数据，或导入去重后的日表')
            ids.update(keys);audit[k]=dict(counts)
        if rows:by[k]=rows
        else:audit[k]['状态']='未找到可用记录'
    return write_stats(folder,by,audit,end)
