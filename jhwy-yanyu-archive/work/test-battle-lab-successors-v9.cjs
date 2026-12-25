const A=require('node:assert/strict'),B=require('../demo/battle-lab/buffs.json'),S=require('../demo/battle-lab/status.js');
for(const b of Object.values(B))for(const id of [typeof b.buff_next==='object'?b.buff_next[1]:b.buff_next,b.jinghua_next].filter(Boolean))A(B[id],`${b.id} missing successor ${id}`);
const a={buffs:{2328:1},buffRemaining:{2328:1},shields:{},buffExpiry:{}};const next=[];S.tick(a,B,'round',{add:id=>next.push(id)});A.deepEqual(next,[2329]);A(B[2329]);console.log('PASS every referenced successor is present, including ghost-step expiration chain');
