"""Offline environment check. Prints no message text, user names, or file paths."""
import os,json,sys,shutil,subprocess
from pathlib import Path
os.environ['PATH']=os.pathsep.join([str(Path.home()/'.local/bin'),'/usr/local/bin','/opt/homebrew/bin',os.environ.get('PATH','')])
def probe():
    tools=dict(python=sys.version_info>=(3,9),ffmpeg=bool(shutil.which('ffmpeg')),ffprobe=bool(shutil.which('ffprobe')))
    js="""const os=require('os'),path=require('path');
let ok=false;
for(const k of ['playwright-core','playwright',path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core')])try{ok=!!require(k).chromium;if(ok)break}catch{}
console.log(JSON.stringify({node:process.versions.node,playwright:ok}))"""
    if shutil.which('node'):
        tools.update(json.loads(subprocess.check_output(['node','-e',js],text=True)))
    else:tools['node']=False
    tools['chrome']=bool(shutil.which('google-chrome') or shutil.which('chrome') or any(Path(x).is_file() for x in [
        os.getenv('CHROME_PATH',''),'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',str(Path(os.environ.get('PROGRAMFILES',''))/'Google/Chrome/Application/chrome.exe')]))
    for platform,variable in [('codex','CODEX_HOME'),('claude','CLAUDE_CONFIG_DIR'),('workbuddy','WORKBUDDY_HOME')]:
        d=Path(os.environ.get(variable,Path.home()/('.'+platform)))
        tools[platform]=any((d/k).is_dir() for k in (['sessions','archived_sessions'] if platform=='codex' else ['projects']))
    return tools
if __name__=='__main__':print(json.dumps(probe(),ensure_ascii=False,indent=2))
