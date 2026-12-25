const A=require('node:assert/strict'),S=require('../demo/battle-lab/specials.js'),data=require('../demo/battle-lab/specials.json');
const actor={hp:1000,maxHp:1000,str:200,dex:200,con:200,int:200,lockHp:true};
A.equal(S.anqiDamage(data.anqi[3502],actor,.6,1),2420,'caster lock HP must not nullify outgoing darts; AI 210 checks target');
const R=require('../demo/battle-lab/anqi.js');
const ally={...actor,lockHp:false,id:'a',side:'ally'},foe={...ally,id:'b',side:'enemy'};
A.equal(R.autoReady(data.anqi[3502],ally,[ally,foe]),false);foe.hp=499;A.equal(R.autoReady(data.anqi[3502],ally,[ally,foe]),true);foe.hp=500;A.equal(R.autoReady(data.anqi[3502],ally,[ally,foe]),false);
A.equal(R.selfDamage(data.anqi[8421],ally,1),2100);A.equal(R.selfDamage(data.anqi[8421],actor,1),0);
console.log('PASS original dart boundaries');
