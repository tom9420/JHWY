const A=require('node:assert/strict'),fs=require('node:fs');
A.ok(fs.existsSync('demo/battle-lab/specials.js'),'four special branches need their own runtime');
const S=require('../demo/battle-lab/specials.js'),raw=JSON.parse(fs.readFileSync('work/special-raw-v10.json','utf8'));
const a=(level,id)=>({id:'a',side:'ally',hp:1000,maxHp:1000,str:200,dex:200,con:200,int:200,buffs:{},cooldowns:{},loadoutEffects:[{id,key:id===626?'ngextend':id===482?'onlyzhao':id===461?'call_kl':'anqi_atk',args:{3:id===626?151031:41100},level}],specialUsed:new Set()});
let p=a(300,626);p.hp=200;A.equal(S.lowHp(p,raw),null);p.hp=199;A.equal(S.lowHp(p,raw),7845);A.equal(S.lowHp(p,raw),null);p=a(299,626);p.hp=199;A.equal(S.lowHp(p,raw),null);
for(let lv=0;lv<=300;lv++){A.deepEqual(S.guMoves(lv),[...(lv>=1?[22861]:[]),...(lv>=150?[22862]:[]),...(lv>=300?[22863]:[])]);}
const cfg=raw.anqi['3502'];A.equal(S.anqiDamage(cfg,{str:200,dex:200,con:200,int:200},.6,1),2420);
let owner=a(300,482),victim={...a(0,0),id:'b',buffs:{447:1},buffSources:{447:'a'},hp:1000};let split=S.motherDamage(victim,100,[owner,victim]);A.equal(split.damage,80);A.equal(split.redirect.damage,10);
owner.hp=0;A.equal(S.motherDamage(victim,100,[owner,victim]).redirect,null);
console.log('PASS special gates and original formulas');
