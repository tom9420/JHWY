const A=require('node:assert/strict'),P=require('../demo/wangyou-combat-procs'),B=require('../demo/wangyou-combat-buffs'),S=require('../demo/wangyou-combat-secrets');
const a={hp:1000,atk:200,def:100,inner:200,dex:100},d={...a},zero=()=>0;
const fx=(ids,weapon)=>S.entries({LifeProps:ids.map(ID=>({ID,Level:300}))},weapon);
for(const weapon of ['fist','sword','blade','staff']){
 const chong=5,engine=P.create({weapon,chong,effects:fx([485,634],weapon)});
 const r=engine.critical(a,d,{hp:500,targetHp:1000,random:zero});A.equal(r.triggered,['fist','blade'].includes(weapon));
 if(r.triggered)A(Math.abs(r.rate-(weapon==='fist'?1.65:1.75))<1e-8);else A.equal(r.rate,1);
 for(const move of Object.values(P.data).filter(v=>v.ani))A.equal(P.inner(a,d,{actionId:move.id}).damage,0,'original basics do not enable inner '+move.id);
 console.log('PASS',weapon,'critical eligibility and lost-health combination; original inner gates');
}
let engine=P.create({weapon:'blade',chong:4});A.equal(engine.critical(a,d,{random:zero}).triggered,false);
engine=P.create({weapon:'blade',chong:5});const critical=engine.critical({...a,critDamageMore:.15},{...d,antiCritDamage:-.2},{random:zero});A(Math.abs(critical.rate-1.45)<1e-8);A(critical.triggered);A(critical.ids.includes(20032));
engine=P.create({weapon:'blade',chong:5});A.equal(engine.critical({...a,critDamageMore:2},d,{random:()=>.99}).rate,1,'critical damage is not unconditional damage');
engine=P.create({weapon:'fist',effects:fx([485],'fist')});A.equal(engine.critical(a,d,{skill:true,random:zero}).triggered,false);A(engine.critical(a,d,{random:zero}).triggered);
const target=B.create(d);const blade=B.create(a,fx([609],'blade'),'blade');blade.afterAttack(target,{critical:true,random:zero});A.equal(target.stats().def,85);A.equal(target.heal(100,500),85);
const inner=P.inner(a,{...d,innerReduction:.5},{enabled:true,rateAdd:1,rateMore:.2});A.equal(inner.damage,120);A.equal(P.inner(a,d,{enabled:true,rateAdd:1,outcome:'dodge'}).damage,0);A.equal(P.inner(a,d,{enabled:true,rateAdd:1,noInner:true}).damage,0);A.equal(P.inner(a,d,{enabled:true,rateAdd:1,innerInvalid:true}).damage,0);
target.add(327);const hit=P.settleInner(target,300);A.equal(hit.damage,0);A.equal(hit.absorbed,220);A.equal(target.shield(),0);A.equal(P.settleInner(target,120).damage,120);A.equal(target.stats().def,85);target.tick('round');target.tick('round');A.equal(target.stats().def,100);
console.log('PASS level gate, additive multiplier, noncritical safety, critical debuff, independent inner reduction, immunity/dodge gates, original shield overflow isolation and expiry');
