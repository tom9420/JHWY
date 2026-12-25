const A=require('node:assert/strict'),C=require('../demo/wangyou-character.js'),S=require('../demo/wangyou-story-state.js');C.init(S);
function fresh(name){const s=S.fresh({name:'少侠'}),c=C.ensure(s);Object.assign(c,{free:100,level:20,base:[10,10,10,10],aptitude:[0,0,0,0],extraTalents:[],innerSkills:name?[name]:[]});s.equipment={};return s;}
for(let i=0;i<4;i++){let s=fresh(),v=[0,0,0,0];v[i]=4;A.equal(C.previewAllocation(s,v).delta.def,0);}
let s=fresh('吐纳功');A.deepEqual(C.rawRole(s).Neis[0].Zhaos,[{ID:22011}]);let p=C.previewAllocation(s,[0,0,0,4]);A(p.delta.atk>0);C.allocate(s,[0,0,0,4]);A.deepEqual(C.calculate(s).values,p.after);
s=fresh('五行功');p=C.previewAllocation(s,[0,0,0,4]);A(p.delta.def>0);console.log('五行功内息 +4:',p.before.def,'→',p.after.def);C.allocate(s,[0,0,0,4]);A.deepEqual(C.calculate(s).values,p.after);
C.ensure(s).kungfu={nei:[{ID:22050,Chong:1,Active:false}]};A.equal(C.previewAllocation(s,[0,0,0,4]).delta.def,0);
C.ensure(s).kungfu={nei:[{ID:22050,Chong:1,Active:true,Zhaos:[]}]};A.equal(C.previewAllocation(s,[0,0,0,4]).delta.def,0);
C.ensure(s).kungfu={nei:[{ID:22010,Chong:3,Active:true}]};A.deepEqual(C.rawRole(s).Neis[0].Zhaos,[{ID:22011},{ID:22012}]);
console.log('PASS: no fabricated four-dimension defense, learned inner passives, layer gates, inactive/explicit-empty moves, preview equals commit');
