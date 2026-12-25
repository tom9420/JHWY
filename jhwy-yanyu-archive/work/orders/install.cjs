'use strict';
const fs=require('node:fs');
module.exports=function install(data,maps,services,items){
 const root='/assets/jianghu/',base=data.get(root+maps.lingyue.path);
 if(!base)throw Error('未加载明月山');
 const assets=new Map();
 for(const key of ['lingyue','yz','qz']){
  const v=maps[key]??={key};
  const m=require('./'+key+'.cjs')(structuredClone(base),v);
  require('./rooms.cjs')(m,v);
  if(key==='lingyue')require('./staff.cjs')(v,m);
  data.set(root+v.path,m);
  for(const t of m.sets)if(t.image.startsWith('../orders/')){
    const url=root+'orders/'+t.name+'.png';
    if(!assets.has(url))assets.set(url,fs.readFileSync(__dirname+'/art/'+t.name+'.png'))
  }
 }
 require('./services.cjs')(maps,services,items);
 maps.xyl_gate.name='血衣楼山门';
 return assets
}
