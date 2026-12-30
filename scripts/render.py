"""Compile aggregate daily data and curated stories into one offline HTML file."""
import argparse,json,base64,csv,re
from pathlib import Path
from datetime import date
from collections import Counter
p=argparse.ArgumentParser()
p.add_argument('year',type=int)
p.add_argument('stats',type=Path)
p.add_argument('output',type=Path)
p.add_argument('--downloads',action='store_true')
p.add_argument('--story',type=Path)
p.add_argument('--data',action='store_true')
args=p.parse_args()
def check(test,msg):
 if not test: p.error(msg)
def clean(x,n):
 check(isinstance(x,str) and 0<len(x.strip())<=n and not re.search(r'[/\\]|https?:|@|sk-|[0-9]{8}|[\x00-\x1f]',x),f'请检查公开文案，限 {n} 字且不要带入路径、链接、换行和隐私信息')
 return x.strip()
endfile=args.stats/'截止日.txt'
end=date.fromisoformat(endfile.read_text().strip()) if endfile.is_file() else None
from sources import read_table,summary
multi=args.stats/'平台每日.csv'
if not end:end=date(args.year,12,31)
by=read_table(multi if multi.is_file() else args.stats/'每日用量.csv',args.year,end,not multi.is_file())
meta,values=summary(by)
for item in meta['platforms']:
 item['activity']=[sum(d.month==m for d in by[item['id']]) for m in range(1,13)]
check(end.year==args.year,'统计截止年份不符')
days=values if meta['total'] else {d:1 for d in values}
months=Counter()
for day,n in days.items():
 if n:months[day.month]+=n
data=dict(**meta,year=args.year,start=min(days).isoformat(),end=end.isoformat(),days=len(days),months=sorted(months.items()),peak=max(days,key=days.get).isoformat(),peakValue=max(days.values()),works=[])
data.update(dates=[d.isoformat() for d in sorted(days)],downloads=args.downloads)
longest=run=0
last=None
for d in sorted(days):
 run=run+1 if last and (d-last).days==1 else 1
 if run>longest:longest=run;best=d
 last=d
from datetime import timedelta
data.update(streak=longest,streakStart=(best-timedelta(days=longest-1)).isoformat(),streakEnd=best.isoformat())
def pair(v):
 check(isinstance(v,list) and len(v)==2,'需要两行文字')
 return [clean(i,10) for i in v]
if args.story:
 story=json.loads(args.story.read_text())
 check(story['year']==args.year,'请核对素材年份')
 if story.get("sign"):data["sign"]=clean(story["sign"],12)
 if story.get("slogan"):data["slogan"]=pair(story["slogan"])
 if story.get("milestones"):
  check(1<=len(story['milestones'])<=4,'最多四个时间节点')
  data['milestones']=[[clean(a,7),clean(b,14),clean(c,36)] for a,b,c in story['milestones']]
 if story.get('keywords'):
  check(isinstance(story['keywords'],list) and 1<=len(story['keywords'])<=4,'关键词最多四个')
  data['keywords']=[clean(s,8) for s in story['keywords']]
 if story.get('feature'):
  f=story['feature']
  check(len(f['items'])==2,'需要两个特写')
  data['feature']=dict(label=clean(f['label'],18),headline=pair(f['headline']),items=[[clean(a,14),clean(b,48)] for a,b in f['items']])
 first=story.get('first')
 if first and len(by)>1 and first['date']!=data['start']:
  first=None
 if first:
  d=date.fromisoformat(first['date'])
  check(d.year==args.year and d<=end and re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d',first['time']),'首条记录日期或时间不符')
  data['first']=dict(date=d.isoformat(),time=first['time'],quote=clean(first['quote'],28))
 works=story.get('works',[])
 check(len(works)<=6,'请精选最多 6 件作品')
 if works:
  title=story.get('title',['这一年，','你留下了这些作品。'])
  check(len(title)==2,'标题需要两行')
  data['title']=[clean(x,11) for x in title]
 for w in works:
  d=date.fromisoformat(w['date']+'-01')
  check(d.year==args.year and d<=end,'作品时间超出范围')
  root=args.story.resolve().parent
  def frame(rel):
   file=(root/rel).resolve()
   check(root in file.parents and file.stat().st_size<=3000000,'请把作品截图放在故事文件所在目录内，每张不超过 3MB')
   buf=file.read_bytes()
   mime='jpeg' if buf.startswith(b'\xff\xd8\xff') else 'png' if buf.startswith(b'\x89PNG\r\n\x1a\n') else None
   check(mime,'仅支持 JPG 或 PNG 截图')
   return 'data:image/'+mime+';base64,'+base64.b64encode(buf).decode()
  stills=w.get('stills',[])
  check(isinstance(stills,list) and len(stills)<=2,'每件作品最多两张附加原帧')
  data['works'].append(dict(name=clean(w['name'],18),month=d.month,text=clean(w['text'],56),image=frame(w['image']),short=clean(w.get('short',w['name']),18),kind=clean(w.get('kind','作品'),6),stills=[frame(rel) for rel in stills]))
if args.data:data['track']=[[round(v/(data['peakValue'] or 1),5) for d,v in sorted(days.items()) if d.month==m] for m,_ in data['months']]
tpl=''
result=tpl.replace('__REPORT_DATA__',json.dumps(data,ensure_ascii=False).replace('<','\\u003c'))
if not args.data:p.error('综合报告请运行 studio.py')
if args.data:result=json.dumps(data,ensure_ascii=False)
args.output.parent.mkdir(parents=True,exist_ok=True)
with args.output.open('x',encoding='utf8') as out:out.write(result)
print(args.output, data['days'], '天',data['total'] if data['total'] is not None else '未知','Token',len(data['works']),'件作品')
