const A=require('node:assert/strict'),S=require('../demo/wangyou-story-state'),C=require('../demo/wangyou-character'),K=require('../demo/wangyou-kungfu');C.init(S);
const s=S.fresh({name:'少侠'});Object.assign(s,{step:11,weapon:'sword',skillLevel:1,training:0,yueli:10000,partner:'苏念雪'});const p=S.ui.actor(s,'partner');C.ensure(s);C.ensure(p);
let row=K.list(s,'taolu')[0];A.equal(row.ID,20020);A.equal(K.list(p,'taolu').length,0);A.equal(K.list(s,'nei').length,0);
for(const n of [4,8,10]){const before=s.yueli;A(K.train(s,s,20020,1000).ok);A.equal(before-s.yueli,n);}A.equal(row.Level,3);
A(K.start(s,s,20020,1000).ok);A.equal(K.start(s,s,20020,1001).ok,false);K.settle(s,12999);A.equal(row.Chong,1);K.settle(s,13000);A.equal(row.Chong,2);A.equal(s.step,12);K.settle(s,14000);A.equal(row.Chong,2);
s.bag.book_22010=1;A(K.learn(s,p,22010).ok);A.equal(s.bag.book_22010,0);A.equal(K.learn(s,p,22010).ok,false);A.equal(K.list(s,'nei').length,0);
s.bag.book_22020=1;A(K.learn(s,p,22020).ok);A(K.activate(p,22020).ok);A.equal(K.list(p,'nei').filter(x=>x.Active).length,1);A.equal(K.list(p,'nei').find(x=>x.ID===22010).Active,false);
const before=JSON.stringify(s);s.yueli=0;const empty=JSON.stringify(s);A.equal(K.train(s,p,22020,1000).ok,false);A.equal(JSON.stringify(s),empty);
const full=K.list(p,'nei')[0];full.Chong=10;full.Level=3;A.equal(K.start(s,p,full.ID,1000).ok,false);A.equal(K.train(s,p,full.ID,1000).ok,false);
const roundtrip=JSON.parse(JSON.stringify(s));A.deepEqual(K.list(roundtrip.companions[s.partner],'nei'),K.list(p,'nei'));
// Opening the page before the training-hall lesson must not hide newly learned skills.
const late=S.fresh({name:'后来'});K.ensure(late);Object.assign(late,{weapon:'staff',skillLevel:1,step:11,yueli:22});A.equal(K.list(late,'taolu')[0].ID,20040);
for(let i=0;i<3;i++)A(K.train(late,late,20040).ok);A(K.start(late,late,20040,1000).ok);
const saved=JSON.parse(JSON.stringify(late));K.settle(saved,13000);A.equal(K.find(saved,20040).Chong,2);A.equal(saved.step,12);A.equal(saved.yueli,0);
// All categories update the existing character formula, with unlocks at the right layer.
const stats=S.fresh({name:'属性'});stats.yueli=10000;stats.bag={book_22010:1,book_22020:1,book_24010:1};
const original=C.calculate(stats).values;A(K.learn(stats,stats,22010).ok);A(C.calculate(stats).values.hp>original.hp);
A(K.learn(stats,stats,24010).ok);A(C.calculate(stats).values.speed>original.speed);
const inner=K.find(stats,22010);inner.Chong=3;K.ensure(stats);A(inner.Zhaos.some(z=>z.ID===22012));
inner.Level=3;A(K.start(stats,stats,22010,1000).ok);const qing=K.find(stats,24010);qing.Level=3;A.equal(K.start(stats,stats,24010,1000).ok,false);
const fs=require('node:fs');for(const d of Object.values(K.catalog))for(const m of d.moves)if(m.image!==false)A(fs.existsSync('demo/assets/wangyou/moves/'+(m.imageId||m.id)+'.png'),'Missing move '+m.id);
console.log('PASS: old-save migration, three-category/person isolation, exact first-layer costs, timed breakthrough, no duplicate quest progression, book consumption, exclusive activation, insufficient experience, cap, serialization.');
