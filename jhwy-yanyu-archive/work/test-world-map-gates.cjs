const assert=require('node:assert/strict'),M=require('../demo/wangyou-world-map.js');
const s={step:29,cultivation:{level:100},bag:{wine:7}};
for(const id of ['wushan','dali','cangzhou']){
 const p=M.find(id);assert.equal(M.state(s,p).accessible,false,`${id}: level alone does not open route`);
 assert.equal(M.visit(s,id),false,'arrival rejected until story route opens');
 assert.equal(M.recordProgress(s,p.accessRule.event),true);assert.equal(M.state(s,p).accessible,true);
 assert.equal(M.state(s,p).visited,false,'opening route does not fake visit');assert.equal(M.visit(s,id),true);
}
assert.equal(M.recordProgress(s,'arbitrary'),false);assert.deepEqual(s.bag,{wine:7});assert.equal(s.step,29);
const loaded=JSON.parse(JSON.stringify(s));for(const id of ['wushan','dali','cangzhou'])assert(M.state(loaded,M.find(id)).visited);
const old={worldMap:{visited:{dali:true}}};assert(M.state(old,M.find('dali')).accessible,'do not relock visited legacy regions');
for(const p of M.places){assert(p.description.length>=40,p.id+' detailed introduction');assert(p.descriptionEvidence,p.id+' text provenance');assert(p.accessRule,p.id+' explicit rule');}
console.log('PASS 33 description/rule records, three gated routes, level not unlock, route versus visit, legacy and refresh, unrelated state unchanged');
