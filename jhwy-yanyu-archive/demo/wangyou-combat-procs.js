/* 1.125.73676: BattleRole 232-234; BattleAI 208/179. */
(function(root){'use strict';
const data=typeof module!=='undefined'?require('./wangyou-combat-procs-data'):root.WangyouCombatProcsData;
const value=(v,a)=>typeof v==='number'?v:v?Number(v[1]||0)*(1+(Number(v[3]||1)-1)*2.2*(a[v[2]]||0)/((a[v[2]]||0)+400)):0;
function create({weapon='sword',chong=1,effects=[]}={}){
 let carry=0,lifeCarry=0;
 
 function critical(a,d,{skill=false,actionId,hp=a.hp,targetHp=d.hp,random=Math.random}={}){
  let rate=1,triggered=false;const ids=[];
  const roll=(prob,mult,id)=>{prob=Math.max(0,prob*(1+(a.critProbabilityMore||0))+(a.critProbabilityAdd||0));let success=false;
   if(prob>1)success=true;else if(prob>0){const chance=prob*100+carry,jitter=90+Math.floor(random()*21);success=random()*100<chance*jitter/100;carry=chance-(success?100:0);}
   if(success){triggered=true;rate+=Math.max(0,mult-1);ids.push(id);}
  };
  const move=data[actionId];if(move?.xx_prob)roll(value(move.xx_prob,a),move.xx||1,actionId);
  for(const e of effects){
   if(e.key==='pugongcrit'&&!skill){const chance=e.value*100+lifeCarry,success=random()*100<chance;lifeCarry=chance-(success?100:0);if(success){triggered=true;rate+=e.extra-1;ids.push(e.id);}}
   if(e.key==='hpmyless_xx'){const difference=Math.floor(targetHp/d.hp*100)-Math.floor(hp/a.hp*100);if(difference>0)rate+=Math.floor(difference/e.extra)*e.value;}
  }
  // Only 基础刀法 has a critical passive in the scoped four styles.
  const passive=data[20032];if(weapon==='blade'&&chong>=passive.layer_rel)roll(value(passive.xx_prob,a),passive.xx,passive.id);
  rate+=(a.critDamageMore||0)+(a.critDamageAdd||0)+(d.antiCritDamage||0);
  // The multiplier and critical flag are separate original return values.
  return {triggered,rate:triggered?Math.max(0,rate):1,ids};
 }
 return {critical};
}
function inner(a,d,{actionId,outcome='hit',rateAdd=0,rateMore=0,noInner=false,innerInvalid=false,enabled=false}={}){
 const cfg=data[actionId];if(noInner||innerInvalid||outcome==='dodge'||!(cfg?.ngj_open||enabled))return {damage:0,enabled:false};
 const rate=(value(cfg?.ngj_rate,a)+rateAdd)*(1+rateMore);
 return {enabled:true,damage:Math.max(0,Math.floor((a.inner||0)*rate*(1-(d.innerReduction||0))))};
}
function settleInner(targetBuffs,amount){
 // Original ngj_hp: an existing shield consumes this inner event, including overflow.
 if(targetBuffs.shield()>0){const r=targetBuffs.absorb(amount);return {damage:0,absorbed:r.absorbed};}
 return {damage:Math.max(0,Math.floor(amount)),absorbed:0};
}
const api={create,value,inner,settleInner,data};if(typeof module!=='undefined')module.exports=api;else root.WangyouCombatProcs=api;
})(globalThis);
