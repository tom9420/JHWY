(function(root){'use strict';
const gathering=typeof module!=='undefined'?require('./shared-gathering.js'):root.SharedGathering;
const items={candle:{name:'蜡烛',icon:'3701',category:'杂项'},torch:{name:'火折子',icon:'3702',category:'杂项'},shovel:{name:'铁锹',icon:'3709',category:'杂项'},rope:{name:'麻绳',icon:'3713',category:'杂项'},ricewine:{name:'米酒',icon:'3202',category:'酒食'},stone:{name:'石块',icon:'3021',category:'材料'}};
const shops={general:{name:'杂货铺',npc:'杂货铺掌柜',x:21,y:21,goods:[['candle',25,10],['torch',50,10],['shovel',40,2],['rope',50,1]]},wine:{name:'酒铺',npc:'老王',x:22,y:25,goods:[['wine',200,3],['ricewine',75,5]]}};
// Coordinates, limits and weighted yields: 1.125.73676 resource table 7239a800.
const nodes={100:{name:'赤铜矿',x:8,y:10,max:15,icon:'3022',action:'挖矿',drops:[['copper',.99],['stone',.01]]},101:{name:'松林',x:21,y:31,max:10,icon:'3012',action:'砍伐',drops:[['village_resource_3011',.05],['pine',.95]]},102:{name:'草药丛',x:23,y:3,max:10,icon:'3042',action:'采药',drops:[['village_resource_3041',.05],['village_resource_3042',.95]]}};
const day=now=>Math.floor((now+8*3600000)/86400000);
function stock(s,shop,id,now=Date.now()){const row=shops[shop]?.goods.find(g=>g[0]===id);if(!row)return 0;const rec=s.villageShops?.[shop];return Math.max(0,row[2]-(rec?.day===day(now)?rec.bought[id]||0:0));}
function node(id){return nodes[id]?{...nodes[id],id:Number(id),storage:'village'}:null;}
function remaining(s,id,now=Date.now()){const n=node(id);return n?gathering.resource(s,n,now).remaining:0;}
function toolStatus(s,id,itemDefs={}){return gathering.tool(s,node(id)||{},itemDefs);}
function duration(s,id,itemDefs={}){return toolStatus(s,id,itemDefs).duration;}
function initialize(s,id,now=Date.now()){const n=node(id);return n?gathering.initialize(s,n,now):null;}
function act(s,event,arg,pos,now=Date.now(),rng=Math.random){
 const fail=message=>({ok:false,message});if(s.scene==='cave')return fail('请先返回忘忧村。');
 if(event==='shopBuy'){
  const shop=shops[arg?.shop],row=shop?.goods.find(g=>g[0]===arg.id),n=arg?.quantity;
  if(!shop||pos.x!==shop.x||pos.y!==shop.y||!row)return fail('请到对应商铺购买。');
  if(!Number.isSafeInteger(n)||n<1)return fail('请选择有效数量。');
  if(stock(s,arg.shop,arg.id,now)<n)return fail('商品库存不足。');
  if(s.gold<row[1]*n)return fail('铜钱不足。');
  if(!(s.bag[arg.id]>0)&&Object.values(s.bag).filter(v=>v>0).length>=(s.bagCapacity||200))return fail('包裹已满。');
  s.villageShops??={};if(s.villageShops[arg.shop]?.day!==day(now))s.villageShops[arg.shop]={day:day(now),bought:{}};
  const rec=s.villageShops[arg.shop];rec.bought[arg.id]=(rec.bought[arg.id]||0)+n;s.gold-=row[1]*n;s.bag[arg.id]=(s.bag[arg.id]||0)+n;
  if(arg.id==='wine'&&s.step===6){s.history.push('到酒铺购买烧刀子');s.step=7;}
  return {ok:true,message:'购得'+(items[arg.id]?.name||'烧刀子')+' ×'+n+'，已收入包裹。'};
 }
 if(event==='gather'){
  const n=nodes[arg];if(!n||pos.x!==n.x||pos.y!==n.y)return fail('请到采集点操作。');
  const result=gathering.apply(s,node(arg),{now,rng});if(!result.ok)return result;
  if(Number(arg)===100&&s.step===25&&(s.bag.copper||0)>=10){s.history.push('采集十块赤铜');s.step=26;}
  return result;
 }
 return fail('无效操作。');
}
const api={items,shops,nodes,stock,remaining,duration,toolStatus,initialize,act};if(typeof module!=='undefined')module.exports=api;else root.WangyouVillageServices=api;
})(globalThis);
