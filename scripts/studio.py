"""Compile one interactive edition with all ten styles. Keep input files outside the edition."""
from pathlib import Path
import shlex,sys,json,subprocess,os,tempfile,argparse,datetime,shutil
base=Path(__file__).resolve().parent
assets=base.parent/'assets'
def compile_page(year,project,out,theme=2,available=(),track=None,effects=True):
 st=project/'故事.json'
 with tempfile.TemporaryDirectory() as td:
  f=Path(td)/'public.json'
  cmd=[sys.executable,base/'render.py',str(year),project/'统计',f,'--data']
  if st.exists():cmd.extend(['--story',st])
  subprocess.run(cmd,check=True)
  data=json.loads(f.read_text())
 if track:
  if not track.is_file():raise ValueError('找不到配乐')
  if not (out/'配乐.m4a').exists():
   subprocess.run(['ffmpeg','-v','error','-nostdin','-i',track,'-vn','-map','0:a:0','-map_metadata','-1','-c:a','aac','-b:a','192k',out/'配乐.m4a'],check=True)
 if track and effects:
  from effects import soundtracks
  chapters=7+len(data['works'])+bool(data.get('milestones'))+bool(data.get('feature'))
  soundtracks(out,out/'配乐.m4a',5*chapters)
 data.update(endings=[],openings=[],foley=bool(track and effects),theme=theme-1,available=list(available),music=bool(track),posters=[])
 code='const report='+json.dumps(data,ensure_ascii=False).replace('<','\\u003c')+';\n'
 for asset in ['themes.js','mechanics.js','feature.js','data.js','platforms.js','editions.js','openings.js','endings.js','director.js']:
  js=(assets/asset).read_text(encoding='utf-8')
  if not data['total'] and asset in ('openings.js','editions.js','feature.js','themes.js'):
   for old,new in [('用 量 清 单','活 跃 日 历'),('年度用量','活跃天数'),('用量估算','日期去重'),('月用量','月活跃日'),('总用量','总活跃日'),('用量','活跃日'),(' Token',' 天'),("'Token'","'天'"),(' TOKEN',' 天'),("'TOKEN'","'天'"),('换来了什么？','做了些什么？')]:
    js=js.replace(old,new)
  code+=js+'\n'
 html=(assets/'studio.html').read_text().replace('/*CORE*/',code)
 (out/'index.html').write_text(html)
def shortcut(dest):
 if sys.platform!='darwin':return
 start=dest/'打开工作室.command'
 start.write_text("""#!/bin/zsh
set -eu
cd "$(dirname "$0")"
export PATH="$HOME/.local/bin:/usr/local/bin:/opt/homebrew/bin:$PATH"
python3 -B "{entry}" "$PWD"
""".replace('"{entry}"',shlex.quote(str(base/'publish.py'))))
 start.chmod(0o700)
def index_media(dest):
 import re
 page=dest/'index.html'
 files=[f'{j:02d}' for j in range(1,11) if (dest/f'{j:02d}.mp4').exists()]
 result=re.sub(r'"available": \[\]',lambda m:'"available": '+json.dumps(files),page.read_text(),count=1)
 posters=[f'{j:02d}' for j in range(1,11) if (dest/f'{j:02d}.png').exists()]
 result=result.replace('"posters": []','"posters": '+json.dumps(posters),1)
 openings=[f'{j:02d}' for j in range(1,11) if (dest/f'intro-{j:02d}.mp4').exists()]
 result=result.replace('"openings": []','"openings": '+json.dumps(openings),1)
 endings=[f'{j:02d}' for j in range(1,11) if (dest/f'outro-{j:02d}.mp4').exists()]
 result=result.replace('"endings": []','"endings": '+json.dumps(endings),1)
 page.write_text(result)
if __name__=='__main__':
 p=argparse.ArgumentParser()
 p.add_argument('year',type=int);p.add_argument('project',type=Path)
 p.add_argument('--theme',type=int,default=2,choices=range(1,11))
 p.add_argument('--all',action='store_true');p.add_argument('--music',type=Path)
 p.add_argument('--out',type=Path);p.add_argument('--mode',choices=['full','html','poster','video','intro','outro'],default='full')
 p.add_argument('--serve',action='store_true');p.add_argument('--port',type=int,default=0)
 p.add_argument('--no-effects',action='store_true')
 args=p.parse_args()
 os.environ['PATH']=os.pathsep.join([str(Path.home()/'.local/bin'),'/usr/local/bin','/opt/homebrew/bin',os.environ.get('PATH','')])
 root=args.project.resolve()
 dest=(args.out or root/('十款年报-'+datetime.datetime.now().strftime('%Y%m%d-%H%M%S'))).resolve()
 dest.mkdir(parents=True,exist_ok=False)
 compile_page(args.year,root,dest,args.theme,[],args.music,not args.no_effects)
 if args.mode!='html':
  from publish import render
  for n in (range(1,11) if args.all else [args.theme]):render(dest,n,args.mode)
 index_media(dest)
 shortcut(dest)
 print(dest/'index.html',flush=True)
 if args.serve:
  from publish import serve
  serve(dest,args.port)
