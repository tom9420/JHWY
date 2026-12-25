const fs=require('fs');process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8')
const extra={}
for(const folder of ['assets/jianghu/man/','assets/jianghu/effects/','battle-lab/assets/effects/'])for(const f of fs.readdirSync('../../demo/'+folder)){
 if(!/\.(atlas|json)$/.test(f)&&!folder.endsWith('/man/'))continue;
 const key=folder+f;extra[key]=[f.endsWith('.json')?'application/json':f.endsWith('.png')?'image/png':'text/plain',fs.readFileSync('../../demo/'+key).toString('base64')]
}
fs.writeFileSync('local/actors.js','Object.assign(window.localCache,'+JSON.stringify(extra)+')')
function local(){
 const loaded=new Map();
 window.localImport=src=>{
  if(!loaded.has(src))loaded.set(src,new Promise((resolve,reject)=>{
   const tag=document.createElement('script');tag.src='../work/orders/local/'+src.replace(/^\.\//,'');tag.onload=resolve;tag.onerror=()=>reject(Error(src));document.head.append(tag)
  }))
  return loaded.get(src)
 }
 const root=new URL('.',document.baseURI)
 const key=q=>decodeURIComponent(new URL(typeof q==='string'?q:q.url||q,root).pathname.replace(root.pathname,'').replace(/^\//,''))
 const fallback=window.fetch.bind(window)
 window.fetch=async(q,opt)=>{
  const row=localCache[key(q)]
  if(!row){console.warn('未缓存',key(q));return fallback(q,opt)}
  return new Response(Uint8Array.from(atob(row[1]),c=>c.charCodeAt(0)),{headers:{'Content-Type':row[0]}})
 }
 const proto=HTMLImageElement.prototype,prop=Object.getOwnPropertyDescriptor(proto,'src')
 Object.defineProperty(proto,'src',{...prop,set(q){
 const row=localCache[key(q)]
 prop.set.call(this,row?'data:'+row[0]+';base64,'+row[1]:String(q).replace(/^\/assets\//,'assets/'))
 }})
}
for(const f of fs.readdirSync('local',{recursive:true}).filter(f=>f.endsWith('.js')&&f!=='cache.js')){
 const file='local/'+f,src=read(file)
 if(src.includes('import('))fs.writeFileSync(file,src.replaceAll('import(','window.localImport('))
}
const html=read('local/jianghu.html').replace('<head>','<head><base href="../../demo/">').replaceAll('<script src="','<script src="../work/orders/local/').replace('<main','<script src="../work/orders/local/cache.js"></script><script src="../work/orders/local/actors.js"></script><script>('+local+')()</script><main')
const js=read('local/jianghu.js').replace("new URLSearchParams(location.search).get('playtest')","'copy'")
fs.writeFileSync('local/jianghu.js',js)
for(const k of ['lingyue','yz','qz']){
 const seed=read('local/'+k+'.txt').split('<script>')[1].split(';location.replace')[0]
 fs.writeFileSync('Play-'+k+'.html',html.replace('<main',()=>'<script>(()=>{const fresh=!sessionStorage.getItem("copy:yanyu-jianghu-story-v1");'+seed+';if(fresh){const s=JSON.parse(sessionStorage.getItem(k));s.villageClock.epoch=Date.now();sessionStorage.setItem(k,JSON.stringify(s))}})()</script><main'))
}
fs.writeFileSync('Play.html',read('review.html').replaceAll('/review/','').replace("'/visit/'+id","'Play-'+id+'.html'"))
