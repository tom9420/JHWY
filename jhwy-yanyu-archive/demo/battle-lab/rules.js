/* Pinned 1.125.73676: BattleRole getReplaceSkill (170), isReq2OK (176).
 * Explicit conditions, not keyword matching against descriptions.
 */
(function(root){'use strict';
const values=o=>o&&typeof o==='object'?Object.keys(o).sort((a,b)=>a-b).map(k=>o[k]):[o];
const stacks=(a,id)=>Number(a?.buffs?.[id]||0),live=a=>a.hp>0&&!a.removed;
const compare=(a,op,b)=>op==='>'?a>b:op==='<'?a<b:op==='>='?a>=b:op==='<='?a<=b:op==='='?a===b:false;
function value(raw,a){
 if(raw==null)return 0;if(typeof raw==='number')return raw;
 const b=Number(raw[1])||0,key=raw[2],f=Number(raw[3])||0;
 if(key==='wound')return b*f*Math.max(0,1-a.hp/a.maxHp);
 if(key==='morebf'){let n=b;for(let i=4;raw[i]!=null;i+=2)n+=stacks(a,raw[i])*(raw[i+1]||0);return n;}
 if(String(key).startsWith('buff_'))return b+stacks(a,String(key).slice(5))*f;
 const attr=key==='curmp'?a.qi:a[key];if(!Number.isFinite(attr))throw Error('未接入原始属性 '+key);
 const scale=key==='curmp'?3*attr/(400+attr):['neij','gangqi'].includes(key)?3*attr/(4000+attr):2.2*attr/(400+attr);
 const n=b*(1+(f-1)*scale);return Math.abs(n)>1?Math.floor(n+1e-6):n;
}
function condition(req,a,t,others,context={}){
 if(req==null)return true;const k=req[1],v=req[2],n=req[3],own=stacks(a,v),enemy=stacks(t,v);
 switch(k){
 case 'sjhp_low':return !!t&&t.hp<t.maxHp*v;
 case 1:return a.hp<a.maxHp*v;
 case 3:return (a.moves||[]).includes(v);
 case 4:return context.event==='hurt';case 5:return context.event==='round';
 case 12:return own>0;
 case 13:return !!t&&values(req).slice(1).some(id=>stacks(t,id)>0);
 case 14:return !!context.trigger&&!context.trigger.normal&&context.triggerCategory==='taolu';
 case 15:return !!context.trigger?.normal;
 case 17:return context.event==='start';
 case 18:return others.filter(live).length>=v;
 // These two windows are resolved by JHAI proto 182 after hit/parry results,
 // rather than by BattleRole.isReq2OK alone.
 case 20:return context.outcomes?.some(o=>o==='dodge'||o==='parry')??false;
 case 21:return context.outcomes?.some(o=>o==='dodge')??false;
 case 26:return !!context.trigger&&(context.trigger.normal||context.triggerClass===v);
 case 31:return context.trigger?.id===v;
 case 33:return context.event==='hurt'&&!!t&&compare(a.hp/a.maxHp,v,t.hp/t.maxHp);
 case 38:return !!t&&t.hp<v+stacks(a,n)*req[4]&&(context.followId===21834||context.followId===73024?!t.lockHp:true);
 case 41:return !!context.trigger&&(context.trigger.normal||context.triggerCategory==='taolu')&&(context.trigger.source?.range==null||context.trigger.source.range>=200);
 case 45:return own>=n;
 case 48:return others.some(o=>live(o)&&stacks(o,v)>0);
 case 49:return own===n;
 case 51:return a.qi>=v;
 case 57:return !!context.trigger?.normal&&!!t&&compare(t.hp/t.maxHp,v,a.hp/a.maxHp);
 case 58:return values(req).slice(1).some(id=>(a.equipment||[]).includes(id));
 case 59:return context.event==='otherskill'&&context.trigger?.normal&&context.weaponType===v;
 case 60:return context.event==='hurt'&&!!context.trigger&&!context.trigger.normal&&(!(v>0)||context.attackerNeiProp===v)&&(!(n>0)||stacks(a,n)>0);
 case 64:return !!context.trigger&&!context.trigger.normal&&[1,11,21].includes(context.trigger.source?.type);
 case 70:return Number.isFinite(context.hurtcount)&&compare(context.hurtcount,n||'=',v);
 case 73:return !!t&&enemy>=n;
 case 75:return !!t&&own>0&&(n==='>='?own>=t.hp/t.maxHp*100:n==='<='?own<=t.hp/t.maxHp*100:false);
 case 105:return a.hp<a.maxHp*v&&(n===0?!!context.trigger:n===1?!!context.trigger?.normal:n===2?!!context.trigger&&!context.trigger.normal:false);
 case 106:return !!context.isparry;
 case 107:return !!context.iscrit;
 case 109:return context.event==='aura';
 case 110:{const defs=context.buffDefinitions||{},ids=Object.keys(a.buffs||{}).filter(id=>stacks(a,id)>0);return ids.some(id=>defs[id]?.debuff===0&&![100,300,400].includes(defs[id]?.class))&&ids.some(id=>defs[id]?.debuff===1);}
 case 112:{if(!context.actors)return false;const friends=context.actors.filter(x=>live(x)&&x.side===a.side).length,foes=context.actors.filter(x=>live(x)&&x.side!==a.side).length;return compare(foes,v,friends);}
 case 115:for(let i=2;req[i]!=null;i+=3){const s=stacks(a,req[i]),op=req[i+1],limit=req[i+2];if(op==='<'?s<limit:op==='>'?s>limit:op==='='?s===limit:false)return true;}return false;
 default:throw Error('尚未接入原始条件 '+k);
 }
}
function replacement(book,move,a,t,others,rng=Math.random){
 for(const m of book.moves){const s=m.source;
  if(!m.action||m.layer>(a.layer??10))continue;
  if(s.type!==11&&!(s.type===12&&move.normal))continue;
  if(s.type===11&&!values(s.zs_beidong).includes(move.id))continue;
  if(!condition(s.req2,a,t,others))continue;
  if(rng()<Math.max(0,Math.min(1,value(s.pro,a))))return m;
 }
 return move;
}
function placements(phase,action,caster,targets,center){
 // JHBaseRole.playAttackEffect: 666/888 are ONE effect at caster,
 // 333 is one effect per resolved target, 999 is opposite stand 4.
 if(phase.command==='effectsj')return targets.map(target=>({x:target.x,y:target.y,z:target.y+2,target}));
 if(phase.command==='effectcenter')return [{...center,z:10000,targets}];
 if(phase.command==='effectfen'||phase.command==='effectmore')return [{x:caster.x,y:caster.y,z:phase.command==='effectmore'||action.raw.atktype===12?10000:caster.y+2,targets}];
 if(action.raw.atktype===3&&targets[0])return [{x:targets[0].home.x,y:targets[0].home.y,targets}];
 return [{x:caster.x,y:caster.y,targets}];
}
const api={value,condition,replacement,placements};if(typeof module!=='undefined')module.exports=api;else root.BattleLabRules=api;
})(typeof window!=='undefined'?window:globalThis);
