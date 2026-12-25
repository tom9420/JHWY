/* Shared gathering rules. Queries never mutate; hosts persist initialize/apply atomically. */
(function(root){'use strict';
const capacity=n=>Number(n.capacity??n.max), village=n=>n.storage==='village'||n.map==='wyc';
function previous(s,n){return village(n)?s.villageResources?.[n.id]:s.journey?.resources?.[n.id];}
function resource(s,n,t=Date.now()){
 const cap=capacity(n),old=previous(s,n),legacy=village(n)&&Number(n.id)===100?(s.step>=26?10:Number(s.bag?.copper||0)):0;
 let remaining=Math.max(0,Math.min(cap,Number(old?.remaining??(cap-(old?.used??legacy)))));
 if(!Number.isFinite(remaining))remaining=0;
 let updatedAt=Number(old?.updatedAt??t);if(!Number.isFinite(updatedAt)||updatedAt>t)updatedAt=t;
 if(remaining>=cap)return {remaining:cap,updatedAt:t};
 const period=Number(n.restore?.intervalSeconds||0)*1000,units=Number(n.restore?.units||1);
 if(period>0){const ticks=Math.floor(Math.max(0,t-updatedAt)/period);remaining=Math.min(cap,remaining+ticks*units);updatedAt+=ticks*period;if(remaining>=cap)updatedAt=t;}
 return {remaining,updatedAt};
}
function write(s,n,record){if(village(n)){s.villageResources??={};s.villageResources[n.id]={...record,used:capacity(n)-record.remaining};}else{s.journey??={};s.journey.resources??={};s.journey.resources[n.id]=record;}}
function initialize(s,n,t=Date.now()){const record=resource(s,n,t);write(s,n,record);return record;}
function tool(s,n,itemDefs={}){
 const sign=n.sign??n.raw?.sign??({'挖矿':10,'采药':12,'采集':11,'砍伐':13}[n.action]);
 const ids={10:[3724,3708],11:[3723,3707],12:[3723,3707],13:[3726,3725],140:[2328,2327]}[sign]||[];
 for(let i=0;i<ids.length;i++){const id=ids[i],key=Object.keys(s.bag||{}).find(key=>s.bag[key]>0&&[Number(key),key==='pickaxe'?3708:0,Number(itemDefs[key]?.originalId),Number(itemDefs[key]?.icon),Number(s.rewardItemDefinitions?.[key]?.originalId),Number(s.rewardItemDefinitions?.[key]?.icon)].includes(id));if(key)return {ok:true,id,key,duration:i===0?500:2000,durable:i===1,max:id===2327?40:50};}
 const required=n.requiredTool||n.tool;return {ok:!required,duration:Number(n.durationSeconds||4)*1000,...(required?{message:'需要携带铁镐才能挖矿。'}:{})};
}
function apply(s,n,{now=Date.now(),rng=Math.random,itemDefs={},cancelled=false}={}){
 const fail=message=>({ok:false,message});if(cancelled)return fail('采集已取消。');
 const selected=tool(s,n,itemDefs);if(!selected.ok)return selected;
 const record=resource(s,n,now);if(record.remaining<1)return fail('此处资源已采尽。');
 const drops=(n.drops||[]).map(d=>Array.isArray(d)?{item:d[0],weight:d[1]}:d),sum=drops.reduce((a,d)=>a+Number(d.weight),0);
 if(!drops.length||!Number.isFinite(sum)||sum<=0||drops.some(d=>!Number.isFinite(Number(d.weight))||d.weight<0))return fail('采集配置不正确。');
 if(drops.some(d=>!(s.bag?.[d.item]>0))&&Object.values(s.bag||{}).filter(v=>v>0).length>=(s.bagCapacity||200))return fail('包裹已满，请先整理包裹。');
 const random=Number(rng());if(!Number.isFinite(random)||random<0||random>=1)return fail('采集随机结果无效。');
 let roll=random*sum,drop=drops[drops.length-1];for(const d of drops){roll-=d.weight;if(roll<0){drop=d;break;}}
 s.bag??={};s.bag[drop.item]=Number(s.bag[drop.item]||0)+1;
 write(s,n,{remaining:record.remaining-1,updatedAt:record.remaining===capacity(n)?now:record.updatedAt});
 let broken=false;if(selected.durable){s.journey??={};s.journey.toolDurability??={};const left=(s.journey.toolDurability[selected.id]??selected.max)-1;broken=left<=0;s.journey.toolDurability[selected.id]=broken?selected.max:left;if(broken)s.bag[selected.key]--;}
 return {ok:true,item:drop.item,quantity:1,broken,message:(drop.name?drop.name+' ×1':'采集所得已收入包裹。')+(broken?'；工具已损坏':'')};
}
const api={resource,tool,apply,initialize};if(typeof module!=='undefined')module.exports=api;else root.SharedGathering=api;
})(globalThis);
