const assert=require('node:assert/strict');
const S=require('../demo/wangyou-story-state.js');
const {pathfind}=require('../demo/wangyou.js');
const map=require('../demo/assets/wangyou/map.json');
const grid=map.layers.find(l=>l.name==='move').data;
const caveGrid=require('../demo/assets/wangyou/cave/map.json').layers.find(l=>l.name==='move').data;
for(const weapon of ['fist','sword','blade','staff']){
 const s=S.fresh({name:'测试'});let position={x:22,y:19};
 function travel(x,y){const end={x,y};assert(pathfind(s.scene==='cave'?caveGrid:grid,position,end),`unreachable ${x},${y}`);position=end;s.position=end;}
 function act(e,a){const r=S.act(s,e,a,position);assert(r.ok,`${e}: ${r.message}`);}
 assert.equal(S.act(s,'meet',null,position).ok,false);
 travel(22,16);act('meet');assert.equal(S.act(s,'chest',null,position).ok,false);
 travel(25,16);act('chest');assert.equal(s.gold,100);assert.equal(S.act(s,'chest',null,position).ok,false);assert.equal(s.gold,100);
 assert.equal(S.act(s,'sleep',null,position).ok,false);act('equip','armor');assert.equal(S.stats(s).def,76);act('sleep');
 travel(22,16);act('farewell');travel(22,13);act('chen');assert.equal(s.gold,300);assert.equal(S.act(s,'chen',null,position).ok,false);
 travel(22,25);act('buy');assert.equal(s.gold,100);assert.equal(s.bag.wine,1);assert.equal(S.act(s,'buy',null,{x:22,y:13}).ok,false); // Rebuy at the wine shop is valid; a remote purchase is not.
 travel(22,13);act('give');assert.equal(s.bag.wine,0);act('weapon',weapon);assert.equal(S.act(s,'weapon','sword',position).ok,false);act('equip',weapon);act('learn');
 assert.equal(S.act(s,'breakthrough',null,position).ok,false);for(let i=0;i<4;i++)act('train');act('breakthrough');assert.equal(s.skillLevel,2);act('win');act('report');
 travel(22,16);act('partner','苏念雪');assert.equal(s.step,15);assert.equal(S.act(s,'partner','陈元封',position).ok,false);act('deploy');assert.equal(s.deployed,false);act('deploy');
 travel(7,15);act('enter');position={...s.position};assert.equal(s.scene,'cave');act('leave');position={...s.position};assert.equal(s.step,16);travel(7,15);act('enter');position={...s.position};assert.equal(s.step,16);
 travel(14,9);assert.equal(S.act(s,'unlock',null,position).ok,false);
 travel(10,2);act('cavewin');assert.equal(s.bag.key,1);assert.equal(S.act(s,'cavewin',null,position).ok,false);act('loot','coat');assert.equal(S.act(s,'loot','coat',position).ok,false);
 travel(14,9);act('unlock');assert.equal(s.bag.key,0);travel(17,8);act('loot','box');assert.equal(s.gold,120);assert.equal(S.act(s,'loot','box',position).ok,false);
 travel(17,9);act('rescue');travel(18,10);act('loot','jar');travel(1,16);act('loot','chest');act('equip','ring');act('equip','belt');act('equip','wrist');assert.equal(S.stats(s).def,86);
 travel(9,22);act('leave');position={...s.position};assert.equal(s.scene,'village');travel(5,21);act('ambushwin');travel(9,30);act('escort');travel(22,16);act('return');travel(24,21);act('smith');
 travel(8,10);assert.equal(S.act(s,'mine',null,position).ok,false);travel(25,21);act('pickaxe');assert.equal(S.act(s,'pickaxe',null,position).ok,false);travel(8,10);
 for(let i=0;i<10;i++)act('mine');assert.equal(s.bag.copper,10);assert.equal(S.act(s,'mine',null,position).ok,false);
 travel(24,21);act('forge');assert.equal(s.bag.copper,0);assert.equal(s.bag['copper_'+weapon],1);assert.equal(S.act(s,'forge',null,position).ok,false);act('equip','copper_'+weapon);assert.equal(S.stats(s).atk,57);
 travel(22,16);act('farewellReward');act('parcel');assert.equal(s.step,29);assert.equal(s.gold,350);assert.equal(s.bag.medicine,5);assert.equal(s.bag.torch,2);assert.equal(S.act(s,'parcel',null,position).ok,false);
 const storage={value:null,setItem(k,v){this.value=v},getItem(){return this.value}};S.save(s,storage);assert.deepEqual(S.load(storage,{name:'测试'}),s);
 assert.equal(S.load(storage,{name:'新角色'}).step,0);
}
console.log('PASS: full 0-29 progression, cave rescue, finite mining, forging, replay prevention;  all four weapon branches; route reachability; prerequisites; exactly-once rewards; purchase/hand-in; equipment stats; cultivation; partner; save/load.');
