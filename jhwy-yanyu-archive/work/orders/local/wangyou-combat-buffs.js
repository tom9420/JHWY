/* Original 1.125.73676 BattleRole 35/45/51/96/105/108/139/276,
 * JHBattleBuff 2/3. Supported persistent effects are explicitly enumerated in data. */
(function(root){'use strict';
const data=typeof module!=='undefined'?require('./wangyou-combat-buffs-data'):root.WangyouCombatBuffsData;
const fields={atk:'atk',def:'def',hit:'hit',parry:'parry',speed:'speed',dodge:'dodge',renxing:'tenacity',po_parry:'breakParry',po_dodge:'breakDodge',gangqiper:'gangqi',neijper:'inner',ngjdmgoff:'innerReduction',cure_sj:'cureReceived',kang_debuff:'debuffResistance'};
const additive=new Set(['breakParry','breakDodge','innerReduction','cureReceived','debuffResistance']);
function create(base,effects=[],weapon='sword'){
 const active=[],instant=[],roundTriggers=new Set();
 const total=k=>effects.filter(e=>e.key===k).reduce((n,e)=>n+e.value,0);
 function add(id,{random=Math.random,tenacity=base.tenacity||0,stacks=1,force=false}={}){
  const cfg=data[id];if(!cfg)throw new Error('Unported battle buff '+id);
  if(cfg.buff_yb){const q=cfg.buff_yb,prior=active.find(b=>b.id===q[2]);if(q[4]>0&&(!prior||prior.stacks<q[4]))return false;}
  if(!force&&cfg.debuff&&random()<Math.max(0,total('kang_debuff')+(stats().debuffResistance||0)))return false;
  if(cfg.buff_round===0){if(cfg.buff_type_1==='jinghuarand'){const candidates=active.filter(b=>[1,2,3,4,5,7,8,9,11].includes(b.cfg.class));if(candidates.length){const chosen=candidates[Math.min(candidates.length-1,Math.floor(random()*candidates.length))];active.splice(active.indexOf(chosen),1);}}else if(cfg.buff_type_1==='hp_atk')instant.push({id,value:cfg.buff_fudu_1*stats().atk});return true;}
  if(cfg.repel){const rival=active.find(b=>b.id!==id&&b.cfg.repel===cfg.repel);if(rival){if(rival.cfg.buff_atk>cfg.buff_atk)return false;active.splice(active.indexOf(rival),1);}}
  const existing=active.find(b=>b.id===id);
  if(existing){
   existing.remaining=Math.max(existing.remaining,cfg.buff_round??1);
   const old=existing.stacks;existing.stacks=Math.min(cfg.buff_die||1,old+stacks);
   // checkDun adds another shield application even when the buff's layer count is capped.
   if(existing.shieldMax)existing.shield+=existing.shieldMax*Math.max(existing.stacks-old,1);
   return true;
  }
  const percent=cfg.buff_dx===2&&cfg.buff_atk&&tenacity?cfg.buff_atk/(cfg.buff_atk+tenacity):1;
  const shieldMax=cfg.buff_type_1==='dun'?cfg.buff_fudu_1*base.hp:0;
  stacks=Math.min(cfg.buff_die||1,stacks);active.push({id,cfg,stacks,remaining:cfg.buff_round??1,percent,shieldMax,shield:shieldMax*stacks});return true;
 }
 function start(){for(const e of effects)if(['buff','allbuff'].includes(e.key)){const id=e.args?.[3]??e.value;if(!data[id])throw new Error('Missing opening buff '+id);if(data[id].buff_dx===1)add(id);}}
 function stats(opponent){
  const result={...base},mods={};
  const list=active.filter(b=>(b.cfg.buff_target||1)!==3).concat((opponent?.active||[]).filter(b=>b.cfg.buff_target===3));
  for(const b of list)for(let i=1;i<=3;i++){
   const key=fields[b.cfg['buff_type_'+i]],raw=b.cfg['buff_fudu_'+i];if(!key||typeof raw!=='number')continue;
   const value=raw*b.percent*b.stacks;
   // Ratios add to the original value; flat values (e.g. 金钟罩韧性 +600) remain flat.
   const delta=additive.has(key)?value:Math.abs(raw)<1.01?(base[key]||0)*value:value;
   mods[key]=(mods[key]||0)+delta;
  }
  for(const [key,value] of Object.entries(mods))result[key]=additive.has(key)?(base[key]||0)+value:Math.max(0,Math.floor((base[key]||0)+value));
  return result;
 }
 function afterAttack(target,{outcome='hit',skill=false,critical=false,random=Math.random}={}){
  const prefix={fist:'unarmed',sword:'sword',blade:'blade',staff:'stick'}[weapon],applied=[];
  // _f_ is inserted at the front of the original getWGBuff result, not a second cast.
  const ordered=[...effects].sort((a,b)=>Number(b.key.includes('_f_'))-Number(a.key.includes('_f_')));
  for(const e of ordered){const match=e.key.match(/^(unarmed|sword|blade|stick|attack|normatk)_addbuff_(?:f_)?(\d+)$/);let id;
   if(e.key==='xx_buff'){if(!critical||outcome==='dodge')continue;id=e.extra;}
   else {if(!match||!['attack','normatk',prefix].includes(match[1])||match[1]==='normatk'&&skill)continue;id=Number(match[2]);}
   const cfg=data[id];if(!cfg)throw new Error('Missing referenced buff '+id);
   if(cfg.buff_dx===2&&outcome==='dodge')continue;
   const recipient=cfg.buff_dx===1?api:target;
   if(random()<e.value&&recipient.add(id,{random,tenacity:recipient.stats(recipient===api?target:api).tenacity||0}))applied.push(id);
  }return applied;
 }
 function afterDefence(outcome,{random=Math.random}={}){if(!['dodge','parry'].includes(outcome))return [];const applied=[];for(const e of effects){const m=e.key.match(/^missparry_addbuff_(\d+)$/);if(m&&random()<e.value&&add(+m[1],{random}))applied.push(+m[1]);}return applied;}
 function heal(value,hp){return hp<=0?0:Math.max(0,Math.min(base.hp-hp,Math.floor(value*Math.max(0,1+(stats().cureReceived||0)))));}
 function drainInstant(hp){const events=instant.splice(0);return heal(events.reduce((n,e)=>n+e.value,0),hp);}
 function recoverRound(hp){let amount=0;for(const b of active)for(let i=1;i<=3;i++)if(b.cfg['buff_type_'+i]==='hp')amount+=b.cfg['buff_fudu_'+i]*base.hp*b.stacks;return heal(amount,hp);}
 function beginRound(round,hp){for(const e of effects){if(e.key!=='buff_round'||roundTriggers.has(e.id+':'+round))continue;const a=e.args;if(a[4]>0&&round!==a[4])continue;roundTriggers.add(e.id+':'+round);if(a[5]==='losthp'){const count=e.steps*Math.floor((1-hp/base.hp)/a[6]);if(count>0)add(a[3],{stacks:count});}}}
 function absorb(damage){let remaining=Math.max(0,damage),absorbed=0;for(const b of [...active]){if(!b.shieldMax)continue;const take=Math.min(remaining,b.shield);b.shield-=take;remaining-=take;absorbed+=take;if(b.shield<=1e-9)active.splice(active.indexOf(b),1);if(remaining<=0)break;}return {damage:remaining,absorbed};}
 function tick(event){for(const b of [...active]){const mode=b.cfg.type_exist;if(b.remaining<0)continue;const matches=event==='round'?(mode<4||mode>23||mode===16||mode===18):event==='attack'?mode===4:event==='defence'&&mode===9;if(!matches)continue;if(--b.remaining<=0){active.splice(active.indexOf(b),1);if(b.cfg.buff_next){const next=typeof b.cfg.buff_next==='object'?b.cfg.buff_next[1]:b.cfg.buff_next;add(next,{stacks:b.stacks,force:true});}}}}
 const api={active,add,start,stats,afterAttack,afterDefence,heal,drainInstant,recoverRound,beginRound,absorb,tick,shield:()=>active.reduce((n,b)=>n+b.shield,0),view:()=>active.map(b=>({id:b.id,name:b.cfg.buff,icon:b.cfg.icon_buff,remaining:b.remaining,unit:b.cfg.type_exist===4?'次出手':b.cfg.type_exist===9?'次受击':'回合',stacks:b.stacks,shield:b.shield}))};return api;
}
const api={create,data};if(typeof module!=='undefined')module.exports=api;else root.WangyouCombatBuffs=api;
})(globalThis);
