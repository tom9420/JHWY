const A=require('node:assert/strict'),fs=require('fs'),B=require('../demo/wangyou-combat-buffs'),S=require('../demo/wangyou-combat-secrets'),D=require('../demo/wangyou-combat-secrets-data'),R=require('../demo/wangyou-basic-combat');
const manifest=JSON.parse(fs.readFileSync('work/combat-status-coverage.json')),base={hp:1000,atk:200,def:100,hit:100,parry:100,tenacity:0,gangqi:100,inner:100,level:10,str:10,con:10};
const make=(ids=[],weapon='sword',sect=0,level=300)=>B.create(base,S.entries({MenPai:sect,LifeProps:ids.map(ID=>({ID,Level:level}))},weapon),weapon),zero=()=>0;
A.deepEqual(Object.keys(B.data).sort(),manifest.ids.sort());
const handled=new Set(['atk','def','hit','parry','speed','dodge','renxing','po_parry','po_dodge','dun','hp','hp_atk','jinghuarand','gangqiper','neijper','ngjdmgoff','cure_sj','kang_debuff']);
for(const cfg of Object.values(B.data)){for(let i=1;i<=3;i++)if(cfg['buff_type_'+i])A(handled.has(cfg['buff_type_'+i]),'Missing property handler '+cfg.id);if(cfg.icon_buff)A(fs.existsSync('demo/assets/wangyou/combat/'+cfg.icon_buff+'.png'));}
for(const ref of manifest.references){
 const cfg=D[ref.secret],weapon=({1:'fist',2:'blade',3:'sword',4:'staff'})[cfg.sk_wugong]||'sword',sect=ref.slot.startsWith('pan')?0:cfg.mp_sk||0;
 const self=make([ref.secret],weapon,sect),target=make();let applied=[];
 if(['buff','allbuff'].includes(ref.trigger)){self.start();A(self.active.some(b=>b.id===ref.buff));}
 else if(ref.trigger==='buff_round'){self.beginRound(5,500);A(self.active.some(b=>b.id===ref.buff));}
 else if(ref.trigger.startsWith('missparry')){applied=self.afterDefence('parry',{random:zero});A(applied.includes(ref.buff));A(self.drainInstant(500)>0);}
 else {if(ref.buff===1723)self.add(1722,{stacks:5});applied=self.afterAttack(target,{critical:true,random:zero});A(applied.includes(ref.buff),ref.name+' '+ref.trigger);}
 A(!S.entries({MenPai:sect,LifeProps:[{ID:ref.secret,Level:299}]},weapon).some(e=>e.key===ref.trigger),'level gate '+ref.name);
}
let self=make([610]),target=make();for(let i=1;i<=4;i++){self.afterAttack(target,{random:zero});A.equal(self.active[0].id,1722);A.equal(self.active[0].stacks,i);}self.afterAttack(target,{random:zero});A.equal(self.active.length,1);A.equal(self.active[0].id,1723);A.equal(self.stats().atk,212);self.afterAttack(target,{random:zero});A.equal(self.active.length,1);
self=make([617]);target=make();A.deepEqual(self.afterAttack(target,{skill:true,random:zero}),[]);A.deepEqual(self.afterAttack(target,{random:()=>.7}),[]);A.deepEqual(self.afterAttack(target,{random:zero}),[1986]);A.equal(target.stats().gangqi,1);target.tick('round');A.equal(target.stats().gangqi,100);
self=make([618]);target=make();A.deepEqual(self.afterAttack(target,{skill:true,random:zero}),[]);self.afterAttack(target,{random:zero});A(self.active.some(b=>b.id===3189));A.equal(target.active.length,0);self.tick('round');A.equal(self.stats().atk,206);self.tick('round');A.equal(self.stats().atk,200);
self=make([609],'blade');target=make();A.deepEqual(self.afterAttack(target,{critical:false,random:zero}),[]);self.afterAttack(target,{critical:true,random:zero});A.equal(target.stats().def,85);A.equal(target.heal(100,500),85);A.equal(target.heal(100,950),50);target.tick('round');target.tick('round');A.equal(target.heal(100,500),100);
self=make([612]);self.start();let hp=500;for(let i=0;i<3;i++){hp+=self.recoverRound(hp);self.tick('round');}A.equal(hp,530);A.equal(self.recoverRound(hp),0);A.equal(self.recoverRound(0),0);
self=make([614]);self.start();A.equal(self.stats().inner,150);self.tick('attack');A.equal(self.stats().inner,100);
self=make([616]);self.start();const attacker={...base,penetration:0};A.equal(R.damage(attacker,self.stats(),{innerDamage:100})-R.damage(attacker,self.stats()),50);self.tick('round');A.equal(R.damage(attacker,self.stats(),{innerDamage:100})-R.damage(attacker,self.stats()),100);
self=make([631]);self.start();for(let r=1;r<=10;r++){A.equal(self.active[0].id,r%2?5010:5011);self.tick('round');A.equal(self.active.length,1);}
self=make([635]);self.beginRound(4,500);A.equal(self.active.length,0);self.beginRound(5,500);A.equal(self.active[0].stacks,5);self.beginRound(5,100);A.equal(self.active[0].stacks,5);self.beginRound(6,100);A.equal(self.active[0].stacks,5);
self=make([630]);self.add(437);self.add(1511);self.add(8116);self.afterAttack(make(),{random:zero});A.equal(self.active.length,2);A(self.active.some(b=>b.id===8116));A(!self.active.some(b=>b.id===5003));
self=make([347]);A.deepEqual(self.afterDefence('hit'),[]);self.afterDefence('dodge',{random:zero});A.equal(self.drainInstant(500),16);A.equal(self.drainInstant(500),0);
self=make([495],'fist',4);target=make();self.afterAttack(target,{random:zero});A.equal(target.stats().debuffResistance,-.2);target.tick('round');A.equal(target.active.length,1);target.tick('defence');A.equal(target.active.length,0);
console.log('PASS all '+manifest.references.length+' original trigger references, all '+manifest.ids.length+' status IDs/properties/icons; transformation, normal/critical/defence gates, purification whitelist, recovery, inner reduction, alternating successors, scheduled stacks, defence-time expiry');
