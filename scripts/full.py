"""Build one stand-alone, offline pixel adventure or two-colour issue from an existing statistics project."""
import argparse,base64,json,os,re,sys,subprocess,tempfile,calendar
from collections import Counter
from datetime import date,datetime
from pathlib import Path
from sources import BASE,ZONE,read_table,summary
from memories import aggregate,review_stats,safe
ASSETS=BASE.parent/'assets'
def need(ok,msg):
    if not ok:raise ValueError(msg)
def pack(s):
    return json.dumps(s,ensure_ascii=False,separators=(',',':'),allow_nan=False).replace('<','\\u003c').replace('>','\\u003e').replace('&','\\u0026')
def load(f):return json.loads(f.read_text(encoding='utf-8-sig'))
def write(f,s):
    with f.open('x',encoding='utf-8') as h:h.write(s)
def source(a):
    root=a.project/'统计'
    end=date.fromisoformat((root/'截止日.txt').read_text().strip())
    need(a.year==end.year and end<=datetime.now(ZONE).date(),'年份与截止日不符')
    table=read_table(root/'平台每日.csv',a.year,end)
    meta,values=summary(table)
    active=Counter(d.month for d in values)
    if a.audience=='share':
        # No private model, files, or browser payload is read on this branch.
        monthSum=Counter()
        for d,n in values.items():monthSum[d.month]+=n
        run=best=0;prev=None
        for d in sorted(values):
            run=run+1 if prev and (d-prev).days==1 else 1
            best=max(best,run);prev=d
        data=dict(year=a.year,end=str(end),days=len(values),total=meta['total'],streak=best,
                  months=sorted(monthSum.items()),partial=meta['partial'])
    else:
        with tempfile.TemporaryDirectory() as td:
            f=Path(td)/'data.json'
            cmd=[sys.executable,'-B',str(BASE/'render.py'),str(a.year),str(root),str(f),'--data']
            if a.story:cmd.extend(['--story',str(a.story)])
            subprocess.run(cmd,check=True,stdout=subprocess.DEVNULL)
            data=load(f)
        if a.name:
            need(safe(a.name,12),'请使用短昵称');data['sign']=a.name
    # Unknown token totals stay unknown, independently of observed activity.
    sums={}
    missing=set()
    for rows in table.values():
        for dt,(qty,_) in rows.items():
            if qty is None:missing.add(dt.month)
            else:sums[dt.month]=sums.get(dt.month,0)+qty
    data['usage']=[[m,active[m],sums.get(m),m in missing] for m in sorted(active)]
    return data,end,active

def media(home,rel,voice=False):
    f=(home/rel).resolve()
    need(f.is_relative_to(home) and f.is_file() and f.stat().st_size<=3_000_000,'私有媒体需在编选文件目录内，每项不超过 3MB')
    b=f.read_bytes()
    if voice:
        need(f.suffix.lower()=='.mp3' and (b.startswith(b'ID3') or b[:1]==b'\xff'),'只接受授权 MP3 原声')
        mime='audio/mpeg'
    else:
        mime='image/jpeg' if b.startswith(b'\xff\xd8\xff') else 'image/png'
        need(mime=='image/jpeg' or b.startswith(b'\x89PNG\r\n\x1a\n'),'只接受原始 PNG/JPEG')
    return 'data:'+mime+';base64,'+base64.b64encode(b).decode('ascii')

def check_text(v):
    if isinstance(v,str):
        need(len(v)<=240 and not re.search(r'<|>|https?://|[\\\\]|/Users/|sk-|\d{9}|密码|密钥|验证码|[\x00-\x09\x0b-\x1f]',v,re.I),'编选文本过长或含敏感标记')
    if isinstance(v,dict):
        for x in v.values():check_text(x)
    if isinstance(v,list):
        for x in v:check_text(x)

