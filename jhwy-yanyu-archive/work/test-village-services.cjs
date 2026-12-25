const assert=require('node:assert/strict'),S=require('../demo/wangyou-story-state'),V=require('../demo/wangyou-village-services');
let s=S.fresh();s.gold=1000;const shop={x:21,y:21},buy={shop:'general',id:'torch',quantity:2};
assert(S.act(s,'shopBuy',buy,shop).ok);assert.equal(s.bag.torch,2);assert.equal(s.gold,900);assert.equal(V.stock(s,'general','torch'),8);
s=JSON.parse(JSON.stringify(s));assert.equal(V.stock(s,'general','torch'),8);assert(!S.act(s,'shopBuy',{...buy,quantity:9},shop).ok);assert(!S.act(s,'shopBuy',{...buy,quantity:NaN},shop).ok);assert(!S.act(s,'shopBuy',buy,{x:22,y:21}).ok);assert.equal(s.gold,900);
s.bagCapacity=1;assert(!S.act(s,'shopBuy',{...buy,id:'rope'},shop).ok);s.bagCapacity=200;assert(S.act(s,'shopBuy',{...buy,id:'rope',quantity:1},shop).ok);assert.equal(V.stock(s,'general','rope'),0);assert.equal(V.stock(s,'general','rope',Date.now()+86400000),1);
for(const id of ['101','102']){s=S.fresh();const n=V.nodes[id];for(let i=0;i<n.max;i++)assert(V.act(s,'gather',id,n,Date.now(),()=>.5).ok);assert.equal(V.remaining(s,id),0);s=JSON.parse(JSON.stringify(s));assert(!V.act(s,'gather',id,n,Date.now()+86400000).ok);assert.equal(s.bag[id==='101'?'pine':'village_resource_3042'],10);}
s=S.fresh();s.step=25;s.bag.pickaxe=1;for(let i=0;i<10;i++)assert(V.act(s,'gather','100',V.nodes[100],Date.now(),()=>0).ok);assert.equal(s.step,26);assert.equal(V.remaining(s,100),5);assert.equal(s.bag.copper,10);
s=S.fresh();s.gold=200;s.step=6;assert(S.act(s,'shopBuy',{shop:'wine',id:'wine',quantity:1},{x:22,y:25}).ok);assert.equal(s.step,7);assert.equal(s.bag.wine,1);assert.equal(s.gold,0);
console.log('PASS purchases, exact quantities, stock, insufficient inventory/funds validation, reload, daily stock, finite gathering and mainline transition');
