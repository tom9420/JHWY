const assert=require('node:assert/strict');
const {create}=require('../demo/jianghu-daily.js');
let t=Date.UTC(2026,11,11,0),s={gold:1000,bag:{},arts:{炼丹:1},cultivation:{level:10},journey:{flags:{}}};
function make(){return create({state:s,now:()=>t,rng:()=>0,commit(fn){const old=structuredClone(s);const r=fn();if(!r.ok){for(const k of Object.keys(s))delete s[k];Object.assign(s,old);}return r;}});}
let d=make();assert(d.startTraining().ok);assert(!d.finishTraining().ok);assert(!d.startTraining().ok);
s=JSON.parse(JSON.stringify(s));d=make();t+=3000;assert.equal(d.finishTraining().reward,550);assert(!d.finishTraining().ok);assert(!d.startTraining().ok);assert.equal(s.yueli,550);
t+=86400000;assert(d.startTraining().ok);t+=3000;assert.equal(d.finishTraining().gain,1);assert.equal(s.mastery[0],1);
assert(d.acceptWork().ok);assert(!d.acceptWork().ok);assert(d.startBrewing().ok);assert(!d.startBrewing().ok);assert.equal(s.bag[2109],0);
let restored=false,done=false;for(let i=0;i<1000;i++){let b=d.status().brew;if(!b){done=true;break;}if(b.temperature<39&&b.velocity<=0)d.fan();assert(d.tickBrew(.1).ok);if(i===80){s=JSON.parse(JSON.stringify(s));d=make();restored=true;}}
assert(restored&&done);assert.equal(s.bag[2108],1);assert.equal(s.journey.flags.time_JianYao,1);assert.equal(d.handIn().reward,300);const money=s.gold;assert(!d.handIn().ok);assert.equal(s.gold,money);
assert(d.acceptWork().ok);assert(d.abandonWork().ok);assert(!d.acceptWork().ok);s=JSON.parse(JSON.stringify(s));d=make();t+=599999;assert(!d.acceptWork().ok);t+=1;assert(d.acceptWork().ok);
assert(d.startBrewing().ok);for(let i=0;i<150&&d.status().brew;i++){d.fan();d.tickBrew(.1);}assert.equal(s.bag[2699],1);assert(d.handIn().ok);assert.equal(s.journey.flags.jianyao_State,5);
t+=600000;s.journey.flags.time_JianYao_Day=10;assert(!d.acceptWork().ok);t+=86400000;assert(d.acceptWork().ok);
assert(d.abandonWork().ok);t+=600000;s.gold=20000;assert(!d.acceptWork().ok);s.gold=19999;assert(d.acceptWork().ok);
assert(s.journey.daily.furnaceBrokenUntil>0);assert.equal(s.cultivation.condition,80);
t=s.journey.daily.furnaceBrokenUntil-1;assert(!d.startBrewing().ok);t++;assert(d.startBrewing().ok);d.cancelBrewing();d.handIn();t+=600000;
s.gold=1000;s.journey.flags.time_JianYao_Total=99;assert(d.acceptWork().ok);s.bag[2109]=0;s.bag[2108]=1;const hundred=d.handIn();assert.equal(hundred.bonus,2617);assert.equal(s.bag[2617],1);assert.equal(s.journey.flags.time_JianYao_Total,0);assert(!d.handIn().ok);
console.log('daily: reward exactly once, resumed training/brewing, skill gain, overheat, cooldown, daily reset, wealth gate passed');
