const A=require('node:assert/strict'),C=require('../demo/wangyou-basic-combat');
const a={atk:83,str:10,level:1,hit:92,speed:117},d={def:26,con:10,level:1,dodge:26,parry:57};
A.equal(C.damage(a,d),63);A.equal(C.damage(a,d,{parry:1}),34);
A(C.damage(a,{...d,def:200})<63);A(C.damage(a,{...d,con:30},{parry:1})<34);
for(const [weapon,base] of Object.entries({fist:56,sword:64,blade:70,staff:60})){const atk=83+base+30;A.equal(C.damage(a,d,{weapon,skill:true}),Math.floor(atk*atk/(atk+26)));}
let seq=[.99,.99];A.equal(C.resolve(a,{...d,dodge:1000},{},()=>seq.shift()).outcome,'dodge');seq=[0,0,.99,.5];A.equal(C.resolve(a,d,{},()=>seq.shift()).outcome,'parry');seq=[0,0,0,.5];A.equal(C.resolve(a,d,{},()=>seq.shift()).outcome,'break-parry');A(C.damage(a,d,{roll:98})<=C.damage(a,d,{roll:102}));console.log('PASS original basic damage, four skill increments, defence, parry/con, random range, dodge/parry/break branches');
