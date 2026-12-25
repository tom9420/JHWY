const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const fs=require('node:fs'),path=require('node:path');
const dir=__dirname;
(async()=>{
 const k=process.argv[2],meta=k==='lingyue'?require('./points.json'):{key:k,npcs:[],trails:[],exits:[]};
 const before=process.argv[3]==='before',source=require('./original.json');
 const current=require('./'+k+'.cjs')(structuredClone(source),meta);
 const m=before?source:current;
 const data={};
 for(const t of m.sets){
 let f=path.resolve('demo/assets/jianghu/'+k,t.image);
 if(!fs.existsSync(f))f=path.resolve('work/fragment-local',path.basename(f));
 if(t.name==='tai2')f='work/tai-scenery.png';if(!fs.existsSync(f))f=path.resolve(dir,'art',t.name+'.png');if(!fs.existsSync(f))throw Error(f);
 data[t.name]='data:image/png;base64,'+fs.readFileSync(f).toString('base64')
 }
 if(process.argv[3]==='export'){
 const used=new Set(m.layers.flatMap(l=>l.visible?l.data:[]).filter(Boolean).map(g=>m.sets.findLast(t=>t.first<=(g&0x1fffffff)).name));
 for(const k in data)if(!used.has(k))delete data[k];
 const html=fs.readFileSync(dir+'/../hua-review/view.html','utf8').replaceAll('华山',meta.name).replace(/const places=.+?;/,'const places='+JSON.stringify(meta.stops)+';').replace('cur={x:32,y:19}','cur={x:'+meta.stops[0][1]+',y:'+meta.stops[0][2]+'}').replace('cam={x:g.origin+96,y:1320};scale=Math.min(W/5600,H/3150)','cam={x:r.scene.width/2,y:r.scene.height/2};scale=Math.min(W/r.scene.width,(H-110)/r.scene.height)').replace('drawLayer(front);ctx.restore();','drawLayer(front);ctx.save();ctx.globalAlpha=.8;ctx.translate(focus.x,focus.y);ctx.scale(facing,1);ctx.drawImage(hero[f+(route.length?12:0)],-48,-98);ctx.restore();ctx.restore();').replace('/*CORE*/',()=>fs.readFileSync('demo/jianghu-map-core.js','utf8')).replace('/*PAYLOAD*/',()=>JSON.stringify({map:m,data,frames:require('../hua-review/hero.json')}).replaceAll('<','\\u003c'));
 fs.writeFileSync(dir+'/'+k+'.html',html);
 }
 const b=await chromium.launch({channel:'chrome'});
 try{
 const p=await b.newPage();await p.addScriptTag({path:'demo/jianghu-map-core.js'});
 const result=await p.evaluate(async({m,data,views})=>{
 const images={};for(const [k,url]of Object.entries(data)){const im=new Image();im.src=url;await im.decode();if(k==='tai2'){let c=document.createElement('canvas');c.width=212;c.height=201;c.getContext('2d').drawImage(im,0,602,627,651,0,0,212,201);images[k]=c}else images[k]=im}
 const g=JianghuMapCore.geometry(m.width,m.height),r=g.createRenderer({data:m,images,revealed:new Set(Array.from({length:m.width*m.height},(_,i)=>i)),showObject:o=>true});
 r.refresh();const sc=r.scene;r.drawObjects(sc.getContext('2d'),r.foreground,o=>o);
 const out={};
 function snap(key,x,y,w,h,width){
 const c=document.createElement('canvas');c.width=width;c.height=Math.round(h*width/w);
 const ctx=c.getContext('2d');ctx.fillStyle='#141e1c';ctx.fillRect(0,0,c.width,c.height);ctx.imageSmoothingQuality='high';ctx.drawImage(sc,x,y,w,h,0,0,c.width,c.height);out[key]=c.toDataURL('image/jpeg',.96).split(',')[1]}
 snap('full',0,0,sc.width,sc.height,3000);snap('web',0,0,sc.width,sc.height,1250);
 for(const [key,x,y,w] of views){
 const q=g.project(x,y);snap(key,q.x-w/2,q.y-w*.32,w,w*.58,1000)}
 return out
 },{m,data,views:meta.views});
 for(const [key,v]of Object.entries(result))fs.writeFileSync(dir+'/'+(before?'before':process.argv[2])+'-'+key+'.jpg',Buffer.from(v,'base64'))
 }finally{await b.close()}
})()