def issue(a,d,end,active):
    share=a.audience=='share';cfg={};st={};art={};audio=''
    if a.profile:
        cfg=load(a.profile)
        need(cfg.pop('year')==a.year and cfg.pop('through')==str(end),'编选稿与快照年份、截止日须相同')
        home=a.profile.resolve().parent
        for k,rel in cfg.pop('art',{}).items():
            need(re.fullmatch('[a-zA-Z0-9_-]{1,20}',k),'请输入素材代号')
            art[k]=media(home,rel)
        if cfg.get('voice'):audio=media(home,cfg.pop('voice'),True)
        check_text(cfg)
    from pixel import validate
    validate(cfg,art,active,end)
    if a.codex or a.messages:st=aggregate(a,end)
    if a.evidence:
        e=load(a.evidence)
        need(e['year']==a.year and e['through']==str(end),'会话快照时间不符')
        st=e['stats']
    if st:review_stats(st,a.year,end)
    total=d['total'];days=d['days'];months=sorted(active)
    pp=[];nav=[]
    def group(title,code):
        if nav and nav[-1][0]==len(pp):nav.pop()
        nav.append([len(pp),title,code])
    def add(kind,title,**kw):
        pp.append(dict(kind=kind,title=title,**kw))
    def original(key,title,i=None):add('original',title,key=key,index=i)
    def card(title,num,head,body,**kw):add('card',title,num=str(num),head=head,body=body,**kw)
    def ask(title,q,opts,correct,answer,**kw):
        need(2<=len(opts)<=4 and len(set(opts))==len(opts) and 0<=correct<len(opts),'核对竞猜选项及答案')
        add('quiz',title,q=q,opts=opts,correct=correct,answer=answer,**kw)
    def guess(title,q,items,unit,suffix):
        if len(items)<2 or items[0][1]==items[1][1]:return
        opts=items[:4];opts=opts[-1:]+opts[:-1]
        ask(title,q,[x[0] for x in opts],1,items[0][0]+' · '+str(items[0][1])+unit+'。'+suffix,bars=items[:4])
    h=st.get('hours',[]);messages=sum(h);terms=st.get('words',{})
    keyTerms=sorted(terms,key=terms.get,reverse=True)[:8]
    picks=st.get('picks',{})
    phrases=sorted(st.get('phrases',{}).items(),key=lambda x:-x[1])
    most=max(active,key=active.get)
    brief=days<=2 and not (cfg or messages or d.get('works') or d.get('first') or d.get('milestones'))
    group('第一次见面' if not share else '年度印刷特刊','OPEN')
    if brief:
        card('初次印记',str(a.year),'我的 AI 年度清单',[f'可查 {days} 天，记录来自 {len(months)} 个月。','这份记录还很短，先把它收好。'],metric=True)
        if not share:original('platforms','平台足迹')
        add('chart','每月活跃',rows=[[f'{m} 月',active[m]] for m in months])
        if not share:
            group('给我的一封信','MAIL')
            add('letter','来信 1',part=1,parts=1,body=['你好，',d['start']+'，是这份清单里最早的日期。','那天你打开 AI，想做的第一件事是什么？','把答案写下来吧。等明年再读，这一天就有了自己的故事。'])
        return dict(pages=pp,groups=nav,private=not share,art={},audio='',short=0,scope='',invalid=0)
    if not share and total:original('cover','开印')
    else:card('开印',str(a.year),'我的 AI 年度清单',[f'有记录的 {days} 天，分布在 {len(active)} 个月。',f'连续使用最长 {d["streak"]} 天。'],metric=True)
    if not share and d.get('first'):original('first','第一句话')
    if not share and not d.get('first'):
        card('首次记录',d['start'][5:].replace('-','.'),'这一年，记录从这天开始',['这是统计表里最早的活跃日。','后来有了第一个月、第一段连续记录。'] if days>1 else ['目前能核实这一天的使用记录。'])
    if messages:
        group('对话里的习惯','WORDS')
        guess('口头禅','下面哪句完整消息，\n你发得最多？',phrases,' 条','只数整条相同的短消息。')
        if terms:add('terms','关键词',items=[[w,terms[w]] for w in keyTerms],n=messages)
        top=sorted(range(24),key=lambda i:-h[i])
        if messages>=5 and h[top[0]]>h[top[1]]:
            opts=[top[1],top[2],top[0],top[3]]
            ask('猜时段','哪个小时里，你给 AI\n发的短消息最多？',[f'{i:02d}:00 至 {i:02d}:59' for i in opts],2,f'{top[0]} 点这一小时，有 {h[top[0]]} 条消息。',hours=h)
        add('clock','消息时钟',hours=h,late=st['lateDays'])
        if st.get('nights'):add('list','深夜留下的字',num='00—05',rows=[[t[5:],x] for t,x in st['nights'][:4]])
    group('年度数据','DATA')
    if share or not total:
        card('连续使用',d['streak'],'天 · 最长连续记录',[f'本期可查 {days} 天，按北京时间去重。',('部分日期的用量缺失。' if d['partial'] else '按各平台有记录的日期合并。')])
    else:original('days','活跃天数')
    if not share:original('platforms','平台足迹')
    if not share and total and len(d['months'])>=2:original('chart','月度用量')
    else:add('chart','每月活跃',rows=[[f'{m} 月',active[m]] for m in months])
    if not share and total:
        peak=d['peak'];events=cfg.get('peak',{})
        if events:need(events['date']==peak,'高峰日不匹配')
        rows=events.get('items',[])
        if not rows:rows=[[tag[11:],s] for tag,s in picks.get(str(int(peak[5:7])),[]) if tag.startswith(peak)]
        if rows:add('list','最高用量日',num=peak[5:].replace('-','.'),rows=rows[:5],foot=f'约 {d["peakValue"]:,} Token，按日合计，不能归因到单条消息。')
        else:card('单日峰值',peak[5:].replace('-','.'),'可查用量最高的一天',[f'{d["peakValue"]:,} Token','按当天全部平台合并，包含缓存输入。'])
    if len(months)>=2:
        guess('猜月份','以下月份里，哪一个月\n使用 AI 的天数最多？',[(str(m)+' 月',n) for m,n in active.most_common()],' 天','多个平台在同一天只计一次。')
    group('月份时光机','MONTH')
    if a.style=='pixel' or len(months)>1:add('calendar','月份直达',months=months,days=[active[m] for m in months])
    works=d.get('works',[]);months_data=dict(d['months'])
    for m in months:
        mkey=str(m);editor=cfg.get('months',{}).get(mkey,{})
        sample=picks.get(mkey,[]);w=next((i for i,x in enumerate(works) if x['month']==m),None)
        headline=editor.get('title') or (works[w]['name'] if w is not None else f'{m} 月留下的记录')
        body=editor.get('body') or (works[w]['text'] if w is not None else '')
        quote=editor.get('quote') or (sample[0][1] if sample else '')
        if not body and not quote:
            limit=end.day if m==end.month else calendar.monthrange(a.year,m)[1]
            body=f'本月 {limit} 天里，约 {active[m]/limit:.0%} 的日子有记录。'
            if m>1 and m-1 in active:
                diff=active[m]-active[m-1]
                body+=f'比上月{"多" if diff>0 else "少"} {abs(diff)} 天。' if diff else '和上个月一样多。'
            if active[m]==max(active.values()):headline='活跃天数最多的月份'
        n=next(row[2] for row in d['usage'] if row[0]==m)
        extra={}
        if a.style=='pixel':
            extra=dict(repeat=editor.get('counter') or st.get('repeat',{}).get(mkey),event=editor.get('event'),
                       simple=not (editor or sample or w is not None))
        add('month',f'{m} 月',**extra,month=m,n=active[m],tokens=n,head=headline,quote=quote,body=body,pic=editor.get('pic',w),calendar=not share)
    if works or d.get('milestones') or cfg.get('compare'):
        group('作品放映厅','SHOW')
        if d.get('milestones'):original('milestones','里程碑')
        for j,w in enumerate(works):original('work',w['short'],j)
        pair=cfg.get('compare')
        if pair:add('compare','前后对照',**pair)
    group('隐藏成就','WIN')
    badge=cfg.get('badge') or [str(d['streak']),'最长连续使用天数',f'记录分布在 {len(months)} 个月里。']
    add('scratch','刮开成就',badge=badge)
    if d.get('feature'):original('feature','作品特写')
    if cfg.get('roles'):add('stack','身份卡',items=cfg['roles'])
    group('你还记得吗？','QUIZ')
    quizzes=cfg.get('quizzes',[])
    for item in quizzes:
        ask(item['title'],item['q'],item['opts'],item['correct'],item['answer'],voice=bool(audio and item.get('voice')),pic=item.get('pic'))
    if not quizzes and len(works)>1 and len(set(w['month'] for w in works))>1:
        opts=sorted(set(w['month'] for w in works))[:4]
        obj=next(x for x in works if x['month']==opts[-1])
        ask('作品月份',f'《{obj["short"]}》是几月的作品？',[str(m)+' 月' for m in opts],len(opts)-1,obj['text'],pic=works.index(obj))
    surprise=cfg.get('memories') or [[v[0][0][:10],v[0][1]] for v in picks.values() if v]
    if len(surprise)>1:add('blind','记忆盲盒',items=surprise[:12])
    awards=[['最常见面的月份',f'{most} 月，共 {active[most]} 个活跃日。'],['最长连续记录',f'{d["streak"]} 天，按自然日计算。']]
    if phrases:awards.append(['口头禅奖',f'“{phrases[0][0]}”出现了 {phrases[0][1]} 次。'])
    if works:awards.append(['作品放映奖',f'本期收录 {len(works)} 件作品。',0])
    add('stack','年度颁奖',items=awards)
    if not share and (messages or works or any(cfg.get(k) for k in ['observations','persona','future','closing'])):
        group('AI 眼中的你','YOU')
        for x in cfg.get('observations',[]):
            need(len(x['refs'])>=2,'每篇观察至少两处依据')
            add('observe','AI 的观察',head=x['title'],body=x['body'],refs=x['refs'],pic=x.get('pic'))
        moments=sorted(x for rows in picks.values() for x in rows)
        if len(moments)>1 and moments[0][0][:7]!=moments[-1][0][:7]:
            add('list','两次提问',num='THEN / NOW',rows=[[t[:10],s] for t,s in [moments[0],moments[-1]]],foot='两条选摘，看看自己关心的事有了哪些变化。')
        elif d.get('first') and works:
            add('list','前后对照',num='THEN / NOW',rows=[[d['first']['date'],d['first']['quote']],[str(works[-1]['month'])+' 月',works[-1]['text']]])
        if cfg.get('persona'):person=cfg['persona']
        elif keyTerms and messages>=3:
            person=[keyTerms[0]+' · 常驻探索者',f'在 {messages} 条短消息里，有 {terms[keyTerms[0]]} 条提到“{keyTerms[0]}”。',f'小时记录中，{h.index(max(h))} 点这一格有 {max(h)} 条消息。']
        elif works:person=[works[0]['kind']+'记录者',works[0]['name'],works[-1]['text'],0]
        else:person=None
        if person:add('persona','人格卡',items=person)
        if cfg.get('future'):add('later','未完待续',items=cfg['future'])
        if cfg.get('closing'):add('observe','如果没有 AI',**cfg['closing'])
    group('年度结算','END')
    if not share and total:
        original('poster','年度结算单');original('end','本期印毕')
    else:card('年度小结',str(days),'天 · 本期印毕',[f'{len(active)} 个月，最长连续 {d["streak"]} 天。',f'下一站，{a.year+1} 年。'],metric=True)
    if not share:
        letters=cfg.get('letter')
        if not letters:
            sal=(d.get('sign')+'，') if d.get('sign') else '你好，'
            first=d.get('first',{}).get('quote')
            memories=sorted(x for rows in picks.values() for x in rows)
            early=first or (memories[0][1] if memories else '')
            start=('我记得这句：“'+early+'”') if early else '从 '+d['start']+' 到这次回看，你有 '+str(days)+' 天留下了记录。'
            tail=('后来，你把《'+works[-1]['name']+'》留在了这一年。' if works else ('翻到后面，我又读到：“'+memories[-1][1]+'”' if len(memories)>1 else '在这些日期里，哪一天你还想再过一遍？'))
            letters=[dict(body=[sal,start,tail,'愿你明年再翻开它，还记得那一天自己在意的事。'])]
        group('给我的一封信','MAIL')
        for i,item in enumerate(letters):
            need(1<=len(item['body'])<=8 and sum(map(len,item['body']))<=190,'信件请按每屏不超过 190 字分屏，保留原文')
            add('letter',f'来信 {i+1}',part=i+1,parts=len(letters),layout=item.get('layout'),body=item['body'],pic=item.get('pic'))
    check_text(pp)
    for page in pp:
        k=page['kind']
        def rowset(key,lo,hi):
            values=page[key]
            need(isinstance(values,list) and values and all(isinstance(row,list) and lo<=len(row)<=hi and all(isinstance(t,str) and t.strip() for t in row[:lo]) for row in values),'请核对 '+page['title']+' 的数组格式')
        if k in ('stack','blind'):rowset('items',2,3)
        if k=='later':rowset('items',3,3)
        if k=='list':rowset('rows',2,2)
        if k=='compare':need(len(page['labels'])==2 and page['before']!=page['after'],'需两张不同的对照图及说明')
        if k=='scratch':need(len(page['badge'])==3,'成就应有数字、标题和说明')
        if k=='persona':need(len(page['items']) in (3,4),'请核对人格卡')
        if k=='letter' and page.get('layout'):
            layout=page['layout']
            need([''.join(r[4]) for r in layout]==page['body'] and len(layout)>=2 and all(100<=r[0] and r[0]+(len(r[4])-1)*r[2]<912 for r in layout),'请核对信件行文与排版')
        if k=='observe':need(len(page.get('refs',[]))>=2,'请给出两处观察依据')
        if k=='quiz':need(all(isinstance(o,str) and 0<len(o)<=32 for o in page['opts']),'选项须为短文本')
    for x in pp:
        ids=[x.get('pic')]+[x.get(k) for k in ('before','after')]
        if x['kind'] in ('blind','stack'):ids.extend(z[2] for z in x['items'] if len(z)>2)
        if x['kind']=='persona' and len(x['items'])>3:ids.append(x['items'][3])
        for k in ids:need(k is None or (isinstance(k,str) and k in art) or (type(k)==int and 0<=k<len(works)),'素材代号不存在')
    return dict(cover=cfg.get('cover'),pages=pp,groups=nav,private=not share,art=art,audio=audio,short=messages,
                scope=('Codex' if a.codex else '授权的短消息样本') if messages else '',invalid=st.get('invalid',0))

