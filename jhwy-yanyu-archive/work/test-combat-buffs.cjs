const A=require('node:assert/strict'),B=require('../demo/wangyou-combat-buffs'),S=require('../demo/wangyou-combat-secrets');
const base={hp:1000,atk:100,def:100,hit:100,parry:100,tenacity:1000,breakParry:.3,breakDodge:.3};
const make=(ids=[],weapon='sword',sect=1,level=300)=>B.create(base,S.entries({MenPai:sect,LifeProps:ids.map(ID=>({ID,Level:level}))},weapon),weapon);
let b=make([342]);b.start();A.equal(b.shield(),220);A.equal(b.stats().def,110);A.equal(b.stats().tenacity,1600);
A.deepEqual(b.absorb(100),{damage:0,absorbed:100});A.equal(b.shield(),120);
A.deepEqual(b.absorb(150),{damage:30,absorbed:120});A.equal(b.active.length,0);A.equal(b.stats().def,100);
b=make([342],'sword',0);b.start();A.equal(b.shield(),160);A.equal(b.stats().def,100);A.equal(b.stats().tenacity,1400);
for(let i=0;i<4;i++)b.tick('round');A.equal(b.shield(),160);b.tick('round');A.equal(b.shield(),0);
b=make([342],'sword',1,299);b.start();A.equal(b.shield(),0);
b=make();b.add(327);b.absorb(100);b.tick('round');b.add(327);A.equal(b.active.length,1);A.equal(b.active[0].stacks,1);A.equal(b.active[0].remaining,5);A.equal(b.shield(),340); // checkDun restores an application, not a layer.
b.add(356);A.equal(b.active.length,1);A.equal(b.active[0].id,356);A.equal(b.shield(),160);
for(const [secret,weapon,id,rounds] of [[400,'fist',437,2],[503,'sword',1511,4]]){
 const source=make([secret],weapon),target=make();
 A.deepEqual(source.afterAttack(target,{random:()=>.3}),[]);A.deepEqual(source.afterAttack(target,{random:()=>0,outcome:'dodge'}),[]);
 A.deepEqual(source.afterAttack(target,{random:()=>0}),[id]);A.equal(target.active[0].remaining,rounds);
 A(target.stats().atk<base.atk);target.tick('round');source.afterAttack(target,{random:()=>0});A.equal(target.active.length,1);A.equal(target.active[0].remaining,rounds);A.equal(target.active[0].stacks,1);
 for(let i=0;i<rounds;i++)target.tick('round');A.equal(target.stats().atk,base.atk);A.equal(target.active.length,0);
 A.deepEqual(make([secret],'staff').afterAttack(target,{random:()=>0}),[]);
 A.deepEqual(make([secret],weapon,1,299).afterAttack(target,{random:()=>0}),[]);
}
b=make([410,411,412],'staff');b.start();A.equal(b.stats().atk,111);A.equal(b.stats().def,103);b.tick('attack');A.equal(b.stats().atk,103);for(let i=0;i<8;i++)b.tick('round');A.equal(b.stats().atk,103);
b=make([364],'blade');b.start();const enemy=make();A.equal(enemy.stats(b).atk,99);b.tick('round');A.equal(enemy.stats(b).atk,99);b.tick('round');A.equal(enemy.stats(b).atk,100);
console.log('PASS original shields/overflow/removal/sect/level; repeated shield application; mutually exclusive buffs; debuff probabilities/weapon gates/tenacity/refresh/expiry; aura/attack-count/permanent timing; fresh battle isolation');
