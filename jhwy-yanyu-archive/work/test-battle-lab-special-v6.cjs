const A=require('node:assert/strict'),E=require('../demo/battle-lab/passive-events.js'),S=require('../demo/battle-lab/status.js'),C=require('../demo/battle-lab/catalog.json'),defs=require('../demo/battle-lab/buffs.json');
const actor=()=>({hp:100,maxHp:100,side:'ally',layer:10,buffs:{},buffExpiry:{},buffRemaining:{},dex:200,int:200});
for(const b of C.books)for(const m of b.moves.filter(m=>[10,13].includes(m.source.type)))for(let layer=1;layer<=10;layer++){
 const a=actor(),enemy={...actor(),side:'enemy'},hurt=actor();a.layer=layer;
 if(m.source.type===10){a.hp=0;A.equal(E.death([m],a,enemy,{primary:true,attackType:1})?.id,layer>=m.layer?m.id:undefined);A.equal(E.death([m],a,enemy,{primary:false,attackType:1}),null);}
 else{A.equal(E.guard([m],a,hurt,enemy,{hit:true},()=>0)?.id,layer>=m.layer?m.id:undefined);A.equal(E.guard([m],a,a,enemy,{hit:true},()=>0),null);A.equal(E.guard([m],a,hurt,enemy,{hit:false},()=>0),null);}
}
const a=actor();a.maxHp=10000;a.buffs[2091]=1;S.attachShield(a,2091,defs);A.equal(S.shield(a,defs),1200);let r=S.absorb(a,500,defs);A.equal(r.damage,0);A(Math.abs(S.shield(a,defs)-700)<1e-9);const next=[];r=S.absorb(a,900,defs,{add:(id)=>next.push(id)});A.equal(r.damage,200);A.equal(S.shield(a,defs),0);A.deepEqual(next,[2090]);
console.log('PASS death/guard 60 level gates, event boundaries, shield depletion and next buff');
