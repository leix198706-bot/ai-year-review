"""Private, limited candidate sheet. Never include its output in public HTML."""
from pathlib import Path
from datetime import timezone,timedelta,datetime,date,time
import argparse,os,sqlite3,json
p=argparse.ArgumentParser()
p.add_argument('year',type=int)
p.add_argument('--through',type=date.fromisoformat)
a=p.parse_args()
tz=timezone(timedelta(hours=8))
start=datetime(a.year,1,1,tzinfo=tz)
end=a.through or date(a.year,12,31)
if end.year!=a.year:p.error('截止日与年份不符')
stop=datetime.combine(end+timedelta(days=1),time(),tz)
db=Path(os.environ.get('CODEX_HOME',Path.home()/'.codex'))/'state_5.sqlite'
if not db.is_file():raise SystemExit('无本机索引，可使用用户给出的故事或仅展示用量')
with sqlite3.connect(db.resolve().as_uri()+'?mode=ro',uri=True) as conn:
 fields={r[1] for r in conn.execute('pragma table_info(threads)')}
 if not {'created_at','first_user_message','title','cwd'}<=fields:raise SystemExit('索引字段不足，使用已验证素材或只展示用量')
 cond="created_at>=? AND created_at<? AND length(trim(first_user_message))>0"
 if 'thread_source' in fields:cond+=" AND (thread_source IS NULL OR thread_source IN ('user','voice_chat','realtime_voice','chatgpt_handoff'))"
 if 'source' in fields:cond+=" AND source NOT LIKE '{%'"
 sql="SELECT created_at,substr(first_user_message,1,100),substr(title,1,28),cwd FROM threads WHERE "+cond+" ORDER BY created_at"
 results=conn.execute(sql,(int(start.timestamp()),int(stop.timestamp())))
 first=True;counts={}
 for ts,prompt,title,cwd in results:
  d=datetime.fromtimestamp(ts,tz)
  if first:print('首条候选',d.strftime('%Y-%m-%d %H:%M'),json.dumps(prompt,ensure_ascii=False));first=False
  if counts.get(d.month,0)>=2 or not title or any(c in title for c in ('/','@','http','sk-','\n')):continue
  print(d.strftime('%m-%d'),Path(cwd).name[:20],json.dumps(title,ensure_ascii=False))
  counts[d.month]=counts.get(d.month,0)+1
