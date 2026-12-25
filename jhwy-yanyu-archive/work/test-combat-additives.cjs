const A=require('node:assert/strict'),C=require('../demo/wangyou-combat-attributes');
A.equal(C.equipmentStat({Atk:101,LvProp:100,EnMans:[{Key:'atk_add',Value:3}],EnExts:[{Key:'atk',Value:4}],EnSpecials:[{Key:'atk',Value:5}],EnStroys:[{Buff:'atk',Type:6}]},'Atk',['atk','atk_add']),129);
A.equal(C.talentBonus([{key:'atk',value:.1},{key:'atk',value:.05},{key:'atk',value:7}],'atk',101),22);
C.register(99001,3);C.register(99002,2);
const role={Level:1,Age:16,Sex:1,BornStr:10,BornDex:10,BornCon:10,BornInt:10,StrAtk:2,ConHp:10,ConRen:3,DexSpeed:1.5,DexDodge:1.5,IntMpFirst:.2,GrowHp:10,GrowAttack:2,GrowDefence:5,GrowHit:2,GrowSpeed:2,GrowDodge:1,Taolus:[{ID:20020,Chong:2,Level:0,Active:true}],Equips:[],Talents:[]};
const base=C.compute(role);const matching=C.compute({...role,Equips:[{ID:99001,Atk:100}]});const mismatch=C.compute({...role,Equips:[{ID:99002,Atk:100}]});A.equal(matching.atk-base.atk,100);A.equal(mismatch.atk,base.atk);
const gated={ID:99001,Atk:100,LimitZS:20021,EnStroys:[{Buff:'atk',Type:20}]};A.equal(C.compute({...role,Equips:[gated]}).atk,matching.atk);A.equal(C.compute({...role,Equips:[gated],Taolus:[{...role.Taolus[0],Zhaos:[{ID:20021}]}]}).atk,matching.atk+20);
console.log('PASS original equipment upgrade/affix sum, independent talent percentage rounding, matching weapon gate, required-move equipment gate');
