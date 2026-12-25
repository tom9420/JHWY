/* Original AI event entry points: 221/222/226/229/230/231/233.
 * Event gates are deliberately separate from state predicates.
 */
(function(root){'use strict';
const windows={hurt:4,round:5,parry:9,dodge:10,attackParried:20,attackDodged:21,kill:23};
const list=x=>x&&typeof x==='object'?Object.values(x):x==null?[]:[x];
function follows(req,trigger,context={}){if(!req)return false;const rows=typeof req[1]==='object'?Object.values(req):[req];return rows.some(r=>r[1]===1?r[2]===trigger.id:r[1]===9?!!trigger.normal:r[1]===6?!!context.attacked:[2,3].includes(r[1])?!!context.airborne:r[1]===4?!!context.fallen:false);}
const Q=typeof module!=='undefined'?require('./rules.js'):root.BattleLabRules;
const attackConditions=new Set([12,13,14,15,18,26,31,41,45,48,49,51,57,58,64,70,73,75,105,106,107,110,112,115]);
function boundTo(source,trigger,original){if(!source.zs_beidong)return true;return list(source.zs_beidong).some(id=>id<100?(id===trigger?.source?.type&&!(id===1&&trigger?.normal)):id===trigger?.id||id===original?.id);}
function select(moves,event,owner,trigger,context={}){
 const ctx={...context,event,trigger,triggerCategory:context.triggerCategory||owner.activeCategory},other=context.other,foes=(context.actors||[]).filter(a=>a.side!==owner.side);
 return moves.filter(m=>{
  const s=m.source;if(s.type!==23||!s.buff||m.layer>(owner.layer??10))return false;
  if(!boundTo(s,trigger,context.original))return false;
  if(s.req1&&!follows(s.req1,trigger||{},ctx))return false;
  if(event==='start'||event==='aura')return !s.zs_beidong&&s.req2?.[1]===(event==='start'?17:109);
  if(event==='attack')return !s.req2||(attackConditions.has(s.req2[1])&&Q.condition(s.req2,owner,other,foes,ctx));
  if(event==='hurt'&&[33,60].includes(s.req2?.[1]))return Q.condition(s.req2,owner,other,foes,ctx);
  if(event==='hurtEnd'&&s.req2?.[1]===1)return owner.hp<owner.maxHp*s.req2[2];
  if(event==='round'&&s.req2?.[1]===5&&s.req2[2]>0)return context.round===s.req2[2];
  return s.req2?.[1]===windows[event];
 });
}
// BattleRole 136/137 and JHAI 201: distinct parry/dodge candidates;
// failed probability carries forward, successful rolls subtract one full chance.
function counter(moves,event,owner,rng=Math.random){
 const type=event==='parry'?8:event==='dodge'?9:null;if(!type||owner.hp<=0||owner.noSkill||owner.removed)return null;
 for(const m of moves){const s=m.source;if(s.type!==type||!m.action||m.layer>(owner.layer??10))continue;
  if(!Q.condition(s.req2,owner,null,[],{event:'fanzhi'}))continue;
  const base=Math.max(0,Math.min(1,Q.value(s.pro,owner)+(owner.counterBonus||0))),chance=base+(owner.counterCredit||0);
  if(base===1||rng()<chance){owner.counterCredit=chance-1;return m;}owner.counterCredit=chance;
 }return null;
}
// JHAI 180: an ally, never the actor itself, supplies Other* attack windows.
function assist(moves,owner,caster,trigger,target,context={},rng=Math.random){
 if(owner===caster||owner.side!==caster.side||owner.hp<=0||owner.noSkill||owner.removed||!target||target.hp<=0)return null;
 for(const m of moves){const s=m.source;if(![2,4].includes(s.type)||!m.action||m.layer>(owner.layer??10)||!s.req1)continue;
  const rows=typeof s.req1[1]==='object'?Object.values(s.req1):[s.req1];
  const matches=rows.some(r=>r[1]===13?r[2]===trigger.id&&context.fullHit:r[1]===14?trigger.normal&&context.fullHit:r[1]===15?trigger.normal&&!context.fullHit&&!context.fullParry:r[1]===16?trigger.normal&&!context.fullHit&&context.fullParry:r[1]===17?!trigger.normal&&target.side!==caster.side:false);
  if(!matches||!Q.condition(s.req2,owner,target,context.actors||[],{...context,event:'otherskill',trigger}))continue;
  if(rng()<Math.min(1,Q.value(s.pro,owner)+(context.followBonus??owner.followBonus??0)))return m;
 }return null;
}
// AI 201 (889–975): only the primary lethal victim, before other counters.
function death(moves,owner,attacker,context={}){
 if(owner.hp>0||owner.deathCounterUsed||owner.removed||!attacker||attacker.hp<=0||attacker.side===owner.side||attacker.noCounter||context.primary!==true||[2,3,7,10].includes(context.attackType)||owner.weaponMismatch)return null;
 return moves.find(m=>m.source.type===10&&m.action&&m.layer<=(owner.layer??10))||null;
}
// AI 175 / 201: first eligible ally only; a parry/miss or earlier counter blocks it.
function guard(moves,owner,victim,attacker,context={},rng=Math.random){
 if(owner===victim||owner.side!==victim.side||owner.hp<=0||victim.hp<=0||attacker.hp<=0||attacker.side===owner.side||owner.noSkill||owner.removed||owner.isWang||owner.waitRound>0||owner.jumpRound>0||owner.battleDrop||owner.weaponMismatch||!context.hit||context.parry||context.countered||context.isCounter||attacker.noCounter)return null;
 for(const m of moves){if(m.source.type!==13||!m.action||m.layer>(owner.layer??10))continue;
  if(rng()<Math.max(0,Math.min(1,Q.value(m.source.pro,owner)+(owner.guardBonus||0)))&&Q.condition(m.source.req2,owner,victim,[],context))return m;
 }return null;
}
const api={select,windows,follows,counter,assist,death,guard};if(typeof module!=='undefined')module.exports=api;else root.BattleLabPassiveEvents=api;
})(globalThis);
