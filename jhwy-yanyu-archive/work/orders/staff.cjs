'use strict';
module.exports=(v,m)=>{
 const shop=v.npcs.find(n=>n.id==31220);
 shop.x=17;shop.y=16;shop.guide='今日俸例和门中物资在此领取。';
 if(!v.npcs.some(n=>n.id==31202))v.npcs.push({id:'31202',name:'赵月芙',x:23,y:16,config:require('../chapter-npc-master.json')['31202'],raw:{visible:'1'},guide:'清晖殿掌事在此登记每日差事。'});
 v.trails=v.trails.filter(a=>!['库房执事','赵月芙'].includes(a[0])).concat([['库房执事',17,16],['赵月芙',23,16]]);
 for(const stop of [['清晖殿',23,16],['库房',17,16]])if(!v.stops.some(x=>x[0]===stop[0]))v.stops.push(stop);
 const hall=m.buildings.find(a=>a.inside===22+15*m.width);
 Object.assign(hall,{name:'清晖殿',action:'查看差簿',description:'赵月芙在殿前收发差事，领俸请往西行至库房。'})
}
