const {chromium}=require('D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'msedge'});try{
const p=await b.newPage({viewport:{width:699,height:401}}),errors=[];
p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
await p.goto('http://127.0.0.1:42620/jianghu.html');await p.waitForFunction(()=>window.JianghuActive);
const maps=(await (await p.request.get('http://127.0.0.1:42620/assets/jianghu/maps.json')).json()).maps;
const base=await p.evaluate(()=>JianghuActive.state.journey.node);
for(const key of Object.keys(maps).slice(7)){
 await p.evaluate(async key=>{let a=document.querySelector('body>select');a.value=key;await a.onchange()},key);
 await p.waitForTimeout(300);const current=await p.evaluate(()=>JianghuActive.state.journey);
 assert.equal(current.map,key);assert.equal(current.node,base);
 await p.screenshot({path:'work/preview-'+key+'.png'});
 {
 await p.reload();await p.waitForFunction(k=>window.JianghuActive?.state.journey.map===k,key);const j=await p.evaluate(()=>JianghuActive.state.journey);assert.deepEqual(j.position,current.position);assert.equal(j.node,base);console.log(key,current.position,errors.length);
 }
}
for(const [key,x,y] of [['taz',30,35],['taz',25,15],['gs',11,19],['gs',24,33],['gs',23,30],['swz',21,1],['hz',35,10]]){
 await p.evaluate(async({key,x,y})=>{await JianghuActive.changeMap(key,{x,y})},{key,x,y});await p.waitForTimeout(500);
 console.log('point',key,x,y,await p.locator('.wy-actions').innerText());
}
console.log('errors',errors.slice(0,10));assert.equal(errors.length,0);
}finally{await b.close()}})()
