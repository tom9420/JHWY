(function(root){'use strict';
const E=typeof module!=='undefined'?require('./engine.js'):root.Engine;
const items={
 potion:{name:'金疮药',type:'丹药',icon:0,price:40,desc:'止血生肌的随身良药。服用后恢复一百点气血。'},
 ironSword:{name:'青锋剑',type:'装备',slot:'weapon',icon:1,price:80,atk:12,desc:'三尺青锋，虽非名器，亦可护身行侠。'},
 jadeSword:{name:'流云剑',type:'装备',slot:'weapon',icon:2,price:220,atk:30,desc:'以百炼精钢锻成，剑身轻灵，挥动时如流云舒卷。'},
 robe:{name:'青布劲装',type:'装备',slot:'armor',icon:3,price:100,def:8,desc:'布料结实，袖口收束，适合江湖行走。'},
 bracer:{name:'熟皮护腕',type:'装备',slot:'wrist',icon:4,price:90,def:5,desc:'熟牛皮缝制，可抵挡锋刃擦伤。'},
 jade:{name:'平安玉佩',type:'装备',slot:'charm',icon:5,price:150,def:4,atk:4,desc:'一枚温润的平安扣，寄托故人的祝愿。'},
 manual:{name:'清风剑谱',type:'秘籍',icon:6,price:120,desc:'记载清风剑路。研读后可将清风剑法装配为主动武学。'},
 herb:{name:'止血草',type:'材料',icon:7,price:16,desc:'山野常见的药草。两株可制成一瓶金疮药。'},
 letter:{name:'旧日书信',type:'任务',icon:8,desc:'书生留下的信笺：愿此剑谱，能助后来之人行侠仗义。'},
 medicine:{name:'失窃的药材',type:'任务',icon:7,desc:'从山匪手中夺回的药材。顾掌柜正等你带回客栈。'},
 rice:{name:'白米饭',type:'食物',icon:11,price:15,desc:'热腾腾的一碗米饭。恢复三十点气血与十五点内力。'}
};
const scenes={
 village:{name:'临溪村',spawn:{x:576,y:544},points:[{id:'doorInn',name:'临溪客栈',role:'进入客栈',x:416,y:416,kind:'door',to:'inn'}, {id:'doorHouse',name:'书生故居',role:'进入民居',x:688,y:400,kind:'door',to:'house'}, {id:'friend',name:'苏青禾',role:'游历剑客',x:640,y:576,sprite:1,kind:'npc'}, {id:'bandit',name:'拦路山匪',role:'东桥 · 挑战',x:1216,y:736,sprite:3,kind:'npc'}, {id:'herbs',name:'路边药草',role:'采集',x:880,y:432,kind:'collect',icon:7}]},
 inn:{name:'临溪客栈',spawn:{x:768,y:800},points:[{id:'inn',name:'顾掌柜',role:'客栈掌柜',x:576,y:512,sprite:2,kind:'npc'}, {id:'shop',name:'客栈货柜',role:'买卖货物',x:640,y:480,kind:'shop',icon:10}, {id:'innChest',name:'旧木箱',role:'打开木箱',x:704,y:384,kind:'collect',icon:10}, {id:'rest',name:'临窗座位',role:'歇息调养',x:1024,y:512,kind:'rest',icon:11}, {id:'exit',name:'离开客栈',role:'返回临溪村',x:768,y:848,kind:'exit'}]},
 house:{name:'书生故居',spawn:{x:768,y:816},points:[{id:'houseChest',name:'书生木箱',role:'查看遗物',x:224,y:496,kind:'collect',icon:10},{id:'desk',name:'旧书案',role:'调查书信',x:736,y:496,kind:'inspect',icon:8},{id:'exit',name:'离开民居',role:'返回临溪村',x:768,y:864,kind:'exit'}]}
};
const ok=message=>({ok:true,message}),fail=message=>({ok:false,message});
function restore(raw){const s=E.restore(raw);s.version=3;s.scene=raw?.version===3&&scenes[raw.scene]?raw.scene:'village';s.bag={ironSword:1};s.equipment={weapon:'ironSword',armor:null,wrist:null,charm:null};
 if(raw?.version===3){for(const id of Object.keys(items)){if(id==='potion'||id==='medicine')continue;const n=raw.bag?.[id];if(Number.isInteger(n)&&n>=0&&n<=99)s.bag[id]=n;}for(const slot of Object.keys(s.equipment)){const id=raw.equipment?.[slot];if(id===null)s.equipment[slot]=null;else if(items[id]?.slot===slot&&s.bag[id]>0)s.equipment[slot]=id;}}
 for(const slot of Object.keys(s.equipment))if(s.equipment[slot]&&!s.bag[s.equipment[slot]])s.equipment[slot]=null;
 s.flags={};for(const key of ['innChest','houseChest','herbs','desk'])s.flags[key]=raw?.flags?.[key]===true;
 s.learned=raw?.learned===true;s.activeSkill=s.learned&&raw?.activeSkill==='breeze'?'breeze':'rain';s.skillLevel=Number.isInteger(raw?.skillLevel)?Math.max(1,Math.min(5,raw.skillLevel)):1;s.formation=raw?.formation==='guard'?'guard':'assault';s.deployed=s.joined&&raw?.deployed!==false;s.returnDoor=raw?.returnDoor==='house'?'house':'inn';
 if(raw?.version===3&&walkable(raw.x,raw.y,s.scene)){s.x=raw.x;s.y=raw.y;}else if(s.scene!=='village')Object.assign(s,scenes[s.scene].spawn);
 return s;}
function walkable(x,y,scene='village'){if(scene==='village')return E.walkable(x,y);if(!Number.isFinite(x)||!Number.isFinite(y)||!scenes[scene]||x<128||x>1376||y<352||y>880)return false;if(scene==='house')return y>=480;if(y<480&&(x<608||x>832))return false;return true;}
function nearest(p,scene='village'){if(scene==='village')return E.nearest(p);const q={x:Math.round(p.x/32)*32,y:Math.round(p.y/16)*16};return walkable(q.x,q.y,scene)?q:null;}
function findPath(start,end,scene='village'){if(scene==='village')return E.findPath(start,end);start=nearest(start,scene);end=nearest(end,scene);if(!start||!end)return [];const key=p=>p.x+','+p.y,queue=[start],seen=new Map([[key(start),null]]);let found;for(let i=0;i<queue.length;i++){const p=queue[i];if(key(p)===key(end)){found=p;break;}for(const [dx,dy]of [[32,0],[-32,0],[0,16],[0,-16]]){const q={x:p.x+dx,y:p.y+dy};if(walkable(q.x,q.y,scene)&&!seen.has(key(q))){seen.set(key(q),p);queue.push(q);}}}const path=[];while(found){path.push(found);found=seen.get(key(found));}return path.reverse();}
function enter(s,scene){if(!scenes[scene])return false;if(scene==='village'){const door=scenes.village.points.find(p=>p.to===s.returnDoor);Object.assign(s,door?{x:door.x,y:door.y}:scenes.village.spawn);}else{s.returnDoor=scene;Object.assign(s,scenes[scene].spawn);}s.scene=scene;return true;}
function count(s,id){return id==='potion'?s.potions:id==='medicine'?(s.quest===2?1:0):(s.bag[id]||0);}
function add(s,id,n){if(id==='potion')s.potions+=n;else s.bag[id]=(s.bag[id]||0)+n;}
function buy(s,id){const item=items[id];if(!item?.price)return fail('此物不可购买。');if(count(s,id)>=99)return fail('行囊已满。');if(s.gold<item.price)return fail('铜钱不足。');s.gold-=item.price;add(s,id,1);return ok('购得'+item.name+' ×1');}
function sell(s,id){const item=items[id];if(!item?.price||count(s,id)<=0)return fail('没有可出售的物品。');if(Object.values(s.equipment).includes(id)&&count(s,id)<2)return fail('请先卸下这件装备。');add(s,id,-1);s.gold+=Math.floor(item.price/2);return ok('售出'+item.name+' ×1');}
function equip(s,id){const item=items[id];if(!item?.slot||count(s,id)<1)return fail('尚未拥有此装备。');s.equipment[item.slot]=id;return ok('已装备'+item.name);}
function stats(s){let atk=44,def=8;for(const id of Object.values(s.equipment)){atk+=items[id]?.atk||0;def+=items[id]?.def||0;}if(s.activeSkill==='breeze')atk+=6+(s.skillLevel-1)*3;if(s.formation==='guard')def+=4;else atk+=s.deployed?3:0;return {atk,def,maxHp:s.level===6?300:260,maxMp:s.level===6?90:80};}
function use(s,id){const cap=stats(s);if(count(s,id)<1)return fail('物品不足。');if(id==='potion'){if(s.hp>=cap.maxHp)return fail('气血充盈，无需用药。');s.hp=Math.min(cap.maxHp,s.hp+100);}else if(id==='rice'){if(s.hp>=cap.maxHp&&s.mp>=cap.maxMp)return fail('精气充足，无需进食。');s.hp=Math.min(cap.maxHp,s.hp+30);s.mp=Math.min(cap.maxMp,s.mp+15);}else return fail('此物不能直接使用。');add(s,id,-1);return ok('已使用'+items[id].name);}
function collect(s,id){if(s.flags[id])return fail('这里已经查看过了。');if(id==='innChest'){if(s.potions>97)return fail('药品携带已满。');s.gold+=60;s.potions+=2;}else if(id==='houseChest'){if(count(s,'manual')>=99||count(s,'jade')>=99)return fail('行囊已满。');add(s,'manual',1);add(s,'jade',1);}else if(id==='herbs'){if(count(s,'herb')>95)return fail('行囊已满。');add(s,'herb',4);}else if(id==='desk')add(s,'letter',1);else return fail('没有发现物品。');s.flags[id]=true;return ok({innChest:'获得铜钱六十文、金疮药两瓶。',houseChest:'获得清风剑谱、平安玉佩。',herbs:'采得止血草四株。',desk:'获得旧日书信。'}[id]);}
function learn(s){if(s.learned)return fail('已经习得此武学。');if(count(s,'manual')<1)return fail('需要一本清风剑谱。');add(s,'manual',-1);s.learned=true;return ok('习得清风剑法。');}
function train(s){if(!s.learned)return fail('请先学习剑法。');if(s.skillLevel>=5)return fail('已达到当前最高重数。');const cost=s.skillLevel*50;if(s.xp<cost)return fail('阅历不足，需要'+cost+'阅历。');s.xp-=cost;s.skillLevel++;return ok('清风剑法提升至第'+s.skillLevel+'重。');}
function craft(s){if(count(s,'herb')<2)return fail('需要两株止血草。');if(s.potions>=99)return fail('药品携带已满。');add(s,'herb',-2);s.potions++;return ok('制成金疮药一瓶。');}
const api={items,scenes,restore,walkable,nearest,findPath,enter,count,buy,sell,equip,stats,use,collect,learn,train,craft};if(typeof module!=='undefined')module.exports=api;else root.Systems=api;
})(typeof window!=='undefined'?window:globalThis);
