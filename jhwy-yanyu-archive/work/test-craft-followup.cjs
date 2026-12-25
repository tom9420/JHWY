const assert=require('node:assert/strict'),M=require('../demo/wangyou-craft.js');
for(let lv=0;lv<100;lv++){const p=M.progress({arts:{酒艺:lv},wineExperience:1},'酒艺','normal');assert(p.required>0);assert.equal(p.ratio,1/p.required);}
assert.equal(M.progress({arts:{酒艺:99}},'酒艺','normal').required,375);
for(const n of ['书法','双修诀'])assert.equal(M.progress({arts:{[n]:0}},n,'normal').mode,'unavailable');
for(const n of ['童子功','胎息术','通明诀','昭明心境','符箓术'])assert.equal(M.progress({arts:{},secrets:{}},n,'normal').mode,'direct');
let pairs=0;for(const a of Object.values(M.catalog).filter(x=>x.type===2))for(const b of Object.values(M.catalog).filter(x=>x.type===2&&x!==a)){
 const s={secrets:{[a.name]:300,[b.name]:300},cultivation:{}};assert(M.toggle(s,'hero',a.name).ok);const r=M.toggle(s,'hero',b.name);assert.equal(r.ok,!a.conflicts?.includes(b.name),a.name+'/'+b.name);pairs++;
}
const names=['铁布衫','五禽戏','暗器技巧','兵器论要','九幽引'];const s={secrets:Object.fromEntries(names.map(n=>[n,300])),cultivation:{fifthSecretUnlocked:true}};for(const n of names)assert(M.toggle(s,'hero',n).ok);assert.equal(M.capacity(JSON.parse(JSON.stringify(s))),5);
console.log('PASS: 100 XP thresholds, unavailable/direct progress, '+pairs+' directed secret pairs, unlocked fifth-slot serialization');
