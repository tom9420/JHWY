const A=require('node:assert/strict'),S=require('../demo/wangyou-combat-secrets');
const role=(ids,MenPai=0,Level=300)=>({MenPai,LifeProps:ids.map(ID=>({ID,Level}))});
let s=S.create(role([393]),'sword');
A.equal(s.cooldown(8),7);A.equal(s.attackQi(false,()=>.1999),10);A.equal(s.attackQi(false,()=>.2),0);A.equal(s.attackQi(true,()=>0),0);
A.equal(S.create(role([393],0,299),'sword').cooldown(8),8);
A.equal(S.create(role([393]),'fist').attackQi(false,()=>0),0);
A.equal(S.create(role([393,602]),'sword').cooldown(8),9);
A.equal(S.create(role([602]),'blade').cooldown(10),12);
for(const [sect,heal] of [[4,40],[0,20]]){
 s=S.create(role([496],sect),'staff');
 A.equal(s.afterDefence('hit',1,500,1000),0);
 A.equal(s.afterDefence('break-parry',1,500,1000),0);
 A.equal(s.afterDefence('parry',1,500,1000),heal);
 A.equal(s.afterDefence('dodge',1,500,1000),0);
 A.equal(s.afterDefence('dodge',2,990,1000),10);
 A.equal(s.afterDefence('parry',3,0,1000),0);
}
A.equal(S.create(role([496],4,299),'staff').afterDefence('parry',1,500,1000),0);
A(Math.abs(S.create(role([357,346]),'sword').breakParry-.15)<1e-12);
A.equal(S.create(role([357,346]),'blade').breakParry,.05);
s=S.create(role([485]),'fist');
A.equal(s.critical(true,()=>0).rate,1);
A.equal(s.critical(false,()=>.9).rate,1);
A.equal(s.critical(false,()=>.9).rate,1);
A.equal(s.critical(false,()=>.89).rate,1.4);
A.equal(S.create(role([485]),'sword').critical(false,()=>0).rate,1);
A.equal(S.create(role([485],0,299),'fist').critical(false,()=>0).rate,1);
console.log('PASS weapon/level/sect gates; stacking cooldown; normal-only qi; once-per-round healing; cap/no revival; original critical carry; new-battle reset');
