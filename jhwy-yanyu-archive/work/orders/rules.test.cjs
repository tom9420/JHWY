'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const o=require('./orders.cjs')(),kung=require('../../demo/wangyou-kungfu.js');
const maps={};
for(const k of Object.keys(o.def)){
 const v=k==='lingyue'?structuredClone(require('./points.json')):{key:k};
 const m=require('./'+k+'.cjs')(structuredClone(require('./original.json')),v);
 maps[k]={v,grid:m.layers.find(l=>l.name==='move').data,core:require('../../demo/jianghu-map-core.js').geometry(v.width,v.height)};
 test(k+' 站点、门派、问路、出生与城际落点可达',()=>{
  const {grid,core}=maps[k],[x,y]=o.def[k].home;
  for(const [name,u,w]of [...v.stops,...v.trails,['驿站',v.config.csdz[1],v.config.csdz[2]]])A.ok(core.pathfind(grid,{x,y},{x:u,y:w}),name+' '+u+','+w);
  const ground=m.layers[0].data;
  A.equal(ground.filter((g,i)=>[3000,518].includes(g)&&grid[i]).length,0);
  for(const l of m.layers.filter(l=>l.data&&l.visible))for(const gid of l.data){
   if(!gid)continue;const id=gid&0x1fffffff,t=m.sets.findLast(t=>t.first<=id);
   A.ok(id-t.first<Math.floor(t.iw/t.w)*Math.floor(t.ih/t.h),l.name+' '+id)
  }
 })
}
function harness(k){
 const s=structuredClone(require('../xyl-cleared.json'));s.sex=1;s.cultivation.sex=2;
 const e={date:'2026-12-22',night:false,teach(s,id){
  let b=kung.catalog[id].book;s.bag[b]=(s.bag[b]||0)+1;return kung.learn(s,s,id)
 }};
 const read=()=>o.read(s,k,e.date),next=()=>o.next(k,read());
 const move=(x,y)=>{A.ok(maps[k].core.isWalkable(maps[k].grid,{x,y}));s.journey.map=k;s.journey.position={x,y}};
 const send=ev=>o.apply(s,k,ev,e);
 const reject=event=>{const prior=structuredClone(s);A.equal(send(event).ok,false);A.deepEqual(s,prior)};
 function step(variant=0){
  let t=next();move(t.x,t.y);
  const event={seq:read().seq,op:t.op,victory:true,choice:t.answer??variant};
  if(t.answer!==undefined)reject({...event,choice:(t.answer+1)%t.answers.length});
  if(t.enemies)reject({...event,victory:false});
  const result=send(event);A.ok(result.ok,result.message);reject(event);
  A.deepEqual(JSON.parse(JSON.stringify(read())),read())
 }
 return {s,e,read,next,move,send,reject,step}
}
for(const [k,branch]of [['lingyue',0],['lingyue',1],['yz',0],['qz',0]]){
 test(k+branch+' 当天任务，跨日重置，错答、战败、重复提交和商店',()=>{
  const {s,e,read,next,move,send,reject,step}=harness(k),d=o.def[k];
  const gold=s.gold,xp=s.yueli;
  move(...d.shop);reject({op:'buy',goods:0,seq:0});
  for(let i=0;i<80&&next().op!=='rest';i++)step(branch);
  A.equal(read().today,k==='lingyue'?8:k==='qz'?2:3);A.equal(read().count,k==='lingyue'?9:k==='qz'?2:3);A.equal(read().rank,k==='yz'?1:3);A.equal(read().total,k==='lingyue'?1200:k==='yz'?55:1000);A.equal(next().op,'rest');
  A.equal(s.gold,gold+({lingyue:-4,yz:900,qz:6000}[k]));A.equal(s.yueli,xp+120*read().count);
  if(k==='lingyue'){
   A.ok(kung.find(s,branch?21450:21410));A.ok(kung.find(s,23210));A.equal(read().bank,1170)
  }
  move(next().x,next().y);reject({op:'rest',seq:read().seq});
  move(...d.shop);
  for(const [i,[id,name,n,cost]] of d.goods.entries()){
   if(read().rank<d.goods[i][4]){reject({op:'buy',goods:i,seq:read().seq});continue}
   const old=s.bag[id]||0,before=read().bank;
   const event={op:'buy',goods:i,seq:read().seq};A.ok(send(event).ok);
   A.equal(s.bag[id],old+n);A.equal(read().bank,before-cost);reject(event);reject({...event,seq:read().seq})
  }
  e.date='2026-12-23';A.equal(read().today,0);A.equal(read().bought.length,0);A.equal(next().op,'take');step(branch);
  e.date='2026-12-24';A.equal(read().step,1);step(branch);A.equal(read().step,2)
 })
}
test('入门、互斥、时辰、位置与伪造步骤',()=>{
 const m=harness('lingyue');m.move(12,9);m.s.sex=0;m.reject({op:'join',seq:0});
 m.s.sex=1;m.s.sect='其他门派';m.reject({op:'join',seq:0});
 const c=harness('yz'),ev={op:'apply',seq:0};c.move(17,13);c.reject(ev);c.move(22,13);
 c.s.cultivation.level=39;c.reject(ev);c.s.cultivation.level=40;c.e.night=true;c.reject(ev);c.e.night=false;c.s.faction='拘魂阁';c.reject(ev);
 c.s.faction=null;c.reject({op:'pay',seq:0});A.ok(c.send(ev).ok)
})

