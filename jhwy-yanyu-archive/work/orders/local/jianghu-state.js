/* New chapters use a separate save envelope and never mutate the imported village save. */
(function(root){'use strict';
const KEY='yanyu-jianghu-story-v1',clone=x=>structuredClone(x),fail=message=>({ok:false,message}),ok=(extra={})=>({ok:true,...extra});
const Life=typeof module!=='undefined'?require('./wangyou-village-life.js'):root.WangyouVillageLife;
const Character=typeof module!=='undefined'?require('./wangyou-character.js'):root.WangyouCharacter;
const Kungfu=typeof module!=='undefined'?require('./wangyou-kungfu.js'):root.WangyouKungfu;
function sex(s){return s.character?.sex??s.cultivation?.sex??s.originalSex??((s.profile?.sex??s.sex??0)+1);}
function hasSkill(s,id){const k=s.cultivation?.kungfu||{};if(id==='inner')return !!k.nei?.length||!!s.cultivation?.innerSkills?.length;if(id==='lightness')return !!k.qing?.length;return Object.values(k).some(rows=>Array.isArray(rows)&&rows.some(v=>String(v.ID)===String(id)));}
function hasParty(s,id){const names={10012:'苏念雪',10013:'厉若海',10011:'陈元封',10014:'田鹏'};return (s.journey.party||[]).some(v=>String(v)===String(id))||s.partner===names[id]||!!s.companions?.[names[id]];}
function attribute(s,key){const i={str:0,strength:0,dex:1,agility:1,con:2,constitution:2,int:3,breath:3}[key];try{return Character.dimensions(clone(s))[i]||0;}catch{return (s.cultivation?.base?.[i]||10)+(s.cultivation?.allocated?.[i]||0);}}
function addExperience(s,n,person=s){if(!Number.isSafeInteger(n)||n<0)throw Error('经验数量无效');const c=Character.ensure(person),rows=s.journey.experienceLevels||{},field=person===s?'exp':'exp_p';c.exp=(c.exp||0)+n;let guard=0;while(rows[(c.level||1)+1]?.[field]>0&&c.exp>=rows[(c.level||1)+1][field]&&guard++<200){c.exp-=rows[c.level+1][field];c.level++;c.free=(c.free||0)+3;}if(rows[c.level+1]?.[field])c.expMax=rows[c.level+1][field];}
function partyExperience(s,r){const amounts=r.partyExp||Object.fromEntries((s.formationState?Object.keys(s.formationState.slots).filter(x=>x!=='hero'):(s.partner&&s.deployed?[s.partner]:[])).map(name=>[name,r.exp||0]));for(const [id,n]of Object.entries(amounts)){const name=String(id)==='10014'?'田鹏':id,person=s.companions?.[name];if(person&&n)addExperience(s,n,person);}}
function migrateLegacyExp(s,data){const rows=data.experience?.levels||data.experience?.rows||data.experience;if(rows)s.journey.experienceLevels=clone(rows);if(!rows||s.journey.legacyExpMigrated)return;const c=Character.ensure(s);if(s.step>=29&&c.level<=1&&(c.exp||0)===0&&!s.experienceSettled&&!s.claimed?.experienceSettled){addExperience(s,575);s.journey.legacyExpMigrated={amount:575,source:'original-1.125.73676-village-375-plus-required-combat-200'};if(s.partner&&s.companions?.[s.partner]){const person=s.companions[s.partner],pc=Character.ensure(person);if(pc.level<=1&&(pc.exp||0)===0){addExperience(s,550,person);s.journey.legacyExpMigrated.party={[s.partner]:550};}}}}
function create(base,data){if(!base||base.step<29)throw Error('请先完成忘忧村主线。');const s=clone(base);delete s.villageScene;s.journey={version:1,node:data.entry||data.start||data.nodes[0].id,map:'nyz',position:{x:54,y:19},completed:{},claimed:{},flags:{},dialogue:null,battle:null,waits:{},explored:{},containers:{},startedAt:Date.now()};s.scene='journey';s.step=29;s.claimed||={};s.bag||={};s.rewardItemDefinitions||={};const aliases={...(data.importItems||{}),...(data.initialItemAliases||{})};for(const k of Object.keys(s.bag)){if(/^village_resource_\d+$/.test(k))aliases[k]=k.slice(17);}if(s.bag.pine)aliases.pine=3012;for(const [old,id]of Object.entries(aliases)){if(String(id)!==old&&s.bag[old]){s.bag[id]=(s.bag[id]||0)+s.bag[old];delete s.bag[old];}}migrateLegacyExp(s,data);current(s,data);return s;}
function current(s,data,now=Date.now()){const j=s.journey,n=data.nodes.find(n=>n.id===j.node)||null;j.enteredAt??={};if(n&&j.activeNode!==n.id){j.activeNode=n.id;j.enteredAt[n.id]=now;if(n.waitMs&&!Object.hasOwn(j.waits,n.id))j.waits[n.id]=now;j.choiceDeadline=n.timeoutMs?{node:n.id,at:now+n.timeoutMs}:null;}return n;}
function at(s,n){const p=s.journey.position;return !!n&&(n.branch==="画卷"||n.auto===true||((!n.map||n.map===s.journey.map)&&(n.x==null||(n.x===p.x&&n.y===p.y))));}
function unmet(s,r={},now=Date.now()){
 if(s.journey.node==='1603030_hong'&&s.journey.flags.hongReady>now)return '洪钧尚未返回，剩余'+Math.ceil((s.journey.flags.hongReady-now)/60000)+'分钟';
 if(r.sex!=null&&sex(s)!==r.sex)return '尚未满足剧情条件';if(r.skill&&!hasSkill(s,r.skill))return '尚未学会所需武学';if(r.party&&!r.party.every(id=>hasParty(s,id)))return '所需伙伴尚未入队';if(r.weapon&&!(s.weapon&&s.equipment?.weapon))return '请先装备武器';if(r.night!=null&&Life.time(s,now).night!==r.night)return r.night?'需要等到夜间':'需要等到白日';if(r.elapsedMs!=null&&now-(s.journey.enteredAt?.[s.journey.node]??now)<r.elapsedMs)return '尚需等待';if(r.map&&s.journey.map!==r.map||r.x!=null&&(s.journey.position.x!==r.x||s.journey.position.y!==r.y))return '请先到任务对应地点。';

 if(r.all){for(const req of r.all){const why=unmet(s,req,now);if(why)return why;}}
 if(r.any&&!r.any.some(req=>!unmet(s,req,now)))return '尚未满足剧情条件';
 if(r.not&&!unmet(s,r.not,now))return '尚未满足剧情条件';
 if(r.repute&&Number(s.repute||0)<r.repute)return '声望不足（'+(s.repute||0)+'/'+r.repute+'）';
 if(r.level&&(s.cultivation?.level||1)<r.level)return '阅历尚浅，需提升等级';
 for(const c of r.comparisons||[]){const raw=c.scope==='flags'?s.journey.flags[c.key]:c.scope==='items'?s.bag[c.key]:c.scope==='gold'?s.gold:c.scope==='level'?(s.cultivation?.level||1):c.scope==='sex'?sex(s):c.scope==='attribute'?attribute(s,c.key):0;const a=raw??0,b=c.value,yes={'==':a===b,'!=':a!==b,'>=':a>=b,'<=':a<=b,'>':a>b,'<':a<b}[c.op];if(!yes)return '尚未满足剧情条件';}
for(const [id,count]of Object.entries(r.items||{}))if((s.bag[id]||0)<count)return '缺少所需物品';if(r.gold&&s.gold<r.gold)return '铜钱不足';for(const [k,v]of Object.entries(r.flags||{}))if((s.journey.flags[k]??0)!==v)return '尚未满足剧情条件';for(const id of r.completed||[])if(!s.journey.completed[id])return '尚未完成前置任务';if(r.night&&root.WangyouVillageLife&&!root.WangyouVillageLife.time(s,now).night)return '需要等到夜间';if(r.hour!=null&&root.WangyouVillageLife&&root.WangyouVillageLife.time(s,now).index!==r.hour)return '尚未到约定时辰';return null;}
function begin(s,data,id,now=Date.now()){const n=current(s,data,now);if(!n||n.id!==id||!at(s,n))return fail('请先到任务对应地点。');const reason=unmet(s,n.requirements,now);if(reason)return fail(reason);if(!s.journey.dialogue||s.journey.dialogue.node!==id)s.journey.dialogue={node:id,index:0};return ok({node:n});}
function nextLine(s,data){const n=current(s,data),d=s.journey.dialogue;if(!n||!d||d.node!==n.id||!at(s,n))return fail('当前没有可继续的对话');if(d.index>=(n.lines||[]).length-1)return fail('已经是最后一句');d.index++;return ok();}
// Keep the exact instance keys and rolled definitions, including across old saves.
function bagSize(s){return Object.values(s.bag).filter(n=>n>0).length}
function protectDrops(s){
 let extra=bagSize(s)-(s.bagCapacity||200);
 if(extra<=0)return;
 const worn=new Set([s,...Object.values(s.companions||{})].flatMap(p=>Object.values(p.equipment||{})).map(String));
 for(const id of Object.keys(s.bag).reverse()){
  if(extra<=0)break;
  if(!/-wild-\d+:equipment:\d+$/.test(id)||worn.has(id)||!s.rewardItemDefinitions?.[id]||!(s.bag[id]>0))continue;
  const pending=s.pendingDrops??={};
  pending[id]=(pending[id]||0)+s.bag[id];
  delete s.bag[id];extra--;
 }
}
function collectDrops(s){
 let free=(s.bagCapacity||200)-bagSize(s),taken=0;
 for(const [id,n] of Object.entries(s.pendingDrops||{})){
  if(!(s.bag[id]>0)&&free<=0)continue;
  if(!(s.bag[id]>0))free--;
  s.bag[id]=(s.bag[id]||0)+n;delete s.pendingDrops[id];taken+=n;
 }
 return taken;
}
function applyDraft(s,r={},now=Date.now(),rng=Math.random){for(const [id,count]of Object.entries(r.items||{})){if(!Number.isSafeInteger(count)||(s.bag[id]||0)+count<0)throw Error('交付物品不足');s.bag[id]=(s.bag[id]||0)+count;}for(const k of ['gold','yueli'])if(r[k]){if(!Number.isSafeInteger(r[k])||(s[k]||0)+r[k]<0)throw Error('铜钱或阅历不足');s[k]=(s[k]||0)+r[k];}if(r.exp)addExperience(s,r.exp);partyExperience(s,r);Object.assign(s.journey.flags,r.flags||{});for(const [k,v]of Object.entries(r.addFlags||{}))s.journey.flags[k]=(s.journey.flags[k]||0)+v;if(r.party){s.journey.party||=[];for(const id of r.party)if(!s.journey.party.includes(id))s.journey.party.push(id);}if(r.partner){s.companions||={};s.companions[r.partner]={...(s.companions[r.partner]||{}),...(r.companion||{}),name:r.partner};s.journey.recruited||=[];if(!s.journey.recruited.includes(r.partner))s.journey.recruited.push(r.partner);}extraRewards(s,r,now,rng);protectDrops(s);}
function apply(s,r={},now=Date.now(),rng=Math.random){const d=clone(s);applyDraft(d,r,now,rng);Object.assign(s,d);return ok();}

function extraRewards(s,r,now,rng){
for(const it of r.randomItems||[]){if(!Number.isSafeInteger(it.min)||!Number.isSafeInteger(it.max)||it.min<0||it.max<it.min)throw Error('随机物品范围无效');s.bag[it.id]=(s.bag[it.id]||0)+it.min+Math.floor(Math.max(0,Math.min(.999999999,Number(rng())||0))*(it.max-it.min+1));}
if(r.clockHour!=null){if(!Number.isInteger(r.clockHour)||r.clockHour<0||r.clockHour>23)throw Error('时辰无效');const c=Life.ensure(s,now),t=Life.time(s,now);c.ticks=Math.floor(t.ticks/7200000)*7200000+Math.floor(((r.clockHour+1)%24)/2)*600000;c.epoch=now;}
if(r.position){const p=r.position;if(typeof p.map!=='string'||!Number.isInteger(p.x)||!Number.isInteger(p.y))throw Error('剧情落点无效');s.journey.map=p.map;s.journey.position={x:p.x,y:p.y};}
if(r.gongli!=null){const c=Character.ensure(s);c.condition=Math.max(0,Math.min(100,(c.condition??100)+r.gongli));}
learnRewards(s,r);recruitRewards(s,r);
}
function learnRewards(s,r){const rows=Array.isArray(r.skills)?r.skills:Object.entries(r.skills||{}).map(([id,level])=>({id:+id,level}));for(const row of rows){const id=+row.id,lv=Math.max(1,Math.min(10,+row.level||1)),category=Kungfu.catalog[id]?.category||(id>=24000?'qing':id>=22000?'nei':'taolu'),k=Kungfu.ensure(s);s.journey.learned??={};s.journey.learned[id]=Math.max(s.journey.learned[id]||0,lv);const old=k[category].find(x=>x.ID===id);if(old)old.Chong=Math.max(old.Chong,lv);else k[category].push({ID:id,Chong:lv,MaxChong:row.maxLevel||10,Level:0,Active:!k[category].some(x=>x.Active)});s.cultivation.innerSkills=k.nei.map(x=>Kungfu.catalog[x.ID]?.name).filter(Boolean);Kungfu.ensure(s);}}
function recruitRewards(s,r){if(!r.party?.includes(10014))return;s.companions??={};s.companions['田鹏']??={name:'田鹏',originalId:10014,sex:0,weapon:'fist',equipment:{weapon:'4000',armor:'5201',ring:'5400',pendant:'5600',shoes:'7005'},originalEquipment:[4000,5201,5400,5600,7005],skillLevel:1,training:0};s.formationRoster??=[];if(!s.formationRoster.includes('田鹏'))s.formationRoster.push('田鹏');if(!s.partner){s.partner='田鹏';s.deployed=true;}s.formationState??={version:1,active:'meihua',slots:{hero:s.formation?.hero??3}};const slots=s.formationState.slots;if(s.partner!=='田鹏'&&s.deployed&&!Object.hasOwn(slots,s.partner))slots[s.partner]=[0,1,2,3,4,5,6].find(x=>!Object.values(slots).includes(x));if(!Object.hasOwn(slots,'田鹏')&&Object.keys(slots).length<4)slots['田鹏']=[0,1,2,3,4,5,6].find(x=>!Object.values(slots).includes(x));}
function consume(s,r={}){for(const [id,count]of Object.entries(r.items||{})){if(!Number.isSafeInteger(count)||count<0||(s.bag[id]||0)<count)throw Error('交付物品不足');s.bag[id]-=count;}if(r.gold){if(s.gold<r.gold)throw Error('铜钱不足');s.gold-=r.gold;}}
function finish(s,data,n,choice,now){const draft=clone(s),j=draft.journey;try{if(!Object.hasOwn(j.claimed,n.id)||n.repeatableRewards){consume(draft,n.consume);if(choice)consume(draft,choice.consume);if(n.id==='1501011'&&draft.bag['2123']>0){
 // Older saves may already hold the jade on the repeat encounter.
 const {['2123']:jade,...items}=n.rewards.items;applyDraft(draft,{...n.rewards,items},now);
 }else applyDraft(draft,n.rewards,now);if(choice)applyDraft(draft,choice.rewards,now);}}catch(e){return fail(e.message);}j.claimed[n.id]=now;j.completed[n.id]=true;j.node=choice&&Object.hasOwn(choice,'next')?choice.next:(n.next??null);
 if(n.branch&&n.branch!=='画卷'){
  const left=data.nodes.filter(t=>t.branch&&t.branch!=='画卷'&&!j.claimed[t.id]);
  j.node=(left.find(t=>t.branch===n.branch)||left[0]||data.nodes.find(t=>t.id==='1603030_join')).id;
 }
j.done=!j.node;j.dialogue=null;j.battle=null;j.activeNode=null;current(draft,data,now);j.done=!j.node||data.nodes.find(x=>x.id===j.node)?.kind==='complete';Object.assign(s,draft);return ok({completed:n.id,next:j.node,rewards:n.rewards});}
function timeout(s,data,now=Date.now()){const n=current(s,data,now),d=s.journey.choiceDeadline;if(!n?.timeoutMs||d?.node!==n.id||now<d.at)return fail('尚未超时');s.journey.node=n.timeoutNext;s.journey.dialogue=null;s.journey.battle=null;s.journey.activeNode=null;current(s,data,now);return ok({timedOut:true,next:s.journey.node});}
function complete(s,data,choiceId,now=Date.now()){const n=current(s,data,now),d=s.journey.dialogue;if(!n||!at(s,n)||!d||d.node!==n.id)return fail('当前任务不可结算');if(n.kind==='battle')return fail('需要赢得战斗');if(n.timeoutMs&&now>=(s.journey.choiceDeadline?.at??Infinity))return timeout(s,data,now);if(d.index<Math.max(0,(n.lines||[]).length-1))return fail('请先完成对话');const reason=unmet(s,n.requirements,now);if(reason)return fail(reason);if(n.waitMs&&now-(s.journey.waits[n.id]??now)<n.waitMs)return fail('尚需等待');const choice=n.choices?.find((c,i)=>String(c.id??i)===String(choiceId));if(n.choices?.length&&!choice)return fail('请选择一个选项');const choiceReason=choice&&unmet(s,choice.requirements,now);if(choiceReason)return fail(choiceReason);return finish(s,data,n,choice,now);}
function startBattle(s,data,now=Date.now()){const n=current(s,data,now);if(!n||n.kind!=='battle'||!at(s,n)||s.journey.battle)return fail('当前不能开始战斗');const reason=unmet(s,n.requirements,now);if(reason)return fail(reason);s.journey.battle={node:n.id,startedAt:now};return ok();}
function battleResult(s,data,won,now=Date.now()){const n=current(s,data,now),b=s.journey.battle;if(!b||!n||b.node!==n.id||!at(s,n))return fail('战斗已结束或地点已改变');if(!won){
 if(n.lossItem && !s.journey.claimed[n.id] && (s.bag[n.lossItem]||0)>0){
  s.bag[n.lossItem]--;s.journey.flags['lost:'+n.id]=1;
 }
 s.journey.battle=null;s.journey.dialogue=null;s.journey.activeNode=null;s.journey.node=n.lossNext||n.id;current(s,data,now);return ok({won:false,next:s.journey.node});}
 if(n.id==='1603030_hong'){
  const f=s.journey.flags,roll=f.roll_30943??30;
  if(roll<100&&Math.random()*100>=roll){
   f.roll_30943=roll+30;f.hongReady=now+3600000;
   s.journey.battle=null;s.journey.dialogue=null;return ok({won:true,next:n.id});
  }
  return finish(s,data,{...n,rewards:{items:{1022:1},flags:{roll_30943:roll-100}}},null,now);
 }
 return finish(s,data,n,null,now);}
function validate(s,data){return s?.version===1&&s.journey?.version===1&&s.bag&&Number.isFinite(s.gold)&&(s.journey.done||data.nodes.some(n=>n.id===s.journey.node));}
function load(storage,data){const raw=storage.getItem(KEY);if(!raw)return null;const s=JSON.parse(raw);if(!validate(s,data))throw Error('新章节存档格式不正确，原忘忧村存档仍保留。');delete s.villageScene;protectDrops(s);
if((s.journey.done||s.journey.node==='complete')&&s.journey.claimed?.['1303010_s1_2']&&!s.journey.claimed['1401010']&&data.nodes.some(n=>n.id==='1401010')){
 Object.assign(s.journey,{node:'1401010',done:false,activeNode:null,dialogue:null});
}
if((s.journey.done||s.journey.node==='complete')&&s.journey.claimed?.['1501050']&&!s.journey.claimed['1501060']&&data.nodes.some(n=>n.id==='1501060')){
 Object.assign(s.journey,{node:'1501060',done:false,activeNode:null,dialogue:null});
}
if((s.journey.done||s.journey.node==='complete')&&s.journey.claimed?.['1502060_reply']&&!s.journey.claimed['1502070']&&data.nodes.some(n=>n.id==='1502070')){
 Object.assign(s.journey,{node:'1502070',done:false,activeNode:null,dialogue:null});
}
s.journey.battle=null;if(data.experience)s.journey.experienceLevels=clone(data.experience.levels||data.experience.rows||data.experience);current(s,data);return s;}
function save(s,storage){const next={...s,savedAt:new Date().toISOString()};storage.setItem(KEY,JSON.stringify(next));s.savedAt=next.savedAt;}
// Each turn-in is committed together with the inventory and the quest marker.
const localErrands={
 xuewen_30474:{npc:30474,map:'ly',points:5,yueli:1000,answers:['日','井','湖']},
 '30447_shedu':{npc:30447,map:'ly',points:3,yueli:1000,accept:[2623,2632],items:{3905:3}},
 give2155_30479:{npc:30479,map:'ly',points:5,yueli:500,accept:[2155],gold:200}
};
function turnIn(s,id,npc,answer){
 const q=localErrands[id],j=s.journey;
 if(!q||!Object.hasOwn(localErrands,id)||q.npc!==Number(npc.id)||q.map!==j.map||npc.x!==j.position.x||npc.y!==j.position.y)return fail('请到对应人物身边');
 if(j.claimed[id]||j.flags[id])return fail('已完成这项委托');
 const step=j.errands?.[id]||0;
 if(q.answers){
  if(String(answer).trim()!==q.answers[step])return fail('再想想，这个字不对。');
  if(step+1<q.answers.length){j.errands||={};j.errands[id]=step+1;return ok({more:true});}
 }
 const items={...q.items};
 if(q.accept){
  if(!q.accept.includes(answer)||!(s.bag[answer]>=1))return fail('包裹中没有这件物品');
  items[answer]=-1;
 }
 const d=clone(s);applyDraft(d,{items,yueli:q.yueli,gold:q.gold||0},Date.now(),Math.random);
 d.repute=Number(d.repute||0)+q.points;
 d.journey.claimed[id]=true;d.journey.flags[id]=id==='30447_shedu'?100:1;
 if(d.journey.errands)delete d.journey.errands[id];
 Object.assign(s,d);return ok({points:q.points});
}
function repairBell(s){
 const j=s.journey;
 if(j.map!=='gs'||j.position.x!==34||j.position.y!==2)return fail('请先到寒山寺钟楼');
 if(j.claimed.taz_repairBell||j.flags.taz_repairBell===100)return fail('古铜钟已经修好');
 if(!(s.bag[3713]>=5))return fail('需要五根麻绳');
 if(attribute(s,'str')<80)return fail('扶正铜钟需要 80 臂力');
 apply(s,{items:{3713:-5},yueli:2000});s.repute=Number(s.repute||0)+6;
 s.journey.flags.taz_repairBell=100;s.journey.claimed.taz_repairBell=true;return ok();
}
function giveSoup(s){
 const j=s.journey;
 if(j.map!=='nyz'||j.position.x!==28||j.position.y!==20||!j.flags.nyz_QiGai||j.claimed.nyz_QiGai||!(s.bag[3802]>=1))return false;
 apply(s,{items:{3802:-1,1402:1},yueli:1000});
 s.repute=Number(s.repute||0)+5;s.journey.claimed.nyz_QiGai=true;return true;
}
const api={bagSize,collectDrops,repairBell,turnIn,giveSoup,KEY,migrateLegacyExp,timeout,create,current,at,unmet,begin,nextLine,complete,startBattle,battleResult,apply,load,save,validate};if(typeof module!=='undefined')module.exports=api;else root.JianghuState=api;
})(typeof window!=='undefined'?window:globalThis);
