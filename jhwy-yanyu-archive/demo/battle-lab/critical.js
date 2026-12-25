/* Pinned BattleRole 232–235: independent rolls add critical multipliers. */
(function(root){'use strict';
const Q=typeof module!=='undefined'?require('./rules.js'):root.BattleLabRules;
function props(a,defs){const out={};for(const [id,n] of Object.entries(a.buffs||{})){const b=defs[id];if((b?.buff_target??1)!==1)continue;for(let i=1;i<=3;i++){const k=b?.['buff_type_'+i],v=b?.['buff_fudu_'+i];if(typeof v==='number')out[k]=(out[k]||0)+v*n;}}return out;}
function roll(book,trigger,a,d,defs,rng=Math.random){
 if(!trigger.normal&&book.category!=='taolu')return {triggered:false,rate:1,ids:[]};
 const p=props(a,defs),dp=props(d,defs),lost=Math.max(0,100-a.hp/a.maxHp*100),targetLost=Math.max(0,100-d.hp/d.maxHp*100);
 const more=(a.critProbabilityMore||0)+(p.xx_prob||0)+(p.losthp_prob||0)*Math.floor(lost),add=(a.critProbabilityAdd||0)+(p.xx_addprob||0)+(p.xx_addspd100||0)*Math.floor((a.speed||0)/100)+(p.hpl2_addprob||0)*Math.floor(targetLost);
 let rate=1,triggered=false;const ids=[];
 function attempt(m,direct){const s=m.source,bonus=a.skillCrit?.[m.id]||{},prob=Math.max(0,(Q.value(s.xx_prob,a)+(bonus.pro||0))*(1+more)+add);let success=false;
  if(direct?prob>=1:prob>1)success=true;
  else if(prob>0){const chance=prob+(a.critCredit||0),jitter=(90+Math.floor(rng()*21))/100;success=rng()<chance*jitter;a.critCredit=chance-(success?1:0);}
  if(success){triggered=true;rate+=(s.xx??1)-1+(bonus.rate||0);ids.push(m.id);}
 }
 if(trigger.layer==null||trigger.layer<=(a.layer??10)){if(trigger.source?.xx_prob!=null)attempt(trigger,true);}
 const loadout=(typeof module!=='undefined'?require('./loadout.js'):root.BattleLabLoadout)?.critical(a,d,trigger.normal,rng)||{rate:0,ids:[]};rate+=loadout.rate;triggered||=loadout.ids.length>0;ids.push(...loadout.ids);
 if(book.category==='taolu')for(const m of book.moves){const s=m.source;if(s.type!==23||s.xx_prob==null||m.layer>(a.layer??10))continue;
  const bound=s.zs_beidong;if(bound!=null&&!(typeof bound==='object'?Object.values(bound):[bound]).includes(trigger.id))continue;
  if(!Q.condition(s.req2,a,d,[],{trigger,triggerCategory:book.category}))continue;attempt(m,false);
 }
 rate+=(a.critDamageMore||0)+(a.critDamageAdd||0)+(p.xx||0)+(p.xx_crit||0)+(p.losthp_xxup||0)*lost+(p.hp_xxup||0)*Math.floor(100-lost)+(p.anti_xx_up||0)+(dp.anti_xx_up||0)+(d.antiCritDamage||0);
 return {triggered,rate:triggered?Math.max(0,rate):1,ids};
}
const api={roll,props};if(typeof module!=='undefined')module.exports=api;else root.BattleLabCritical=api;
})(globalThis);
