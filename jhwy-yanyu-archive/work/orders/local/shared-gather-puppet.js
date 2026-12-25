/* Original 1.125.73676 ordinary gathering puppets. No IO; mutations belong in host atomic commits. */
(function(root){'use strict';
const gathering=typeof module!=='undefined'?require('./shared-gathering.js'):root.SharedGathering;
const items=Object.fromEntries([[3733,'丙型傀儡Ⅰ',60],[3734,'丙型傀儡Ⅱ',70],[3735,'丙型傀儡Ⅲ',80],[3736,'丙型傀儡M',100],[8442,'丙型傀儡Ⅰ改',80],[8443,'丙型傀儡Ⅲ改',100]].map(([id,name,efficiency])=>[id,{id,originalId:id,icon:String(id>8000?(id===8442?3733:3735):id),name,efficiency,iconPath:'assets/jianghu/mall/'+id+'.png',category:'杂项',rewardItem:true,desc:`放置在资源点后自动采集，采集效率${efficiency}%。放置超过一小时后可收回。`} ]));
const fail=message=>({ok:false,message}), key=n=>`${n.map||(n.storage==='village'?'wyc':'')}:${n.id}`, validTime=t=>Number.isSafeInteger(t)&&t>=0;
function validNode(n){return n&&n.id!==undefined&&Number.isSafeInteger(Number(n.capacity??n.max))&&Number(n.capacity??n.max)>0&&Array.isArray(n.drops)&&n.drops.length>0&&n.drops.every(d=>d&&typeof d==='object');}
function state(s){s.gatherPuppets??={giftClaimed:false,placements:{}};s.gatherPuppets.placements??={};return s.gatherPuppets;}
function bagKey(s,id,defs={}){return Object.keys(s.bag||{}).find(k=>s.bag[k]>0&&(Number(k)===id||Number(defs[k]?.originalId)===id||Number(s.rewardItemDefinitions?.[k]?.originalId)===id))||String(id);}
function fits(s,rewards){return new Set([...Object.keys(s.bag||{}).filter(k=>s.bag[k]>0),...Object.keys(rewards).filter(k=>rewards[k]>0)]).size<=(s.bagCapacity||200);}
function register(s,id){s.rewardItemDefinitions??={};s.rewardItemDefinitions[id]={...s.rewardItemDefinitions[id],...items[id]};}
function gift(s){if(s.gatherPuppets?.giftClaimed)return fail('本存档已领取试玩傀儡。');if(!fits(s,{'3735':1}))return fail('包裹已满。');s.bag??={};s.bag[3735]=(s.bag[3735]||0)+1;register(s,3735);state(s).giftClaimed=true;return {ok:true,item:3735,quantity:1,message:'获得试玩丙型傀儡Ⅲ ×1（每档一次）。'};}
function preview(s,n,{now=Date.now()}={}){if(!validNode(n)||!validTime(now))return fail('资源点或时间无效。');const placement=s.gatherPuppets?.placements?.[key(n)]||null,record=gathering.resource(s,n,now);return {ok:true,placement:placement?{...placement}:null,remaining:record.remaining,capacity:Number(n.capacity??n.max),efficiency:items[placement?.item]?.efficiency||0,canRemove:!!placement&&now>placement.placedAt+3600000,removeAfter:placement?placement.placedAt+3600000:null,message:placement?'傀儡正在采集；收取时按效率结算当前资源。':'尚未放置傀儡。'};}
function deploy(s,n,itemId,{now=Date.now(),itemDefs={}}={}){const p=preview(s,n,{now}),id=Number(itemId);if(!p.ok)return p;if(!items[id])return fail('不支持此傀儡。');if(p.placement)return fail('此处已经放置了其他傀儡。');const k=bagKey(s,id,itemDefs);if(!Number.isSafeInteger(s.bag?.[k])||s.bag[k]<1)return fail('包裹中没有对应傀儡。');gathering.initialize(s,n,now);s.bag[k]--;state(s).placements[key(n)]={item:id,placedAt:now,map:n.map||(n.storage==='village'?'wyc':''),nodeId:n.id,name:n.name};return {ok:true,message:'已放置'+items[id].name+'。'};}
function collect(s,n,{now=Date.now(),rng=Math.random,itemDefs={}}={}){const p=preview(s,n,{now});if(!p.ok)return p;if(!p.placement)return fail('尚未放置傀儡。');const invalid=placementError(s,n,p.placement,now);if(invalid)return fail(invalid);if(!p.remaining)return fail('当前傀儡没有可以采集的资源。');const drops=n.drops.map(d=>Array.isArray(d)?{item:d[0],weight:d[1]}:d),sum=drops.reduce((a,d)=>a+Number(d.weight),0);if(!items[p.placement.item]||!Number.isSafeInteger(p.remaining)||!Number.isFinite(sum)||sum<=0||drops.some(d=>d.item===undefined||!Number.isFinite(Number(d.weight))||Number(d.weight)<0))return fail('采集配置不正确。');const candidates=Object.fromEntries(drops.filter(d=>d.weight>0).map(d=>[bagKey(s,Number(d.item),itemDefs)===String(Number(d.item))?String(d.item):bagKey(s,Number(d.item),itemDefs),1]));if(!fits(s,candidates))return fail('包裹已满，请先整理包裹。');const rewards={};function random(){const v=rng();if(!Number.isFinite(v)||v<0||v>=1)throw Error('rng');return v;}
try{for(let i=0;i<p.remaining;i++){if(random()*100>=p.efficiency)continue;let roll=random()*sum,drop=drops[drops.length-1];for(const d of drops){roll-=Number(d.weight);if(roll<0){drop=d;break;}}let k=String(drop.item);if(Number.isFinite(Number(drop.item)))k=bagKey(s,Number(drop.item),itemDefs);rewards[k]=(rewards[k]||0)+1;}}catch{return fail('采集随机结果无效。');}
if(Object.entries(rewards).some(([k,q])=>!Number.isSafeInteger((s.bag?.[k]||0)+q)))return fail('包裹数量异常。');
const rec=gathering.resource(s,n,now),next={remaining:0,updatedAt:rec.remaining===p.capacity?now:rec.updatedAt};if(n.storage==='village'||n.map==='wyc'){s.villageResources??={};s.villageResources[n.id]={...next,used:p.capacity};}else{s.journey??={};s.journey.resources??={};s.journey.resources[n.id]=next;}s.bag??={};for(const [k,q] of Object.entries(rewards))s.bag[k]=(s.bag[k]||0)+q;const receiptRewards=Object.entries(rewards).map(([item,quantity])=>({item,quantity}));state(s).lastReceipt={at:now,rewards:receiptRewards.map(r=>({...r})),points:[{key:key(n),map:n.map||(n.storage==='village'?'wyc':''),nodeId:n.id,name:n.name,attempts:p.remaining,rewards:receiptRewards.map(r=>({...r}))}],attempts:p.remaining};return {ok:true,rewards:receiptRewards,attempts:p.remaining,message:Object.keys(rewards).length?'傀儡采集所得已收入包裹。':'本次采集未获得资源。'};}
function remove(s,n,{now=Date.now(),itemDefs={}}={}){const p=preview(s,n,{now});if(!p.ok)return p;if(!p.placement)return fail('尚未放置傀儡。');const invalid=placementError(s,n,p.placement,now);if(invalid)return fail(invalid);if(!p.canRemove)return fail('傀儡放置一小时后才能收回。');const k=bagKey(s,p.placement.item,itemDefs);if(!fits(s,{[k]:1}))return fail('包裹已满。');s.bag??={};s.bag[k]=(s.bag[k]||0)+1;register(s,p.placement.item);delete state(s).placements[key(n)];return {ok:true,message:'已收回傀儡，资源仍留在采集点。'};}
function list(s){return Object.entries(s.gatherPuppets?.placements||{}).map(([key,p])=>({key,...p}));}
// Stage all ordinary single-node collections, then publish only their resource/bag writes.
// Unknown node definitions remain deployed; a known but invalid node aborts the batch.
function collectAll(s,nodes,{now=Date.now(),rng=Math.random,itemDefs={}}={}){
 if(!Array.isArray(nodes)||!validTime(now))return fail('资源点或时间无效。');
 const definitions=new Map(nodes.filter(n=>n&&n.id!==undefined).map(n=>[key(n),n]));
 let draft;try{draft=structuredClone(s);}catch{return fail('存档状态无效。');}
 const results=[],rewards={};let attempts=0,collected=0;
 for(const [nodeKey,placement] of Object.entries(s.gatherPuppets?.placements||{})){
  const n=definitions.get(nodeKey);
  if(!n){results.push({key:nodeKey,status:'unsupported',message:'资源点暂不支持收取，保留原部署。'});continue;}
  const invalid=placementError(draft,n,placement,now);
  if(invalid)return {...fail(invalid),rewards:[],results:[...results.map(r=>({...r,status:r.status==='collected'?'rolledBack':r.status})),{key:nodeKey,status:'failed',message:invalid}]};
  const p=preview(draft,n,{now});
  if(!p.ok)return {...p,rewards:[],results};
  if(!p.remaining){results.push({key:nodeKey,status:'empty',rewards:[],attempts:0});continue;}
  const result=collect(draft,n,{now,rng,itemDefs});
  if(!result.ok)return {...result,rewards:[],results:[...results.map(r=>({...r,status:r.status==='collected'?'rolledBack':r.status})),{key:nodeKey,status:'failed',message:result.message}]};
  results.push({key:nodeKey,status:'collected',...result});collected++;attempts+=result.attempts;
  for(const reward of result.rewards)rewards[reward.item]=(rewards[reward.item]||0)+reward.quantity;
 }
 if(collected){s.bag=draft.bag;if(draft.villageResources)s.villageResources=draft.villageResources;if(draft.journey?.resources){s.journey??={};s.journey.resources=draft.journey.resources;}state(s).lastReceipt={at:now,rewards:Object.entries(rewards).map(([item,quantity])=>({item,quantity})),points:results.filter(r=>r.status==='collected').map(r=>{const n=definitions.get(r.key);return {key:r.key,map:n.map||(n.storage==='village'?'wyc':''),nodeId:n.id,name:n.name,attempts:r.attempts,rewards:r.rewards.map(v=>({...v}))};}),attempts};}
 return {ok:true,rewards:Object.entries(rewards).map(([item,quantity])=>({item,quantity})),results,collected,attempts,message:collected?'已收取 '+collected+' 处傀儡的采集所得。':'当前没有可收取的傀儡资源。'};
}
function placementError(s,n,p,now){
 if(!validNode(n)||!p||!items[p.item]||!validTime(p.placedAt))return '傀儡或资源点状态无效。';
 const record=n.storage==='village'||n.map==='wyc'?s.villageResources?.[n.id]:s.journey?.resources?.[n.id];
 if(now<p.placedAt||(record?.updatedAt!==undefined&&(!validTime(record.updatedAt)||now<record.updatedAt)))return '时间异常，请恢复正常时间后收取。';
 if(record?.remaining!==undefined&&(!Number.isSafeInteger(record.remaining)||record.remaining<0||record.remaining>Number(n.capacity??n.max)))return '资源数量异常。';
 if(Object.values(s.bag||{}).some(q=>!Number.isSafeInteger(q)||q<0))return '包裹数量异常。';
 return null;
}
function drawMarker(ctx,icon,pos,s,map,id,remaining,now){
 if(!icon?.naturalWidth)return;
 const active=!!s?.gatherPuppets?.placements?.[map+':'+id];
 ctx.save();
 ctx.translate(pos.x,pos.y);
 ctx.globalAlpha=remaining||active?1:.4;
 ctx.drawImage(icon,-16,-16,32,32);
 if(active){
  // A jade mechanism at the rim leaves the resource illustration readable.
  const phase=now*Math.PI/1800;
  ctx.beginPath();ctx.arc(0,0,16.5,0,Math.PI*2);
  ctx.strokeStyle='#15362f';ctx.lineWidth=4;ctx.stroke();
  ctx.strokeStyle='#82e2ca';ctx.lineWidth=1.6;ctx.stroke();
  ctx.translate(12,10);
  ctx.rotate(phase);
  ctx.beginPath();
  for(let tooth=0;tooth<8;tooth++){
   for(const [offset,r] of [[0,8],[.16,11],[.55,11],[.71,8]]){
    const a=(tooth+offset)*Math.PI/4;
    ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);
   }
  }
  ctx.closePath();ctx.fillStyle='#b2ecd4';ctx.fill();
  ctx.strokeStyle='#102e2a';ctx.lineWidth=1.8;ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,6,0,Math.PI*2);ctx.fillStyle='#15564e';ctx.fill();
  ctx.rotate(-phase);ctx.fillStyle='#e4fff1';
  ctx.fillRect(-3,-2,2,4);ctx.fillRect(1,-2,2,4);
  ctx.globalAlpha=.45+.4*Math.sin(phase*2);
  ctx.beginPath();ctx.arc(-22,-23,2.6,0,Math.PI*2);ctx.fill();
 }
 ctx.restore();
}
const api={drawMarker,items,key,gift,deploy,preview,collect,collectAll,remove,list};if(typeof module!=='undefined')module.exports=api;else root.SharedGatherPuppet=api;
})(globalThis);
