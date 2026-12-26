const fs=require('node:fs'),zlib=require('node:zlib'),path=require('node:path'),{DatabaseSync}=require('node:sqlite');
const home=process.env.CODEX_HOME||path.join(require('os').homedir(),'.codex'),out=process.env.TMPYR;
if(!out)throw Error('Set TMPYR to a fresh private temporary directory');
const dbfile=path.join(home,'state_5.sqlite');
let rows=[];
if(fs.existsSync(dbfile)){
 const sql=new DatabaseSync(dbfile,{readOnly:true});
 const fields=sql.prepare('pragma table_info(threads)').all().map(r=>r.name);
 if(fields.includes('id')) rows=sql.prepare('select '+['id','thread_source','source','cwd'].filter(k=>fields.includes(k)).join(',')+' from threads').all();
 sql.close();
}
let db=Object.fromEntries(rows.map(r=>[r.id,[0,r.thread_source|| (r.source?.startsWith('{')?'subagent':'unknown'),0,path.basename(r.cwd||''),0]]));
fs.writeFileSync(out+'/index.json',JSON.stringify(db));
const paths=['sessions','archived_sessions'].filter(d=>fs.existsSync(path.join(home,d))).flatMap(d=>fs.readdirSync(path.join(home,d),{recursive:true}).filter(f=>/rollout-.*\.jsonl(\.zst)?$/.test(f)).map(f=>path.join(home,d,f))).sort();
let done=0;
if(!paths.length) throw Error('没有可用的 Codex 本地会话文件');
async function scan(file){
 const id=path.basename(file).split('.jsonl')[0].slice(-36),dest=out+'/'+id+'.json';
 if(fs.existsSync(dest))return;
 let s=fs.createReadStream(file,{highWaterMark:524288});
 if(file.endsWith('.zst')){const raw=s;s=zlib.createZstdDecompress({chunkSize:524288}); raw.on('error',err=>s.destroy(err)); raw.pipe(s)}
 let tail=Buffer.alloc(0),skip=false,events=[],meta=[],errors=0,active=id;
 const parse=b=>{
   if(!b.length||b[0]!==123)return;
   const h=b.subarray(0,205).toString('utf8');
   if(!/"type"\s*:\s*"(token_count|session_meta)"/.test(h))return;
   try{const j=JSON.parse(b),p=j.payload;
    if(j.type==='session_meta'){active=p.id;meta.push([p.id,p.timestamp,p.forked_from_id||null,typeof p.source==='string'?p.source:'sub',path.basename(p.cwd||'')]);return}
    if(j.type!=='event_msg'||p.type!=='token_count'||!p.info?.total_token_usage)return;
    const t=p.info.total_token_usage,l=p.info.last_token_usage;
    events.push([j.timestamp,t.total_tokens,t.input_tokens,t.cached_input_tokens||0,t.output_tokens,t.reasoning_output_tokens||0,l?.total_tokens||0,l?.cached_input_tokens||0,l?.output_tokens||0,l?.reasoning_output_tokens||0,l?.input_tokens||0,active]);
   }catch{errors++}
 };
 for await(const b of s){let start=0,end;
   while((end=b.indexOf(10,start))>=0){
     if(!skip)parse(tail.length?Buffer.concat([tail,b.subarray(start,end)]):b.subarray(start,end));
     skip=false;tail=Buffer.alloc(0);start=end+1
   }
   if(!skip&&start<b.length){let last=b.subarray(start);tail=tail.length?Buffer.concat([tail,last]):last;
   if(tail.length>280&&!/(token_count|session_meta)/.test(tail.subarray(0,205).toString())){skip=true;tail=Buffer.alloc(0)}}
 }
 if(tail.length)parse(tail);
 fs.writeFileSync(dest,JSON.stringify({meta,errors,events}));
 if(++done%150===0)console.log('scanned',done);
}
console.log('files',paths.length,'index',rows.length);
async function worker(){while(paths.length){let p=paths.shift();try{await scan(p)}catch(e){console.error(path.basename(p),e.message);process.exitCode=1}}}
Promise.all(Array.from({length:4},worker)).then(()=>console.log('completed',done, 'files'))
