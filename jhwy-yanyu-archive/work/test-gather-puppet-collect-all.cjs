const assert=require('node:assert/strict'),p=require('../demo/shared-gather-puppet.js');
const a={id:901,map:'wyc',storage:'village',name:'矿',capacity:3,drops:[['ore',1]],restore:{intervalSeconds:60,units:1}};
const b={id:902,map:'nyz',name:'木',capacity:2,drops:[['wood',1]],restore:{intervalSeconds:60,units:1}};
const nodes=[a,b], options={now:1000,rng:()=>0};
function fresh(){const s={bag:{3736:2},bagCapacity:20,yuanbao:999};for(const n of nodes)assert(p.deploy(s,n,3736,options).ok);return s;}
function unchanged(s,run){const before=structuredClone(s);const r=run();assert.equal(r.ok,false);assert.deepEqual(s,before);return r;}
let s=fresh();assert(p.collect(s,a,options).ok);let r=p.collectAll(s,nodes,options);assert.equal(r.collected,1);assert.deepEqual(r.rewards,[{item:'wood',quantity:2}]);assert.equal(s.bag.ore,3);assert.equal(s.yuanbao,999);
s=fresh();r=p.collectAll(s,[a,a,b],options);assert.equal(r.collected,2);assert.equal(r.attempts,5);unchanged(s,()=>p.collect(s,a,options));assert.equal(p.collectAll(s,nodes,options).collected,0);assert.equal(s.bag.ore,3);
s=JSON.parse(JSON.stringify(s));assert.equal(p.collectAll(s,nodes,options).collected,0);unchanged(s,()=>p.collect(s,b,options));
s=fresh();s.bagCapacity=1;const failed=unchanged(s,()=>p.collectAll(s,nodes,options));assert.equal(failed.results[0].status,'rolledBack');assert.deepEqual(failed.rewards,[]);
s=fresh();let calls=0;unchanged(s,()=>p.collectAll(s,nodes,{...options,rng:()=>++calls>6?NaN:0}));
s=fresh();p.collectAll(s,nodes,options);unchanged(s,()=>p.collectAll(s,nodes,{...options,now:999}));unchanged(s,()=>p.collect(s,a,{...options,now:999}));assert.equal(p.collectAll(s,nodes,{...options,now:61000}).attempts,2);
s=fresh();assert(p.remove(s,a,{now:3601001}).ok);const count=s.bag[3736];unchanged(s,()=>p.remove(s,a,{now:3601002}));assert.equal(s.bag[3736],count);assert.equal(p.collectAll(s,nodes,{now:3601002,rng:()=>0}).collected,1);
s=fresh();s.gatherPuppets.placements['unknown:9']={item:3736,placedAt:1000};r=p.collectAll(s,nodes,options);assert.equal(r.results.at(-1).status,'unsupported');assert(s.gatherPuppets.placements['unknown:9']);
s=fresh();s.gatherPuppets.placements[p.key(b)].item=99999;unchanged(s,()=>p.collectAll(s,nodes,options));
s=fresh();s.journey.resources[b.id].remaining=-1;unchanged(s,()=>p.collectAll(s,nodes,options));
// The host may discard a staged transaction on save failure; persisted input is untouched.
s=fresh();const persisted=JSON.stringify(s),draft=JSON.parse(persisted);assert(p.collectAll(draft,nodes,options).ok);assert.equal(JSON.stringify(s),persisted);const retry=JSON.parse(persisted);assert.equal(p.collectAll(retry,nodes,options).attempts,5);assert.equal(p.collectAll(retry,nodes,options).attempts,0);
console.log('collectAll: atomic batch, cross-entry idempotency, reload, rollback, clock rollback, unsupported placements and recall passed');
// Receipts record settled rewards only, survive reload and never award on reads.
s=fresh();s.gatherPuppets.giftClaimed=true;s.gatherPuppets.revision=17;
r=p.collect(s,a,options);assert.deepEqual(s.gatherPuppets.lastReceipt.rewards,r.rewards);assert.equal(s.gatherPuppets.lastReceipt.points[0].key,p.key(a));
const firstReceipt=structuredClone(s.gatherPuppets.lastReceipt);unchanged(s,()=>p.collect(s,a,options));assert.deepEqual(s.gatherPuppets.lastReceipt,firstReceipt);
r=p.collectAll(s,nodes,options);assert.deepEqual(s.gatherPuppets.lastReceipt.rewards,[{item:'wood',quantity:2}]);assert.equal(s.gatherPuppets.lastReceipt.points.length,1);assert.equal(s.gatherPuppets.giftClaimed,true);assert.equal(s.gatherPuppets.revision,17);
const receipt=structuredClone(s.gatherPuppets.lastReceipt);r=p.collectAll(s,nodes,options);assert.equal(r.collected,0);assert.deepEqual(s.gatherPuppets.lastReceipt,receipt);
s=JSON.parse(JSON.stringify(s));const readBefore=structuredClone(s);p.preview(s,a,options);p.list(s);assert.deepEqual(s,readBefore);
s=fresh();s.gatherPuppets.lastReceipt=receipt;s.bagCapacity=1;unchanged(s,()=>p.collectAll(s,nodes,options));assert.deepEqual(s.gatherPuppets.lastReceipt,receipt);
s=fresh();r=p.collectAll(s,nodes,options);assert.deepEqual(s.gatherPuppets.lastReceipt.rewards,r.rewards);assert.equal(s.gatherPuppets.lastReceipt.points.length,2);assert.equal(s.gatherPuppets.lastReceipt.at,1000);assert.equal(s.gatherPuppets.lastReceipt.attempts,5);
s=fresh();s.gatherPuppets.placements[p.key(a)].item=3733;assert(p.collect(s,a,{...options,rng:()=>0.99}).ok);assert.deepEqual(s.gatherPuppets.lastReceipt.rewards,[]);
console.log('receipts: single/all totals, empty/failure preservation, independent metadata, refresh reads and zero-yield settlement passed');
