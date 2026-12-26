from pathlib import Path
from datetime import datetime,date,timedelta,timezone
from collections import Counter,defaultdict
import os, json, csv
src=Path(os.environ['TMPYR'])
idx=json.loads((src/'index.json').read_text())
end=date.fromisoformat(os.environ['THROUGH'])
start=date(end.year,1,1)
zone=timezone(timedelta(hours=8))
stats=Counter();rows=[];byid=Counter();dups=Counter()
mth=defaultdict(Counter);days=defaultdict(Counter);ids=defaultdict(set);cats=defaultdict(Counter)
def kind(x):
 if x in ('user','chatgpt_handoff','realtime_voice','voice_chat'):return '用户类会话'
 if x=='automation':return '自动任务'
 if x in ('subagent','guardian_review'):return '子代理与审核'
 return '其他来源'
for p in sorted(src.glob('????????-????-????-????-????????????.json')):
 f=json.loads(p.read_text());stats['文件']+=1;stats['解析异常']+=f['errors']
 if not f['events']:stats['无计数']+=1
 prev=None
 for e in f['events']:
  ts,t,inp,ca,out,re,l,lc,lo,lr,li,active=e
  when=datetime.fromisoformat(ts.replace('Z','+00:00')).astimezone(zone)
  if not start<=when.date()<=end:continue
  stats['计数']+=1
  if prev==t and prev is not None:
   stats['累计不变']+=1;continue
  if prev is not None and t<prev:stats['回退']+=1
  if prev is None and t>l:stats['首项带前值']+=1
  if prev is not None and t>prev and t-prev!=l:stats['差异']+=1;stats['差异绝对量']+=abs(t-prev-l)
  prev=t
  if not l or l<0:stats['零值']+=1;continue
  rows.append((ts,tuple(e[1:-1]),active,p.stem))
seen={};lastdups=[];dirs=Counter()
for ts,key,active,fileid in sorted(rows):
 t,inp,ca,out,re,l,lc,lo,lr,li=key
 identity=(active,key)
 if identity in seen:
  stats['相同快照']+=1;stats['相同快照用量']+=l
  dups[fileid]+=1;continue
 seen[identity]=(ts,active)
 when=datetime.fromisoformat(ts.replace('Z','+00:00')).astimezone(zone)
 day=when.date().isoformat();mo=day[:7]
 uid=fileid if fileid in idx else active
 if uid not in idx:stats['缺索引']+=1
 a=idx.get(uid,[0,'other',0,'',0])
 c=kind(a[1]);byid[uid]+=l;dirs[a[3]]+=l

 if li+lo!=l:stats['输入输出不匹配']+=1;stats['偏差']+=l-li-lo
 if lc>li or lr>lo:stats['分项异常']+=1
 add={'总计':l,'缓存输入':lc,'未缓存输入':li-lc,'输出':lo,'总计与分项差额':l-li-lo,'其中推理':lr,c:l,'有效记录':1}
 for k,g in [(day,days),(mo,mth),('合计',mth)]:
  g[k].update(add);ids[k].add(uid)
 cats[c].update(add)
for d,r in days.items():
 for key in [d[:7],'合计']:
  mth[key]['记录天数']+=1
  if r['用户类会话']:mth[key]['用户类天数']+=1
for g in [mth,days]:
 for k,r in g.items():r['有用量的会话']=len(ids[k])
cols=['总计','缓存输入','未缓存输入','输出','其中推理','总计与分项差额','用户类会话','自动任务','子代理与审核','其他来源','有效记录','有用量的会话']
def write(name,head,g,fields):
 with open(name+'.csv','w',encoding='utf-8-sig',newline='') as f:
  w=csv.writer(f);w.writerow([head]+fields)
  for k,r in sorted(g.items()):w.writerow([k]+[r[x] for x in fields])
if not days: raise SystemExit('所选年份没有有效 Token 记录，无法据此生成年报。')
if stats['解析异常']:raise SystemExit('存在无法解析的计数记录，请检查数据格式。')
write('月度用量','月份',mth,['记录天数','用户类天数']+cols)
write('每日用量','日期',days,cols)

assert sum(d['总计'] for d in days.values())==mth['合计']['总计']
print('本机汇总',dict(mth['合计']),'核对',dict(stats))
# Only the private preparation folder has project names. No paths in the HTML.
Path('候选目录-仅本机.json').write_text(json.dumps([k for k,n in dirs.most_common(12) if k],ensure_ascii=False))
