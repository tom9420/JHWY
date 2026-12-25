const A=require('node:assert/strict'),K=require('../demo/wangyou-kungfu'),S=require('../demo/wangyou-story-state'),C=require('../demo/wangyou-character'),R=require('../demo/kungfu-review-store');C.init(S);
const table=require('./kungfu-training-tables.json'),totals={1:2492,2:11604,3:129780,4:553650,5:1455530};
let checks=0;for(const def of Object.values(K.catalog)){
 let s=S.fresh({name:'修炼验收'});s.yueli=10000000;s.bag={[def.book]:1};A(K.learn(s,s,def.id).ok);let now=1000000;
 for(let chong=1;chong<=10;chong++){
  for(let level=0;level<3;level++){A.equal(K.cost(s,def.id),table.costs[def.grade][chong-1][level]);A(K.train(s,s,def.id,now).ok);checks++;}
  if(chong===10)break;
  A.equal(K.duration(s,def.id),table.seconds[def.grade][chong-1]);A(K.start(s,s,def.id,now).ok);const end=K.find(s,def.id).breakthroughAt,before=JSON.stringify(s);A(!K.start(s,s,def.id,now).ok);A(!K.train(s,s,def.id,now).ok);A.equal(JSON.stringify(s),before);
  // Actual production save/load round trip, at both sides of the deadline.
  const mem=new Map(),storage={setItem:(k,v)=>mem.set(k,v),getItem:k=>mem.get(k)};S.save(s,storage);s=S.load(storage,{name:'修炼验收'});
  A.equal(K.settle(s,end-1),false);A.equal(K.find(s,def.id).Chong,chong);A(K.settle(s,end));A.equal(K.find(s,def.id).Chong,chong+1);A.equal(K.find(s,def.id).Level,0);A(!K.settle(s,end+86400000));now=end+1;checks++;
 }
 A(K.mastered(K.find(s,def.id)));A.equal(s.yueli,10000000-totals[def.grade]);const finished=JSON.stringify(s);A(!K.train(s,s,def.id,now).ok);A(!K.start(s,s,def.id,now).ok);A.equal(JSON.stringify(s),finished);
}
const s=S.fresh({name:'存档验收'});s.yueli=100;s.bag={book_20010:1};A(K.learn(s,s,20010).ok);const memory=new Map([['formal-save','untouched']]),store={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)},isolated={...S};const controls=R.connect(isolated,store,s);
for(let i=0;i<3;i++)A(K.train(s,s,20010,1000).ok);A(K.start(s,s,20010,1000).ok);isolated.save(s);const recovered=isolated.load();A.equal(K.find(recovered,20010).breakthroughAt,13000);A.equal(recovered.yueli,78);A(K.settle(recovered,13000));isolated.save(recovered);A.equal(K.find(isolated.load(),20010).Chong,2);A(!K.settle(isolated.load(),20000));A.equal(memory.get('formal-save'),'untouched');controls.reset();A(!memory.has(R.key));A.equal(memory.get('formal-save'),'untouched');
for(const grade of [1,2,3,4,5]){const def=Object.values(K.catalog).find(d=>d.grade===grade),s=S.fresh({name:'阅历不足'});s.yueli=0;s.bag={[def.book]:1};A(K.learn(s,s,def.id).ok);const before=JSON.stringify(s);A(!K.train(s,s,def.id,1000).ok);A.equal(JSON.stringify(s),before);}
A.equal(K.formatTime(583200),'6天18时');A.equal(K.formatTime(12),'12秒');
console.log('PASS: '+checks+' transitions over all 274 martial records, all 5 grades / 150 costs / 45 durations; full 1–10 cultivation, exact deductions, duplicate guards, production save/load, offline deadlines, once-only settlement, independent trial storage and reset.');
