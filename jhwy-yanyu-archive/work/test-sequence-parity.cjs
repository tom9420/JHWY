const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),Q=require('../demo/wangyou-sequence.js');
const oracle={TextEncoder};for(const f of ['data','sequence_rules','wash_route_engine'])vm.runInNewContext(fs.readFileSync(__dirname+'/role-research/'+f+'.js','utf8'),oracle);const records=[];
let checks=0;
for(const version of [73300,73670])for(const slots of [1,2,3,4])for(const seed of [1,123456789,2000548318]){
 const raw={zizhi:150+slots,vip:1,role_id:1,salt:278440,sex:1,role_level:20,role_stats:{str_val:30,dex:30,con:30,int_val:30},global_vars:{},seed,tal_lucky:0,talents:[],save_version:String(version),save_channel:'xiaomi',born_talent_rc:0};
 const ctx={slots,vip:1,role:1,salt:278440,sex:1,level:20,stats:{str:30,dex:30,con:30,int:30},flags:{},version,channel:'xiaomi'};
 const engine=new oracle.WashSourceEngine.Engine(oracle.TALENT_DATA,raw);let a=engine.initialState(raw),b={seed,rc:0,luck:null,lucky:0,talents:[]};
 for(let n=0;n<500;n++){
  const keep=slots>1&&n%7===0&&a.talents.length?[0]:[],x=engine.wash(a,keep),y=Q.transition(b,ctx,keep);a=x.state;b=y.state;
  assert.deepEqual({seed:a.bornSeed,luck:a.luckSeed,rc:a.bornRC,lucky:a.talLucky,talents:Array.from(a.talents)},b);assert.equal(x.cost,y.cost);assert.equal(x.draws,y.draws);checks++;
  if(n<3)records.push({version,slots,initialSeed:seed,step:n+1,...b,cost:y.cost});
 }
 // Controlled same-family pair checks rejection unless the earlier lower tier is locked.
 if(slots>1){a.talents=[171,268];b.talents=[171,268];assert.equal(Q.replace(b,ctx,1,[]),null);const x=engine.replace(a,1,[171]),y=Q.replace(b,ctx,1,[0]);assert.deepEqual(Array.from(x.state.talents),y.state.talents);assert.equal(x.state.luckSeed,y.state.luck);checks++;}
}
fs.writeFileSync(__dirname+'/role-research/sequence-parity-vectors.json',JSON.stringify({oracleCommit:JSON.parse(fs.readFileSync(__dirname+'/role-research/source-pin.json')).commit,checks,records},null,2));
console.log('PASS',checks,'same-input comparisons across 2 versions, 4 slot counts, 3 seeds, locking/pity/replacement. Oracle is public reconstruction, not official-client certification.');
