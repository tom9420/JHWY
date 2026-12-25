const assert=require('node:assert/strict');
const {create}=require('../demo/jianghu-daily.js');
function fixture(type=2){let s={bag:{2109:2},arts:{炼丹:1},energy:3,journey:{flags:{}}},calls=0;const instantiate=()=>create({state:s,getInnerType:()=>type,spendEnergy(n){calls++;if(s.energy<n)return {ok:false,message:'体力不足'};s.energy-=n;return {ok:true};},commit(fn){const old=structuredClone(s),r=fn();if(!r.ok){for(const k of Object.keys(s))delete s[k];Object.assign(s,old);}return r;}});let d=instantiate();return {get s(){return s;},get d(){return d;},get calls(){return calls;},reload(){s=JSON.parse(JSON.stringify(s));d=instantiate();}};}
// Merely selecting ingredients never advances or destroys them on exit.
let f=fixture();assert(f.d.startBrewing().ok);let saved=structuredClone(f.s.journey.daily.brew);assert(f.d.tickBrew(1).ok);assert.deepEqual(f.s.journey.daily.brew,saved);assert(f.d.leaveBrewing().ok);assert(f.d.status().brew);f.reload();assert(f.d.returnIngredients().ok);assert.equal(f.s.bag[2109],2);assert(!f.d.returnIngredients().ok);
// Starting makes the reservation irreversible; leaving consumes it exactly once.
assert(f.d.startBrewing().ok);assert(f.d.fan().ok);assert(!f.d.returnIngredients().ok);assert(f.d.leaveBrewing().ok);assert(!f.d.status().brew);assert.equal(f.s.bag[2109],1);assert(f.d.leaveBrewing().ok);assert.equal(f.s.bag[2109],1);
// Same furnace charges one energy regardless of press count or reload.
assert(f.d.startBrewing().ok);assert(f.d.channelInner(true).ok);assert.equal(f.s.energy,2);f.d.tickBrew(.1);assert(Math.abs(f.d.status().brew.temperature-2.7)<1e-9);f.d.channelInner(false);const before=f.d.status().brew.temperature;f.d.tickBrew(.1);assert(f.d.status().brew.temperature>before);assert(f.d.channelInner(true).ok);assert.equal(f.calls,1);f.reload();assert(!f.d.status().brew.innerHeld);assert(f.d.channelInner(true).ok);assert.equal(f.calls,1);assert.equal(f.s.energy,2);
// Yin and yang use mirrored cooling acceleration, while neutral/fan has the smaller cap.
for(const type of [1,2,3]){const x=fixture(type);x.d.startBrewing();x.d.channelInner(true);x.d.tickBrew(.1);assert(Math.abs(x.d.status().brew.temperature-(type===1?-2.7:2.7))<1e-9);const b=x.s.journey.daily.brew;b.temperature=type===1?-90:90;b.hotCount=0;b.badTime=0;x.d.tickBrew(.1);if(type===3)assert.equal(x.d.status().brew.temperature,65.66666666666666);else assert(Math.abs(x.d.status().brew.temperature)>90);x.d.channelInner(false);b.temperature=type===1?-40:40;b.velocity=0;x.d.tickBrew(.1);assert(Math.abs(b.velocity-(type===1?6:-6))<1e-8);}
// Yin cannot finish this yang recipe; it returns residue without awarding skill XP.
f=fixture(1);f.d.startBrewing();f.d.channelInner(true);Object.assign(f.s.journey.daily.brew,{temperature:-40,progress:99.9});let r=f.d.tickBrew(.1);assert(r.finished&&r.failed);assert.equal(f.s.bag[2699],1);assert(!f.s.bag[2108]);assert(!f.s.journey.flags.make_2108);
// No active inner skill or insufficient energy leaves ingredients recoverable.
f=fixture(0);f.d.startBrewing();assert(!f.d.channelInner(true).ok);assert.equal(f.calls,0);assert(f.d.returnIngredients().ok);
f=fixture();f.s.energy=0;f.d.startBrewing();assert(!f.d.channelInner(true).ok);assert(!f.d.status().brew.started);assert(f.d.returnIngredients().ok);
// Legacy saves distinguish a reserved furnace from an already running one.
for(const elapsed of [0,.1]){f=fixture();f.d.startBrewing();delete f.s.journey.daily.brew.started;f.s.journey.daily.brew.elapsed=elapsed;f.reload();assert.equal(f.d.status().brew.started,elapsed>0);assert.equal(f.d.returnIngredients().ok,elapsed===0);}
console.log('alchemy: reserve/return/exit, old saves, inner charge, held release/reload, yin/yang/neutral physics and wrong-polarity result passed');
