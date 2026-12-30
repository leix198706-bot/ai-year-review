// Selected local user threads only. Stream to the parent, never persist a transcript.
const fs=require("node:fs"),path=require("node:path"),zlib=require("node:zlib"),{DatabaseSync}=require("node:sqlite");
if (process.argv[2] !== '--allow-private' || process.stdout.isTTY) throw Error("请通过 full.py 明确授权后运行");
const home=fs.realpathSync(process.env.CODEX_HOME||path.join(require("os").homedir(),".codex"));
const db=new DatabaseSync(path.join(home,"state_5.sqlite"),{readOnly:true});
const rows=db.prepare("SELECT id,rollout_path FROM threads WHERE thread_source IN ('user','voice_chat','chatgpt_handoff','realtime_voice') AND source NOT LIKE '{%'").all();
db.close();
let count=0,skip=0;
async function scan(row){
 let f=row.rollout_path;if(!f)return;if(!fs.existsSync(f))f+='.zst';
 if(!fs.existsSync(f))return;
 f=fs.realpathSync(f);
 if(!['sessions','archived_sessions'].some(dir=>f.startsWith(path.join(home,dir)+path.sep))||!f.match(/rollout-.*\.jsonl(\.zst)?$/))return;
 let stream=fs.createReadStream(f);
 if(f.endsWith('.zst'))stream=stream.pipe(zlib.createZstdDecompress());
 let active=row.id,buf=Buffer.alloc(0),omit=false;count++;
 function emit(b){
  if(!b.length||b.length>98304)return;
  let p=b.subarray(0,320).toString();
  if(!p.includes('session_meta')&&!p.includes('"user"'))return;
  let j;try{j=JSON.parse(b)}catch{skip++;return}
  if(j.type==='session_meta'){active=j.payload?.id;return}
  const m=j.payload;
  if(active!==row.id||j.type!=='response_item'||m?.type!=='message'||m?.role!=='user'||!Array.isArray(m.content))return;
  const text=m.content.filter(c=>c.type==='input_text').map(c=>c.text).join('\n').split('## My request for Codex:').at(-1).trim();
  if(!text||text.length>500||text.startsWith('<')||text.includes('# AGENTS.md')||text.includes('environment_context'))return;
  const ts=Date.parse(j.timestamp);if(!Number.isFinite(ts))return;
  const day=new Date(ts+28800000).toISOString().slice(0,10);
  if(day<process.argv[3]||day>process.argv[4])return;
  process.stdout.write(JSON.stringify({role:'user',timestamp:j.timestamp,text})+'\n');
 }
 for await(const chunk of stream){
  let begin=0,i;
  while((i=chunk.indexOf(10,begin))>=0){
   if(!omit)emit(buf.length?Buffer.concat([buf,chunk.subarray(begin,i)]):chunk.subarray(begin,i));
   buf=Buffer.alloc(0);omit=false;begin=i+1;
  }
  if(!omit&&begin<chunk.length){
   if(buf.length+chunk.length-begin>98304){omit=true;buf=Buffer.alloc(0)}
   else buf=Buffer.concat([buf,chunk.subarray(begin)]);
  }
 }
 if(!omit&&buf.length)emit(buf);
}
(async()=>{for(const r of rows)await scan(r);console.error('读取用户会话',count,'异常行',skip)})().catch(()=>{console.error('本机会话读取失败，请检查索引与 Node 版本');process.exitCode=1});
