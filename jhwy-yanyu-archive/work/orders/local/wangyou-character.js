(function(root){'use strict';
const keys=['strength','agility','constitution','breath'],labels=['臂力','身法','根骨','内息'];
const traits=typeof module!=='undefined'?require('./wangyou-traits.js'):root.WangyouTraits;
const layouts=typeof module!=='undefined'?require('./wangyou-meridian-layouts.js'):root.WangyouMeridianLayouts;
const Sequence=typeof module!=='undefined'?require('./wangyou-sequence.js'):root.WangyouSequence;
const Formula=typeof module!=='undefined'?require('./vendor/wangyou-formulas.js'):root.WangyouFormulaReference;
let itemTable={};
const pills=[['dali','大力丸'],['lingxu','灵虚丹'],['zhenlong','真龙丹'],['minghui','明慧丹']];
const costs=[5,10,15,24,36,56,84,120,156,200];
const meridians=[
 {id:'shaoYin',name:'手少阴经',group:'手三阴经',image:2,book:'辨脉入门',skill:'吐纳功',costs,points:'通里 少府 少冲 神门 意舍 神堂 灵道 青灵 少海 极泉'.split(' '),bonus:{atk:50,hit:40},forward:{strength:5},reverse:{constitution:5},pills:2},
 {id:'jueYin',name:'手厥阴经',group:'手三阴经',image:2,book:'脉理集要',skill:'混元功',costs:[25,50,100,180,270,400,520,630,740,860],bonus:{atk:110,speed:80},forward:{penetration:5},reverse:{reduction:3},pills:15},
 {id:'taiYin',name:'手太阴经',group:'手三阴经',image:2,book:'太素脉诀',bonus:{atk:180},forward:{strength:15},reverse:{breath:15},pills:60},
 {id:'shaoYang',name:'手少阳经',group:'手三阳经',image:1,book:'辨脉入门',skill:'五行功',costs,bonus:{def:70,parry:50},forward:{breath:5},reverse:{agility:5},pills:5},
 {id:'yangMing',name:'手阳明经',group:'手三阳经',image:1,book:'脉理集要',bonus:{hit:80,parry:70},forward:{experience:5},reverse:{learning:10},pills:20},
 {id:'taiYang',name:'手太阳经',group:'手三阳经',image:1,book:'太素脉诀',bonus:{def:246,dodge:200},forward:{constitution:15},reverse:{agility:15},pills:60},
 ...['足少阴经','足厥阴经','足太阴经','足少阳经','足阳明经','足太阳经','任脉','督脉','阳维脉','阴维脉','阴跷脉','阳跷脉','冲脉','带脉'].map((name,i)=>({id:'other'+i,name,group:i<3?'足三阴经':i<6?'足三阳经':'奇经八脉',image:i<3?3:i<6?4:6,book:i<6?['辨脉入门','脉理集要','太素脉诀'][i%3]:'脉经·'+['灵枢','素问','九墟','天年','开阳','太素','玉衡','大观'][i-6]}))
];

const basicFoot=[4,8,16,24,42,64,108,164,240,360],middle=[25,50,100,180,270,400,520,630,740,860],advanced=[200,280,360,480,600,720,840,960,1080,1250],extra=[400,520,640,760,900,1080,1200,1360,1520,1720];
const more=[
 [{hp:200},{recovery:5},{energy:5},3,'气引术'],[{hp:410,def:140},{recovery:10},{energy:10},30,'小星罗功'],[{hp:740,parry:140},{energy:15},{qi:1},70],
 [{speed:40,dodge:60},{capacity:50},{qiSpeed:5},5,'混元功'],[{dodge:120},{capacity:100},{qiSpeed:10},20],[{speed:120,hit:130},{tenacity:100},{immunity:3},50],
 [{hp:900,def:360},{recovery:12},{reduction:5},100],[{hit:180,dodge:240},{qi:1},{energy:25},100],
 [{atk:150,hit:160},{strength:20},{constitution:20},100],[{speed:140,parry:180},{breath:20},{agility:20},100],
 [{def:640},{tenacity:200},{immunity:5},100],[{speed:160,dodge:200},{penetration:10},{capacity:120},100],
 [{hp:1200},{healing:12},{recovery:15},100],[{hit:240},{antiDodge:5},{antiParry:5},100]
];
meridians.forEach((m,i)=>{if(i<6){m.costs??=i%3===2?advanced:middle;return;}const j=i-6,[bonus,forward,reverse,pills,skill]=more[j];Object.assign(m,{bonus,forward,reverse,pills,skill,costs:j<6?[basicFoot,middle,advanced][j%3]:j<12?extra:[420,540,660,780,920,1080,1240,1420,1600,1800]});});
const statNames={hp:'气血',atk:'攻击',def:'防御',hit:'命中',parry:'招架',speed:'速度',dodge:'躲闪',energy:'真元',tenacity:'韧性',qi:'聚气',gangqi:'罡气',inner:'内劲',strength:'臂力',agility:'身法',constitution:'根骨',breath:'内息',penetration:'穿甲',reduction:'免伤',experience:'经验',learning:'阅历',recovery:'气血回复',capacity:'真气上限',qiSpeed:'真气速度',immunity:'免疫负面效果',healing:'受疗效果',antiDodge:'破闪避',antiParry:'破招架'};
function ensure(p,profile={}){if(!p.cultivation){let a=root.CreationData?.attributes(profile)||[10,10,10,10];if(!a.some(Boolean))a=[10,10,10,10];p.cultivation={base:a,allocated:[0,0,0,0],aptitude:[200,200,200,200],consumed:[0,0,0,0],free:0,meridians:{},books:[],innerSkills:[],level:1,exp:0,expMax:100,condition:100,talent:profile.talent??-1};}return p.cultivation;}
function init(S){pills.forEach(([id,name],i)=>{S.items[id]={name,icon:2617+i,aptitude:i,gain:5,limit:300,desc:'提升'+labels[i]+'资质5点。每人限服300颗。'};S.items['large_'+id]={name:['元阳丹','碎虚丹','坎离丹','紫华丹'][i],icon:[2605,2604,2606,2603][i],aptitude:i,gain:50,desc:'提升'+labels[i]+'资质50点。'};});S.items.shunmai={name:'顺脉丹',desc:'用于贯通经脉的最后一处穴位。'};S.items.bianmai={name:'辨脉入门',desc:'研读后开启对应的四条基础经脉。'};}
function eligiblePills(S,s,p,i){const c=ensure(p);return Object.keys(S.items).filter(id=>{const it=S.items[id];return it.aptitude===i&&(s.bag[id]||0)>0&&c.aptitude[i]<5000&&(!it.limit||c.consumed[i]<it.limit);});}
function pillLimit(S,s,p,id){const it=S.items[id],c=ensure(p);if(!it||!Number.isInteger(it.aptitude))return 0;return Math.max(0,Math.min(s.bag[id]||0,it.limit?it.limit-c.consumed[it.aptitude]:Infinity,Math.ceil((5000-c.aptitude[it.aptitude])/it.gain)));}
function consume(S,s,p,id,count=1){const it=S.items[id],c=ensure(p);if(!Number.isInteger(count)||count<1||count>pillLimit(S,s,p,id))return false;s.bag[id]-=count;c.aptitude[it.aptitude]=Math.min(5000,c.aptitude[it.aptitude]+it.gain*count);if(it.limit)c.consumed[it.aptitude]+=count;return true;}
function previewAllocation(p,values,party=p){const copy=JSON.parse(JSON.stringify(p));if(!allocate(copy,values))return null;let nextParty=party===p?copy:{...party,companions:{...party.companions}};if(party!==p)for(const[k,v]of Object.entries(party.companions||{}))if(v===p)nextParty.companions[k]=copy;const before=calculate(p,party).values,after=calculate(copy,nextParty).values;return {before,after,dimensions:dimensions(copy),delta:Object.fromEntries(Object.keys(before).map(k=>[k,Math.round((after[k]-before[k])*1e8)/1e8])),remaining:ensure(copy).free};}

function unlocked(p,m){const c=ensure(p);return !!c.meridians[m.id]||c.books.includes(m.book)||c.innerSkills.includes(m.skill);}
function bonus(p){const c=ensure(p),b={};for(const m of meridians){const v=c.meridians[m.id];if(!v||!m.bonus)continue;for(const [k,n]of Object.entries(m.bonus))b[k]=(b[k]||0)+Math.floor(n*v.nodes/10);if(v.nodes===10)for(const[k,n]of Object.entries(m[v.direction]||{}))b[k]=(b[k]||0)+n;}return b;}
function allocate(p,values){const c=ensure(p);if(!Array.isArray(values)||values.length!==4||values.some(n=>!Number.isInteger(n)||n<0)||values.reduce((a,b)=>a+b,0)>c.free)return false;values.forEach((n,i)=>c.allocated[i]+=n);c.free-=values.reduce((a,b)=>a+b,0);return true;}
function strike(s,p,id,direction){const m=meridians.find(m=>m.id===id),c=ensure(p);if(!m?.costs||!unlocked(p,m))return false;const v=c.meridians[id]||{nodes:0,direction:null,completed:false};if(v.nodes>=10)return false;energy(s);const need=m.costs[v.nodes],dan=v.nodes===9&&!v.completed?m.pills:0;if(s.dantian.value<need||(s.bag.shunmai||0)<dan||v.nodes===9&&!['forward','reverse'].includes(direction))return false;s.dantian.value-=need;s.bag.shunmai=(s.bag.shunmai||0)-dan;c.meridians[id]=v;v.nodes++;if(v.nodes===10){v.direction=direction;v.completed=true;}return true;}
function reset(p,id){const v=ensure(p).meridians[id];if(!v?.nodes)return false;v.nodes=0;v.direction=null;return true;}
function slotProgress(p){const c=ensure(p);return c.aptitude.reduce((n,v)=>n+Math.max(0,v-200),0);}
const slotThresholds=[500,2500,7500,17500];
meridians.forEach((m,i)=>Object.assign(m,layouts[i]));
let dimensions,enrich,energy;
const oldEnsure=ensure,oldInit=init;
ensure=function(p,profile={}){const c=oldEnsure(p,profile);c.extraTalents??=[];c.wash??={seed:((Date.now()^Math.floor(Math.random()*0x7fffffff))>>>0)||1,lucky:0,count:0,spent:0};c.sex??=p.name==='苏念雪'?2:(profile.sex===1?2:1);c.role??=({'苏念雪':102,'厉若海':103,'陈元封':104}[p.name]||101);return c;};
init=function(S){oldInit(S);itemTable=S.items;S.items.xisui={name:'洗髓丹',desc:'洗髓伐脉时消耗，用于重洗后天天赋。'};};
function slotCount(p){return slotThresholds.filter(n=>slotProgress(p)>=n).length;}
function traitOf(value){return traits.find(t=>t.id===(typeof value==='number'?value:value?.id))||value;}
function traitStatus(p){const c=ensure(p),seen=new Set();return c.extraTalents.slice(0,slotCount(p)).map(t=>{const data=traitOf(t),conflict=seen.has(data?.group);if(data)seen.add(data.group);return {...t,...data,locked:!!t?.locked,conflict};});}
function effects(p){const b={};for(const t of traitStatus(p))if(!t.conflict)for(const[k,n]of t.effects||[])if(typeof n==='number')b[k]=(b[k]||0)+n;return b;}
function washInfo(s,p){const c=ensure(p),count=slotCount(p),ts=traitStatus(p),locked=ts.filter(t=>t.locked).length,cost=[1,1,2,3,5][count]+(locked?2*locked-1:0);return {count,locked,cost,enabled:count>locked&&(s.bag.xisui||0)>=cost,warning:ts.some(t=>t.rarity===4&&!t.locked),reason:!count?'先提升资质，开启天赋槽':locked===count?'所有天赋均已锁定':(s.bag.xisui||0)<cost?'洗髓丹不足':''};}
function lockTrait(p,index){const c=ensure(p),t=c.extraTalents[index];if(!t||index>=slotCount(p))return false;t.locked=!t.locked;return true;}
function availableTraits(p){const c=ensure(p);return traits.filter(t=>{if(!t.name||t.name==='备用天赋')return false;const l=t.limits||{};return (!l.sex_limit||l.sex_limit===c.sex)&&(!l.char_limit||l.char_limit===c.role)&&(!l.zz_limit||l.zz_limit.includes(150+slotCount(p)))&&!l.par_limit&&(!l.vip_limit||(c.vip||0)>=l.vip_limit);});}
// Versioned original-sequence reconstruction; resource mutation is committed only after a successful transition.
function sequenceContext(p){const c=ensure(p),w=c.wash,d=dimensions(p);return {slots:slotCount(p),vip:c.vip||0,role:w.roleId??(c.role===101?1:c.role),salt:w.salt??0,sex:c.sex,level:c.level,stats:{str:d[0],dex:d[1],con:d[2],int:d[3]},flags:c.flags||{},version:w.version??73670,channel:w.channel||'xiaomi'};}
function sequenceState(p){const c=ensure(p),w=c.wash;return {seed:w.seed,rc:w.rc||0,luck:w.luck??null,lucky:w.lucky||0,talents:c.extraTalents.slice(0,slotCount(p)).map(t=>t.id)};}
function storeSequence(p,state,locks){const c=ensure(p),w=c.wash;Object.assign(w,{seed:state.seed,rc:state.rc,luck:state.luck,lucky:state.lucky,protocol:Sequence.protocol,version:w.version??73670,channel:w.channel||'xiaomi',salt:w.salt??0,roleId:w.roleId??(c.role===101?1:c.role)});c.extraTalents=state.talents.map(id=>({id,locked:locks.has(id)}));}
function wash(s,p,confirmed=false){const info=washInfo(s,p);if(!info.enabled)return {ok:false,message:info.reason};if(info.warning&&!confirmed)return {ok:false,confirm:true,message:'有未锁定的紫色天赋，继续将会洗去。'};const c=ensure(p),keep=c.extraTalents.flatMap((t,i)=>t.locked?[i]:[]),locks=new Set(keep.map(i=>c.extraTalents[i].id));let r;try{r=Sequence.transition(sequenceState(p),sequenceContext(p),keep);}catch{return {ok:false,message:'脉序计算未完成，未消耗丹药。'};}storeSequence(p,r.state,locks);s.bag.xisui-=r.cost;c.wash.count++;c.wash.spent+=r.cost;return {ok:true,purple:r.purple,cost:r.cost};}
function canExchange(p,index){const c=ensure(p),locked=c.extraTalents.flatMap((t,i)=>t.locked?[i]:[]);return !!Sequence.replaceable(sequenceState(p),locked)[index];}
function exchange(p,index){const c=ensure(p),locked=c.extraTalents.flatMap((t,i)=>t.locked?[i]:[]);let r;try{r=Sequence.replace(sequenceState(p),sequenceContext(p),index,locked);}catch{return false;}if(!r)return false;const locks=new Set(c.extraTalents.filter(t=>t.locked).map(t=>t.id));if(locks.delete(r.removed))locks.add(r.added);storeSequence(p,r.state,locks);return true;}
const effectNames={str:'臂力',dex:'身法',con:'根骨',int:'内息',hp:'气血',atk:'攻击',parry:'招架',hit:'命中',dodge:'闪避',speed:'速度',mp_first:'真元',mp_back:'聚气',dmg_off:'免伤',po_def:'穿甲',hp_back:'回血',cure_sj:'受疗',unarmed_add:'拳脚威力',sword_add:'剑法威力',blade_add:'刀法威力',stick_add:'枪棍威力',po_dodge:'破闪避',po_parry:'破招架',immune:'免疫',speed_atk:'速度转攻击',tiao_xi:'调息',yin_hp:'阴性内功气血',yang_hp:'阳性内功气血',hun_hp:'混元内功气血'};
Object.assign(effectNames,{sexd_atk:'对异性攻击',sexd_sj:'受异性伤害',tupo_time:'突破时间',haogan:'好感提升',protect:'护卫概率',zq_js:'真气生成速度',zq_max:'丹田容量',skip_round:'跳过回合概率',yixing_atk:'异性队伍攻击',yixing_hp:'异性队伍气血',light:'轻功距离',shiye:'视野',def:'防御',distance:'轻功距离',nei_study_1:'阴性内功阅历消耗',nei_prop_1:'阴性内功气血',nei_study_2:'阳性内功阅历消耗',nei_prop_2:'阳性内功气血',nei_study_3:'混元内功阅历消耗',nei_prop_3:'混元内功气血',mp_f:'真元',red_cool:'调息减少',tupo:'同时突破数',yl_add:'阅历收益',item:'物品收益',fuchou_buff:'队友阵亡增益',allman_atk:'全男性队伍攻击',allwoman_atk:'全女性队伍攻击',couple_atk:'男女均衡队伍攻击',couple_hp:'男女均衡队伍气血',atk_extend:'范围伤害',cure:'疗伤效果',def_ign:'穿甲',kang_debuff:'负面效果免疫',kang_debuff_3:'眩晕抗性',kang_debuff_except_3:'其他负面效果抗性'});
function traitDescription(t){return (traitOf(t)?.effects||[]).map(([k,n])=>`${effectNames[k]||k} ${typeof n==='number'?(n>=0?'+':'')+(Math.abs(n)<1?Math.round(n*100)+'%':n):JSON.stringify(n)}`).join('，')||'无常驻面板加成';}
function equipment(p){const b={};for(const id of Object.values(p.equipment||{}))for(const[k,n]of Object.entries(itemTable[id]||{}))if(typeof n==='number')b[k]=(b[k]||0)+n;return b;}
function effectiveAllocated(c,i){const n=c.allocated[i],cap=c.level+(c.overflow?.[i]||0),over=Math.max(0,n-cap);return over?cap+over*(1-1.2*over/(100+over)):n;}
const growth={101:[10,2,5,2,1.5,2,1.4,2,10,3,1.5,1.5,.2],102:[8,1.6,3.5,1.5,1,1.5,1.4,2,8,2,1.5,2,.2],103:[7,1.8,3.5,1,1,1.4,.8,2.5,8,2.4,1,1.5,.18],104:[8.5,1.4,4,1,1.2,1.2,.8,1.8,8,2.5,1,1.5,.18]};
// Legacy saves store learned inner skills by name, without their automatically unlocked moves.
// Only the verified basic skill families are inferred; explicit move lists always take precedence.
function innerMoves(skill){
 if(Array.isArray(skill.Zhaos))return skill;
 const known={22010:[22011,22012],22050:[22051,22052,22053,22054,22055]};
 const ids=known[skill.ID]||[];
 return {...skill,Zhaos:ids.filter(id=>Formula.zhaos[id]&&Formula.zhaos[id].layer_rel<=(skill.Chong??1)).map(ID=>({ID}))};
}
function rawRole(p){const c=ensure(p),g=growth[c.role]||growth[101],role={ID:c.role===101?1:c.role,Name:p.name,Level:c.level,Age:c.age||16,Sex:c.sex,MenPai:c.sect||0,GrowHp:g[0],GrowAttack:g[1],GrowDefence:g[2],GrowHit:g[3],GrowParry:g[4],GrowSpeed:g[5],GrowDodge:g[6],StrAtk:g[7],ConHp:g[8],ConRen:g[9],DexSpeed:g[10],DexDodge:g[11],IntMpFirst:g[12],GrowGangqi:c.growGangqi||0,GrowNeijin:c.growNeijin||0,...(c.growthCoefficients||{})};
 ['Str','Dex','Con','Int'].forEach((k,i)=>{role[k]=c.allocated[i];role['Born'+k]=c.base[i];role[k+'Gift']=c.aptitude[i];role['YiChu'+k]=c.overflow?.[i]||0;});
 const extNames={hp:'Hp',atk:'Attack',def:'Defence',hit:'Hit',dodge:'Dodge',parry:'Parry',speed:'Speed',tenacity:'Ren',energy:'MpFirst',gangqi:'Gangqi',inner:'Neijin'};for(const[k,v]of Object.entries(c.permanent||{}))if(extNames[k])role['Ext'+extNames[k]]=v;
 const itemIds=Object.keys(itemTable);role.Equips=Object.values(p.equipment||{}).filter(Boolean).map(id=>{const it=itemTable[id]||{},ID=100000+itemIds.indexOf(id),typ=it.slot==='weapon'?({fist:1,blade:2,sword:3,staff:4}[id.replace('copper_','')]||1):({belt:5,wrist:6,armor:7,ring:8,pendant:9}[it.slot]||0);Formula.register(ID,typ);const eq={ID,Atk:it.atk||0,Def:it.def||0,Hp:it.hp||0,Hit:it.hit||0,Parry:it.parry||0,Dodge:it.dodge||0,Speed:it.speed||0,RenXing:it.tenacity||0,Neijin:it.inner||0,Gangqi:it.gangqi||0,EnExts:[...(it.props||[])]};for(const[k,prop]of [['strength','str'],['agility','dex'],['constitution','con'],['breath','int'],['energy','mp_f'],['qi','mp_back']])if(it[k])eq.EnExts.push({Key:prop,Value:it[k]});return {...eq,...(c.equipmentDetails?.[id]||{})};});
 const skillId={fist:20010,sword:20020,blade:20030,staff:20040}[p.weapon];role.Taolus=c.kungfu?.taolu||(p.skillLevel&&skillId?[{ID:skillId,Chong:p.skillLevel,Level:p.skillProgress||0,Active:true,Zhaos:c.activeZhaos?.taolu||[]}]:[]);role.Neis=(c.kungfu?.nei||c.innerSkills.map((name,i)=>({ID:+Object.keys(Formula.kongfu.nei).find(id=>Formula.kongfu.nei[id].name===name),Chong:1,Level:0,Active:i===0,Zhaos:c.activeZhaos?.nei})).filter(v=>v.ID)).map(innerMoves);role.Qings=c.kungfu?.qing||[];
 ['Quan','Jian','Dao','Gun','QG','NG'].forEach((key,i)=>{role[key+'Gift']=c.martialPotential?.[i]??1;role['WXXW'+[1,3,2,4,'qg','ng'][i]]=p.mastery?.[i]||0;});
 role.BornTalent={ID:c.bornTalentId??(c.role===101&&c.talent>=0?281+c.talent:({102:290,103:292,104:291}[c.role]||0))};role.Talents=traitStatus(p).filter(t=>!t.conflict).map(t=>({ID:t.id}));
 role.JingMais=meridians.flatMap((m,i)=>{const v=c.meridians[m.id];return v?.nodes?[{ID:+Object.keys(Formula.kongfu.jingmai).find(id=>Formula.kongfu.jingmai[id].name.replace(/\s/g,'')===m.name),Index:v.nodes+1,Order:v.direction==='forward'?1:-1}]:[];});role.LifeSkills=c.lifeSkills||[];role.LifeProps=c.activeSecrets||[];role.HeDaoSkill=c.hedao||[];return role;}
function masteryValues(p){const role=rawRole(p);return [1,3,2,4,'qg','ng'].map(k=>Formula.mastery(role,k));}
dimensions=function(p,combat=false){const r=Formula.compute(rawRole(p),[]),d=combat?r.combat:r;return [d.str,d.dex,d.con,d.int];};
function calculate(p,party=p,now=Date.now()){const role=rawRole(p),others=(party.formationState?.slots?Object.keys(party.formationState.slots).map(k=>k==="hero"?party:party.companions?.[k]):party.partner&&party.deployed?[party,party.companions?.[party.partner]]:[]).filter(v=>v&&v!==p).map(rawRole),r=Formula.compute(role,others),values={},breakdown={};
 const mapping={hp:'hp',atk:'atk',def:'def',hit:'hit',parry:'parry',speed:'speed',dodge:'dodge',energy:'mp_first',tenacity:'ren',qi:'mp_back',gangqi:'gangqi',inner:'neijin'};
 for(const [key,k]of Object.entries(mapping)){const base=r.body[k]||0,gear=r.equip[k]||0,meridian=r.skill[{hp:'jmHp',atk:'jmAtk',def:'jmDef',hit:'jmHit',parry:'jmParry',speed:'jmSpeed',dodge:'jmDodge',ren:'jmRen',mp_first:'jmMpFirst',mp_back:'jmMpBack'}[k]]||0,talent=r.talent[k]||0,secret=r.life[k]||0,hedao=r.hedao[k]||0;values[key]=r[k];breakdown[key]={base,gear,meridian,talent,secret,hedao,martial:r[k]-base-gear-meridian-talent-secret-hedao,total:r[k]};}
 const d=p.statusEffects?.drunk;
 if(p===party&&d&&Number.isFinite(d.startedAt)&&Number.isFinite(d.expiresAt)&&d.startedAt<=now&&now<d.expiresAt&&d.expiresAt-d.startedAt===600000){for(const [key,rate]of [['atk',.05],['hit',-.1]]){breakdown[key].status=values[key]*rate;values[key]*=1+rate;breakdown[key].total=values[key];}}
 const extras={penetration:r.def_ign,reduction:r.dmg_off,blood:r.blood};return {values,breakdown,dimensions:[r.combat.str,r.combat.dex,r.combat.con,r.combat.int],extras,reference:r};}
enrich=function(p,base){return p.cultivation?calculate(p).values:base;};
energy=function(s,now=Date.now()){s.dantian??={value:0,updated:now};const members=[s,...(s.deployed&&s.partner&&s.companions?.[s.partner]?[s.companions[s.partner]]:[])],bs=members.map(bonus),max=ensure(s).level*10+(ensure(s).talent===3?100:0)+bs.reduce((n,b)=>n+(b.capacity||0),0),interval=120000/(1+bs.reduce((n,b)=>n+(b.qiSpeed||0),0)/100),ticks=Math.max(0,Math.floor((now-s.dantian.updated)/interval));if(ticks){s.dantian.value=Math.max(s.dantian.value,Math.min(max,s.dantian.value+ticks));s.dantian.updated+=ticks*interval;}return {value:s.dantian.value,max,remaining:Math.max(1,Math.ceil((interval-(now-s.dantian.updated))/1000))};};
const api={pillLimit,previewAllocation,sequenceState,sequenceContext,canExchange,rawRole,masteryValues,traits,traitOf,traitStatus,traitDescription,slotCount,washInfo,wash,lockTrait,exchange,effects,calculate,effectiveAllocated,slotProgress,slotThresholds,keys,labels,pills,meridians,statNames,init,ensure,eligiblePills,consume,dimensions,allocate,enrich,energy,unlocked,bonus,strike,reset};if(typeof module!=='undefined')module.exports=api;else root.WangyouCharacter=api;
})(typeof window!=='undefined'?window:globalThis);
