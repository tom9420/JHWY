const fs=require('fs'),path=require('path'),base='http://127.0.0.1:42717/';
const seen=new Set(),pending=[],cache={},out=__dirname+'/local';
fs.mkdirSync(out,{recursive:true});
async function save(url){
 if(!url.startsWith(base))return;
 const key=decodeURIComponent(new URL(url).pathname.slice(1));
 if(!key||seen.has(key)||key.startsWith('visit')||key.startsWith('review'))return;
 seen.add(key);
 const r=await fetch(url);if(!r.ok)throw Error(key);
 const buf=Buffer.from(await r.arrayBuffer()),file='demo/'+key;
 if(/\.(js|css|html)$/.test(key)){
  const dst=out+'/'+key;fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,buf)
 }else{
 cache[key]=[r.headers.get('content-type'),buf.toString('base64')];
 }
}
require('./session.cjs')(async({p,goto,click,check,state})=>{
 p.on('request',r=>pending.push(save(r.url())));
 await p.reload();await p.waitForFunction(()=>window.JianghuActive?.view);
 for(const k of ['lingyue','qz','yz']){
 const page=await (await fetch(base+'visit/'+k)).text();
 fs.writeFileSync(out+'/'+k+'.txt',page);
 await p.goto(base+'visit/'+k);await p.waitForFunction(()=>window.JianghuActive?.view);
 await goto(k,...require('./orders.cjs')().def[k].home);await p.waitForTimeout(800);
 }
 const s=await p.evaluate(()=>JianghuActive.state)
 Object.assign(s.journey,{map:'qz',position:{x:25,y:10},orders:{qz:{rank:1,step:3,seq:5}}})
 await p.evaluate(s=>sessionStorage.setItem('copy:yanyu-jianghu-story-v1',JSON.stringify(s)),s)
 await p.reload();await p.locator('[data-order-pin]').click();await click('开始战斗')
 await p.waitForTimeout(6500);await Promise.all(pending);fs.writeFileSync(out+'/cache.js','window.localCache='+JSON.stringify(cache));console.log(seen.size,Object.keys(cache).length,Object.keys(cache).slice(-18));
})
