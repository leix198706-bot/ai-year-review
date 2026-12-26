"""Optional, private hints only. Never fed directly into a public report."""
import argparse,os,json
from collections import Counter
from datetime import date,datetime
from pathlib import Path
from sources import ZONE,event,dayof

def extract(platform,root,year,end):
    first=None;dirs=Counter();tags=Counter()
    for file in sorted(root.rglob('*.jsonl')):
        if file.is_symlink() or not file.resolve().is_relative_to(root.resolve()):continue
        for line in file.open('rb'):
            if b'"user"' not in line:continue
            try:
                row=json.loads(line)
                if not isinstance(row,dict):continue
                e=event(platform,row)
                if not e or not e[0]:continue
                ts=row['timestamp'];d=dayof(ts)
                if d.year!=year or d>end:continue
                content=row['message']['content'] if platform=='claude' else row['content']
                if isinstance(content,list):
                    content=' '.join(i.get('text','') for i in content if isinstance(i,dict) and i.get('type') in ('input_text','text'))
                if not content or not isinstance(content,str) or content.lstrip().startswith(('<','[','/')):continue
                when=(datetime.fromtimestamp(ts/(1000 if ts>10**11 else 1),ZONE) if isinstance(ts,(int,float)) else datetime.fromisoformat(ts.replace('Z','+00:00')).astimezone(ZONE))
                if not first or first[0]>when:first=(when,content[:90])
                if row.get('cwd'):dirs[Path(row['cwd']).name[:50]]+=1
                for tag in ['设计','视频','动画','文案','网站','小程序','绘本','海报','自动化','数据','开发','调试','学习','知识库','报告','工具','原型','写作']:
                    if tag in content:tags[tag]+=1
            except (TypeError,KeyError,ValueError,AttributeError):continue
    return {'首问候选':[first[0].isoformat(),first[1]] if first else None,'目录线索':dirs.most_common(8),'关键词线索':tags.most_common(6)}
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('year',type=int);p.add_argument('platform',choices=['claude','workbuddy'])
    p.add_argument('out',type=Path);p.add_argument('--dir',type=Path);p.add_argument('--through',type=date.fromisoformat)
    a=p.parse_args()
    root=a.dir or Path(os.environ.get('CLAUDE_CONFIG_DIR' if a.platform=='claude' else 'WORKBUDDY_HOME',Path.home()/('.'+a.platform)))/'projects'
    data=extract(a.platform,root,a.year,a.through or date(a.year,12,31))
    with os.fdopen(os.open(a.out,os.O_CREAT|os.O_EXCL|os.O_WRONLY,0o600),'w',encoding='utf8') as out:
        json.dump(data,out,ensure_ascii=False,indent=2)
