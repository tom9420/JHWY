const A=require('node:assert/strict'),C=require('../demo/battle-lab/catalog.json'),B=require('../demo/battle-lab/buffs.json'),K=require('../demo/battle-lab/critical.js');let n=0;
for(const b of C.books)for(const m of b.moves.filter(m=>m.source.xx_prob!=null))for(let layer=1;layer<=10;layer++){
 const a={hp:5000,maxHp:10000,dex:200,int:200,layer,buffs:{},critCredit:0},d={hp:10000,maxHp:10000,buffs:{}};
 const trigger=m.source.type===23?{id:typeof m.source.zs_beidong==='object'?m.source.zs_beidong[1]:m.source.zs_beidong||21911,normal:!m.source.zs_beidong,source:{}}:m;
 const r=K.roll({category:b.category,moves:[m]},trigger,a,d,B,()=>0);A.equal(r.triggered,layer>=m.layer,m.id+' level '+layer);if(r.triggered)A(Math.abs(r.rate-m.source.xx)<1e-9);n++;
}
let a={hp:5000,maxHp:10000,layer:10,dex:200,buffs:{2854:2,2855:2,2094:1},critCredit:0},d={hp:10000,maxHp:10000};const m={id:1,layer:1,source:{type:23,xx_prob:.1,xx:1.5}},r=K.roll({category:'taolu',moves:[m]},{id:21911,normal:true,source:{}},a,d,B,()=>0);A(Math.abs(r.rate-2.4)<1e-9);A.equal(K.roll({category:'nei',moves:[m]},{id:1,source:{}},a,d,B,()=>0).triggered,false);
console.log('PASS',n,'critical level gates, multipliers, buff stacks and internal skill exclusion');
