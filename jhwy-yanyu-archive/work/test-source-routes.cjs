const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const fs=require("fs"),{geometry}=require("../demo/jianghu-map-core.js"),base="http://127.0.0.1:42714/",dir="work/source-runs/",get=async u=>(await fetch(base+u)).json();
(async()=>{
const w=(await get('assets/jianghu/maps.json')).maps,s=await get('assets/jianghu/services.json'),it=await get('assets/jianghu/interactions.json');
fs.mkdirSync(dir,{recursive:true});const subset=['ly','lxz','nyz','nyz_dilao','nyz_hole2_1','nyz_hole_1','nyz_hole_2'],results={};const b=await chromium.launch({channel:"msedge",args:["--renderer-process-limit=1"]});
try{for(const [k,v] of Object.entries(w)){
if(subset.length&&!subset.includes(k))continue;const m=await get("assets/jianghu/"+v.path),g=geometry(m.width,m.height),l=Object.fromEntries(m.layers.map(a=>[a.name,a.data])),a=l.move;
const targets=[...v.npcs,...v.exits,...s.shops,...s.gathering,...it.containers].filter(o=>!o.map||o.map===k);
const cells=a.map((n,i)=>({x:i%m.width,y:Math.floor(i/m.width)})).filter(c=>g.isWalkable(a,c));
const avoid=c=>(k==="jxz"&&c.y<14)||targets.some(t=>Math.abs(t.x-c.x)+Math.abs(t.y-c.y)<2);
cells.sort((p,q)=>Number(!!l.road?.[q.y*m.width+q.x])-Number(!!l.road?.[p.y*m.width+p.x])||Math.abs(p.x-m.width/2)+Math.abs(p.y-m.height/2)-Math.abs(q.x-m.width/2)-Math.abs(q.y-m.height/2));
let start,end;
for(const c of cells){if(avoid(c))continue;let d={x:c.x+1,y:c.y};if(!avoid(d)&&g.pathfind(a,c,d)?.length===1){start=c;end=d;break}}
if(!end) outer:for(const c of cells)for(const d of cells){if(Math.abs(c.x-d.x)+Math.abs(c.y-d.y)===1&&g.pathfind(a,c,d)?.length===1){start=c;end=d;break outer}}
if(k==='lxz'){start={x:9,y:29};end={x:1,y:20}}
if(k==='ly'){start={x:15,y:22};end={x:15,y:21}}
let r=results[k]={start,end,unreachable:targets.filter(o=>!g.pathfind(a,start||cells[0],o)).map(o=>[o.name||o.target,o.x,o.y]),cells:cells.length,water:cells.filter(c=>l.land1?.[c.y*m.width+c.x]===518).length};
if(!end)continue;
const p=await b.newPage({viewport:{width:706,height:405}});p.setDefaultTimeout(35000);
const wait=()=>p.waitForFunction(()=>window.JianghuActive?.view);
try{
await p.goto(base+'visit');await wait();
await p.evaluate(({k,start})=>{let s=structuredClone(JianghuActive.state);Object.assign(s.journey,{map:k,position:start});sessionStorage.setItem("copy:yanyu-jianghu-story-v1",JSON.stringify(s))},{k,start});await p.reload();await wait();
const check=async pt=>p.waitForFunction(({k,pt})=>{const j=JianghuActive.state.journey;return j.map===k&&j.position.x===pt.x&&j.position.y===pt.y},{k,pt});
await check(start);r.loaded=true;await p.evaluate(d=>{JianghuActive.view.go(d)},end);await check(end);r.moved=true;await p.waitForTimeout(300);await p.reload();await wait();await check(end);r.restored=true;
if(k==='ly'||k==='lxz'){
 const next=k==='ly'?{x:31,y:32}:start;
 await p.evaluate(d=>{JianghuActive.view.go(d)},next);await check(next);r.second=true;
}
await p.screenshot({path:dir+"run-"+k+".png"});
}catch(e){console.log(k,await p.evaluate(()=>[window.JianghuActive?.state.journey.position,document.body.innerText.slice(-150)]));r.error=e.message.slice(0,140)}finally{await p.close()}
console.log(k,r.error||r.restored);if(r.error||!r.restored)process.exitCode=1;fs.writeFileSync(dir+(subset.length?'retry-'+subset.join('-'):'results')+".json" ,JSON.stringify(results,null,2))
}}finally{await b.close()}})()
