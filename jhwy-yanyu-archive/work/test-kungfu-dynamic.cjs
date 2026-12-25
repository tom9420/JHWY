const A=require('node:assert/strict'),K=require('../demo/wangyou-kungfu'),S=require('../demo/wangyou-story-state'),C=require('../demo/wangyou-character');C.init(S);
const s=S.fresh({name:'测试'});s.yueli=10000;s.bag={};const c=C.ensure(s);c.kungfu={taolu:[],nei:[],qing:[]};for(const d of Object.values(K.catalog))c.kungfu[d.category].push({ID:d.id,Chong:1,Level:0,Active:false});
let count=0;for(const d of Object.values(K.catalog))for(const m of d.moves){const r=K.describeMove(s,d.id,m.id);A(!/[xX]|\{\w+\}|NaN|undefined/.test(r.text),d.name+' '+m.name+' '+r.text);for(const n of Object.values(r.values))A(Number.isFinite(n));A.equal(r.unlocked,m.layer<=1);count++;}
const hp={base:1,factor:1600,scale:2.2,decay:400,mode:'saturation'};A.equal(K.parameterValue(hp,100),704);A.equal(K.parameterValue(hp,0),1);
const pro={base:.3,factor:3.2,scale:2.2,decay:400,mode:'saturation',probability:true};A(Math.abs(K.parameterValue(pro,100)-59.04)<1e-9);A.equal(K.parameterValue(pro,100000),100);A.equal(K.parameterValue({...pro,mode:'fixed',base:30},200),30);
A.equal(K.parameterValue({...hp,cap:100},1000),704);A.equal(K.parameterValue({base:.25,factor:.25,mode:'linear',probability:true},2),75);A.equal(K.parameterValue({base:1,factor:200,mode:'wound'},25),50);
const before=K.describeMove(s,22560,22561);c.allocated[2]+=100;const after=K.describeMove(s,22560,22561);A(after.values.hp>before.values.hp);
const book=K.find(s,20010);const low=K.describeMove(s,20010,20012);A(!low.unlocked);for(let i=0;i<3;i++)A(K.train(s,s,20010).ok);A(K.start(s,s,20010,1000).ok);K.settle(s,13000);const high=K.describeMove(s,20010,20012);A(high.unlocked);A.equal(high.chong,2);
const p=S.fresh({name:'伙伴'});C.ensure(p).kungfu={taolu:[],nei:[{ID:22560,Chong:10,Level:3,Active:false}],qing:[]};A.notEqual(K.describeMove(p,22560,22561).values.hp,after.values.hp);
A.equal(K.describeMove(JSON.parse(JSON.stringify(s)),22560,22561).text,after.text);
console.log('PASS: '+count+' dynamic descriptions without X/tokens; saturation/fixed/linear/wound formulas, caps, percentages, attribute changes, training/breakthrough unlock, person isolation and serialization.');
