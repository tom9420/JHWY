(function(root){const catalog={"fist": {"name": "丹凤朝阳", "skill": {"id": 20011, "animation": "attack_empty1", "start": 0.0, "hit": 0.8, "duration": 1.8, "effect": "effect_empty1_1", "sound": "atk_fist01"}, "normal": [{"id": 21901, "animation": "attack_empty13", "start": 0.36666666666666664, "hit": 0.4, "duration": 1.0, "effect": "effect_empty13_100", "sound": "atk_fist01"}, {"id": 21902, "animation": "attack_empty15", "start": 0.23333333333333334, "hit": 0.4, "duration": 1.0, "effect": "effect_empty15_100", "sound": "atk_fist01"}, {"id": 21903, "animation": "attack_empty7", "start": 0.16666666666666666, "hit": 0.6666666666666666, "duration": 1.0, "effect": "effect_empty7_100", "sound": "atk_fist01"}], "cost": 25, "cooldown": 9, "icon": 20011}, "sword": {"name": "虚中有实", "skill": {"id": 20021, "animation": "attack_sword1", "start": 0.0, "hit": 1.0, "duration": 1.9333333333333333, "effect": "effect_sword1_1", "sound": "atk_sword01"}, "normal": [{"id": 21911, "animation": "attack_sword4", "start": 0.23333333333333334, "hit": 0.3333333333333333, "duration": 0.9333333333333333, "effect": "effect_sword4_100", "sound": "atk_sword01"}, {"id": 21912, "animation": "attack_sword3", "start": 0.4, "hit": 0.3333333333333333, "duration": 0.9333333333333333, "effect": "effect_sword3_100", "sound": "atk_sword02"}, {"id": 21913, "animation": "attack_sword12", "start": 0.26666666666666666, "hit": 0.3333333333333333, "duration": 0.9333333333333333, "effect": "effect_sword12_100", "sound": "atk_sword03"}], "cost": 25, "cooldown": 8, "icon": 20021}, "blade": {"name": "大开大合", "skill": {"id": 20031, "animation": "attack_sword7", "start": 0.0, "hit": 0.8, "duration": 1.5333333333333334, "effect": "effect_sword7_1", "sound": "atk_blade01"}, "normal": [{"id": 21921, "animation": "attack_sword7", "start": 0.16666666666666666, "hit": 0.26666666666666666, "duration": 0.9333333333333333, "effect": "effect_sword7_100", "sound": "atk_blade01"}, {"id": 21922, "animation": "attack_sword9", "start": 0.3, "hit": 0.3333333333333333, "duration": 0.9333333333333333, "effect": "effect_sword9_100", "sound": "atk_blade02"}, {"id": 21923, "animation": "attack_sword13", "start": 0.26666666666666666, "hit": 0.3333333333333333, "duration": 0.9333333333333333, "effect": "effect_sword13_100", "sound": "atk_blade03"}], "cost": 25, "cooldown": 10, "icon": 20031}, "staff": {"name": "开门见山", "skill": {"id": 20041, "animation": "attack_spear4", "start": 0.0, "hit": 1.4666666666666666, "duration": 1.9333333333333333, "effect": "effect_spear4_1", "sound": "atk_stick01"}, "normal": [{"id": 21931, "animation": "attack_spear1", "start": 0.3, "hit": 0.3333333333333333, "duration": 0.9333333333333333, "effect": "effect_spear1_100", "sound": "atk_stick01"}, {"id": 21932, "animation": "attack_spear2", "start": 0.2, "hit": 0.3333333333333333, "duration": 0.9333333333333333, "effect": "effect_spear2_100", "sound": "atk_stick03"}, {"id": 21933, "animation": "attack_spear6", "start": 0.16666666666666666, "hit": 0.3333333333333333, "duration": 0.9333333333333333, "effect": "effect_spear6_100", "sound": "atk_stick02"}], "cost": 25, "cooldown": 10, "icon": 20041}};// Ported basic, unbuffed branches from 1.125.73676 ai prototypes 213/218/219.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const skillAttack={fist:56,sword:64,blade:70,staff:60};
function damage(a,d,{skill=false,weapon='sword',parry=0,roll=100,rate=1,innerDamage=0}={}){
 const attack=Math.max(0,a.atk+(skill?skillAttack[weapon]+3*a.str:0));
 const absorb=parry>0?(a.str+d.con===0?.375:Math.max(.15,.75*d.con/(a.str+d.con))):0;
 const effective=attack*(1-absorb),defence=Math.max(0,d.def)*(1-clamp(a.penetration||0,0,1));
 const reduction=clamp(d.reduction||0,0,.5);
 let value=effective===0?0:effective*effective/(effective+defence)*(roll/100)*(1-reduction)*rate;
 if(parry<0)value*=1+(a.parryDamage||0);
 if(reduction<.7&&d.gangqi>0)value=Math.max(value-d.gangqi,value/(1-reduction)*.3);
 value+=Math.max(0,innerDamage)*(1-clamp(d.innerReduction||0,0,1));return Math.floor(Math.max(1,value));
}
function resolve(a,d,options={},random=Math.random){
 const hit=clamp((1.05+.0025*a.level)*(a.hit%100000)/((a.hit%100000)+d.dodge/(6-.04*d.level)),0,1);
 let outcome='hit',parry=0;
 if(random()>hit){if(random()>=clamp(a.hit/1000000+(a.breakDodge||0),0,1))return {damage:0,outcome:'dodge',parry:0};outcome='break-dodge';}
 const chance=clamp(d.parry*(.5+.0035*d.level)/(d.parry+(a.speed%100000)/(.8-.0044*a.level)),0,1);
 if(random()<chance){parry=random()<clamp(a.speed/1000000+(a.breakParry||0),0,1)?-1:1;outcome=parry>0?'parry':'break-parry';}
 return {damage:damage(a,d,{...options,parry,roll:98+Math.floor(random()*5)}),outcome,parry};
}
// Original RoleData get*Detail entry arithmetic, 1.125.73676. No UI writes.
function bodyStats(role,dimensions){const [str,dex,con,int]=dimensions,l=role.Level,n=k=>Number(role[k]||0),floor=Math.floor;return {
 hp:floor(56+con*n('ConHp')+floor(l*n('GrowHp'))+n('ExtHp')),
 atk:floor(25+str*n('StrAtk')+floor(l*n('GrowAttack'))+n('ExtAttack')),
 def:floor(12+floor(l*n('GrowDefence'))+n('ExtDefence')),
 hit:floor(90+l*n('GrowHit')+n('ExtHit')),
 parry:floor(30+floor(l*1.2)+n('ExtParry')),
 speed:floor(100+dex*n('DexSpeed')+floor(l*n('GrowSpeed'))+n('ExtSpeed')),
 dodge:floor(10+floor(l*n('GrowDodge')+dex*n('DexDodge'))+n('ExtDodge')),
 energy:floor(int*n('IntMpFirst')+n('ExtMpFirst')),qi:2};}
let attributeLoad;
async function prepare(){await (attributeLoad??=(async()=>{if(!root.WangyouCombatAttributes)await window.localImport('./wangyou-combat-attributes.js');if(!root.WangyouCombatSecretsData)await window.localImport('./wangyou-combat-secrets-data.js');if(!root.WangyouCombatSecrets)await window.localImport('./wangyou-combat-secrets.js');if(!root.WangyouCombatBuffsData)await window.localImport('./wangyou-combat-buffs-data.js');if(!root.WangyouCombatBuffs)await window.localImport('./wangyou-combat-buffs.js');if(!root.WangyouCombatProcsData)await window.localImport('./wangyou-combat-procs-data.js');if(!root.WangyouCombatProcs)await window.localImport('./wangyou-combat-procs.js');})().catch(error=>{attributeLoad=null;throw error;}));}
function snapshot(state,party=state){
 const role=root.WangyouCharacter.rawRole(state),calculator=root.WangyouCombatAttributes;
 if(!calculator)throw new Error('Combat attributes not loaded');
 // rawRole already registers equipment with the character item table.
 const members=party.formationState?.slots?Object.keys(party.formationState.slots).map(key=>key==='hero'?party:party.companions?.[key]):party.deployed?[party,party.companions?.[party.partner]]:[];
 const others=members.filter(member=>member&&member!==state).map(member=>root.WangyouCharacter.rawRole(member)),r=calculator.compute(role,others);
 const v={hp:r.hp,atk:r.atk,def:r.def,hit:r.hit,parry:r.parry,speed:r.speed,dodge:r.dodge,tenacity:r.ren,gangqi:r.gangqi,inner:r.neijin,penetration:r.def_ign,reduction:r.dmg_off,blood:r.blood,str:r.combat.str,dex:r.combat.dex,con:r.combat.con,critProbabilityMore:r.critProbabilityMore,critDamageMore:r.critDamageMore,antiCritDamage:r.antiCritDamage,level:role.Level,hp:Math.floor(r.hp),energy:clamp(Math.floor(r.mp_first),0,200),qi:r.mp_back,body:r.body};
 v.secrets=root.WangyouCombatSecrets.create(role,state.weapon);v.procs=root.WangyouCombatProcs.create({weapon:state.weapon,chong:state.skillLevel||1,effects:v.secrets.effects});v.breakParry=v.secrets.breakParry;v.breakDodge=v.secrets.breakDodge;
 const drunk=state.statusEffects?.drunk,now=Date.now();if(drunk&&drunk.startedAt<=now&&now<drunk.expiresAt&&drunk.expiresAt-drunk.startedAt===600000){v.atk*=1.05;v.hit*=.9;}return v;
}

const enemies={practice:{hp:200,atk:24,def:26,hit:100,speed:100,dodge:-50,parry:-50,level:1,str:0,con:0},cave:{hp:150,atk:50,def:34,hit:122,speed:122,dodge:-10,parry:0,level:3,str:0,con:0},ambush:{hp:120,atk:40,def:30,hit:111,speed:111,dodge:-10,parry:-10,level:2,str:0,con:0}};
async function feedback(){const names=['num_atk','num_hit','num_recover','num_mp','txt_dodge','txt_parry','txt_battle_po','rate_battle_hp_1','rate_battle_hp_2','rate_battle_hp_3'],images={};await Promise.all(names.map(async n=>{const im=new Image();im.src='assets/wangyou/combat/'+n+'.png';await im.decode();images[n]=im;}));return images;}
function wordFrame(age,broken=false){const f=age*.03,end=broken?40:35,up=end-8,fade=end-4;return {visible:f<=end,scale:f<5?.01+f/5*1.09:f<7?1.1-(f-5)/2*.1:1,y:20+clamp((f-up)/8,0,1)*20,alpha:1-clamp((f-fade)/4,0,1),poAlpha:f<10?0:f<12?(f-10)/2:1,poScale:f<12?1.5:f<15?1.5-(f-12)/3*.55:f<17?.95+(f-15)/2*.05:1};}
function drawWord(ctx,images,outcome,age,y=0){const broken=outcome.startsWith('break-'),f=wordFrame(age,broken);if(!f.visible)return;const im=images[outcome.includes('parry')?'txt_parry':'txt_dodge'];ctx.save();ctx.translate(0,y-f.y);ctx.globalAlpha*=f.alpha;ctx.save();ctx.scale(f.scale,f.scale);ctx.drawImage(im,-im.width/2,-im.height/2);ctx.restore();if(broken){const po=images.txt_battle_po;ctx.translate(-60,0);ctx.scale(f.poScale,f.poScale);ctx.globalAlpha*=f.poAlpha;ctx.drawImage(po,-po.width/2,-po.height/2);}ctx.restore();}
function drawNumber(ctx,images,event,age){
 if(age<0||age>1800)return;const scale=age<50?.9:age<200?.9+(age-50)/150*.6:age<300?1.5-(age-200)/100*.5:1;
 ctx.save();ctx.globalAlpha=age<50?age/50:Math.max(0,1-Math.max(0,age-300)/1500);ctx.translate(event.x,event.y-Math.max(0,age-300)/1500*150);ctx.scale(scale,scale);
 if(event.outcome==='dodge'){drawWord(ctx,images,event.outcome,age);}
 else{const type=event.kind==='qi'?'num_mp':event.value>0?'num_recover':event.skill?'num_hit':'num_atk',im=images[type],w=type==='num_atk'?20:24,h=type==='num_atk'?35:44,text=(event.value>0?'.':'/')+Math.abs(event.value);
 [...text].forEach((c,i)=>ctx.drawImage(im,(c.charCodeAt(0)-46)*w,0,w,h,(i-text.length/2)*w,-h/2,w,h));
 if(['parry','break-parry','break-dodge'].includes(event.outcome))drawWord(ctx,images,event.outcome,age,-h/2-27);}
 ctx.restore();
}
const api={reaction:(weapon,outcome)=>outcome==='dodge'?'dodge':outcome==='parry'?({fist:'withstand_empty',staff:'withstand_spear'}[weapon]||'withstand_sword'):'hited1',catalog,prepare,bodyStats,wordFrame,damage,resolve,snapshot,enemies,feedback,drawNumber,choose:(weapon,skill,index=0)=>{const c=catalog[weapon]||catalog.sword;return skill?c.skill:c.normal[index%3];}};if(typeof module!=="undefined")module.exports=api;else root.WangyouBasicCombat=api;})(globalThis);
