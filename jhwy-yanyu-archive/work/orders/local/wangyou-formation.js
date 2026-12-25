(function(root){'use strict';
// Slots: upper back/front, middle back/centre/front, lower back/front.
const positions=[['上后',104,145],['上前',204,145],['中后',54,184],['中中',154,184],['中前',254,184],['下后',104,224],['下前',204,224]];
const catalog={
 meihua:{name:'梅花阵',description:'阵位不受拘束，可依各人所长自由布置。',roles:{},effects:'无额外阵法加成。',source:'建号自带'},
 sifang:{name:'四方阵',description:'施无道所创之阵。四方护持八极，攻守相济。',roles:{0:'四方',1:'四方',3:'八极',5:'四方',6:'四方'},effects:'四方：攻击 +1%，防御 +2%。八极：每名四方位队友提供 200 韧性；回合初护盾为自身气血上限的 2% × 四方位人数。',source:'血衣楼 · 施无道'},
 yinyang:{name:'阴阳阵',description:'依阴阳变化运行，男女各二人时可发挥额外功效。',roles:{1:'老阴',4:'少阴',2:'少阳',5:'老阳'},effects:'老阴：攻击 +3%；少阴：气血 +5%；少阳：聚气 +1；老阳：防御 +5%。上阵两男两女时，全队每回合额外回复 75 气血。',source:'青城山宝藏'},
 sixiang:{name:'四象阵',description:'以青龙、白虎、朱雀、玄武布阵，四象各司其位。',roles:{1:'玄武',0:'白虎',6:'朱雀',5:'青龙'},effects:'玄武提升防御；白虎提升攻击；朱雀每回合回复 80 气血；青龙聚气 +1。',source:'太乙教 · 道玄'},
 yanyue:{name:'偃月阵',description:'端月居中，守月相连，以阵眼衔接其余阵位。',roles:{3:'端月',0:'守月',4:'守月',5:'守月'},effects:'端月提升攻击、命中；守月提升防御、招架。',source:'泠月宫 · 太乙演阵'},
 junzheng:{name:'军争阵',description:'风、林、火、雷分列阵中，熟习之后兼得山、阴之势。',roles:{1:'疾如风',0:'掠如火',4:'徐如林',2:'动如雷'},effects:'疾如风：速度 +2%；掠如火：攻击 +1%；徐如林：防御 +3%；动如雷：破招架 +4%。熟练度满且四人上阵时，前排免伤 +1%，后排破闪避 +2%。',source:'幽州 · 昊天塔'}
};
// Fallbacks approved by the user after package/wiki/reference checks; NOT extracted client values.
const provisional={
 sixiang:{白虎:{atk:3},玄武:{def:5}},
 yanyue:{端月:{atk:5,hit:5},守月:{def:3,parry:5}}
};
const appearanceFields=['发型','刘海','眉毛','胡须','肤色','脸型','眼睛','鼻子','嘴巴','特征'];
const companions={
 '陈元封':{sex:0,clothes:33,look:[1,1,3,4,1,2,2,2,2,1],status:'暂定外观',basis:'原骨骼、原服装部件；五官组合为视觉匹配，未恢复原NPC配置'},
 '厉若海':{sex:0,clothes:2,look:[5,1,3,1,1,3,2,2,2,1],status:'暂定外观',basis:'原骨骼、原服装部件；五官组合为视觉匹配，未恢复原NPC配置'},
 '苏念雪':{sex:1,clothes:49,look:[3,1,2,1,1,1,1,1,1,1],status:'暂定外观',basis:'原骨骼、原服装部件；五官组合为视觉匹配，未恢复原NPC配置'}
};
catalog.sixiang.effects='白虎：攻击 +3%；玄武：防御 +5%（以上为暂定设计，非原版核准值）。朱雀每回合回复 80 气血；青龙聚气 +1（Wiki资料值，未确认同版）。';
catalog.yanyue.effects='端月：攻击 +5%、命中 +5%；守月：防御 +3%、招架 +5%。以上为暂定设计，非原版核准值；攻击5%参考公开攻略的约值，其余为自设计。';
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function allowed(id){return id==='meihua'?[0,1,2,3,4,5,6]:Object.keys(catalog[id]?.roles||{}).map(Number);}
function pickSlot(cells,x,y){let best=null,score=Infinity;for(const c of cells){const dx=(x-c.left-c.width/2)/(c.width*.58),dy=(y-c.top-c.height*.35)/(c.height*.65),distance=dx*dx+dy*dy;if(distance<score&&distance<=1.6){score=distance;best=c.id;}}return best;}
function roster(s){return ['hero',...new Set([s.partner,...(s.formationRoster||[])].filter(x=>typeof x==='string'&&x&&x!=='hero'))];}
function learned(s){return [...new Set(['meihua',...(s.learnedFormations||[])].filter(id=>has(catalog,id)))];}
function sync(s,f){if(s.partner)s.deployed=has(f.slots,s.partner);f.partnerDeployed=!!s.deployed;}
function ensure(s){let f=s.formationState;const people=roster(s);
 if(!f||f.version!==1){const old=s.formation||{};f=s.formationState={version:1,active:'meihua',slots:{hero:Number.isInteger(old.hero)&&old.hero>=0&&old.hero<7?old.hero:3}};if(s.partner&&s.deployed)f.slots[s.partner]=Number.isInteger(old.partner)&&old.partner>=0&&old.partner<7&&old.partner!==f.slots.hero?old.partner:(f.slots.hero===0?1:0);sync(s,f);}
 if(!learned(s).includes(f.active))f.active='meihua';
 const used=new Set(),clean={},valid=allowed(f.active);for(const id of people){const pos=f.slots?.[id];if(valid.includes(pos)&&!used.has(pos)&&used.size<4){clean[id]=pos;used.add(pos);}}
 // Preserve explicit deploy/leave actions performed by the existing story.
 if(s.partner&&f.partnerDeployed!==!!s.deployed){if(!s.deployed)delete clean[s.partner];else if(!has(clean,s.partner)&&Object.keys(clean).length<4){const free=valid.find(i=>!Object.values(clean).includes(i));if(free!==undefined)clean[s.partner]=free;}}
 f.slots=clean;sync(s,f);return f;
}
function move(s,id,to){const f=ensure(s);if(!roster(s).includes(id))return {ok:false,message:'这位伙伴尚未加入队伍。'};
 if(to===null){if(id==='hero')return {ok:false,message:'主角不能下阵。'};delete f.slots[id];sync(s,f);return {ok:true,message:'已下阵。'};}
 if(!Number.isInteger(to)||to<0||to>=7)return {ok:false,message:'请拖到有效阵位。'};
 if(!allowed(f.active).includes(to))return {ok:false,message:'此阵法未开放这个阵位。'};
 const from=f.slots[id],other=Object.keys(f.slots).find(k=>f.slots[k]===to&&k!==id);
 if(from===undefined&&!other&&Object.keys(f.slots).length>=4)return {ok:false,message:'最多只能上阵四人。'};
 if(from===undefined&&other==='hero')return {ok:false,message:'主角不能下阵，请选择其他阵位。'};
 if(other){if(from===undefined)delete f.slots[other];else f.slots[other]=from;}
 f.slots[id]=to;sync(s,f);return {ok:true,message:other?'已交换阵位。':'阵位已保存。'};
}
function activate(s,id){if(!learned(s).includes(id))return {ok:false,message:'尚未习得此阵法。'};const f=ensure(s);if(f.active===id)return {ok:true,message:'此阵法已启用。'};f.active=id;f.slots={};sync(s,f);return {ok:true,message:catalog[id].name+'已启用，请重新布阵。'};}
function bonus(s,id,base={},preview){const f=ensure(s),kind=preview||f.active,def=catalog[kind]||catalog.meihua,pos=f.slots[id],role=def.roles[pos],percent={},flat={},notes=[];let supporters=0;
 if(pos===undefined)return {role:'未上阵',percent,flat,notes,supporters};
 if(kind==='sifang'){if(role==='四方'){percent.atk=1;percent.def=2;}if(role==='八极'){supporters=Object.values(f.slots).filter(p=>def.roles[p]==='四方').length;flat.toughness=200*supporters;flat.shield=Math.floor((base.hp||0)*.02*supporters);notes.push('回合初护盾：气血上限 × '+(2*supporters)+'%');}}
 if(kind==='yinyang'){if(role==='老阴')percent.atk=3;if(role==='少阴')percent.hp=5;if(role==='少阳')flat.energy=1;if(role==='老阳')percent.def=5;const genders=Object.keys(f.slots).map(w=>w==='hero'?(s.formationHeroSex??0):s.companions?.[w]?.sex??({'苏念雪':1,'厉若海':0,'陈元封':0}[w]));if(genders.length===4&&genders.filter(g=>g===1).length===2&&genders.filter(g=>g===0).length===2)flat.regen=75;}
 if(kind==='sixiang'){if(role==='青龙')flat.energy=1;if(role==='朱雀')flat.regen=80;}
 if(provisional[kind]?.[role]){Object.assign(percent,provisional[kind][role]);notes.push('暂定设计：此阵位系数尚未取得同版原始数据。');}
 if(kind==='junzheng'){if(role==='疾如风')percent.speed=2;if(role==='掠如火')percent.atk=1;if(role==='徐如林')percent.def=3;if(role==='动如雷')percent.parryBreak=4;if((s.formationMastery?.junzheng||0)>=100&&Object.keys(f.slots).length===4){if([1,4,6].includes(pos))percent.damageReduction=1;if([0,2,5].includes(pos))percent.dodgeBreak=2;}}
 return {role:role||'普通阵位',percent,flat,notes,supporters};
}
function values(s,id,base,preview){const effect=bonus(s,id,base,preview),mapping={toughness:'tenacity',energy:'qi',regen:'recovery',damageReduction:'reduction',parryBreak:'antiParry',dodgeBreak:'antiDodge'},rows=[];
 for(const [key,rate]of Object.entries(effect.percent)){const value=base[mapping[key]||key];if(Number.isFinite(value)){const delta=value*rate/100;rows.push({key,before:value,delta,after:value+delta,rate});}}
 for(const [key,delta]of Object.entries(effect.flat)){const value=base[mapping[key]||key]||0;rows.push({key,before:value,delta,after:key==='shield'?delta:value+delta});}return {...effect,rows};}
const api={provisional,companions,appearanceFields,positions,catalog,roster,learned,ensure,move,activate,bonus,values,allowed,pickSlot};if(typeof module!=='undefined')module.exports=api;else root.WangyouFormation=api;
})(typeof window!=='undefined'?window:globalThis);
