const assert=require('node:assert/strict');
global.WangyouCharacter=require('../demo/wangyou-character.js');
const C=global.WangyouCharacter,S=require('../demo/wangyou-story-state.js');C.init(S);
function actor(name='少侠'){const s=S.fresh({name});const c=C.ensure(s);c.base=[10,10,10,10];c.aptitude=[0,0,0,0];c.level=20;s.bag.xisui=10000;return s;}
let s=actor(),c=C.ensure(s);assert.deepEqual(C.calculate(s).values,{hp:356,atk:85,def:112,hit:130,parry:60,speed:155,dodge:53,energy:2,tenacity:30,qi:2,gangqi:0,inner:0});
let su=actor('苏念雪');assert.equal(C.calculate(su).values.hp,296);assert.equal(C.calculate(su).values.atk,77);
let li=actor('厉若海');assert.equal(C.calculate(li).values.atk,86);
c.free=60;C.allocate(s,[40,0,0,0]);assert.equal(C.dimensions(s)[0],50);assert.equal(C.dimensions(s,true)[0],46);assert.equal(C.calculate(s).values.atk,157);
c.aptitude[0]=5000;assert.equal(C.dimensions(s)[0],65);c.allocated=[0,0,0,0];c.aptitude=[2100,2100,2100,2100];
assert.equal(C.slotCount(s),3);assert.equal(C.washInfo(s,s).cost,3);c.wash.seed=123456789;c.wash.luck=null;c.wash.rc=0;c.extraTalents=[{id:171,locked:true},{id:268,locked:false}];assert(C.traitStatus(s)[1].conflict);assert.equal(C.effects(s).str,5);
const initial=JSON.stringify(s);assert(C.wash(s,s).confirm);assert.equal(JSON.stringify(s),initial);assert(C.exchange(s,1));assert.equal(c.extraTalents[0].id,171);assert(c.extraTalents[0].locked);assert.equal(C.traitOf(c.extraTalents.at(-1)).rarity,4);assert.equal(new Set(c.extraTalents.map(t=>t.id)).size,c.extraTalents.length);assert.equal(s.bag.xisui,10000);
c.extraTalents=[{id:171,locked:true}];const saved=JSON.stringify(s),a=C.wash(s,s,true),copy=JSON.parse(saved);assert(a.ok);assert.equal(a.cost,4);assert.equal(s.bag.xisui,9996);assert.equal(c.extraTalents[0].id,171);C.wash(copy,copy,true);assert.deepEqual(copy.cultivation.extraTalents,c.extraTalents);assert.deepEqual(copy.cultivation.wash,c.wash);
c.extraTalents.forEach(t=>t.locked=true);assert(!C.washInfo(s,s).enabled);assert(!C.wash(s,s,true).ok);
c.extraTalents.forEach(t=>t.locked=false);s.bag.xisui=0;const before=JSON.stringify(s);assert(!C.wash(s,s,true).ok);assert.equal(JSON.stringify(s),before);
s.bag.xisui=10000;c.wash.lucky=850;assert(C.wash(s,s,true).purple);assert(c.extraTalents.some(v=>C.traitOf(v).rarity===4));assert.equal(c.wash.lucky,0);
let previous;for(const m of C.meridians){assert.equal(m.points.length,10);assert.equal(m.coords.length,10);assert(m.coords.every(p=>p.every(Number.isFinite)));assert(m.art.length);assert.notDeepEqual(m.coords,previous);previous=m.coords;const a=actor();C.ensure(a).books=[m.book];a.bag.shunmai=m.pills;a.dantian={value:m.costs.reduce((a,b)=>a+b,0),updated:Date.now()};for(let i=0;i<10;i++)assert(C.strike(a,a,m.id,'forward'));assert.equal(a.dantian.value,0);assert.equal(a.bag.shunmai,0);assert.equal(C.ensure(a).meridians[m.id].nodes,10);assert(!C.strike(a,a,m.id,'forward'));}
const q=actor();C.ensure(q).meridians.other3={nodes:10,direction:'reverse'};q.dantian={value:0,updated:0};assert.equal(C.energy(q,120000).value,1);assert(C.energy(q,120000).remaining<120);
console.log('PASS: exact numeric fixtures for hero/companions, aptitude multiplier, overflow, conflict suppression/replacement, warning cancellation, locked costs, no-stock/all-locked guards, saved sequence replay, pity, and all 200 meridian nodes.');

