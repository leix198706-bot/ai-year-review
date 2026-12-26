"""Create a new project from local data or normalized daily CSV files."""
import argparse,os,sys,subprocess,shutil,json
from pathlib import Path
from datetime import datetime,date
from sources import gather,ZONE,BASE

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('year',type=int);p.add_argument('project',type=Path)
    p.add_argument('--through',type=date.fromisoformat);p.add_argument('--platforms')
    p.add_argument('--snapshot',type=Path);p.add_argument('--csv',action='append',type=Path,default=[])
    for k in ('claude-dir','workbuddy-dir','story','music'):p.add_argument('--'+k,type=Path)
    p.add_argument('--theme',type=int,choices=range(1,11),default=2)
    p.add_argument('--mode',choices=['stats','html','poster','intro','outro','video','full'],default='html')
    for k in ('no-effects','all','serve'):p.add_argument('--'+k,action='store_true')
    p.add_argument('--port',type=int,default=0)
    a=p.parse_args();today=datetime.now(ZONE).date()
    end=a.through or min(today,date(a.year,12,31))
    if end.year!=a.year or end>today:p.error('截止日应属于所选年份且不晚于今天')
    root=a.project.resolve()
    if root.exists():p.error('请使用不存在的新项目目录')
    os.environ['PATH']=os.pathsep.join([str(Path.home()/'.local/bin'),'/usr/local/bin','/opt/homebrew/bin',os.environ.get('PATH','')])
    try:
        result=gather(a,root/'统计',end)
        audit=json.loads((root/'统计/核对.json').read_text(encoding='utf-8'))['audit']
        for name,info in audit.items():
            if '状态' in info or info.get('异常行') or info.get('缺少消息ID'):print('注意',name,info,file=sys.stderr)
        print(json.dumps(result,ensure_ascii=False),flush=True)
        if a.story:
            story=json.loads(a.story.read_text(encoding='utf-8'))
            home=a.story.resolve().parent
            for i,work in enumerate(story.get('works',[])):
                def copy(rel,num):
                    f=(home/rel).resolve()
                    if not f.is_relative_to(home) or f.suffix.lower() not in ['.png','.jpg','.jpeg'] or f.stat().st_size>3000000:raise ValueError('素材路径或大小无效')
                    target=root/'素材'/(str(i)+'-'+str(num)+f.suffix)
                    target.parent.mkdir(exist_ok=True);shutil.copyfile(f,target)
                    return target.relative_to(root).as_posix()
                work['image']=copy(work['image'],0)
                work['stills']=[copy(rel,j+1) for j,rel in enumerate(work.get('stills',[]))]
            (root/'故事.json').write_text(json.dumps(story,ensure_ascii=False,indent=2),encoding='utf-8')
    except (OSError,ValueError,KeyError) as e:p.error(str(e))
    if a.mode=='stats':return
    cmd=[sys.executable,'-B',BASE/'studio.py',str(a.year),root,'--mode',a.mode,'--theme',str(a.theme),'--out',root/'成品','--port',str(a.port)]
    if a.music:cmd+=['--music',a.music]
    for k in ('no_effects','all','serve'):
        if getattr(a,k):cmd.append('--'+k.replace('_','-'))
    subprocess.run(cmd,check=True)

if __name__=='__main__':main()