def build(a):
    private=a.audience=='private'
    need(not a.highlights or a.style=='pixel','仅像素互动版支持精选导出')
    need(not private or a.allow_private,'私人版须获许可并明确指定 --allow-private')
    need(private or not any([a.allow_private,a.codex,a.messages,a.evidence,a.story,a.name,a.profile,a.prepare]),'分享版不接受私人参数。请仅提供统计项目。')
    root=a.out.resolve()
    need(not root.exists() and not root.is_relative_to(BASE.parent),'请在技能外指定一个新输出目录')
    d,end,active=source(a)
    if a.prepare:
        need(a.codex or a.messages,'预处理须明确消息来源')
        st=review_stats(aggregate(a,end),a.year,end)
        root.mkdir(mode=0o700,parents=True)
        write(root/'evidence.json',json.dumps(dict(year=a.year,through=str(end),stats=st),ensure_ascii=False,indent=2))
        print('提取统计及候选摘句',sum(st['hours']),'条短消息，异常行',st['invalid']);return
    book=issue(a,d,end,active)
    if a.style=='pixel':
        from pixel import render
        doc=render(d,book,ASSETS,pack,a.highlights)
    else:
        if private:
            core='const report='+pack(d)+';\n'+'\n'.join((ASSETS/(n+'.js')).read_text(encoding='utf8') for n in 'themes mechanics feature data platforms editions openings endings director'.split())
        else:core='const report='+pack(d)+';\n'+(ASSETS/'themes.js').read_text().split('function phase(')[0]+'\nconst prepared=Promise.resolve(),images=[];'
        template=(ASSETS/'print.html').read_text()
        fields={'YEAR':str(a.year),'CORE':core,'DATA':pack(book),'JS':(ASSETS/'print.js').read_text()}
        doc=re.sub('@@([A-Z]+)@@',lambda m:fields[m[1]],template)
    root.mkdir(mode=0o700,parents=True)
    write(root/'index.html',doc)
    print('生成',a.audience,len(book['pages']),'页，',len(book['groups']),'章，',str(root/'index.html'),flush=True)
    if a.export!='html':
        os.environ['PATH']=os.pathsep.join([str(Path.home()/'.local/bin'),'/opt/homebrew/bin','/usr/local/bin',os.getenv('PATH','')])
        subprocess.run(['node',str(BASE/'motion.cjs'),str(root/'index.html'),str(root),a.export,'','2'],check=True)
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('year',type=int);p.add_argument('project',type=Path);p.add_argument('--out',type=Path,required=True)
    p.add_argument('--highlights',action='store_true',help='像素版仅导出精选片段，网页保留完整章节')
    p.add_argument('--style',choices=['pixel','print'],default='pixel')
    p.add_argument('--audience',choices=['private','share'],required=True)
    p.add_argument('--allow-private',action='store_true');p.add_argument('--prepare',action='store_true')
    g=p.add_mutually_exclusive_group()
    g.add_argument('--messages',type=Path);g.add_argument('--codex',action='store_true');g.add_argument('--evidence',type=Path)
    p.add_argument('--profile',type=Path);p.add_argument('--story',type=Path);p.add_argument('--name')
    p.add_argument('--export',choices=['html','poster','video','full','intro','outro'],default='html')
    try:build(p.parse_args())
    except (ValueError,KeyError,TypeError,IndexError,OSError) as exc:p.error(str(exc))
