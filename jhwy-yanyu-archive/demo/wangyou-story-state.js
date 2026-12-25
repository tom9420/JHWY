(function(root){'use strict';
const Services=typeof module!=='undefined'?require('./wangyou-village-services.js'):root.WangyouVillageServices;
const MapInteractions=typeof module!=='undefined'?require('./wangyou-map-interactions.js'):root.WangyouMapInteractions;
const Rewards=typeof module!=='undefined'?require('./wangyou-map-rewards.js'):root.WangyouMapRewards;
const KEY='yanyu-wangyou-story-v1';
const Life=typeof module!=='undefined'?require('./wangyou-village-life.js'):root.WangyouVillageLife;
const Scenes=typeof module!=='undefined'?require('./wangyou-village-scenes.js'):root.WangyouVillageScenes;
const items={armor:{name:'棉甲',slot:'armor',def:70,desc:'贴身布甲，可抵挡初学切磋中的轻击。'},wine:{name:'烧刀子',price:200,desc:'烈性白酒，可饮用，也可交给需要它的人。需酒艺：65。'},fist:{name:'拳套',slot:'weapon',atk:8,skill:'基础拳法'},sword:{name:'木剑',slot:'weapon',atk:10,skill:'基础剑法'},blade:{name:'木刀',slot:'weapon',atk:10,skill:'基础刀法'},staff:{name:'木棍',slot:'weapon',atk:10,skill:'基础棍法'}};
Object.assign(items,{moneybag:{name:'钱袋',icon:'2103',desc:'在忘忧村杂货铺附近拾到的钱袋。'},key:{name:'铜钥匙',desc:'打开洞中石门。'},treasure:{name:'藏宝图',desc:'从贼人身上找到的地图。'},pickaxe:{name:'铁镐',desc:'采矿工具，可反复使用。'},copper:{name:'赤铜',desc:'张铁匠打造兵器所需矿石。'},parcel:{name:'粗布包裹',desc:'贺庄主准备的盘缠和药品。'},letter:{name:'书信',desc:'交给南阳渡张玄清的书信。'},medicine:{name:'跌打药',desc:'随身外伤药。'},torch:{name:'火折子',desc:'取火照明的工具。'},coat:{name:'狼皮袄',slot:'armor',def:85,desc:'洞中搜得的衣物。'},belt:{name:'粗布腰带',slot:'belt',def:5},wrist:{name:'麻布缠手',slot:'wrist',def:5},ring:{name:'铜指环',slot:'ring',atk:3}});for(const id of ['fist','sword','blade','staff'])items['copper_'+id]={name:{fist:'赤铜拳套',sword:'赤铜剑',blade:'赤铜刀',staff:'赤铜棍'}[id],slot:'weapon',atk:24,skill:items[id].skill,desc:'由张铁匠用十块赤铜打造。'};
const steps=[['拜访贺庄主',[22,16]],['到厢房打开檀木柜',[25,16]],['在角色页穿戴棉甲',null],['在雕花木床休息',[25,16]],['向贺庄主辞行',[22,16]],['拜访陈师傅',[22,13]],['到酒铺购买烧刀子',[22,25]],['将烧刀子交给陈师傅',[22,13]],['在兵器架选择兵器',[22,13]],['将刚拿到的兵器装备在身上',null],['向陈师傅请教武艺',[22,13]],['将基础武学突破至二重',null],['与陈师傅切磋',[22,13]],['向陈师傅复命',[22,13]],['向贺庄主介绍的伙伴发出邀请',[22,16]],['前往洞窟入口',[7,15]],['击败洞中贼人取得钥匙',[10,2],'cave'],['用铜钥匙打开石门',[14,9],'cave'],['解开小环的麻绳',[17,9],'cave'],['带小环离开洞窟',[9,22],'cave'],['应对洞口拦路贼人',[7,16]],['送小环回到民居',[9,30]],['向贺庄主复命',[22,16]],['拜访张铁匠',[24,21]],['搜索取得铁镐',[25,21]],['采集十块赤铜',[8,10]],['交付赤铜并打造兵器',[24,21]],['向贺庄主领取行装',[22,16]],['打开粗布包裹',null],['忘忧村主线完成，准备前往南阳渡',null]];
function fresh(profile={}){return {version:1,name:profile.name||'少侠',step:0,gold:0,yueli:0,bag:{},equipment:{armor:null,weapon:null},weapon:null,skillLevel:0,training:0,partner:null,deployed:false,position:{x:22,y:19},history:[],scene:'village',claimed:{},savedAt:null};}
function stats(s){const base={hp:180,atk:22+Object.values(s.equipment).reduce((n,id)=>n+(items[id]?.atk||0),0)+s.skillLevel*4,def:6+Object.values(s.equipment).reduce((n,id)=>n+(items[id]?.def||0),0)};return root.WangyouCharacter?root.WangyouCharacter.enrich(s,base):base;}
Object.assign(items,{pine:{name:'松木',icon:'3012',category:'材料',rewardItem:true,desc:'常见的木材，可用于修缮。'},rustySword:{name:'生锈的铁剑',icon:'2105',category:'杂项',rewardItem:true,desc:'从忘忧村树桩中找到的一柄旧剑。'}});
for(const [id,it] of Object.entries(Life.resources))items[Life.resourceKey(id)]={...it,originalId:Number(id),category:'材料',rewardItem:true,desc:'从树桩中搜得的材料。'};
for(const [id,it] of Object.entries(Services.items))items[id]={...items[id],...it};
Object.assign(items,Rewards.items);
// Verified equipment table 1.125.73676, wapp__excel-5dfb653e.
const forgedOriginal={"copper_fist": {"name": "赤铜拳套", "type": 1, "desc": "这是一副由赤铜打造而成的指虎，通体呈暗红色。", "atk": 68, "icon": 4001, "price": 120, "hit": 100, "xx": "{weapon = 102}", "id": 4001, "dj": 2, "lv": 10, "def_add": {"1": 12, "2": 100}, "hp_add": {"1": 17, "2": 100}, "parry_add": {"1": 10, "2": 100}, "speed_add": {"1": 8, "2": 100}, "dodge_add": {"1": 6, "2": 100}, "def_ign": {"1": 0.01, "2": 50}, "dmg_off": {"1": 0.01, "2": 10}, "renxing": {"1": 20, "2": 30}, "originalId": 4001}, "copper_sword": {"name": "赤铜短剑", "desc": "这是一把由赤铜打造而成的短剑，剑体较为粗糙，不过就算折断了也不会心疼。", "type": 3, "atk": 72, "icon": 4201, "price": 120, "hit": 84, "xx": "{weapon = 301}", "id": 4201, "dj": 1, "lv": 10, "def_add": {"1": 8, "2": 100}, "hp_add": {"1": 17, "2": 100}, "parry_add": {"1": 8, "2": 100}, "speed_add": {"1": 10, "2": 100}, "dodge_add": {"1": 6, "2": 100}, "def_ign": {"1": 0.01, "2": 50}, "originalId": 4201}, "copper_blade": {"name": "赤铜短刀", "desc": "这是一柄尺半长的短刀，刀光闪闪，入手沉重，似是青铜打造而成。", "type": 2, "atk": 80, "icon": 4401, "price": 130, "hit": 68, "xx": "{weapon = 201}", "id": 4401, "dj": 3, "lv": 10, "def_add": {"1": 8, "2": 100}, "hp_add": {"1": 17, "2": 100}, "parry_add": {"1": 8, "2": 100}, "speed_add": {"1": 8, "2": 100}, "dodge_add": {"1": 6, "2": 100}, "def_ign": {"1": 0.01, "2": 50}, "originalId": 4401}, "copper_staff": {"name": "包铜木棍", "desc": "这是一根由桐木做成的棍子，材质轻柔，不易裂开且韧性极佳。", "type": 4, "atk": 70, "icon": 4601, "price": 130, "hit": 80, "xx": "{weapon = 401}", "id": 4601, "dj": 3, "lv": 10, "def_add": {"1": 8, "2": 100}, "hp_add": {"1": 17, "2": 100}, "parry_add": {"1": 8, "2": 100}, "speed_add": {"1": 8, "2": 100}, "dodge_add": {"1": 6, "2": 100}, "def_ign": {"1": 0.01, "2": 10}, "atk_extend": {"1": 0.01, "2": 50}, "originalId": 4601}};
for(const [key,raw] of Object.entries(forgedOriginal))items[key]={...items[key],...raw,slot:"weapon",category:"装备",icon:String(raw.icon),iconPath:"assets/jianghu/items/"+raw.icon+".png"};
function syncSmith(s){if(s.step===25&&(s.bag?.copper||0)>=10){(s.history??=[]).push(steps[25][0]);s.step=26;return true;}return false;}
function act(s,event,arg,pos=s.position){
 if(event==='containerInspect'){const r=Rewards.inspect(s,pos,arg);Object.assign(items,s.rewardItemDefinitions||{});return r;}
 if(event==='containerTake'){const r=Rewards.take(s,pos,typeof arg==='object'?arg.id:arg,arg?.key);Object.assign(items,s.rewardItemDefinitions||{});return r;}
 if(['shopBuy','gather'].includes(event))return Services.act(s,event,arg,pos);
 const at=(x,y)=>pos.x===x&&pos.y===y,fail=message=>({ok:false,message}),ok=message=>({ok:true,message});
 function advance(message){s.history.push(steps[s.step][0]);s.step++;return ok(message);}
 if(event==='sceneBegin')return Scenes.begin(s,arg,pos);
 if(event==='sceneNext')return Scenes.next(s,pos);
 if(event==='sceneFinish'){const c=Scenes.current(s);if(!c?.last||!Scenes.valid(s,c.definition,pos))return fail('当前剧情还未结束。');if(c.id==='forge'&&Date.now()-(s.villageScene.forgeStartedAt||Date.now())<5000)return fail('兵器仍在铸炼中。');const d=c.definition,result=d.event?act(s,d.event,d.arg,pos):{ok:true,message:'',next:d.next,arg:d.arg};if(result.ok){if(c.id==='ambush')s.ambushDialogueDone=true;delete s.villageScene;}return result;}
 if(event==='villageBox'){const o=Rewards.config.containers.find(o=>o.scene==='village'&&o.x===pos.x&&o.y===pos.y);return o?Rewards.take(s,pos,o.id):fail('这里没有箱子。');}
 if(event==='search'){const draft=structuredClone(s),r=Life.search(draft,pos,arg),result=r.event?act(draft,r.event,r.arg,pos):r;if(result.ok)Object.assign(s,draft);return result;}
 if(event==='stumpInspect')return Life.stumpInspect(s,pos);
 if(event==='stump'){const draft=structuredClone(s),result=Life.stump(draft,pos);if(result.ok)Object.assign(s,draft);return result;}
 if(event==='moneybag'){if(!(s.bag.moneybag>0))return fail('包裹里没有钱袋。');s.bag.moneybag--;s.gold+=250;return ok('打开钱袋，获得铜钱250文。');}
 if(event==='encounterWin'){const e=MapInteractions.enemyAt(s,pos);if(!e||e.key!==arg)return fail('此处没有尚未击败的敌人。');s.defeated??={};s.defeated[e.key]=true;return ok('击败'+e.name+'。');}
 const inCave=s.scene==='cave';
 if(inCave&&['meet','chest','sleep','farewell','chen','buy','give','weapon','learn','win','report','partner'].includes(event))return fail('请先返回村庄对应地点。');
 if(event==='enter'&&s.step>=15&&!inCave&&at(7,15)){s.scene='cave';s.position={x:9,y:22};return s.step===15?advance('进入洞窟。'):ok('进入洞窟。');}
 if(event==='cavelost'&&s.step===16&&inCave&&at(10,2)){s.caveRetried=true;s.position={x:11,y:3};return ok('暂且撤离，整顿后再战。');}
 if(event==='cavewin'&&s.step===16&&inCave&&at(10,2)){s.bag.key=1;s.bag.treasure=1;return advance('获得铜钥匙与藏宝图。');}
 if(event==='unlock'&&s.step===17&&inCave&&at(14,9)){if(!s.bag.key)return fail('需要铜钥匙。');s.bag.key--;return advance('石门已经打开。');}
 if(event==='rescue'&&s.step===18&&inCave&&at(17,9))return advance('小环已获救，一同返回村庄。');
 if(event==='leave'&&inCave&&at(9,22)){s.scene='village';s.position={x:7,y:16};if(s.step===19||s.step===20)s.ambushAtExit=true;return s.step===19?advance('离开洞窟。'):ok('离开洞窟。');}
 if(event==='ambushlost'&&s.step===20&&!inCave){s.ambushRetried=true;return ok('这几个贼人实在是难缠，你眼见快要招架不住，赶紧拉着小环跑了。');}
 if(event==='ambushwin'&&s.step===20&&!inCave&&at(7,16))return advance('击退拦路贼人。');
 if(event==='escort'&&s.step===21&&!inCave&&at(9,30))return advance('已送小环返回民居。');
 if(event==='return'&&s.step===22&&!inCave&&at(22,16))return advance('贺庄主请你到铁匠处准备兵器。');
 if(event==='smith'&&s.step===23&&!inCave&&at(24,21))return advance('先取铁镐，再去矿点采集赤铜。');
 if(event==='pickaxe'&&s.step===24&&!inCave&&at(25,21)){s.bag.pickaxe=(s.bag.pickaxe||0)+1;const result=advance('取得铁镐。');if(syncSmith(s))result.message+='赤铜已备齐，返回打铁铺交付。';else result.message+='前往矿坑「8,10」采集十块赤铜。';return result;}
 if(event==='mine'&&s.step===25&&!inCave&&at(8,10))return Services.act(s,'gather',100,pos);
 if(event==='forge'&&s.step===26&&!inCave&&at(24,21)){if((s.bag.copper||0)<10)return fail('需要十块赤铜。');s.bag.copper-=10;s.bag['copper_'+s.weapon]=(s.bag['copper_'+s.weapon]||0)+1;return advance('打造完成，获得'+items['copper_'+s.weapon].name+'。');}
 if(event==='farewellReward'&&s.step===27&&!inCave&&at(22,16)){s.bag.parcel=1;s.bag.letter=1;return advance('获得粗布包裹与书信。');}
 if(event==='parcel'&&s.step===28&&s.bag.parcel){s.bag.parcel--;s.gold+=200;s.bag.medicine=(s.bag.medicine||0)+5;s.bag.torch=(s.bag.torch||0)+2;return advance('包裹内有铜钱200文、跌打药五份、火折子两支。');}
 if(event==='loot'&&inCave){if(arg==='coat'){Rewards.migrate(s);if(!at(10,2)||s.mapRewards['cave:search:10,2']?.taken)return fail('这里已经搜取过了。');s.bag.coat=(s.bag.coat||0)+1;s.claimed.coat=true;s.mapRewards['cave:search:10,2']={taken:true};return ok('找到狼皮袄，已收入包裹。');}const id={box:2003,chest:2004,jar:2001}[arg];return Rewards.take(s,pos,id);}
 if(event==='equip'){
  const it=items[arg];if(!it?.slot||!(s.bag[arg]>0))return fail('行囊中没有这件装备。');s.equipment[it.slot]=arg;
  if(s.step===2&&arg==='armor')return advance('已穿戴棉甲，防御提升。');
  if(s.step===9&&arg===s.weapon)return advance('兵器已装备，可以请教武艺。');return ok('已装备'+it.name);
 }
 if(event==='unequip'){if(!['armor','weapon','belt','wrist','ring','pendant'].includes(arg))return fail('无效装备位。');s.equipment[arg]=null;return ok('装备已卸下，仍保留在行囊中。');}
 if(event==='deploy'){if(!s.partner)return fail('尚未结识同行伙伴。');s.deployed=!s.deployed;return ok(s.deployed?'伙伴已出战。':'伙伴暂离战阵。');}
 if(event==='meet'&&s.step===0&&at(22,16))return advance('贺庄主安排你先在厢房歇息。');
 if(event==='chest'&&s.step===1&&at(25,16)){s.bag.armor=1;s.gold+=100;return advance('获得棉甲 ×1、铜钱 100 文。');}
 if(event==='sleep'&&s.step===3&&at(25,16)){if(s.equipment.armor!=='armor')return fail('先穿戴棉甲再休息。');const r=Life.sleep(s,3);return r.ok?advance('一夜休整后，去向贺庄主辞行。'):r;}
 if(event==='rest'&&!inCave&&at(25,16)&&s.step>=4)return Life.sleep(s,arg);
 if(event==='farewell'&&s.step===4&&at(22,16))return advance('先到练功房向陈师傅学些本领。');
 if(event==='chen'&&s.step===5&&at(22,13)){s.gold+=200;return advance('收到买酒钱 200 文。');}
 if(event==='buy'&&s.step>=6&&at(22,25)){if(s.gold<items.wine.price)return fail('铜钱不足。');s.gold-=items.wine.price;s.bag.wine=(s.bag.wine||0)+1;return s.step===6?advance('已购入烧刀子 ×1。'):ok('已购入烧刀子 ×1。');}
 if(event==='give'&&s.step===7&&at(22,13)){if(arg!=null&&arg!=='wine')return fail('陈师傅需要一瓶烧刀子。');if(!(s.bag.wine>0))return fail('还没有烧刀子。');s.bag.wine--;s.villageScene={id:'drink',index:0};return advance('烧刀子已交付。');}
 if(event==='weapon'&&s.step===8&&at(22,13)){if(!['fist','sword','blade','staff'].includes(arg))return fail('请选择架上的兵器。');s.weapon=arg;s.bag[arg]=1;return advance('先将挑选好的兵器装备上吧！');}
 if(event==='learn'&&s.step===10&&at(22,13)){if(s.equipment.weapon!==s.weapon)return fail('先装备刚才选择的兵器。');s.skillLevel=1;s.yueli=(s.yueli||0)+22;return advance('习得'+items[s.weapon].skill+'。');}
 if(event==='train'&&s.step===11){if(s.training>=100)return fail('已可突破，请点击突破。');s.training=Math.min(100,s.training+25);return ok('修炼进度 '+s.training+'%。');}
 if(event==='breakthrough'&&s.step===11){if(s.training<100)return fail('先完成本重修炼。');s.skillLevel=2;return advance('基础武学突破至二重。');}
 if(event==='win'&&s.step===12&&at(22,13))return advance('切磋结束，向陈师傅复命。');
 if(event==='report'&&s.step===13&&at(22,13))return advance('已完成师傅的考校，回正厅拜访贺庄主。');
 if(event==='partner'&&s.step===14&&at(22,16)){if(!['苏念雪','厉若海','陈元封'].includes(arg))return fail('请选择一位伙伴。');s.partner=arg;s.deployed=true;Rewards.partnerGifts(s);s.bag.torch=(s.bag.torch||0)+1;return advance(arg+'已加入队伍。');}
 return fail('当前还不能进行这项操作，请查看记事中的目标。');
}
function save(s,storage){const latest=JSON.parse(storage.getItem(KEY)||'null');if(latest&&(latest.gatherPuppets?.revision||0)>(s.gatherPuppets?.revision||0))throw Error('另一页面已有商城或傀儡更新，请刷新读取最新存档。');const next={...s,savedAt:new Date().toISOString()};storage.setItem(KEY,JSON.stringify(next));s.savedAt=next.savedAt;}
function load(storage,profile){try{const s=JSON.parse(storage.getItem(KEY));if(s?.version===1&&s.name===(profile.name||'少侠')&&Number.isInteger(s.step)&&s.step>=0&&s.step<steps.length&&s.bag&&s.equipment&&s.position&&Number.isFinite(s.gold)){for(const [id,it] of Object.entries(s.rewardItemDefinitions||{}))if(!items[id])items[id]=it;s.scene??='village';if(s.step===20&&s.scene==='village'&&!s.ambushAtExit){s.position={x:7,y:16};s.ambushAtExit=true;}s.claimed??={};Rewards.migrate(s);if(s.step>=15)Rewards.partnerGifts(s);s.yueli??=s.step===11?22:0;syncSmith(s);return s;}}catch{}return fresh(profile);}
// UI operations share the same save record; inspecting a page never grants items or progress.
const ui={
 // Apply only a confirmed intoxication event. Bottle/sex thresholds remain unverified;
 // ordinary consumption must not infer that every drink makes the hero drunk.
 applyDrunk(s,now=Date.now()){
  if(!Number.isFinite(now)||now<0||this.drunkStatus(s,now))return false;
  s.statusEffects??={};s.statusEffects.drunk={startedAt:now,expiresAt:now+600000};return true;
 },
 drunkStatus(s,now=Date.now()){
  const d=s.statusEffects?.drunk;
  return d&&Number.isFinite(d.startedAt)&&Number.isFinite(d.expiresAt)&&d.startedAt<=now&&d.expiresAt>now&&d.expiresAt-d.startedAt===600000?{name:'醉酒',remaining:Math.ceil((d.expiresAt-now)/1000),attackRate:.05,hitRate:-.1}:null;
 },
 drink(s,owner,count){
  if(owner!=='hero')return {ok:false,message:'请由主角饮用。'};
  let level=Number(s.arts?.酒艺)||0;
  if(level<65)return {ok:false,message:'饮用烧刀子需要酒艺65级。'};
  if(!Number.isInteger(count)||count<1||count>(s.bag.wine||0))return {ok:false,message:'饮用数量不正确。'};
  // BWIKI 酒艺：每瓶经验按等级差计算；65—84级升级经验为实测表值。
  const gains=[50,47,45,42,40,37,35,32,30,27,25,22,20,17,15,12,9,7,4,2],thresholds=[210,214,219,223,228,230,234,239,244,247,252,257,261,265,270,273,279,285,290,295];
  let xp=Number(s.wineExperience)||0;
  for(let i=0;i<count;i++){xp+=gains[level-65]||0;if(level<85&&xp>=thresholds[level-65]){xp-=thresholds[level-65];level++;}}
  s.bag.wine-=count;s.arts??={};s.arts.酒艺=level;s.wineExperience=xp;
  return {ok:true,message:'已饮用烧刀子 ×'+count+'。'};
 },
 actor(s,id='hero') {if(id==='hero'||!s.partner)return s;s.companions??={};const p=s.companions[s.partner]??={};p.name??=s.partner;p.equipment??={};p.weapon??={'苏念雪':'sword','厉若海':'blade','陈元封':'staff'}[s.partner];p.skillLevel??=0;p.training??=0;return p;},
 category(id){if(items[id]?.rewardItem&&items[id]?.category)return items[id].category;return items[id]?.slot?'装备':id==='wine'?'酒食':(id==='medicine'||items[id]?.aptitude!==undefined||['shunmai','xisui'].includes(id))?'丹药':id==='copper'?'材料':items[id]?.category==='秘籍'?'秘籍':'杂项';},
 items(s,category){return Object.keys(s.bag).filter(id=>items[id]&&s.bag[id]>0&&this.category(id)===category);},
 eligible(s,actorId,slot){const p=this.actor(s,actorId),others=[s,...Object.values(s.companions||{})].filter(a=>a!==p);return Object.keys(s.bag).filter(id=>items[id]?.slot===slot&&s.bag[id]>0&&(!(slot==='weapon')||!p.weapon||id===p.weapon||id==='copper_'+p.weapon)&&others.filter(a=>Object.values(a.equipment||{}).includes(id)).length<s.bag[id]);},
 equip(s,actorId,id){const p=this.actor(s,actorId),slot=items[id]?.slot;if(!slot||!this.eligible(s,actorId,slot).includes(id))return {ok:false,message:'当前人物不能穿戴这件装备。'};if(actorId==='hero')return act(s,'equip',id);p.equipment[slot]=id;return {ok:true,message:p.name+'已装备'+items[id].name};},
 unequip(s,actorId,slot){const p=this.actor(s,actorId);if(!p.equipment[slot])return {ok:false,message:'这个部位尚未装备。'};if(actorId==='hero')return act(s,'unequip',slot);p.equipment[slot]=null;return {ok:true,message:'装备已卸下。'};},
 usedCount(s,id){return [s,...Object.values(s.companions||{})].filter(p=>Object.values(p.equipment||{}).includes(id)).length;},
 discard(s,id,count){const protectedIds=['key','letter','parcel','treasure','wine','pickaxe'];if(!items[id]||(id==='copper'&&s.step<=26)||protectedIds.includes(id)||!Number.isInteger(count)||count<1||count>(s.bag[id]||0)-this.usedCount(s,id))return false;s.bag[id]-=count;return true;},
 pin(s,id){if(!(s.bag[id]>0))return; s.bag=Object.fromEntries([[id,s.bag[id]],...Object.entries(s.bag).filter(([key])=>key!==id)]);},
 sort(s){const order=['装备','酒食','丹药','材料','秘籍','杂项'];s.bag=Object.fromEntries(Object.entries(s.bag).sort(([a],[b])=>order.indexOf(this.category(a))-order.indexOf(this.category(b))||(items[a]?.slot||'').localeCompare(items[b]?.slot||'')||a.localeCompare(b)));},
 positions(s){const f=s.formation;if(!f||!Number.isInteger(f.hero)||f.hero<0||f.hero>5||!Number.isInteger(f.partner)||f.partner<0||f.partner>5||f.hero===f.partner)s.formation={hero:3,partner:0};return s.formation;},
 place(s,id,position){if(!['hero','partner'].includes(id)||!Number.isInteger(position)||position<0||position>5||id==='partner'&&(!s.partner||!s.deployed))return false;const f=this.positions(s),other=id==='hero'?'partner':'hero',before=f[id];if(f[other]===position)f[other]=before;f[id]=position;return true;}
};
const api={ui,KEY,items,steps,fresh,stats,act,save,load,syncSmith};if(typeof module!=='undefined')module.exports=api;else root.WangyouStoryState=api;
})(typeof window!=='undefined'?window:globalThis);
