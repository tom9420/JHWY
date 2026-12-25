/* 1.125.73676 AI 134/177/179 and BattleRole 56/58:
 * hp/mp use maxima; hp_n/mp_n use current values. Cleansing follows classes. */
(function(root){'use strict';
const harmful=b=>[1,2,3,4,5,7,8,9,11].includes(b?.class);
const beneficial=b=>b?.debuff===0&&![100,300,400].includes(b.class);
const amount=(v,base)=>Math.abs(v)<1.01?v*base:v;
function instant(cfg,a,defs,rng=Math.random,options={}){
 const changes=[],unknown=[];
 for(let i=1;i<=3;i++){
  const key=cfg['buff_type_'+i],v=cfg['buff_fudu_'+i];if(!key)continue;
  if(['hp','hp_n','mp','mp_n','mp_n_hide'].includes(key)&&typeof v==='number'){
   const hp=key.startsWith('hp'),field=hp?'hp':'qi',base=key.includes('_n')?a[field]:hp?a.maxHp:a.maxQi||200;
   let delta=(options.attackInstant&&key==='hp'?v*base:amount(v,base))*(options.stacks??1);if(hp&&delta>0){delta*=Math.max(0,1+(options.cureReceived??a.cureReceived??0));if(a.noHeal)delta=0;}if(hp&&a.lockHp)delta=0;
   const before=a[field];a[field]=Math.max(0,Math.min(hp?a.maxHp:a.maxQi||200,a[field]+Math.trunc(delta)));changes.push({key,delta:a[field]-before});
  }else if(key==='hp_atk'&&typeof v==='number'){const before=a.hp;if(a.hp>0&&!a.noHeal&&!a.lockHp)a.hp=Math.min(a.maxHp,a.hp+Math.floor((options.attack??a.atk)*v*Math.max(0,1+(options.cureReceived??a.cureReceived??0))));changes.push({key,delta:a.hp-before});}else if((key==='wgcd'||key==='tl_cd'||key.startsWith('wgcd_'))&&typeof v==='number'){
   for(const id of Object.keys(a.cooldowns||{})){if(key.startsWith('wgcd_')&&+key.slice(5)!==+id)continue;if(key==='tl_cd'&&options.categoryFor?.(+id)!=='taolu')continue;a.cooldowns[id]=Math.max(0,a.cooldowns[id]+v);}changes.push({key});
  }else if(key==='jinghuarand'||key==='qusanrand'||/^jinghua_\d+$/.test(key)){
   const candidates=Object.keys(a.buffs||{}).filter(id=>key==='jinghuarand'?harmful(defs[id]):key==='qusanrand'?beneficial(defs[id]):defs[id]?.class===+key.slice(8));
   const selected=key.endsWith('rand')?(candidates.length?[candidates[Math.min(candidates.length-1,Math.floor(rng()*candidates.length))]]:[]):candidates;
   for(const id of selected){delete a.buffs[id];delete a.shields?.[id];delete a.buffExpiry[id];changes.push({key,removed:+id});if(defs[id]?.jinghua_next)options.add?.(defs[id].jinghua_next);}
  }else if(key==='message')changes.push({key});else unknown.push(key);
 }
 return {changes,unknown};
}
// BattleRole 95–105: elapsed rounds and counts of attacks/defences are distinct.
function tick(a,defs,event,context={}){
 a.buffRemaining||={};const removed=[];
 for(const id of Object.keys(a.buffs||{})){
  const b=defs[id];if(!b)continue;const mode=b.type_exist??1;
  let remaining=a.buffRemaining[id]??b.buff_round??1,stacks=a.buffs[id],decrement=false;
  if(event==='round')decrement=mode<4||mode>23||mode===16||mode===18;
  if(event==='attack'){
   decrement=(context.hit&&(context.counter?mode===6:mode===4)||context.hit&&mode===15)||(!context.counter&&mode===10)||mode===11;
   if(mode===16&&context.hit&&!context.counter)stacks--;
   if(mode===22&&context.first)stacks=Math.min(b.buff_die||1,stacks+1);
   if(mode===24&&!context.counter&&context.hostile)stacks--;
  }
  if(event==='defence'){decrement=mode===9||mode===18||(mode===5&&context.first);if(mode===7&&context.first&&remaining>=0)stacks--;}
  if(remaining>=0&&decrement)remaining--;
  a.buffRemaining[id]=remaining;a.buffs[id]=stacks;
  if(stacks<=0||(decrement&&remaining===0)){delete a.buffs[id];delete a.shields?.[id];delete a.buffRemaining[id];delete a.buffExpiry?.[id];removed.push(+id);
   if(b.buff_next){const next=typeof b.buff_next==='object'?b.buff_next[1]:b.buff_next,count=typeof b.buff_next==='object'?b.buff_next[2]??1:1;for(let i=0;i<count;i++)context.add?.(next);}
  }
 }
 return removed;
}
// JHAI 300/301: checking never consumes a prerequisite; consumption follows success.
function link(cfg,caster,target,actors){
 const q=cfg.buff_yb;if(!q)return {allowed:true,stacks:1,commit(){}};
 const group=q[1]===1?[caster]:q[1]===2?[target]:actors.filter(a=>a.hp>0&&!a.removed&&(q[1]===21?a.side===caster.side:q[1]===22?a.side!==caster.side:q[1]===23));
 const allowed=group.some(a=>a&&(q[4]===0||(a.buffs?.[q[2]]||0)>=q[4])),mode=q[3],prior=group[0]?.buffs?.[q[2]]||0,cap=cfg.buff_die||9999;
 const raw=mode===22?Math.max(1,group.reduce((sum,a)=>sum+(a?.buffs?.[q[2]]||0),0)):mode===2||mode===4?prior:mode===5?Math.floor(prior/2):mode===6||mode===9?prior+1:mode===7?prior-1:mode===8?prior*2:1;
 return {allowed,stacks:mode===22?raw:Math.max(0,Math.min(cap,raw)),commit(){if(!allowed)return;for(const a of group){if(!a)continue;const id=q[2];if([1,2,6,22].includes(mode)){delete a.buffs[id];delete a.buffRemaining?.[id];delete a.buffExpiry?.[id];}else if(mode===3){a.buffs[id]=Math.max(0,(a.buffs[id]||0)-1);if(!a.buffs[id]){delete a.buffs[id];delete a.buffRemaining?.[id];delete a.buffExpiry?.[id];}}else if(mode===7&&a.buffs[id])a.buffs[id]=1;}}};
}
// BattleRole 107/108: shield properties are consumed, not recomputed per hit.
function attachShield(a,id,defs){const b=defs[id];if(!b)return;a.shields||={};for(let i=1;i<=3;i++){const key=b['buff_type_'+i];if(['dun','hpdun','kundun'].includes(key)){a.shields[id]={value:(a.shields[id]?.value||0)+b['buff_fudu_'+i],kind:key};break;}}}
function shield(a,defs){let sum=0;for(const [id,x] of Object.entries(a.shields||{})){if(!a.buffs[id]){delete a.shields[id];continue;}sum+=Math.max(0,x.value)*(x.kind==='kundun'?1:a.maxHp);}return sum;}
function absorb(a,damage,defs,context={}){let left=Math.max(0,damage),absorbed=0;const broken=[];
 for(const [id,x] of Object.entries(a.shields||{})){if(!a.buffs[id]){delete a.shields[id];continue;}if(left<=0)break;
  const base=x.kind==='kundun'?1:a.maxHp,available=Math.max(0,x.value)*base,take=Math.min(left,available);x.value-=take/base;left-=take;absorbed+=take;
  if(x.value<=1e-12){delete a.buffs[id];delete a.buffRemaining?.[id];delete a.buffExpiry?.[id];delete a.shields[id];broken.push(+id);
   const next=defs[id]?.buff_next;if(next){const bid=typeof next==='object'?next[1]:next,n=typeof next==='object'?next[2]??1:1;for(let i=0;i<n;i++)context.add?.(bid);}
   if(x.kind==='kundun'){left=0;a.bound=false;}
  }
 }return {damage:Math.max(0,Math.round(left*1e9)/1e9),absorbed,broken};}
const api={instant,tick,link,harmful,beneficial,attachShield,shield,absorb};if(typeof module!=='undefined')module.exports=api;else root.BattleLabStatus=api;
})(globalThis);
