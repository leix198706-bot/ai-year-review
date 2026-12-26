"""Generate aggregate counts in a new folder, keeping individual events temporary."""
import argparse,os,sys,subprocess,tempfile
from datetime import date,datetime,timezone,timedelta
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument('year',type=int)
p.add_argument('out',type=Path)
p.add_argument('--through',type=date.fromisoformat)
a=p.parse_args()
today=datetime.now(timezone(timedelta(hours=8))).date()
end=a.through or min(today,date(a.year,12,31))
if end.year!=a.year or end>today:p.error('截止日必须属于所选年份且不晚于今天（北京时间）')
a.out.mkdir(mode=0o700,parents=True,exist_ok=True)
if any(a.out.iterdir()):p.error('请使用新目录，保留原有统计。')
here=Path(__file__).resolve().parent
with tempfile.TemporaryDirectory(prefix='codex-review-') as temp:
 env=dict(os.environ,TMPYR=temp,THROUGH=end.isoformat())
 for cmd in [['node',str(here/'scan.cjs')],[sys.executable,str(here/'count.py')]]:
  subprocess.run(cmd,cwd=a.out,env=env,check=True)
 (a.out/'截止日.txt').write_text(end.isoformat())
