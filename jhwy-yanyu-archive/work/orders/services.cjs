'use strict';
const sources=require('../chapter-service-resources.json');
module.exports=function servicesFor(maps,services,items){
 for(const id of [112,316]){
  const raw=sources[id],{map,name,max:capacity,zl:action,desc:description}=raw,[x,y]=[raw.zuobiao[1],raw.zuobiao[2]];
  if(!services.gathering.some(n=>n.id===id)){
   const drops=Object.values(raw.res).map(o=>({item:o[1],name:items[o[1]].name,weight:o[2]}));
   services.gathering.push({id,map,x,y,name,description,action,capacity,drops,raw,source:'chapter-service-resources/'+id,cost:0,durationSeconds:4,restore:{units:1,intervalSeconds:86400/capacity,capacity,preserveFraction:true}})
  }
  maps[map].trails.push([name,x,y])
 }
 // 商品、价格与库存取既有商品条目，组合为各街铺的试玩货单，独立结算。
 const stock=services.shops.flatMap(a=>a.goods);
 for(const [map,x,y,name,npcName,list]of [
  ['yz',8,20,'一段酒铺','少一段',[3201,3202]],
  ['yz',16,28,'仁和药铺','施必救',[2612,3042,3048]],
  ['yz',16,21,'周记杂货','周掌柜',[3725,3708,3707,3713,2115]],
  ['qz',21,17,'卖鱼摊','卖鱼贩',[3071,3075,3076,3078]],
  ['qz',19,13,'古记酒庄','酒庄伙计',[3202,3201]],
  ['qz',13,15,'四方杂货','杂货商人',[3707,3708,3725,2115,3713]]
 ]){
  const id=String(800000+(map==='yz'?10000:20000)+x*100+y);
  const goods=list.map(num=>{
   const row=stock.find(g=>g.item===num&&g.currency==='money');if(!row)throw Error('商店缺货 '+num);
   return structuredClone(row)
  });
  const raw={id:+id,bookname:name,booktype:1,isbooking:1,sureItem:Object.fromEntries(goods.map((g,i)=>[i+1,g.raw]))};
  services.shops.push({id,map,x,y,name,npcName,goods,source:'orders/local',raw,reset:services.shops[0].reset});
  if(!maps[map].trails.some(a=>a[1]===x&&a[2]===y))maps[map].trails.push([name,x,y])
 }
}
