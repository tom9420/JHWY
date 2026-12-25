/* Pinned AI 0b33316e / 179: 263–435 (count), 4203–4279 (next target).
 * 212/214 keep the victim; 218/225 resolve the next range again.
 */
(function(root){'use strict';
function count(move,caster,target,actors,limit){
 const raw=move.source?.time_youzou;if(raw==null)return 1;
 let n=raw;
 if(typeof raw==='object'){
  const kind=raw[1],step=Number(raw[2]);
  if(['str','dex','int','con'].includes(kind))n=1+Math.floor(caster[kind]/step);
  else if(kind==='buff'||kind==='hurtbuff')n=(raw[4]??1)+Math.floor(((kind==='buff'?caster:target)?.buffs?.[raw[2]]||0)/raw[3]+.0001);
  else if(kind==='enemynum')n=1+Math.min(4,actors.filter(a=>a.side!==caster.side&&a.hp>0&&!a.removed).length);
  else throw Error('未识别游走次数 '+kind);
 }
 return Math.max(0,Math.min(limit,Number(n)||0));
}
function create(move,caster,initial,actors,phases,resolve){
 const range=move.source?.range;
 // These ranges pass a single action-part index to the original presenter.
 const sequential=[211,212,214,218,225].includes(range)||Math.floor(range/10000)===211;
 if(!sequential||move.source?.time_youzou==null)return null;
 const strikes=phases.filter(p=>p.weight>0),length=count(move,caster,initial[0],actors,strikes.length);
 let index=0,previous=initial,lastIndex=0;
 return {length,get index(){return index;},next(phase){
  if(phase.weight<=0)return {targets:previous,weight:0};
  if(index>=length)return null;
  if(index>0){
   if(range===212||range===214){if(!previous[0]||previous[0].hp<=0)return null;}
   else previous=resolve(previous[0]);
  }
  previous=previous.filter(a=>a.hp>0&&!a.removed);
  if(!previous.length)return null;
  index++;lastIndex=phase.index;
  return {targets:previous,weight:phase.weight,ordinal:index,lastIndex};
 }};
}
function limitTargets(move,caster,targets,actors,phases,rng=Math.random){if(move.source?.range!==213)return targets;const result=[...targets],n=count(move,caster,result[0],actors,phases.length);while(result.length>n)result.splice(Math.min(result.length-1,Math.floor(rng()*result.length)),1);return result;}
function damageModifier(move,actors,caster){const raw=move.source?.time_youzou;return raw?.[1]==='enemynum'?1+Math.min(4,actors.filter(a=>a.side!==caster.side&&a.hp>0&&!a.removed).length)*raw[2]:1;}
const api={count,create,limitTargets,damageModifier};if(typeof module!=='undefined')module.exports=api;else root.BattleLabSequencePlan=api;
})(globalThis);