test('清晖殿与库房分离，按日发俸，拒绝旧日与重复领取',()=>{
 const h=harness('lingyue');h.step();h.move(23,16);
 const event=()=>({op:'salary',seq:h.read().seq,day:h.e.date});
 h.reject(event());h.move(17,16);const gold=h.s.gold;
 A.ok(h.send(event()).ok);h.reject(event());A.equal(h.s.gold,gold+50);
 const old=event();h.e.date='2026-12-23';h.reject(old);A.ok(h.send(event()).ok)
})

test('幽州同案重接、跨日交令、宗师一次',()=>{
 const h=harness('yz');while(h.next().op!=='arrest')h.step();
 const {x,y}=h.next();h.move(x,y);h.e.now=100;
 A.ok(h.send({op:'failed',seq:h.read().seq}).ok);A.equal(h.read().today,0);
 h.move(23,17);h.reject({op:'take',seq:h.read().seq});h.e.now+=600000;h.step();
 while(h.next().op!=='pay')h.step();h.e.date='2026-12-23';h.step();
 A.equal(h.read().bank,15);h.s.journey.orders.yz.rank=5;h.s.cultivation.level=100;
 A.equal(h.next().op,'rest');h.e.date='2026-12-24';A.equal(o.quota('yz',h.read()),1)
})

test('巨鲸帮物资、伙伴等级、委托互斥、提前交单与上限',()=>{
 const h=harness('qz');h.step();h.move(22,10);h.e.now=10;
 const event=(op,choice)=>({op,choice,seq:h.read().seq});
 h.s.bag[3012]=1;h.reject(event('supply',1001));A.ok(h.send(event('supply',3012)).ok);
 h.reject(event('supply',3012));A.equal(h.read().earned,10);
 const name=Object.keys(h.s.companions)[0],c=h.s.companions[name];c.cultivation.level=49;
 h.reject(event('dispatch',name));c.cultivation.level=50;A.ok(h.send(event('dispatch',name)).ok);
 h.reject(event('dispatch',name));h.reject(event('take'));h.reject(event('receipt'));
 h.e.now+=300000;const ev=event('receipt');A.ok(h.send(ev).ok);h.reject(ev);A.equal(h.read().earned,510);
 A.ok(h.send(event('dispatch',name)).ok);h.e.now+=300000;A.ok(h.send(event('receipt')).ok);
 A.equal(h.read().earned,1000);h.reject(event('dispatch',name));A.equal(h.next().op,'rest');
 h.e.date='2026-12-23';A.equal(h.read().earned,0);A.equal(h.read().total,1000)
})

test('旧版差事保留目标，新领取改用清晖殿',()=>{
 const h=harness('lingyue');h.step();h.step();h.step();
 Object.assign(h.s.journey.orders.lingyue,{rank:3,step:2});
 A.equal(h.next().op,'offer');h.step();h.step();A.equal(h.next().who,'赵月芙')
})
