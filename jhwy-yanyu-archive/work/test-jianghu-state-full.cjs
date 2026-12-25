'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),J=require('../demo/jianghu-state'),C=require('../demo/wangyou-character'),Life=require('../demo/wangyou-village-life');
const data=JSON.parse(fs.readFileSync('demo/jianghu-story-data.json','utf8'));data.experience=JSON.parse(fs.readFileSync('demo/assets/jianghu/levels.json','utf8'));
function base(){const b={version:1,step:29,name:'测试',gold:10000,yueli:0,bag:{letter:1,'3011':20,'3709':3},weapon:'sword',equipment:{weapon:'ironSword'},partner:'苏念雪',deployed:true,claimed:{},companions:{'苏念雪':{name:'苏念雪'}}};C.ensure(b);return b;}
function mini(nodes){return {entry:nodes[0].id,nodes};}
let assertions=0;function check(f){f();assertions++;}
check(()=>{const b=base(),copy=structuredClone(b),s=J.create(b,data);assert.equal(s.journey.node,'1201010');assert.equal(s.bag['2107'],1);assert.equal(s.bag.letter,undefined);assert.deepEqual(b,copy);assert.equal(s.journey.legacyExpMigrated.amount,575);assert.equal(s.cultivation.level,8);assert.equal(s.cultivation.free,21);assert.equal(s.companions['苏念雪'].cultivation.level,9);assert.equal(s.companions['苏念雪'].cultivation.free,24);const before=JSON.stringify(s);J.migrateLegacyExp(s,data);assert.equal(JSON.stringify(s),before);});
check(()=>{const b=base();b.cultivation.level=7;b.cultivation.exp=10;const s=J.create(b,data);assert.equal(s.cultivation.exp,10);assert.equal(s.journey.legacyExpMigrated,undefined);});
check(()=>{const s=J.create(base(),data),before=structuredClone(s);assert.throws(()=>J.apply(s,{items:{'2107':-2},gold:40}));assert.deepEqual(s,before);assert.throws(()=>J.apply(s,{items:{'2107':-1},gold:-999999}));assert.deepEqual(s,before);J.apply(s,{items:{'2107':-1,'2118':1}});assert.equal(s.bag['2107'],0);assert.equal(s.bag['2118'],1);});
check(()=>{const s=J.create(base(),data);J.apply(s,{party:[10014],skills:[{id:22010,level:1}],clockHour:23,gongli:-5,position:{map:'ly',x:31,y:32}});assert.equal(s.partner,'苏念雪');assert.deepEqual(s.journey.party,[10014]);assert.ok(s.companions['田鹏']);assert.notEqual(s.formationState.slots['苏念雪'],s.formationState.slots['田鹏']);assert.ok(s.cultivation.kungfu.nei.some(x=>x.ID===22010));assert.equal(J.unmet(s,{skill:'inner'}),null);assert.equal(J.unmet(s,{party:[10014],sex:1,weapon:true}),null);assert.ok(J.unmet(s,{night:false}));assert.equal(s.cultivation.condition,95);assert.deepEqual(s.journey.position,{x:31,y:32});J.apply(s,{randomItems:[{id:6006,min:1,max:2}]},Date.now(),()=>0);assert.equal(s.bag['6006'],1);});
check(()=>{const d=mini([{id:'a',auto:true,lines:[],next:'b'},{id:'b',auto:true,kind:'wait',waitMs:600000,lines:[],next:'c'},{id:'c',kind:'complete'}]),s=J.create(base(),d);assert.ok(J.begin(s,d,'a',100).ok);assert.ok(J.complete(s,d,null,100).ok);assert.equal(s.journey.waits.b,100);assert.ok(J.begin(s,d,'b',600099).ok);assert.equal(J.complete(s,d,null,600099).ok,false);assert.ok(J.complete(s,d,null,600100).ok);});
check(()=>{const d=mini([{id:'loop',auto:true,lines:[],rewards:{items:{'6006':1}},next:'loop'}]),s=J.create(base(),d);for(let i=0;i<3;i++){assert.ok(J.begin(s,d,'loop').ok);assert.ok(J.complete(s,d).ok);}assert.equal(s.bag['6006'],1);d.nodes[0].repeatableRewards=true;J.begin(s,d,'loop');J.complete(s,d);assert.equal(s.bag['6006'],2);});
check(()=>{const d=mini([{id:'fight',kind:'battle',auto:true,lossNext:'retry',next:'win',rewards:{gold:50}},{id:'retry'},{id:'win'}]),s=J.create(base(),d);J.startBattle(s,d);assert.ok(J.battleResult(s,d,false).ok);assert.equal(s.journey.node,'retry');assert.equal(s.gold,10000);assert.equal(J.battleResult(s,d,true).ok,false);});
check(()=>{const d=mini([{id:'choice',auto:true,kind:'choice',lines:[],timeoutMs:10000,timeoutNext:'late',choices:[{label:'救人',next:'saved'}]},{id:'late'},{id:'saved'}]),s=J.create(base(),d);s.journey.activeNode=null;J.begin(s,d,'choice',100);assert.equal(J.timeout(s,d,10099).ok,false);assert.ok(J.complete(s,d,0,10100).timedOut);assert.equal(s.journey.node,'late');});
const D=new Map(data.nodes.map(n=>[n.id,n])),distance=new Map([['complete',0]]),edges=n=>[n.next,n.fallback,n.lossNext,...(n.choices||[]).map(c=>c.next),...(n.branches||[]).map(c=>c.next)].filter(Boolean);
for(let change=true;change;){change=false;for(const n of data.nodes)if(!distance.has(n.id)){const ds=edges(n).filter(id=>distance.has(id)).map(id=>distance.get(id));if(ds.length){distance.set(n.id,Math.min(...ds)+1);change=true;}}}
check(()=>{const b=base(),copy=structuredClone(b),s=J.create(b,data);let now=Date.now(),count=0,battles=0,waits=0;const route=[];
while(count++<1500){const n=J.current(s,data,now);assert.ok(n,'current node exists');route.push(n.id);if(n.id==='complete')break;
if(n.manual||(!n.auto&&n.map)){s.journey.map=n.map;s.journey.position={x:n.x,y:n.y};if(n.requirements?.night!=null)J.apply(s,{clockHour:n.requirements.night?23:12},now);}
if(n.kind==='condition'){s.journey.node=n.branches.find(b=>!J.unmet(s,b.requirements,now))?.next??n.fallback;s.journey.dialogue=null;continue;}
if(n.kind==='battle'){assert.ok(J.startBattle(s,data,now).ok,n.id);assert.ok(J.battleResult(s,data,true,now).ok,n.id);battles++;continue;}
for(const [id,qty] of Object.entries(n.requirements?.items||{})){
 const item=Number(id);if(![2110,3727,3701,3728].includes(item)||s.bag[id]>=qty)continue;
 const scope={window:{},SharedGathering:require('../demo/shared-gathering')};
 require('node:vm').runInNewContext(fs.readFileSync('demo/jianghu-services.js','utf8'),scope);
 const services=require('../demo/assets/jianghu/services.json'),items=require('../demo/assets/jianghu/items.json');
 const shop=Object.values(services.shops).find(x=>x.map==='ly'&&x.name===(item===2110?'洛阳书肆':'洛阳福寿店')&&x.goods.some(g=>g.item===item));
 const api=scope.window.JianghuServices.create({state:s,data:services,items:items.items||items,commit:fn=>fn(),refresh(){},unmet:J.unmet,now:()=>now});
 const paid=api.buy(shop,item,qty-(s.bag[id]||0));assert.ok(paid.ok,paid.message);
}
// Boundary fixture only. The route test does not execute optional side quests.
if(n.id==='1601070'&&!(s.repute>=100)){
 assert.match(J.begin(s,data,n.id,now).message,/声望不足/);
 s.repute=100;
}
assert.ok(J.begin(s,data,n.id,now).ok,'begin '+n.id+': '+J.unmet(s,n.requirements,now));while(s.journey.dialogue.index<Math.max(0,(n.lines||[]).length-1))assert.ok(J.nextLine(s,data).ok);
if(n.waitMs){assert.equal(J.complete(s,data,null,now).ok,false);now=s.journey.waits[n.id]+n.waitMs;waits++;}
let choice;if(n.choices?.length){const valid=n.choices.map((c,i)=>({c,i})).filter(x=>!J.unmet(s,x.c.requirements,now));assert.ok(valid.length,'choice '+n.id);let label=n.id.startsWith('1301052_')?'检查头部':null;if(n.id.startsWith('1301091_'))label=['检查手部','掰开','查验','开棺'].find(l=>valid.some(x=>x.c.label===l));if(n.id.startsWith('1302060_'))label=valid.some(x=>x.c.label==='出手相救')?'出手相救':valid.some(x=>x.c.label==='木柜当中')?'木柜当中':label;const selected=valid.find(x=>x.c.label===label)||valid.sort((a,b)=>(distance.get(a.c.next)??99999)-(distance.get(b.c.next)??99999))[0];choice=selected.c.id??selected.i;}
const result=J.complete(s,data,choice,now);assert.ok(result.ok,n.id+': '+result.message);now+=10;}
assert.equal(s.journey.node,'complete','route tail '+route.slice(-12));assert.ok(s.journey.done);assert.ok(s.journey.party.includes(10014));assert.equal(s.bag['2133'],0);assert.equal(s.bag['2107'],0);assert.ok(s.bag['2123']);assert.equal(waits,5);assert.equal(battles,31);
const combatNodes=route.filter(id=>data.nodes.find(n=>n.id===id).kind==='battle');
assert.deepEqual(['12','13','14','15','16'].map(prefix=>combatNodes.filter(id=>id.startsWith(prefix)).length),[7,3,9,9,3]);assert.deepEqual(b,copy);
const writes=[],store={setItem:(k,v)=>writes.push([k,v]),getItem:k=>writes.findLast(x=>x[0]===k)?.[1]};J.save(s,store);assert.deepEqual(writes.map(x=>x[0]),[J.KEY]);assert.equal(J.load(store,data).journey.node,'complete');console.log(JSON.stringify({fullGraphSteps:count,battles,waits,level:s.cultivation.level,exp:s.cultivation.exp,party:s.journey.party}));});
check(()=>{const s=J.create(base(),data),hero=s.cultivation.exp,partner=s.companions['苏念雪'].cultivation.exp;J.apply(s,{exp:1,partyExp:{'苏念雪':2}});assert.equal(s.cultivation.exp,hero+1);assert.equal(s.companions['苏念雪'].cultivation.exp,partner+2);});
check(()=>{const s=J.create({...base(),bag:{letter:1,pine:3,village_resource_3011:2}},data);assert.equal(s.bag['3012'],3);assert.equal(s.bag['3011'],2);assert.equal(s.bag.pine,undefined);});
check(()=>{const b=base();b.villageScene={id:'wine',index:1};const before=structuredClone(b),s=J.create(b,data);assert.equal(s.villageScene,undefined);assert.deepEqual(b,before);s.villageScene={id:'wine',index:1};const raw=JSON.stringify(s),storage={getItem:k=>k===J.KEY?raw:null};const loaded=J.load(storage,data);assert.equal(loaded.villageScene,undefined);assert.deepEqual(loaded.journey.dialogue,s.journey.dialogue);assert.equal(storage.getItem(J.KEY),raw);assert.deepEqual(b,before);});
console.log('PASS '+assertions+' state checks');


