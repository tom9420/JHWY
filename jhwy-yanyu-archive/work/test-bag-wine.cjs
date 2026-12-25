const A=require('node:assert/strict'),S=require('../demo/wangyou-story-state.js');
const s=S.fresh({name:'少侠'});Object.assign(s,{step:7,gold:240,bag:{wine:8,medicine:2},arts:{酒艺:64}});
let before=JSON.stringify(s);A.equal(S.ui.drink(s,'hero',1).ok,false);A.equal(JSON.stringify(s),before);
s.arts.酒艺=65;before=JSON.stringify(s);
for(const n of [0,-1,1.5,9,NaN]){A.equal(S.ui.drink(s,'hero',n).ok,false);A.equal(JSON.stringify(s),before);}
A.equal(S.ui.drink(s,'partner',1).ok,false);A.equal(JSON.stringify(s),before);
A(S.ui.drink(s,'hero',2).ok);A.equal(s.bag.wine,6);A.equal(s.wineExperience,100);A.equal(s.step,7);
A(S.ui.drink(s,'hero',3).ok);A.equal(s.arts.酒艺,66);A.equal(s.wineExperience,40);
before=JSON.stringify(s);A.equal(S.act(s,'give','medicine',{x:22,y:13}).ok,false);A.equal(JSON.stringify(s),before);
A(S.act(s,'buy',null,{x:22,y:25}).ok);A.equal(s.step,7);A.equal(s.bag.wine,4);
A(S.act(s,'give','wine',{x:22,y:13}).ok);A.equal(s.step,8);A.equal(s.bag.wine,3);
before=JSON.stringify(s);A.equal(S.act(s,'give','wine',{x:22,y:13}).ok,false);A.equal(JSON.stringify(s),before);
console.log('PASS wine: requirements, atomic invalid quantity/recipient, consumption, experience, quest independence, repurchase, wrong item rejection, one-time hand-in.');
