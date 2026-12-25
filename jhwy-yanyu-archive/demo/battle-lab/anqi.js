/* Client 1.125.73676: AI 140/178/201/210, BattleRole 261–263.
 * req1 controls automatic timing; it is not a manual HP restriction. */
(function(root){'use strict';
const live=a=>a&&a.hp>0&&!a.removed;
const attrs=(c,a)=>['str','dex','con','int'].reduce((n,k)=>n+(a[k]||0)*(c[k+'_fj']||0),0);
function roll(c,a,d,{forceHit=false,skipParry=false,rng=Math.random}={}){const clamp=n=>Math.max(0,Math.min(1,n));let outcome='hit';
 if(!forceHit&&!c.forcehit){const hit=clamp((1.05+.0025*a.level)*(a.hit%100000)/((a.hit%100000)+d.dodge/(6-.04*d.level)));if(rng()>hit){if(rng()>=clamp(a.hit/1000000+(a.breakDodge||0)+(c.po_dodge||0)))return {outcome:'dodge',critical:false};outcome='break-dodge';}}
 const critical=!!c.xx_pro&&rng()<c.xx_pro;if(!skipParry){const chance=clamp(d.parry*(.5+.0035*d.level)/(d.parry+(a.speed%100000)/(.8-.0044*a.level)));if(rng()<chance)outcome=rng()<clamp(a.speed/1000000+(a.breakParry||0)+(c.po_parry||0))?'break-parry':'parry';}return {outcome,critical};}
function selfDamage(c,a,critical=1){return c.atked&&!a.lockHp?Math.max(0,(c.atked+attrs(c,a))*critical):0;}
function autoReady(c,a,actors){if(c.type===2||c.type===3)return false;const enemies=actors.filter(x=>live(x)&&x.side!==a.side),friends=actors.filter(x=>live(x)&&x.side===a.side),r=c.req1;
 if(!r)return enemies.some(x=>x.hp/x.maxHp<.3);switch(r[1]){case 1:return enemies.length>0;case 2:return enemies.some(x=>x.hp*100/x.maxHp<r[2]);case 4:return friends.some(x=>x.hp*100/x.maxHp<r[2]);case 5:return enemies.some(x=>x.hp<r[2]);default:return false;}}
function trigger(c,owner,{event,attacker,victim,normal=false,moveType=1,counter=false,blocked=false}={}){if(!live(owner)||owner.noSkill||owner.stunned||owner.isWang||counter||blocked||!normal||!live(attacker)||!live(victim)||attacker.side===victim.side)return false;
 if(c.type===3)return event==='before'&&owner.side===victim.side&&owner!==victim&&[1,4,6,9,11,12,15,19,20,21].includes(moveType)&&c.req1?.[1]===4&&victim.hp*100/victim.maxHp<c.req1[2];
 if(c.type===2&&c.req1?.[1]===3)return event==='miss'&&owner===attacker;
 if(c.type===2&&c.req1?.[1]===6)return event==='after'&&owner===victim&&owner.hp*100/owner.maxHp<c.req1[2];return false;}
function description(c){const level='暗器技巧 '+c.lv_anqi+' 级；每场一次。';if(c.type===3)return level+'自动：其他友方气血低于 '+c.req1[2]+'% 受到近身普攻时，拦截并打断。';if(c.type===2)return level+(c.req1[1]===3?'自动：自身普攻被闪避后使出钩爪，再以七成威力追击。':'自动：受到普攻后气血低于 '+c.req1[2]+'% 时反击，同时承受自身损伤。');const r=c.req1;return level+'可手动；自动条件：'+(!r?'敌方有人气血低于 30%。':r[1]===1?'可行动时。':r[1]===2?'敌方有人气血低于 '+r[2]+'%。':r[1]===4?'己方有人气血低于 '+r[2]+'%。':'敌方有人气血低于 '+r[2]+'。');}
const api={roll,autoReady,selfDamage,trigger,description};if(typeof module!=='undefined')module.exports=api;else root.BattleLabAnqi=api;
})(globalThis);
