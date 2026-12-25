const assert=require('node:assert/strict'),C=require('../demo/wangyou-character.js'),F=require('../demo/vendor/wangyou-formulas.js'),S=require('../demo/wangyou-story-state.js');C.init(S);
const s=S.fresh({name:'少侠'}),c=C.ensure(s);c.base=[10,10,10,10];c.aptitude=[0,0,0,0];c.level=20;
for(const m of C.meridians)for(const direction of ['forward','reverse'])for(const nodes of [1,5,10]){c.meridians={[m.id]:{nodes,direction}};const r=C.rawRole(s),j=r.JingMais[0],cfg=F.kongfu.jingmai[j.ID];assert.equal(cfg.name.replace(/\s/g,''),m.name);assert.equal(j.Index,nodes+1);assert.equal(j.Order,direction==='forward'?1:-1);for(const n of Object.values(C.calculate(s).values))assert(Number.isFinite(n));}
c.meridians={};s.weapon='sword';s.skillLevel=4;let r=C.calculate(s);assert.equal(F.rate(1,4,0),.41);assert.equal(r.reference.skill.taoluAtk,Math.floor(F.kongfu.taolu[20020].atk*.41));
c.kungfu={taolu:[{ID:20020,Chong:4,Level:0,Active:false}]};assert.equal(C.calculate(s).reference.skill.taoluAtk,0);
c.kungfu={taolu:[]};s.mastery=[0,0,0,0,0,1000];assert.equal(C.calculate(s).values.qi,3);
for(const m of C.meridians){c.meridians[m.id]={nodes:10,direction:'forward'};}for(const [key,b]of Object.entries(C.calculate(s).breakdown))assert(Math.abs(Object.entries(b).filter(([k])=>k!=='total').reduce((n,[,v])=>n+v,0)-b.total)<1e-7,key);
console.log('PASS: 120 meridian name/direction/progress mappings, actual martial rate, inactive martial exclusion, inner mastery Qi, complete breakdown reconciliation.');
