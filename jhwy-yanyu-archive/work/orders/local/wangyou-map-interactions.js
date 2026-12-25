/* Shared object identity and cancellable interaction flow for village/interior maps. */
(function(root){'use strict';
const C=typeof module!=='undefined'?require('./wangyou-cave-config.js'):root.WangyouCaveConfig;
const roster=(ids,stands)=>ids.map((id,i)=>({...C.npcs[id],stand:stands?.[i]||i+1}));
const boss=roster(C.boss.map(n=>n.id),C.boss.map(n=>n.stand)),ambush=roster(C.ambush.map(n=>n.id),C.ambush.map(n=>n.stand));
const enemies={};for(const [position,ids] of Object.entries({'6,16':[30121],'10,9':[30121,30122],'13,6':[30122,30123]})){const group=roster(ids);enemies[position]={id:ids.join('|'),name:group.map(n=>n.name).join('、'),roster:group,stats:group[0].stats};}
const containers={village:C.containers.filter(o=>o.scene==='village'),cave:C.containers.filter(o=>o.scene==='cave')};
function enemyAt(s,p){if(s.scene!=='cave')return null;const e=enemies[p.x+','+p.y],key='cave:'+p.x+','+p.y;return e&&!s.defeated?.[key]?{...e,key}:null;}
function objectsAt(s,p){return (containers[s.scene||'village']||[]).filter(o=>o.x===p.x&&o.y===p.y);}
function create(host){
 let timer=null,generation=0;
 function cancel(){generation++;clearTimeout(timer);timer=null;}
 function inspect(name,description,target,operations=[]){
  cancel();const origin={...host.position()};
  const search=()=>{
   cancel();const token=generation;
   if(!host.available(origin))return;
   host.dialog(name,'正在搜索…');const active=host.current();
   timer=setTimeout(()=>{timer=null;if(token!==generation||!host.available(origin)||host.current()!==active)return;
    const result=host.search(target);if(!result)return;
    if(result.choice==='pickaxe')host.dialog(name,result.message,[['取得铁镐',()=>{const r=host.takePickaxe();if(r?.ok)host.dialog(name,r.message||'取得铁镐。');}]]);
    else host.dialog(name,result.message,[...operations,['搜索',search]]);
   },3000);
  };
  host.dialog(name,description,[...operations,['搜索',search]]);
 }
 return {inspect,cancel};
}
const api={enemies,containers,boss,ambush,enemyAt,objectsAt,create};if(typeof module!=='undefined')module.exports=api;else root.WangyouMapInteractions=api;
})(typeof window!=='undefined'?window:globalThis);
