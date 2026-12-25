const A=require('node:assert/strict'),fs=require('node:fs');
const K=require('../demo/wangyou-kungfu'),S=require('../demo/wangyou-story-state'),C=require('../demo/wangyou-character');C.init(S);
const source=new Map(require('./kungfu-WuXueData.json')['武学'].map(d=>[+d.id,d]));
let count=0;
for(const d of Object.values(K.catalog)){
 const ref=source.get(d.id);A(ref,d.name);A.equal(d.moves.length,ref['招式'].length,d.name);
 A.equal(new Set(d.moves.map(m=>m.id)).size,d.moves.length);
 for(const m of d.moves){count++;const z=ref['招式'].find(z=>+z.id===m.id);A(z);A.equal(m.name,z['名称']);A.equal(m.layer,z['重数']);A.equal(m.active,z['类型']==='主动');
  A(!/待核对|招式\s*\d|\{\w+\}|undefined|NaN/.test(m.name+m.desc),d.name+':'+m.name);
  A(m.desc.length>5);A(m.image);A(fs.existsSync('demo/assets/wangyou/moves/'+m.imageId+'.png'));
 }
}
A.equal(count,1246);
A.deepEqual(K.catalog[22560].moves.map(m=>[m.name,m.layer]),[['指落弦鸣',1],['清音流转',3],['银瓶乍破',5],['天籁之音',7],['曲终人散',10]]);
A.deepEqual(K.catalog[24040].moves.map(m=>[m.name,m.layer]),[['行道',1],['论道',3],['悟道',7],['万道如一',9],['万法通融',10]]);
A.match(K.catalog[22560].moves[1].desc,/150\+X/);A.match(K.catalog[24040].moves[0].desc,/85%/);
// Import must survive learning, activation and serialization without the old reserved names.
const s=S.fresh({name:'少侠'});s.bag={book_22560:1,book_24040:1};
for(const id of [22560,24040]){A(K.learn(s,s,id).ok);A(K.activate(s,id).ok);A(K.find(s,id).Active);}
A(C.ensure(s).innerSkills.includes('百弦经'));
for(const [key,val] of Object.entries(C.calculate(s).values))if(typeof val==='number')A(Number.isFinite(val),key);
const restored=JSON.parse(JSON.stringify(s));for(const id of [22560,24040])A(K.find(restored,id).Active);
console.log('PASS: all 274 player records / 1,246 move names, unlocks, types, descriptions and image files; both new books learn/activate/save safely.');
