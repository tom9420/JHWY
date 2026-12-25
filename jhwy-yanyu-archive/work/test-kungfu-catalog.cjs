const A=require('node:assert/strict'),S=require('../demo/wangyou-story-state'),C=require('../demo/wangyou-character'),F=require('../demo/vendor/wangyou-formulas'),K=require('../demo/wangyou-kungfu');C.init(S);
const expected=new Set(Object.keys(require('../demo/wangyou-kungfu-catalog')).map(Number));
A.equal(expected.size,274);for(const d of Object.values(K.catalog)){A(d.player);A(d.bookIcon);A(!/^(心法|匕首|小满|董疾|铁师叔|轻功备用|[0-9]+)$/.test(d.name));}
A.equal(K.mastered({Chong:10,Level:2}),false);A.equal(K.mastered({Chong:9,Level:3}),false);A.equal(K.mastered({Chong:10,Level:3}),true);
for(const d of Object.values(K.catalog)){A(Array.isArray(d.moves));for(const m of d.moves){A(m.name);A(m.desc);A(m.layer===null||Number.isFinite(m.layer));}}
const s=S.fresh({name:'少侠'});Object.assign(s,{partner:'苏念雪',yueli:10000});const p=S.ui.actor(s,'partner');
for(const person of [s,p]){const k=K.ensure(person);k.taolu=[{ID:20020,Chong:1,Level:3,Active:true},{ID:20010,Chong:1,Level:3,Active:false}];k.nei=[{ID:22010,Chong:1,Level:3,Active:true}];k.qing=[{ID:24010,Chong:1,Level:3,Active:true}];}
A(K.start(s,s,20020,1000).ok);
const before=JSON.stringify(s);
for(const id of [20010,22010,24010]){const r=K.start(s,s,id,2000);A.equal(r.code,'BREAKTHROUGH_BUSY');A.deepEqual(r.pending,{id:20020,name:'基础剑法',endsAt:13000,remaining:11});A.equal(JSON.stringify(s),before);}
A(K.start(s,p,22010,2000).ok,'another character may break through independently');
A(K.start(s,s,20010,13000).ok,'finished countdown must not block another skill');
A.equal(K.find(s,20020).Chong,2);A.equal(K.find(s,20010).breakthroughAt,25000);A.equal(s.yueli,10000);
const serialized=JSON.parse(JSON.stringify(s));A.equal(K.pending(serialized,15000).remaining,10);A.equal(K.pending(serialized.companions[s.partner],15000).name,'吐纳功');
console.log('PASS: '+expected.size+' unique martial records, move metadata integrity, cross-category conflict name/countdown, no resource loss or second timer, independent actors, exact-expiry transition, persistence.');
