const assert=require('node:assert/strict'),F=require('../demo/wangyou-formation.js');
const s={learnedFormations:['sixiang','yanyue'],formationRoster:['苏念雪','厉若海','陈元封']};
const base={atk:1000,def:2000,hit:800,parry:600,hp:5000,qi:10,recovery:20};
for(const [formation,slots] of Object.entries({sixiang:{0:{atk:1030},1:{def:2100},5:{energy:11},6:{regen:100}},yanyue:{3:{atk:1050,hit:840},0:{def:2060,parry:630},4:{def:2060,parry:630},5:{def:2060,parry:630}}})){
 F.activate(s,formation);
 for(const [pos,expected] of Object.entries(slots)){assert(F.move(s,'hero',+pos).ok);const result=F.values(s,'hero',base);for(const [key,value]of Object.entries(expected))assert.equal(result.rows.find(r=>r.key===key).after,value);if(F.provisional[formation][result.role])assert(result.notes.some(n=>n.includes('暂定设计')));}
 const restored=JSON.parse(JSON.stringify(s));assert.deepEqual(F.values(restored,'hero',base),F.values(s,'hero',base));
}
for(const [id,p]of Object.entries(F.companions)){assert.equal(p.look.length,10);assert(p.look.every(n=>Number.isInteger(n)&&n>0));assert.equal(p.status,'暂定外观');}
assert.deepEqual(base,{atk:1000,def:2000,hit:800,parry:600,hp:5000,qi:10,recovery:20});
console.log('PASS: every four-symbol/crescent position, actual increments, fallback labels, reload, appearance provenance, base unchanged');
