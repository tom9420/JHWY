const assert=require('node:assert/strict');const F=require('../demo/shared-fishing.js');
function fixture(extra={}){const s={bag:{2114:2,2115:5},arts:{垂钓:1},gold:500,...extra};let time=100000;const loc={map:'nyz',x:5,y:28,nearWater:true};const options={state:s,commit:fn=>{const backup=structuredClone(s);try{const r=fn();if(r?.ok===false){Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,backup);}return r||{ok:true};}catch(e){Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,backup);return {ok:false,message:e.message};}},now:()=>time,rng:()=>.5,location:()=>loc};return {s,options,get api(){return F.create(options)},advance:ms=>time+=ms,loc};}
{
 const f=fixture(),a=f.api;assert(a.cast().ok);assert.equal(f.s.bag[2115],4);assert(!a.cast().ok);assert(!a.pull().ok);f.advance(a.status().bite);assert(a.tick().ok);const b=f.api;const result=b.pull();assert(result.ok&&result.item);assert.equal(f.s.bag[result.item],1);assert.equal(result.xp,50);assert.equal(f.s.craftProgress.垂钓.xp,50);assert(!b.pull().ok);assert.equal(f.s.bag[result.item],1);assert(!f.s.journey);assert(!b.cast().ok);f.advance(1100);assert(b.cast().ok);
}
{
 const f=fixture(),a=f.api;a.cast();f.advance(a.status().deadline+10);assert.equal(f.api.pull().kind,'timeout');assert.equal(f.s.bag[2115],4);assert.equal(f.s.lifeCraft.fishing.uses,0);assert(!f.s.craftProgress);
}
{
 const f=fixture({bagCapacity:2}),a=f.api;a.cast();f.advance(a.status().bite);assert.equal(a.pull().pending,true);assert.equal(a.status().phase,'landed');assert(!a.cast().ok);assert(!f.s.craftProgress);f.s.bagCapacity=3;const b=f.api;assert(b.claim().item);assert.equal(f.s.bag[b.status().result.item],1);assert(!b.claim().ok);
}
{
 const f=fixture({arts:{}});f.loc.x=18;f.loc.y=32;assert.equal(f.api.interactions('nyz',{x:18,y:32},{id:30230}).length,1);assert(f.api.learn().ok);assert.equal(f.s.gold,200);assert(!f.api.learn().ok);assert.equal(f.s.gold,200);
}
{
 const f=fixture({arts:{垂钓:299,文皇经:100}}),a=f.api;a.cast();f.advance(a.status().bite);assert.equal(a.pull().xp,90);
}
{
 const f=fixture({lifeCraft:{fishing:{phase:'idle',uses:30,lucky:300}},cultivation:{level:60}}),a=f.api;a.cast();f.advance(a.status().bite);let r=a.pull();assert(r.broken);assert.equal(f.s.bag[2114],1);assert(r.insight>0);assert.equal(f.s.yueli,r.insight);
}
{
 const f=fixture(),a=f.api;a.cast();a.dispose();const saved=JSON.stringify(f.s);f.advance(100);assert.equal(JSON.stringify(f.s),saved);assert(a.leave().ok);assert.equal(f.s.bag[2115],4);assert.equal(f.s.lifeCraft.fishing.phase,'result');
}
assert.equal(F.poolAt({map:'nyz',x:5,y:28})[3075],80);assert.equal(F.poolAt({map:'wyc',x:5,y:28})[3071],60);
console.log('PASS shared fishing: refresh, duplicate reward, timeout, full bag recovery, learning, experience bonus, rod wear, insight, leaving, original regional weights');

for(const arts of [undefined,{}, {垂钓:0}]){const f=fixture({arts}),a=f.api;assert(a.cast().ok);assert.equal(f.s.bag[2115],4);assert(!a.pull().ok);f.advance(a.status().bite);const r=a.pull();assert(r.ok&&r.item);assert.equal(r.xp,0);assert(!f.s.craftProgress);assert.deepEqual(f.s.arts,arts);f.loc.x=18;f.loc.y=32;assert.equal(a.interactions('nyz',f.loc,{id:30230}).filter(x=>x.id==='learn-fishing').length,1);assert(a.learn().ok);assert.equal(f.s.arts.垂钓,1);assert.equal(f.s.gold,200);}
console.log('PASS original zero-level fishing: catch permitted, no XP or auto-learning, fish elder learning available');
