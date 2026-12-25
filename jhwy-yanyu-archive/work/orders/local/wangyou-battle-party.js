/* Independent combatants: no shared HP pool, no early victory on the first kill. */
(function(root){'use strict';
const offsets={1:[245,60],2:[395,60],3:[170,-1],4:[320,0],5:[470,1],6:[245,-60],7:[395,-60]};
function position(stand,left){const [x,y]=offsets[stand]||offsets[3];return {x:480+(left?-x:x)*.70,y:510-y};}
function create(allies,enemies){
 const units=[...allies.map(u=>({...u,left:true})),...enemies.map(u=>({...u,left:false}))].map((u,i)=>({...u,uid:(u.left?'ally:':'enemy:')+i,maxHp:u.stats.hp,hp:u.stats.hp,home:position(u.stand,u.left),energy:u.stats.energy||0,cooldown:0}));
 const living=left=>units.filter(u=>u.left===left&&u.hp>0);
 function result(){return !living(false).length?true:!living(true).length?false:null;}
 function target(unit){return living(!unit.left).sort((a,b)=>Math.abs(a.home.y-unit.home.y)-Math.abs(b.home.y-unit.home.y)||Math.abs(a.home.x-480)-Math.abs(b.home.x-480)||a.stand-b.stand)[0];}
 function hurt(unit,damage){const n=Math.min(unit.hp,Math.max(0,Math.ceil(damage)||0));unit.hp-=n;return n;}
 return {units,living,result,target,hurt};
}
const api={position,create};if(typeof module!=='undefined')module.exports=api;else root.WangyouBattleParty=api;
})(typeof window!=='undefined'?window:globalThis);
