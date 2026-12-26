from pathlib import Path
import json,os,sys,subprocess,tempfile,threading,hashlib
from concurrent.futures import ThreadPoolExecutor
base=Path(__file__).resolve().parent
def stem(n):return f'{n:02d}'
def verify(f,video,short=False):
 streams=json.loads(subprocess.check_output(['ffprobe','-v','error','-of','json','-show_streams',f]))['streams']
 v=streams[0]
 if (v['width'],v['height'],v['codec_name'])!=(1080,1920,'h264' if video else 'png'):raise ValueError('文件尺寸或编码错误')
 if video and (v['avg_frame_rate']!='30/1' or (int(v['nb_frames'])!=240 if short else int(v['nb_frames'])<900) or abs(float(v['duration'])*30-int(v['nb_frames']))>.01):raise ValueError('帧数或时长不符')
 subprocess.run(['ffmpeg','-nostdin','-v','error','-xerror','-i',f,'-f','null','-'],check=True)
 return streams
def excerpt(source,dest,folder):
 # 8 s is a closed GOP boundary. Do not recompress the 240 original frames.
 ff=os.environ.get('FFMPEG','ffmpeg')
 video=folder/'first-240.mp4'
 clip=folder/'cut.mp4'
 subprocess.run([ff,'-v','error','-nostdin','-i',source,'-map','0:v','-frames:v','240','-c:v','copy',video],check=True)
 subprocess.run([ff,'-v','error','-nostdin','-i',video,'-i',source,'-map','0:v','-map','1:a?','-c:v','copy','-c:a','aac','-b:a','192k','-af','atrim=duration=8,afade=t=out:st=7.35:d=0.65','-t','8','-movflags','+faststart',clip],check=True)
 verify(clip,True,True)
 os.replace(clip,dest)
 print('OK',dest,flush=True)

