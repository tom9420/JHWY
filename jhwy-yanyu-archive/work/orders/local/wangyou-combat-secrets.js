/* 1.125.73676: LifeSkillData 11; RoleData 157/258;
 * BattleRole 234/305; BattleAI 179/223. Battle-local state, never saved. */
(function(root){
const data=typeof module!=='undefined'?require('./wangyou-combat-secrets-data.js'):root.WangyouCombatSecretsData;
const types={fist:1,blade:2,sword:3,staff:4};
function entries(role,weapon){
 const result=[],seen=new Set();
 for(const raw of [...(role.LifeSkills||[]).filter(x=>data[x.ID]?.type===1),...(role.LifeProps||[])]){
  const cfg=data[raw.ID];if(!cfg||seen.has(raw.ID)||cfg.sk_wugong&&cfg.sk_wugong!==types[weapon])continue;
  seen.add(raw.ID);
  for(let i=1;i<=3;i++){
   const key=cfg.mp_sk!=null&&cfg.mp_sk!==role.MenPai&&cfg['pan_effect_sk'+i]?'pan_effect_sk'+i:'effect_sk'+i;
   const row=cfg[key];if(!row||typeof row!=='object')continue;
   const steps=Math.floor(Math.max(0,Number(raw.Level)||0)/Number(row[2]));
   if(steps>0)result.push({id:Number(raw.ID),name:cfg.name_sk,key:row[1],value:steps*row[3],extra:row[4],steps,args:row});
  }
 }
 return result;
}
function create(role,weapon){
 const effects=entries(role,weapon),sum=k=>effects.filter(e=>e.key===k).reduce((n,e)=>n+e.value,0);
 let healRound=-1,critCarry=0;
 return {
  effects,breakParry:sum('po_parry'),breakDodge:sum('po_dodge'),
  cooldown:base=>Math.max(0,base-sum('red_cool')),
  // Original returns the last matching atk_mpback entry, not a stacked chance.
  attackQi(skill,random=Math.random){if(skill)return 0;const e=effects.filter(e=>e.key==='atk_mpback').at(-1);return e&&random()<e.value?e.extra:0;},
  // Original accumulates failed rolls and subtracts 100 on success.
  critical(skill,random=Math.random){if(skill)return {rate:1,ids:[]};let rate=1,ids=[];for(const e of effects.filter(e=>e.key==='pugongcrit')){const chance=e.value*100+critCarry;if(random()*100<chance){critCarry=chance-100;rate+=e.extra-1;ids.push(e.id);}else critCarry=chance;}return {rate,ids};},
  afterDefence(outcome,round,hp,max,{cap=true}={}){if(hp<=0||healRound===round||!['dodge','parry'].includes(outcome))return 0;const ratio=sum('missparryhp1');if(!ratio)return 0;healRound=round;return Math.max(0,Math.min(cap?max-hp:Infinity,Math.floor(max*ratio)));}
 };
}
const api={entries,create};if(typeof module!=='undefined')module.exports=api;else root.WangyouCombatSecrets=api;
})(globalThis);
