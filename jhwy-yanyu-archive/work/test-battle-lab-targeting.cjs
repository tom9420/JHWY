const assert=require('node:assert/strict'),fs=require('node:fs');
const T=require('../demo/battle-lab/targeting'),Q=require('../demo/battle-lab/rules'),program=require('../demo/battle-lab/target-program.json'),c=require('../demo/battle-lab/catalog.json');
const models=()=>['ally','enemy'].flatMap(side=>Array.from({length:7},(_,i)=>({id:side+i,side,stand:i+1,hp:1000,maxHp:1000,sex:i%2,qi:200,con:50,dex:50,str:50,int:50,atk:100,buffs:{}})));
let count=0;const ranges=new Set(c.books.flatMap(b=>b.moves.filter(m=>m.action).map(m=>m.source.range)));
for(const range of ranges)for(let stand=1;stand<=7;stand++)for(const dead of [false,true]){const actors=models(),a=actors[3],target=actors[6+stand];if(dead)actors[9].hp=0;const result=T.targets(program,{source:{range}},a,actors,target,()=>.3);assert(result.every(x=>x.hp>0));assert.equal(new Set(result).size,result.length);count++;}
let actors=models(),a=actors[3],target=actors[10];const ids=range=>T.targets(program,{source:{range}},a,actors,target,()=>.3).map(a=>a.stand).sort();
assert.deepEqual(ids(200),[4]);assert.deepEqual(ids(207),[1,2,3,4,5,6,7]);assert.deepEqual(ids(216),[1,4,6]);assert.deepEqual(ids(203),[4,5]);
actors[1].hp=5;assert.equal(T.targets(program,{source:{range:303}},a,actors,target)[0],actors[1]);
assert.equal(Q.placements({command:'effectfen'}, {raw:{}}, {x:600,y:400},actors,{x:820,y:470}).length,1);
assert.equal(Q.placements({command:'effectsj'}, {raw:{}},a,[target,actors[9]],{x:820,y:470}).length,2);
let replacements=0;
for(const book of c.books)for(const m of book.moves){if(!m.action||![11,12].includes(m.source.type))continue;Q.condition(m.source.req2,a,target,actors.slice(7));assert(Number.isFinite(Q.value(m.source.pro,a)));replacements++;}
const five=c.books.find(b=>b.id===20380),base=five.moves.find(m=>m.id===20381);
assert.equal(Q.replacement(five,base,a,target,actors.slice(7),()=>0).id,20381);a.buffs[241]=1;assert.equal(Q.replacement(five,base,a,target,actors.slice(7),()=>0).id,20385);
const wolf=c.books.find(b=>b.id===21680),wbase=wolf.moves.find(m=>m.id===21681);target.buffs[2602]=4;assert.equal(Q.replacement(wolf,wbase,a,target,actors.slice(7),()=>0).id,21681);target.buffs[2602]=5;assert.equal(Q.replacement(wolf,wbase,a,target,actors.slice(7),()=>0).id,21684);
assert.equal(Q.condition({1:49,2:2602,3:4},target,a,[]),false);assert.equal(Q.condition({1:73,2:2602,3:4},a,target,[]),true);
fs.writeFileSync('work/battle-lab-targeting-results.json',JSON.stringify({rangeCases:count,replacementConditions:replacements,passed:true},null,2));console.log('PASS',count,'range cases;',replacements,'replacement conditions; source boundary fixtures');