def tail(source,dest,folder,streams):
 # The encoder forces an IDR at this exact chapter offset, including odd durations.
 start=str((int(streams[0]['nb_frames'])-240)//30)
 result=folder/'last-240.mp4'
 subprocess.run([os.environ.get('FFMPEG','ffmpeg'),'-v','error','-nostdin','-ss',start,'-i',source,'-map','0:v','-map','0:a?','-c:v','copy','-af','atrim=duration=8,afade=t=in:d=0.1','-c:a','aac','-b:a','192k','-t','8','-movflags','+faststart',result],check=True)
 info=verify(result,True,True)
 if len(info)!=len(streams):raise ValueError('片尾缺少音轨')
 os.replace(result,dest)
 print('OK',dest,flush=True)

def render(root,n,mode='full'):
 if not (1<=n<=10 and mode in ['full','poster','video','intro','outro']):raise ValueError('未知的风格或类型')
 track=root/('sound-'+stem(n)+'.m4a')
 if not track.is_file():track=root/'配乐.m4a'
 short=root/('intro-'+stem(n)+'.mp4')
 with tempfile.TemporaryDirectory(prefix='.export-',dir=root.parent) as d:
  d=Path(d)
  cmd=['node',base/'motion.cjs',root/'index.html',d,mode,track if track.exists() else '',str(n)]
  subprocess.run(cmd,check=True)
  if mode in ('intro','outro'):
   item=d/'Codex-Review.mp4'
   streams=verify(item,True,True)
   if track.is_file() and not any(v['codec_type']=='audio' for v in streams):raise ValueError('短片缺少音轨')
   os.replace(item,root/(mode+'-'+stem(n)+'.mp4'))
   return
  for kind,name,ext in [('poster','Codex-Poster.png','png'),('video','Codex-Review.mp4','mp4')]:
   if mode not in ('full',kind):continue
   src=d/name
   s=verify(src,kind=='video')
   if kind=='video' and track.exists() and not any(x['codec_type']=='audio' for x in s):raise ValueError('缺配乐轨')
   dst=root/(stem(n)+'.'+ext)
   os.replace(src,dst)
   print('OK',dst,flush=True)
   if kind=='video' and mode=='full':
    excerpt(dst,short,d)
    tail(dst,root/('outro-'+stem(n)+'.mp4'),d,s)

def serve(root,port=0,launch=True):
 """Allow only known public outputs. A POST can render a missing movie with the bundled local renderer."""
 import http.server,re,urllib.parse,webbrowser,functools
 root=Path(root).resolve()
 tasks={};lock=threading.Lock();queue=ThreadPoolExecutor(1)
 def job(n):
  try:render(root,int(n[-2:]),n.split('-')[0] if '-' in n else 'video')
  except Exception:
   import traceback
   traceback.print_exc()
   with lock:tasks[n]='error'
  else:
   with lock:tasks[n]='ready'
 def state(n):return 'ready' if (root/(n+'.mp4')).is_file() else tasks.get(n,'missing')
 class Handler(http.server.BaseHTTPRequestHandler):
  def log_message(self,*args):pass
  def valid(self):
   return self.headers.get('Host')==f'127.0.0.1:{self.server.server_port}'
  def info(self,n):
   data=json.dumps({'state':state(n)}).encode()
   self.send_response(200);self.send_header('Content-Type','application/json');self.send_header('Cache-Control','no-store');self.send_header('Content-Length',str(len(data)));self.end_headers()
   if self.command!='HEAD':self.wfile.write(data)
  def do_POST(self):
   m=re.fullmatch('/render/((?:(?:intro|outro)-)?(?:0[1-9]|10))',self.path)
   if not m or not self.valid() or self.headers.get('X-Review')!='render' or self.headers.get('Origin')!='http://'+self.headers.get('Host',''):return self.send_error(403)
   n=m[1]
   with lock:
    if state(n) in ('missing','error'):
     tasks[n]='running';queue.submit(job,n)
   self.info(n)
  def do_HEAD(self):self.do_GET()
  def do_GET(self):
   if not self.valid():return self.send_error(403)
   name=urllib.parse.unquote(urllib.parse.urlsplit(self.path).path)
   m=re.fullmatch('/status/((?:(?:intro|outro)-)?(?:0[1-9]|10))',name)
   if m:return self.info(m[1])
   if name=='/':name='/index.html'
   if not re.fullmatch('/(index[.]html|配乐[.]m4a|sound-(?:0[1-9]|10)[.]m4a|(?:intro|outro)-(?:0[1-9]|10)[.]mp4|(?:0[1-9]|10)[.](?:mp4|png))',name):return self.send_error(404)
   f=root/name[1:]
   if not f.is_file() or f.is_symlink():return self.send_error(404)
   length=f.stat().st_size
   m=re.fullmatch(r'bytes=(\d+)-(\d*)',self.headers.get('Range',''))
   start=int(m[1]) if m else 0;end=min(length-1,int(m[2])) if m and m[2] else length-1
   if start>end:return self.send_error(416)
   self.send_response(206 if m else 200)
   if m:self.send_header('Content-Range',f'bytes {start}-{end}/{length}')
   self.send_header('Accept-Ranges','bytes')
   self.send_header('Content-Length',str(end-start+1))
   self.send_header('Content-Type',{'.html':'text/html; charset=utf-8','.mp4':'video/mp4','.m4a':'audio/mp4','.png':'image/png'}[f.suffix])
   self.send_header('Cache-Control','no-store')
   self.send_header('X-Content-Type-Options','nosniff')
   self.end_headers()
   if self.command=='HEAD':return
   with f.open('rb') as fp:
    fp.seek(start);remaining=end-start+1
    try:
     while remaining:
      part=fp.read(min(262144,remaining))
      if not part:break
      self.wfile.write(part);remaining-=len(part)
    except (BrokenPipeError,ConnectionResetError):pass
 with http.server.ThreadingHTTPServer(('127.0.0.1',port),Handler) as srv:
  loc=f'http://127.0.0.1:{srv.server_port}/'
  print(loc,flush=True)
  if launch:webbrowser.open(loc)
  srv.serve_forever()

if __name__=='__main__':
 import argparse
 p=argparse.ArgumentParser()
 p.add_argument('folder',type=Path);p.add_argument('--port',type=int,default=0);p.add_argument('--quiet',action='store_true')
 args=p.parse_args()
 os.environ['PATH']=os.pathsep.join([str(Path.home()/'.local/bin'),'/usr/local/bin','/opt/homebrew/bin',os.environ.get('PATH','')])
 if not (args.folder/'index.html').is_file():p.error('请选择工作室成品目录')
 serve(args.folder,args.port,not args.quiet)
