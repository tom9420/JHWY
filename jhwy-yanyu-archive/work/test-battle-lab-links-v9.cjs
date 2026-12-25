const A=require('node:assert/strict'),L=require('../demo/battle-lab/loadout'),D=require('../demo/battle-lab/loadout.json'),S=require('./combat-original-secrets.json');
const data={...D,secrets:S};
function actor(ids=[],equipment=[]){const a={weapon:'sword',moves:[],atk:1200,def:700,hit:1000,speed:800,dodge:200,parry:150,str:200,dex:200,con:200,int:200,hp:10000,maxHp:10000,qi:100,buffs:{},side:'ally'};L.bind(data,{secrets:ids.map(id=>({id,level:300})),equipment},a);return a;}
const a=actor([624]);
A.equal(L.stats(a,a,0).atk,1392,'full-health attack bonus must reach actual stats');
a.hp--;A.equal(L.stats(a,a,0).atk,1272,'full-health bonus must disappear immediately');
const b=actor([310,450]);b.hp=1000;
A.equal(L.recovery(b,{baseHpBack:100,baseQiBack:2}).hp,510,'flat recovery plus percentage of base, not max HP');
const c=actor([490]);A.equal(L.recovery(c,{baseHpBack:100,baseQiBack:2}).qi,3,'1.01 original qi marker floors to one extra qi');
const d=actor([621]),defs={1:{class:100},2:{class:100},3:{class:100},4:{class:100},5:{class:300}};
d.buffs={1:5,2:1,3:1,5:4};A.equal(L.stats(d,d,0,defs).atk,1236);A.equal(L.stats(d,d,0,defs).reduction,0);
d.buffs[4]=1;A.equal(L.stats(d,d,0,defs).atk,1200);A.equal(L.stats(d,d,0,defs).reduction,.03);
const e=actor([632]);e.buffs={1:20,2:1};A.equal(L.stats(e,e,0,{1:{},2:{debuff:1}}).reduction,.005,'count distinct beneficial buffs, not stack count');
const f=actor([480]);f.hurtCount=2;A.equal(L.stats(f,f,0).reduction,.12);
const g=actor([507,509,486]);A.equal(L.chanceBonus(g,'combo'),.08);A.equal(L.chanceBonus(actor([509]),'assist'),.08);A.equal(L.attackBonus(g,{counter:true}),.1);A.equal(L.attackBonus(g,{}),0);
const h=actor([], [{id:4200,EnExts:[{Key:'mp_back',Value:2},{Key:'blood',Value:.1}]}]);A.equal(L.recovery(h,{baseQiBack:2}).qi,4);h.hp=9000;A.equal(L.drain(h,1000),100);
for(let level=0;level<=300;level++){const x=actor();L.bind(data,{secrets:[{id:507,level}]},x);A.equal(L.chanceBonus(x,'combo'),level===300?.08:0);}
const control=actor([638]);control.gangqi=100;control.buffs={2:1};A.equal(L.stats(control,control,0,{2:{buff_type_1:'yun'}}).gangqi,200);control.buffs={};A.equal(L.stats(control,control,0).gangqi,100);
const inner=actor();inner.innerHp=1000;inner.neiProp=3;L.bind(data,{secrets:[{id:490,level:300}]},inner);A.equal(inner.maxHp,11100,'mixed internal art HP bonus');
A.equal(L.resistance(actor([340]),{class:2}),.1);A.equal(L.resistance(actor([340]),{class:1}),0);
const double=actor([335]);double.weapon='fist';A.equal(L.doubleAttack(double,{normal:true},()=>.29),true);A.equal(L.doubleAttack(double,{normal:true},()=>.31),false);A.equal(L.doubleAttack(double,{normal:false},()=>0),false);A.equal(L.doubleAttack(double,{normal:true,doubleHit:true},()=>0),false);
function staff(){const a=actor();a.weapon='staff';L.bind(data,{secrets:[{id:341,level:300}]},a);return a;}
A.equal(L.splash(staff(),{dmg_transfer:{1:1,2:.25}},0),1);A.equal(L.splash(staff(),{dmg_transfer:{1:1,2:.25}},1),.55);A.equal(L.splash(staff(),{dmg_transfer:{1:1,2:1.4}},1),1.5);A.equal(L.splash(staff(),{dmg_transfer:{1:2,2:.4}},1),1);
const reflect=actor([392]);reflect.buffs={1:5,2:1,3:1};const reflectDefs={1:{class:1},2:{class:7},3:{class:9}};A.equal(L.reflect(reflect,101,reflectDefs,{}),7,'count eligible distinct classes; floor original negative damage means ceil positive loss');A.equal(L.reflect(reflect,101,reflectDefs,{no_dmg_ref:1}),0);
console.log('PASS full HP, buff counts, hurt counts, recovery units, equipment drain, combo/assist/counter and 301 unlock boundaries');
