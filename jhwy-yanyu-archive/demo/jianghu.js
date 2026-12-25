/* Three chapter maps. Persistent progress is isolated from yanyu-wangyou-story-v1. */
(async function(){'use strict';
await import('./wangyou-world-map.js');
const host=document.querySelector('#village'),J=JianghuState,UI='assets/wangyou/ui/',W=1138,H=640,VIEW={x:26,y:48,w:936,h:530},FOCUS={x:496,y:315};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=async url=>{const r=await fetch(url);if(!r.ok)throw Error('资源未载入：'+url);return r.json();};
let profile;try{profile=JSON.parse(localStorage.getItem('yanyu-created-character-v1'));}catch{}profile||=CreationData.blank();
const mode=new URLSearchParams(location.search).get('playtest'),storage=mode==='copy'?{getItem:k=>sessionStorage.getItem('copy:'+k),setItem:(k,v)=>sessionStorage.setItem('copy:'+k,v)}:mode==='east'?{getItem:k=>sessionStorage.getItem('east:'+k),setItem:(k,v)=>sessionStorage.setItem('east:'+k,v)}:mode==='escort'?{getItem:k=>sessionStorage.getItem('escort:'+k),setItem:(k,v)=>sessionStorage.setItem('escort:'+k,v)}:mode?sessionStorage:localStorage;
if(mode==='copy'&&!storage.getItem(J.KEY)){
 const saved=localStorage.getItem(J.KEY);
 if(saved)storage.setItem(J.KEY,saved);
}
if(mode==='east'&&!storage.getItem(J.KEY)){
 const copy=JSON.parse(localStorage.getItem(J.KEY)||'null');
 if(copy?.journey){
  if(!copy.journey.claimed?.['1401010'])Object.assign(copy.journey,{map:'ly',position:{x:38,y:22},node:'1401010',done:false,activeNode:null,battle:null,dialogue:null});
  storage.setItem(J.KEY,JSON.stringify(copy));
 }
}
if(mode==='escort'&&!storage.getItem(J.KEY)){
 const copy=JSON.parse(localStorage.getItem(J.KEY)||'null');
 if(copy?.journey){copy.cultivation.level=Math.max(20,copy.cultivation.level);copy.journey.map='ly';copy.journey.position={x:33,y:13};storage.setItem(J.KEY,JSON.stringify(copy))}
}
const [data,maps,combat,interactions,itemData,services,levels,objectAssets,wildData]=await Promise.all([json('jianghu-story-data.json'),json('assets/jianghu/maps.json'),json('jianghu-combat-data.json'),json('assets/jianghu/interactions.json'),json('assets/jianghu/items.json'),json('assets/jianghu/services.json'),json('assets/jianghu/levels.json'),json('assets/jianghu/objects/metadata.json'),json('assets/jianghu/wild-encounters.json')]);
const alchemyData=await json('assets/jianghu/alchemy/recipes.json');Object.assign(itemData.items||itemData,await json('assets/jianghu/alchemy/extra-items.json'));
const lifeItems=await SharedLifeCraft.load();
for(const n of maps.maps.nyz.npcs)if(String(n.id)==='30230')n.name=n.name.replace(/^(day|night)\|/,'');
data.experience=levels;
let s,view=null,tracking=false,loading=false;
const sourceStep=()=>Number((J.current(s,data)?.stage||s.journey.node||'0').split('_')[0]);
function exitReason(e){const r=e.requirements||{};if(r.mainStepNotIn&&sourceStep()>=r.mainStepNotIn[0]&&sourceStep()<=r.mainStepNotIn[1])return '此处暂时无法进入。';if(J.unmet(s,r))return '尚未找到返回的路径。';if(e.target==='nyz_hole_1'&&e.x===28&&!s.journey.flags.chapter_cave_open&&s.journey.flags.nyz_1201160!==2)return '石门紧闭，需要先找到机括。';const gate=services.gates?.find(g=>g.map===e.map&&g.x===e.x&&g.y===e.y&&g.blockedWhen?.mainStepIn);if(gate&&sourceStep()>=gate.blockedWhen.mainStepIn[0]&&sourceStep()<=gate.blockedWhen.mainStepIn[1])return gate.message;return null;}
function mapExits(key){return [...maps.maps[key].exits.map(e=>({...e,map:key})),...services.scriptExits.filter(e=>e.map===key&&e.action!=='search')];}
function entry(message){host.innerHTML=`<section class="jh-entry"><h1>南阳渡 · 江湖续章</h1><p>${esc(message)}</p><a href="wangyou.html">返回忘忧村</a><p>南阳渡、洛阳、落霞镇使用独立章节存档，原忘忧村存档保留。</p></section>`;}
Escort.destinations(maps.maps);try{const pending=JSON.parse(storage.getItem(J.KEY)||'null')?.journey?.battle;s=J.load(storage,data);
const old=s?.journey?.escort;if(Escort.active(old)&&!old.dest)Object.assign(old,{phase:'road',tier:1,initial:s.arts?.驾驭术||0,dest:30160,steps:0,last:{...s.journey.position,map:s.journey.map}});if(s&&pending)s.journey.retryBattle=pending;}catch(e){entry(e.message);return;}
if(!s){const base=WangyouStoryState.load(mode?sessionStorage:localStorage,profile);if(base.step<29){entry('请先完成忘忧村，打开贺庄主交付的粗布包裹，再从村西出发。');return;}s=J.create(base,data);s.sex=profile.sex||0;s.journey.map='nyz';s.journey.position={x:54,y:19};for(const [old,id]of Object.entries({...data.initialItemAliases,pine:3012,shovel:3709,village_resource_3011:3011})){if(s.bag[old]){s.bag[id]=(s.bag[id]||0)+s.bag[old];delete s.bag[old];}}J.save(s,storage);}
let lastCommitted=structuredClone(s);
const S=WangyouStoryState;for(const [id,it]of Object.entries({...data.items,...(itemData.items||itemData)})){const fallback={4404:4400,4604:4600,4216:4200}[it.icon];const entry={...it,...(fallback?{iconPath:'assets/wangyou/items/'+fallback+'.png',slot:'weapon'}:{}),originalId:+id,rewardItem:true,category:(it.slot||fallback)?'装备':it.study_kf?'秘籍':(+id>=3011&&+id<3100)?'材料':(+id>=3200&&+id<3300)?'酒食':(+id>=2600&&+id<2800)?'丹药':(['装备','材料','酒食','丹药','秘籍','杂项'].includes(it.category)?it.category:'杂项'),chapterIcon:it.icon};s.rewardItemDefinitions[id]=entry;S.items[id]=entry;}
Object.assign(S.items,s.rewardItemDefinitions||{});SharedLifeCraft.register(s,S.items,lifeItems);wildData.items=S.items;
const puppetAliases={...(data.importItems||{}),...(data.initialItemAliases||{}),copper:3022,pine:3012,stone:3021};
const puppetNodes=[...Object.entries(WangyouVillageServices.nodes).map(([id,n])=>({...n,id:+id,map:'wyc',storage:'village',capacity:n.max,drops:n.drops.map(([item,weight])=>({item:Number(puppetAliases[item]||String(item).replace(/^village_resource_/,'')),weight}))})),...services.gathering.filter(n=>n.map==='nyz')];
const partyBridge=await JianghuParty.install(combat,S);partyBridge.normalize(s);await JianghuJournal.install(data,maps,plain);
function persist(){try{const latest=JSON.parse(storage.getItem(J.KEY)||'null'),revision=s.journey.revision||0;if(latest&&(latest.journey?.revision||0)!==revision)throw Error('另一页面已有更新，请刷新读取最新进度。');Object.assign(S.items,s.rewardItemDefinitions||{});partyBridge.normalize(s);WangyouWorldMap.ensure(s);s.journey.revision=revision+1;J.save(s,storage);lastCommitted=structuredClone(s);}catch(e){Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,structuredClone(lastCommitted));throw e;}}
function commit(fn){const before=structuredClone(s);try{const result=fn(s);if(result?.ok===false){Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,before);return result;}persist();return result||{ok:true};}catch(e){Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,before);return {ok:false,message:'保存失败，本次操作未结算：'+e.message};}}
function countdown(n){
 const sec=Math.ceil(Math.max(0,n.waitMs-(Date.now()-(s.journey.waits[n.id]??Date.now())))/1000);
 return sec?Math.floor(sec/60)+'分'+String(sec%60).padStart(2,'0')+'秒':'已完成';
}
function plain(text){if(String(text).includes('#wait')&&J.current(s,data)?.waitMs)text=text.replaceAll('#wait',countdown(J.current(s,data)));return WangyouVillageScenes.plainText(String(text||'').replace(/#Name#/g,s.name).replaceAll("#sta_GetPStr('qifuren_name')#",s.cultivation?.sex===2?'黄毛丫头':'毛头小子').replace(/#sta_GetP\('([^']+)'\)#/g,(_,k)=>String(s.journey.flags[k]||0)).replace(/#(\d{4,6})#/g,(m,k)=>S.items[k]?String(s.bag[k]||0):m),s);}
async function changeMap(key,position){if(loading)return false;if(key==='wyc'){persist();location.href='wangyou.html'+(mode?'?playtest=1':'');return true;}if(!maps.maps[key]){view?.toast('暂未开放该地区。');return false;}loading=true;let loaded=false;try{const r=commit(()=>{s.journey.lastTransition={map:s.journey.map,position:{...s.journey.position},target:key};s.journey.map=key;s.journey.position={...position};if(Escort.active(s.journey.escort)){s.journey.escort.last={...position,map:key};delete s.journey.escort.tail;}s.journey.dialogue=null;s.journey.battle=null;});if(!r.ok){view?.toast(r.message);return false;}view?.destroy();view=await mount(key);loaded=true;}finally{loading=false;}if(loaded){await view.pump(false);if(tracking)await track();}return loaded;}
function effectiveTarget(){let n=J.current(s,data);if(n?.auto&&n.kind!=='battle'&&s.journey.lastManual)return data.nodes.find(x=>x.id===s.journey.lastManual)||n;return n;}
async function track(){const pending=J.current(s,data);if(pending?.auto&&(pending.kind!=='battle'||!pending.map||!Number.isInteger(pending.x))){view?.continueTask();return;}const n=effectiveTarget();if(!n){view?.toast('本轮主线已完成。');return;}tracking=true;if(n.map===s.journey.map||!n.map){if(n.x!=null)view.go({x:n.x,y:n.y});else view.continueTask();return;}
 const q=[{map:s.journey.map,route:[]}],seen=new Set([s.journey.map]);while(q.length){const at=q.shift();if(at.map===n.map){const first=at.route[0];if(first){const p=s.journey.position;if(first.x===p.x&&first.y===p.y)await changeMap(first.target,{x:first.targetX,y:first.targetY});else view.go({x:first.x,y:first.y})};return;}for(const e of mapExits(at.map)){if(maps.maps[e.target]&&!seen.has(e.target)&&!exitReason(e)){seen.add(e.target);q.push({map:e.target,route:[...at.route,e]});}}}view.toast('请从洞口或任务入口前往'+(maps.maps[n.map]?.name||n.map));}
async function mount(key){
 const meta=maps.maps[key],exits=mapExits(key),root='assets/jianghu/'+key+'/',map=await json(root+'map.json'),g=JianghuMapCore.geometry(meta.width,meta.height),grid=[...map.layers.find(l=>l.name==='move').data];
 for(const n of data.nodes){const landing=n.rewards?.position;if(landing?.map===key&&(s.journey.completed[n.id]||(s.journey.position.x===landing.x&&s.journey.position.y===landing.y)))grid[landing.y*meta.width+landing.x]=1;}
 let pos={...s.journey.position};if(!g.isWalkable(grid,pos))throw Error('存档落点不在可行走区域：'+key+' '+pos.x+','+pos.y);
 const objectGids={};let objectIndex=0;for(const [name,a]of Object.entries(objectAssets)){const first=90000+objectIndex++;objectGids[name]=first;map.sets.push({first,name:'chapter-'+name,w:a.width,h:a.height,iw:a.width,ih:a.height,image:'../../'+a.path.replace('assets/jianghu/',''),tiles:{}});}
 const images={};await Promise.all(map.sets.map(async t=>{const i=new Image();i.src=t.name.startsWith('chapter-')?objectAssets[t.name.slice(8)].path:root+t.image;await i.decode();images[t.name]=i;}));const actor=await WangyouActor.create(profile),exitArt=await SharedExits.create(map);
 let stopped=false,frame=0,last=0,moving=false,route=[],from={...pos},visual={...pos},progress=0,destination=null,camera=g.project(pos.x,pos.y),ui=null,battle=null,serviceUI=null,daily=null,cooking=null,fishing=null,mall=null,puppets=null,busy=false,activeWild=null;
 const cave=meta.interior??!['nyz','ly','lxz'].includes(key),mapName=meta.name,project=g.project;
 const asset=(n,cls='',style='')=>`<img draggable="false" class="${cls}" src="${UI+n}.png" style="${style}" alt="">`;
 host.classList.add('wy-host');
 host.innerHTML=`<div class="wy-stage" aria-label="忘忧村探索"><canvas class="wy-map" width="1138" height="640" aria-label="点击地图行走"></canvas><div class="wy-frame"><div class="wy-top"></div><div class="wy-left"></div><div class="wy-right"></div>${asset('ui_main_upleft','wy-corner ul')}${asset('ui_main_upright','wy-corner ur')}<div class="wy-bottom"></div>${asset('ui_main_downleft','wy-corner dl')}${asset('ui_main_downright','wy-corner dr')}</div><header class="wy-currencies"><span>${asset('sign_energy1')}<b>180/180</b><button class="wy-add" aria-label="体力补充">${asset('btn_add01')}</button></span><span>${asset('sign_money')}<b>100文</b></span><span>${asset('sign_gold')}<b>0两</b><button class="wy-add" aria-label="元宝补充">${asset('btn_add01')}</button></span><button class="wy-exit">返回创建</button></header><button class="wy-quest"><b>◆ 初出茅庐</b><span>前往正厅拜访<span class="wy-green">贺庄主</span></span></button><aside class="wy-sidebar"><div class="wy-tools"><button data-tool="活动">活动</button><button data-tool="菜单">菜单</button><button data-tool="商城">商城</button><button data-tool="社群">社群</button></div><div class="wy-coordinate"></div><div class="wy-clock">寅　卯　辰<span>▼</span></div><div class="wy-actions"></div></aside><nav class="wy-nav">${[['char','角色'],['bag','包裹'],['kongfu','武功'],['formation','布阵'],['skill','技艺'],['event','记事'],['map','地图']].map(([n,t])=>`<button data-nav="${n}">${asset('btn_main_'+n)}<span>${t}</span></button>`).join('')}</nav><button class="wy-save">${asset('btn_main_save_1')}<span class="sr-only">保存位置</span></button><div class="wy-toast" role="status"></div><div class="wy-modal" hidden></div><div class="wy-player" aria-hidden="true"><div class="wy-portrait">${window.creationFigure?window.creationFigure(profile.sex||0,profile.looks?.[profile.sex||0]||[1,1,1,1,1,1,1,1,1,1],'map-head'):''}</div></div></div>`;
 const stage=host.querySelector('.wy-stage'),canvas=stage.querySelector('.wy-map'),ctx=canvas.getContext('2d'),player=stage.querySelector('.wy-player'),modal=stage.querySelector('.wy-modal');stage.setAttribute('aria-label',mapName+'探索');
 const overlay=document.createElement('section');overlay.className='ws-overlay jh-overlay';overlay.hidden=true;stage.append(overlay);
 const resize=()=>stage.style.transform=`translate(-50%,-50%) scale(${Math.min(host.clientWidth/W,host.clientHeight/H)})`;const observer=new ResizeObserver(resize);observer.observe(host);resize();
 function toast(text){const el=stage.querySelector('.wy-toast');el.textContent=text;el.classList.toggle('visible',!!text);clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('visible'),2600);}
 function close(){cooking?.dispose();fishing?.dispose();daily?.cancel();serviceUI?.cancel();battle?.stop();overlay.hidden=true;overlay.replaceChildren();busy=false;}
 function dismiss(){const pending=s.journey.encounters?.pending;if(pending)commit(()=>JianghuEncounters.result(s,wildData,pending.id,false,{},Date.now(),'retreat'));activeWild=null;if(s.journey.battle)commit(()=>{if(!current()?.lossItem)return J.battleResult(s,data,false);s.journey.retryBattle=s.journey.battle;s.journey.battle=null;s.journey.dialogue=null;return {ok:true};});close();panel();}
 function shell(name,body,kind='task'){close();overlay.hidden=false;overlay.dataset.page='talk';overlay.innerHTML=`<section class="wv-dialog wv-dialog-${kind}" role="dialog" aria-label="${esc(name)}"><div class="wv-dialog-paper"><h2>${esc(name)}</h2>${body}</div><button data-close>暂离对话</button></section>`;overlay.querySelector('[data-close]').onclick=dismiss;}
 overlay.onclick=e=>{if(e.target===overlay){e.stopPropagation();dismiss();}};
 function say(name,text,actions=[]){shell(name,`<p class="wv-line">${esc(plain(text))}</p><div class="ws-choices">${actions.map(([label],i)=>`<button data-choice="${i}">${esc(label)}</button>`).join('')}</div>`,'npc');overlay.querySelectorAll('[data-choice]').forEach(b=>b.onclick=actions[+b.dataset.choice][1]);}
 const current=()=>J.current(s,data);
 // Draw only revealed landmarks. Keep the collision grid and actors independent.
 const scenery={
  hz_bank:[[2,1,'map_shop1',0,72,72,72,0,0],[3,1,'map_shop1',0,72,72,72,0,0],[1,4,'map_shop1',144,0,72,72,0,0],[1,5,'map_shop1',0,72,72,72,0,0],[8,1,'map_shop1',72,0,72,72,0,0]],
  hz:[[27,22,'map_shop1',72,72,72,72,0,-10],[32,21,'map_shop1',144,72,72,72,0,-10],[26,14,'map_shop1',72,144,72,72,0,-10],[35,10,'map_hz1',256,192,256,192,0,-22],[33,10,'map_hz1',0,192,210,180,-12,-8],[23,13,'map_hz1',0,0,256,184,0,-16],[29,13,'map_hz1',256,0,256,184,0,-12],[13,13,'map_hz1',384,384,128,128,0,-8],[24,21,'map_hz1',256,0,256,184,0,-20],[26,30,'map_hz1',0,0,256,184,0,-15]],
  swz:[[4,4,'pic_canoe_b',0,0,104,69,82,28],[21,1,'map_swz',0,0,248,180,0,-13],[21,4,'map_swz',256,0,128,122,0,0]],
  taz:[[4,11,'map_swz',256,0,128,122,0,0],[35,32,'pic_canoe_b',0,0,104,69,-42,-8]],
  gs:[[27,17,'map_gs',384,256,128,64,0,0],[16,22,'map_gs',384,256,128,64,0,0],
      [35,43,'pic_canoe_b',0,0,104,69,0,0,true],[38,43,'pic_boat1_b',0,0,192,256,135,36,true]]
 }[key]||[];
 const sceneryImages=new Map();
 for(const [,,file] of scenery)if(!sceneryImages.has(file)){
  const img=new Image();img.src='assets/jianghu/'+file+'.png';sceneryImages.set(file,img);
 }
 function drawScenery(ctx){
  for(const [x,y,file,u,v,w,h,dx,dy,ship] of scenery){
   if(ship&&!['1402061','1402070','1402080'].includes(String(current()?.stage)))continue;
   const img=sceneryImages.get(file);
   if(!img.naturalWidth||!revealed.has(y*meta.width+x))continue;
   const pos=screen(project(x,y));
   ctx.drawImage(img,u,v,w,h,Math.round(pos.x+dx-w/2),Math.round(pos.y+dy-h+12),w,h);
  }
 }
 const npcVisible=n=>{
  if(key==='nyz_hole2_1'&&n.id==30235)return !(s.journey.packs?.[wolfKey(n)]?.until>Date.now());
  if(n.sl){
   const step=sourceStep(),done=s.journey.claimed;
   switch(Number(n.id)){
    case 32420:return step>=1502070&&step<=1503040;
    case 32421:return step===1502080||step===1502090;
    case 32430:return step>=1503060&&step<=1503070;
    case 32431:return !done['1504010_chief'];
    case 32437:return !done['1504010_guard'];
    default:return true;
   }
  }
  if(n.raw.visible==='0')return false;
  if(String(n.id)!=='32410')return true;
  const stage=sourceStep();
  return key==='hz' ? stage>=1501070&&stage<=1502030 : key==='hz_bank'&&!!s.journey.claimed['1502030'];
 };
 const convoyStage=()=>key==='nyz'?Number(current()?.stage):0;
 let convoy=null,convoyLoading=false;
 async function loadConvoy(){
  if(convoyLoading)return;convoyLoading=true;
  const wagon=new Image();wagon.src='assets/jianghu/pic_mache.png';
  const actorFor=(id,n)=>JianghuNPC.create('caravan-'+id,{features:n.features,sex:n.sex,assetRoot:n.assetRoot});
  try{
   const [driver,leader,guard]=await Promise.all([actorFor(30211,{features:{"face": 11, "veil": 1, "beads": 1, "hat": 1, "beardUp": 2, "beardDown": 2, "brow": 3, "eye": 2, "nose": 4, "mouth": 1, "weapon": 100, "hairBefore": 2, "hair": 14, "cloth": 201, "shoe": 11, "pifeng": 26, "tezheng": 1, "b": 87, "s": 110, "c": 107, "hand": 1, "zhuang": 1, "hairParts": [4, 20], "hairBeforeRegion": 2},sex:0,assetRoot:'assets/jianghu/portraits/man/'}),actorFor(30159,combat.npcs[30159]),actorFor(30212,combat.npcs[30212]),wagon.decode()]);
   convoy={wagon,driver,leader,guard};
  }catch(e){console.error('南阳马车场景',e);}
 }
 function drawConvoy(ctx,dt){
  const phase=convoyStage();if(phase<1201011||phase>1201013||!revealed.has(5*meta.width+20))return;
  if(!convoy){loadConvoy();return;}
  const p=screen(project(20,5));
  const draw=(person,x,y,dir)=>{person.update(dt,false,dir);ctx.drawImage(person.canvas,p.x+x-27,p.y+y-55,54,63);};
  ctx.drawImage(convoy.wagon,p.x-101,p.y-109,91,74);
  draw(convoy.driver,-42,-14,1);
  if(phase<1201013){draw(convoy.leader,44,14,-1);draw(convoy.guard,80,36,-1);draw(convoy.guard,-13,36,-1);}
 }
 const actorName=n=>({30159:"毒龙帮众",30211:"车夫"})[n?.actor]||Object.values(maps.maps).flatMap(m=>m.npcs).find(x=>String(x.id)===String(n?.actor))?.name||(typeof n?.actor==='string'&&!/^\d+$/.test(n.actor)?n.actor:null)||n?.title||'查看';
 function update(){const n=current();stage.querySelector('.wy-quest b').textContent='◆ '+(n?.chapter||n?.title||'江湖主线');stage.querySelector('.wy-quest>span').textContent=plain((n?.east?maps.maps[n.map].name+' · ':'')+(n?.hint||n?.objective||n?.title||(s.journey.done?'本轮主线已完成':'继续江湖历程')));stage.querySelector('.wy-currencies>span:nth-child(2) b').textContent=s.gold+'文';stage.querySelector('.wy-currencies>span:nth-child(3) b').textContent=(s.yuanbao||0)+'两';stage.dataset.chapterNode=s.journey.node||'complete';}
 const revealed=new Set(s.journey.explored[key]||[]);function reveal(){if(key==='hz_bank')for(let i=0;i<meta.width*meta.height;i++)revealed.add(i);for(let y=Math.max(0,pos.y-5);y<Math.min(meta.height,pos.y+6);y++)for(let x=Math.max(0,pos.x-5);x<Math.min(meta.width,pos.x+6);x++)if(Math.hypot(x-pos.x,y-pos.y)<4.5)revealed.add(y*meta.width+x);s.journey.explored[key]=[...revealed];}
 for(const fog of Object.values(s.journey.searchFog||{})){if(fog.map===key)for(let y=0;y<meta.height;y++)for(let x=0;x<meta.width;x++)if(Math.hypot(x-fog.x,y-fog.y)<=fog.dis)revealed.add(y*meta.width+x);}
 function objectRevision(){const overrides={...(s.journey.mapObjectOverrides?.[key]||{})};if(key==='nyz'&&(s.journey.flags.chapter_cave_open||s.journey.flags.nyz_1201160===2)){overrides[2025]={pic:'pic_hole02.png'};overrides[2034]={pic:'pic_hole02.png'};}for(const layer of map.layers)for(const o of layer.objects||[]){const change=overrides[o.name];if(change&&objectGids[change.pic])o.gid=String((Number(o.gid)&0xe0000000)>>>0|objectGids[change.pic]);}return JSON.stringify(overrides);}
 reveal();objectRevision();const renderer=g.createRenderer({data:map,images,revealed,showObject:o=>o.visible!=='0'});renderer.refresh();
 function location(){const info=meta.locations[map.locationCells?.[pos.y*meta.width+pos.x]]||Object.values(meta.locations).find(l=>l.zb?.[1]===pos.x&&l.zb?.[2]===pos.y);if(info)return {name:info.name,description:info.desc};for(const name of ['head','road','land5','land4','land3','land2','land1']){const l=map.layers.find(l=>l.name===name);if(!l?.data)continue;const gid=l.data[pos.y*meta.width+pos.x]&0x1fffffff;if(!gid)continue;const t=map.sets.findLast(t=>t.first<=gid),p=t?.tiles?.[gid-t.first];if(p?.name)return {name:p.name,description:p.ms||p.name};}return {name:'平地',description:''};}
 function nodeHere(n=current()){return n&&(n.auto?tracking&&n.kind==='battle'&&n.map===key&&n.x===pos.x&&n.y===pos.y:J.at(s,n));}
 const metaWolfDrops={"30235": {"1": {"1": 3081, "2": 30}, "2": {"1": 3086, "2": 5}}, "30236": {"1": {"1": 3081, "2": 30}, "2": {"1": 3086, "2": 50}}};
 function wolfKey(n){return key+':'+n.x+','+n.y;}
 async function challengePack(n){
  if(busy||key!=='nyz_hole2_1'||n.x!==pos.x||n.y!==pos.y)return;
  const id=wolfKey(n),level=s.cultivation.level;
  const r=commit(()=>{
   const j=s.journey;j.packs||={};const old=j.packs[id];
   if(old?.until>Date.now())return {ok:false,message:'狼群尚未回来'};
   if(old?.active)return {ok:true,pack:old};
   const charge=WangyouVillageLife.spend(s,6);if(!charge.ok)return charge;
   const ids=[30235,30235],roll=Math.random();
   if(level>=14||roll<.5)ids.push(30235);
   if(level>=17&&roll<.5)ids.push(roll<.1?30236:30235);
   const pack={active:true,serial:(old?.serial||0)+1,ids,power:100+Math.max(0,level-14)};
   j.packs[id]=pack;return {ok:true,pack};
  });
  if(!r.ok){toast(r.message);return;}
  const {serial,ids,power}=r.pack;
  close();busy=true;
  await battle.start({kind:'jianghu',background:meta.config.battleground,roster:ids.map((id,i)=>({id,stand:i+1})),source:{gongLi:{1:power}},onResult:(won,loot)=>{
   const outcome=commit(()=>{
    const pack=s.journey.packs[id];
    if(!pack.active||pack.serial!==serial)return {ok:false,message:'这场战斗已结算'};
    pack.active=false;
    if(!won)return {ok:true,message:'整顿后再战'};
    pack.until=Date.now()+300000;
    const reward=MallAccount.bonus(s,loot);reward.items={...reward.items};
    for(const enemy of ids)for(const row of Object.values(metaWolfDrops[enemy])){
      if(Math.random()*100<row[2])reward.items[row[1]]=(reward.items[row[1]]||0)+1;
    }
    J.apply(s,reward);
    return {ok:true,message:'战斗胜利　骨头 ×'+(reward.items[3081]||0)};
   });close();panel();toast(outcome.message);
  }});
 }
 function errandMenu(page=0){
  const queue=Object.keys(JianghuErrands.jobs).map(id=>JianghuErrands.progress(s,id)).filter(Boolean);
  if(!s.journey.claimed.nyz_QiGai){
   const t={map:'nyz',x:28,y:20,title:'询问困境'};
   if(s.journey.flags.nyz_QiGai)Object.assign(t,s.bag[3802]?{title:'送汤'}:{x:30,y:19,title:'找厨娘炖汤'});
   queue.push({id:'nyz_QiGai',i:0,q:{title:'鲫鱼冬瓜汤',points:5,steps:[t]},t});
  }
  if(!s.journey.claimed.give2155_30479&&!s.journey.flags.give2155_30479){
   const t=s.bag[2155]?{map:'ly',x:10,y:23,title:'归还匕首'}:{map:'ly',x:12,y:27,title:'在烟波楼边钓鱼'};
   queue.push({id:'give2155_30479',i:0,q:{title:'遗失的匕首',points:5,steps:[t]},t});
  }
  const ops=queue.slice(page*3,page*3+3).map(({q,t,i,id})=>[q.title,()=>{
   const place=maps.maps[t.map]?.name||t.map;
   const at=JianghuErrands.nearby(s).find(x=>x.id===id);
   const buttons=[['返回',()=>errandMenu(page)]];
   if(at)buttons.unshift([t.title,()=>openErrand(at)]);
   else if(key===t.map)buttons.unshift(['前往',()=>{close();go({x:t.x,y:t.y});}]);
   const note=t.fruit?'（杭州水果商人）':t.take===3081?'（南阳矿洞野狼掉落）':t.take===2413?'（冥罗花一株、当归三株）':t.midnight?'（子时）':'';
   say(q.title+'　'+(i+1)+' / '+q.steps.length,t.title+note+' · '+place+'（'+t.x+','+t.y+'）　声望 +'+q.points,buttons);
  }]);
  if(queue.length>3)ops.push(['翻页',()=>errandMenu((page+1)%Math.ceil(queue.length/3))]);
  say('江湖声望　'+(s.repute||0)+' / 100',queue.length?'选择一项委托，查看下一处地点。':'这些委托均已完成。',ops);
 }
 function openErrand({q,t,id,i}){
  const finish=(fruit,won,loot)=>{
   const result=commit(()=>{
    const paid=JianghuErrands.settle(s,id,i,fruit,won);
    if(paid.ok&&won&&loot)J.apply(s,MallAccount.bonus(s,loot));return paid;
   });close();panel();
   if(!result.ok){toast(result.message);return;}
   const goods=Object.entries(result.reward.items).filter(([,n])=>n>0).map(([a,n])=>(S.items[a]?.name||'物品')+' ×'+n);
   if(result.reward.gold)goods.push(result.reward.gold+' 文');
   if(result.reward.yueli)goods.push('阅历 +'+result.reward.yueli);
   say(q.title,[result.message,...goods].join('　'),[['确定',()=>close()]]);
  };
  const run=async fruit=>{
   const checked=JianghuErrands.check(s,id,i,fruit);
   if(!checked.ok){toast(checked.message);return;}
   if(!t.fight){finish(fruit,false);return;}
   const cost=commit(()=>WangyouVillageLife.spend(s,6));
   if(!cost.ok){toast('体力不足');return;}
   close();busy=true;
   try{
    await battle.start({kind:'jianghu',background:meta.config.battleground,errandWaves:t.waves,source:{npc:t.waves||{1:{4:t.fight}}},onResult:(won,loot)=>{
     if(won)finish(fruit,true,loot);else{close();panel();toast('整顿后再战');}
    }});
   }catch(e){close();panel();toast(e.message);}
  };
  const choices=t.fruit?[3928,3931,3932,3933].filter(a=>s.bag[a]>0).map(a=>[S.items[a]?.name||'水果',()=>run(a)]):[[t.fight?'迎战':t.title,()=>run(null)]];
  say(q.title+'　'+(i+1)+' / '+q.steps.length,t.fruit?'小猴伸出手，等着你拿出水果。':t.take?'需要 '+(S.items[t.take]?.name||'任务物品')+' ×1':t.title,[...choices,['离开',()=>close()]]);
 }
 function panel(){if(stopped)return;renderer.refresh(objectRevision());update();stage.querySelector('.wy-coordinate').textContent=mapName+'（'+pos.x+','+pos.y+'）';const list=stage.querySelector('.wy-actions');list.replaceChildren();const button=(name,cls,fn)=>{const b=document.createElement('button');b.className=cls;b.textContent=name;b.onclick=fn;list.append(b);};
  for(const job of JianghuErrands.nearby(s))button(job.t.title,'wy-item',()=>openErrand(job));
  if(Escort.active(s.journey.escort))button(['ambush','fight'].includes(s.journey.escort.phase)?'护镖':'镖车','wy-item',escortMenu);for(const a of meta.amenities||[])if(a.x===pos.x&&a.y===pos.y)button(a.name,'wy-item',()=>{if(a.name==='客房')sleep();else if(a.name==='丹炉')daily.showBrewing();else inspect(a.name,'',a.name)});const info=location();button(info.name,'wy-place',()=>inspect(info.name,info.description,'ground'));
  const things=map.layers.filter(l=>l.name==='item').flatMap(l=>l.objects||[]).filter(o=>g.objectCell(o)===pos.y*meta.width+pos.x&&o.visible!=='0');
  for(const o of things){const name=(o.type||'').split('_')[0];if(!/[\u4e00-\u9fff]/.test(name))continue;button(name,'wy-item',()=>inspect(name,'',String(o.name)));}
  for(const sh of services.shops.filter(sh=>sh.map===key&&!g.isWalkable(grid,sh)&&Math.abs(sh.x-pos.x)+Math.abs(sh.y-pos.y)===1)){
   button(sh.npcName,'wy-npc',()=>say(sh.npcName,sh.name,[['买卖',()=>serviceUI.shop(sh)]]));
  }
  if(key==='taz'&&pos.x===24&&pos.y===33)button('客房','wy-item',sleep);
  if(key==='ly'&&pos.x===12&&pos.y===27)button('烟波楼池畔','wy-item',()=>{
   if(!(s.arts?.['垂钓']||s.arts?.['钓鱼'])){toast('请先向南阳渡鱼叟请教垂钓');return;}
   fishing.open({map:key,...pos,nearWater:true});
  });
  if(key==='gs'&&pos.x===34&&pos.y===2)button('古铜钟','wy-item',()=>{
   if(s.journey.claimed.taz_repairBell||s.journey.flags.taz_repairBell===100){say('古铜钟','钟声越过寺墙，渐渐远去。',[['离开',()=>close()]]);return;}
   say('古铜钟','悬钟的绳索断了几根。扶正铜钟需要臂力 80，麻绳 '+(s.bag[3713]||0)+'/5。',[['修理铜钟',()=>{
    const result=commit(()=>J.repairBell(s));if(!result.ok){toast(result.message);return;}
    panel();say('定远禅师','多谢施主。声望 +6，阅历 +2000。当前声望 '+s.repute+' / 100',[['离开',()=>close()]]);
   }],['离开',()=>close()]]);
  });
  const seen=new Set();for(const n of meta.npcs.filter(n=>n.x===pos.x&&n.y===pos.y&&npcVisible(n)&&(String(n.id)!=='30231'||JianghuEncounters.at(s,wildData,key,n)))){if(seen.has(n.name))continue;seen.add(n.name);button(n.name||n.config?.name,'wy-npc',()=>npc(n));}
  const n=current();if(nodeHere(n)){const name=actorName(n);if(!seen.has(name))button(name,'wy-npc',continueTask);}
  for(const sh of serviceUI?.at(key,pos).shops||[])button(sh.name,'wy-item',()=>serviceUI.shop(sh));for(const n of serviceUI?.at(key,pos).gathering||[])button(n.name,'wy-item',()=>serviceUI.gather(n));for(const n of serviceUI?.at(key,pos).crafting||[])button('劈柴','wy-item',()=>serviceUI.craft(n));
  if(n?.auto)button('继续对话','wy-item',continueTask);
  const exit=exits.find(e=>e.x===pos.x&&e.y===pos.y&&!exitReason(e));if(exit)button('前往'+(maps.maps[exit.target]?.name||({wyc:'忘忧村'}[exit.target])||exit.target),'wy-item',()=>changeMap(exit.target,{x:exit.targetX,y:exit.targetY}));
 }
 function escortMenu(){
  const e=s.journey.escort,r=Escort.target(e);
  function note(result){close();panel();toast(result.message)}
  if(!Escort.active(e)){
   if(Escort.level(s)<20)return say('万青山','护镖路远，等你到二十级再来吧。',[['告辞',close]]);
   if(e?.completed===Escort.day()||e?.phase==='done'&&e.day===Escort.day())return say('万青山','今日的镖已经送达，明日再来。',[['告辞',close]]);
   return say('万青山','已送达 '+(e?.count||0)+' 趟。运镖满五次可接中级镖，十五次可接高级镖。',Escort.tiers.map(([name,need],t)=>[name,()=>{
    if((e?.count||0)<need)return toast('需累计完成'+need+'趟');
    if(!Escort.routes[t].some(r=>r.map))return toast('这一级镖的目的地尚未开放');
    const result=commit(()=>Escort.accept(s,t));if(!result.ok)return note(result);
    panel();say('万青山','请将镖车送往'+Escort.target(s.journey.escort).name+'，一路多加小心。',[['出发',close]]);
   }]));
  }
  if(e.phase==='fight')return say('劫匪','镖车还在包围中！',[['继续战斗',escortBattle]]);
  if(e.phase==='ambush'){
   const pick=c=>{const a=commit(()=>Escort.resolve(s,c));if(a.fight)escortBattle();else note(a)};
   return say('劫匪','此山由我开，此树由我栽！留下镖车！',[['战斗',()=>pick('fight')],...(s.gold>=300*e.tier?[['收买',()=>pick('pay')]]:[]),['逃离',()=>pick('run')]]);
  }
  if(!r)return toast('未找到收镖人');
  if(key===r.map&&pos.x===r.x&&pos.y===r.y)return say(r.name.split(' · ')[1],'镖单和货物都对得上，请收好镖银。',[['交镖',()=>note(commit(()=>Escort.finish(s,key,pos)))],['稍后',close]]);
  let dest=key===r.map?r:null;
  const queue=[{at:key}],seen=new Set([key]);
  while(!dest&&queue.length){
   const v=queue.shift();
   for(const edge of mapExits(v.at)){
    if(!maps.maps[edge.target]||seen.has(edge.target)||exitReason(edge))continue;
    const first=v.first||edge;
    if(edge.target===r.map){dest=first;break}
    seen.add(edge.target);queue.push({at:edge.target,first});
   }
  }
  say('镖车',r.name+'（'+r.x+','+r.y+'） · 驾驭术 '+(s.arts?.驾驭术||0)+' 级',[...(dest?[['前往',()=>{close();if(dest.target&&dest.x===pos.x&&dest.y===pos.y){changeMap(dest.target,{x:dest.targetX,y:dest.targetY});return;}if(!go({x:dest.x,y:dest.y}))toast('请沿道路前往')}]]:[]),['返回',close]]);
 }
 async function escortBattle(){
  const e=s.journey.escort;if(e?.phase!=='fight'||busy)return;
  close();busy=true;
  await battle.start({kind:'jianghu',background:meta.config.battleground,roster:e.enemies,source:{gongLi:{1:e.power},noenergy:true,booty:false},onResult:won=>{
   const result=commit(()=>{
    if(s.journey.escort!==e||e.phase!=='fight')return {ok:false,message:'镖单已更新'};
    e.phase=won?'road':'lost';return {ok:true,message:won?'劫匪已退，继续护镖':'护镖失败，镖车遗失'};
   });close();panel();toast(result.message);
  }});
 }

 function reputationActions(n){
  const complete=(id,value)=>{
   const result=commit(()=>J.turnIn(s,id,n,value));
   if(!result.ok){toast(result.message);return;}
   if(result.more){quiz();return;}
   panel();say(n.name,'声望 +'+result.points+'　当前声望 '+s.repute+' / 100',[['告辞',()=>close()]]);
  };
  const quiz=()=>{
   const i=s.journey.errands?.xuewen_30474||0;
   const clues=['画时圆，写时方，冬时短，夏时长。','二形一体，四支八头。四八一八，飞泉仰流。','古月照水水长流，水伴古月度春秋。留得水光昭古月，碧波深处好泛舟。'];
   shell('交流学问 · '+(i+1)+'/3','<p class="wv-line">'+clues[i]+'</p><form class="ws-choices"><input aria-label="谜底" maxlength="1" required autocomplete="off" style="font:inherit;width:4em;text-align:center;background:#fff5dc;border:1px solid #845a32"><button type="submit">作答</button></form>','npc');
   const input=overlay.querySelector('input');input.focus();
   overlay.querySelector('form').onsubmit=e=>{e.preventDefault();complete('xuewen_30474',input.value)};
  };
  if(key==='ly'){
   const pending=id=>!s.journey.claimed[id]&&!s.journey.flags[id];
   if(+n.id===30474&&pending('xuewen_30474'))return [['交流学问',quiz]];
   if(+n.id===30447&&pending('30447_shedu'))return [2623,2632].filter(i=>s.bag[i]>0).map(i=>['给予'+(S.items[i]?.name||'解毒药'),()=>complete('30447_shedu',i)]);
   if(+n.id===30479&&pending('give2155_30479')&&s.bag[2155]>0)return [['归还匕首',()=>complete('give2155_30479',2155)]];
  }
  if(key==='nyz'&&n.name==='厨娘'&&s.journey.flags.nyz_QiGai&&!s.journey.claimed.nyz_QiGai&&!s.bag[3802])return [['鲫鱼冬瓜汤',()=>say('厨娘','备好鲫鱼一尾、冬瓜两个和葱蒜一份，我来替你炖汤。',[['交付食材',()=>{
    const result=commit(()=>{
     if(s.journey.claimed.nyz_QiGai||s.bag[3802]||!s.journey.flags.nyz_QiGai)return {ok:false,message:'这碗汤已经做好了'};
     if(!(s.bag[3075]>=1&&s.bag[3907]>=2&&s.bag[3924]>=1))return {ok:false,message:'还没备齐食材'};
     return J.apply(s,{items:{3075:-1,3907:-2,3924:-1,3802:1}});
    });close();panel();toast(result.ok?'获得鲫鱼冬瓜汤 ×1':result.message);
   }],['离开',()=>close()]])]];
  if(key!=='nyz'||Number(n.id)!==30245||s.journey.claimed.nyz_QiGai)return [];
  const soup=()=>say('小乞丐','我想喝一碗热乎乎的鲫鱼冬瓜汤。',[['给予鲫鱼冬瓜汤',()=>{
   if(!J.giveSoup(s)){toast('需要鲫鱼冬瓜汤一碗');return;}
   persist();panel();say('小乞丐','谢谢你！这本书送给你。声望 +5，阅历 +1000。',[['收下',()=>close()]]);
  }],['稍后再来',()=>close()]]);
  return [[s.journey.flags.nyz_QiGai?'送汤':'询问困境',()=>{if(!s.journey.flags.nyz_QiGai){s.journey.flags.nyz_QiGai=1;persist();}soup();}]];
 }
 function npc(n){if(n.id==30235&&key==='nyz_hole2_1'){challengePack(n);return;}if(n.id==s.journey.escort?.dest&&s.journey.escort?.phase==='road'){escortMenu();return;}if(String(n.id)==='30231'){const spawn=JianghuEncounters.at(s,wildData,key,pos);if(spawn)fightWild(spawn);return;}if(nodeHere()&&(!current().actor||current().actor===n.name||String(current().actor)===String(n.id)||String(current().npcId)===n.id)){continueTask();return;}const shops=serviceUI.at(key,pos).shops.filter(x=>x.id===String(n.id)||x.npcName===n.name);const lines=(n.config?.say||'').split('$').filter(Boolean);let i=0;const render=()=>say(n.name,lines[i]||'',[...reputationActions(n),...(n.id==30320?[['押镖',escortMenu]]:n.id==s.journey.escort?.dest&&s.journey.escort?.phase==='road'?[['交镖',escortMenu]]:[]),...shops.map(sh=>['买卖',()=>serviceUI.shop(sh)]),...lifeActions(n).map(a=>[a.label,()=>{const r=a.run();if(r?.ok&&overlay.dataset.page==='talk')close();}]),...(i<lines.length-1?[['继续',()=>{i++;render();}]]:[]),...(/客栈|店小二/.test(n.name)||location().name.includes('客栈')?[['休息',sleep]]:[])]);render();}
 function sleep(){say('客房','选择休息到的时辰。',WangyouVillageLife.names.map((name,i)=>[name+'时',()=>{const r=commit(()=>WangyouVillageLife.sleep(s,i));toast(r.message||'休息完毕');if(r.ok){close();panel();}}]));}
 function lifeActions(target){return [...daily.interactions(key,pos,target?.id||target),...(cooking?.interactions(key,pos,target)||[]),...(fishing?.interactions(key,pos,{...target,nearWater:target.id==='ground'&&SharedLifeCraft.nearWater(map,pos,meta.width)})||[])];}
 function inspect(name,description,target){const actions=[...lifeActions({id:target,name}).map(a=>[a.label,a.run]),['搜索',()=>search(target,name)]];const n=current();if(nodeHere(n)&&(n.kind==='search'||n.kind==='interact'||n.kind==='container'))actions.unshift([n.action||'查看',continueTask]);const box=(interactions.containers||[]).find(o=>o.map===key&&o.x===pos.x&&o.y===pos.y&&(String(o.id)===target||o.name===name));if(box)actions.unshift(['打开',()=>container(box)]);say(name,description,actions);}
 function search(target,name){const n=current();if(nodeHere(n)&&n.kind==='search'){continueTask();return;}
 const r=commit(()=>{const pay=WangyouVillageLife.spend(s,1);if(!pay.ok)return pay;const options={map:key,x:pos.x,y:pos.y,target,mainStep:sourceStep(),clockOld:WangyouVillageLife.time(s).index,clockHour:(WangyouVillageLife.time(s).index*2+23)%24};const source=JianghuSearch.find(s,interactions,options);if(!source)return {ok:true,message:'并未发现什么。'};const result=JianghuSearch.apply(s,source,options);if(result.ok){s.journey.mapObjectOverrides||={};for(const effect of result.effects.tmx){s.journey.mapObjectOverrides[effect.map]||={};s.journey.mapObjectOverrides[effect.map][effect.id]=effect;}for(const fog of result.effects.fog){if(fog.map===key)for(let y=0;y<meta.height;y++)for(let x=0;x<meta.width;x++)if(Math.hypot(x-fog.x,y-fog.y)<=fog.dis)revealed.add(y*meta.width+x);}}return result;});say(name,r.message);panel();}

 function container(box){const id=box.map+':'+box.id;if(s.journey.containers[id]){say(box.name,'里面已经空了。');return;}const reward=box.rewards||{},rows=[...(reward.gold?[{id:3001,name:'铜钱',count:reward.gold,icon:UI+'sign_money.png'}]:[]),...Object.entries(reward.items||{}).map(([id,count])=>({id,name:S.items[id]?.name||id,count,icon:S.items[id]?.iconPath||'assets/wangyou/items/'+(S.items[id]?.icon||id)+'.png'}))];close();overlay.hidden=false;overlay.dataset.page='depot';overlay.innerHTML=`<section class="wv-depot" role="dialog" aria-label="${esc(box.name)}"><h3>${esc(box.name)}</h3><div class="wv-depot-slots">${Array.from({length:Math.max(6,rows.length)},(_,i)=>rows[i]?`<button data-loot="${i}" aria-label="${esc(rows[i].name)} ×${rows[i].count}"><img src="${esc(rows[i].icon)}" alt="${esc(rows[i].name)}"><span>× ${rows[i].count}</span></button>`:'<div class="wv-depot-empty"></div>').join('')}</div><div class="wv-depot-tip" hidden></div><button class="wv-depot-all" data-take>${rows.length?'全部取出':'返回地图'}</button></section>`;overlay.querySelectorAll('[data-loot]').forEach(b=>b.onclick=()=>{const row=rows[+b.dataset.loot],tip=overlay.querySelector('.wv-depot-tip');tip.hidden=false;tip.textContent=row.name+' ×'+row.count+'　'+(S.items[row.id]?.desc||'');});overlay.querySelector('[data-take]').onclick=()=>{if(!rows.length){close();return;}const r=commit(()=>{if(s.journey.containers[id])return {ok:false,message:'已经取出'};J.apply(s,reward);s.journey.containers[id]=true;return {ok:true};});toast(r.ok?'物品已收入包裹':r.message);close();panel();};}

 function complete(choice){const r=commit(()=>{
 const wait=current()?.id==='1402060',result=J.complete(s,data,choice);
 if(result.ok&&wait){const life=WangyouVillageLife,t=life.time(s),clock=life.ensure(s);clock.ticks=t.ticks+((9-t.index+12)%12)*life.PERIOD;clock.epoch=Date.now()}
 return result;
});if(!r.ok){toast(r.message);return;}close();panel();pump(true);}
 async function continueTask(){const n=current();if(!n)return;
  if(n.stage==='1503030'&&J.unmet(s,n.requirements)){
   toast('请去洛阳福寿店（29,28）购买棺材、蜡烛和寿衣，再回来交给小薇。');return;
  }
 if(n.id==='1502030'&&!s.bag[2110]){say('刘庸','还缺一套文房四宝。洛阳书肆（17,28）有售。',[]);return;}if(n.kind==='condition'||n.kind==='effect'){await pump(true);return;}const r=commit(()=>{const reason=J.unmet(s,n.requirements);if(reason)return {ok:false,message:reason};if(n.kind==='search'&&s.journey.dialogue?.node!==n.id){const spent=WangyouVillageLife.spend(s,n.energyCost??1);if(!spent.ok)return spent;}const result=J.begin(s,data,n.id);if(result.ok&&!n.auto)s.journey.lastManual=n.id;return result;});if(!r.ok){toast(r.message);return;}if(n.kind==='travel'&&!n.lines?.length&&!n.choices?.length){complete();return;}renderTask();}
 function renderTask(){const n=current();if(!n)return;const line=n.lines?.[s.journey.dialogue?.index||0],last=(s.journey.dialogue?.index||0)>=Math.max(0,(n.lines||[]).length-1);const choices=last?(n.choices||[]):[];shell(line?.speaker||actorName(n),`${Number.isInteger(line?.speakerId)&&line.speakerId>0&&line.speakerId!==101?`<img class="jh-portrait" src="assets/jianghu/portraits/${line.speakerId}.png" alt="${esc(line.speaker)}">`:line?.speakerId===101?'<canvas class="jh-portrait" data-hero-portrait width="96" height="112"></canvas>':''}<p class="wv-line">${esc(plain(line?.text||n.hint||n.title))}</p><div class="ws-choices">${!last?'<button data-next>继续</button>':n.kind==='battle'?'<button data-battle>迎战</button>':choices.length?choices.map((c,i)=>`<button data-branch="${esc(c.id??i)}">${esc(c.label.replace(/木料\s*(\d+)/g,(_,id)=>S.items[id]?.name||id))}</button>`).join(''):`<button data-finish>${n.action||'继续'}</button>`}</div>`);const finishButton=overlay.querySelector('[data-finish]');
 if(finishButton&&n.waitMs&&Date.now()-(s.journey.waits[n.id]??Date.now())<n.waitMs){finishButton.disabled=true;finishButton.textContent=countdown(n);}
 const heroPortrait=overlay.querySelector('[data-hero-portrait]');if(heroPortrait)heroPortrait.getContext('2d').drawImage(actor.canvas,0,0,96,112);overlay.querySelector('.wv-dialog').classList.toggle('jh-narration',!line?.speakerId);overlay.querySelector('[data-next]')?.addEventListener('click',()=>{const r=commit(()=>J.nextLine(s,data));if(r.ok)renderTask();else toast(r.message);});overlay.querySelector('[data-finish]')?.addEventListener('click',()=>complete());overlay.querySelectorAll('[data-branch]').forEach(b=>b.onclick=()=>complete(b.dataset.branch));overlay.querySelector('[data-battle]')?.addEventListener('click',fight);}
 async function pump(openDialogue=false){for(let i=0;i<200;i++){const n=current();if(!n||(!n.auto&&n.kind!=='complete')){panel();return;}if(n.kind==='condition'){const target=(n.branches||[]).find(b=>!J.unmet(s,b.requirements))?.next??n.fallback;const r=commit(()=>{if(!target)return {ok:false,message:'剧情条件没有匹配分支'};s.journey.node=target;s.journey.dialogue=null;J.current(s,data);});if(!r.ok){toast(r.message);return;}continue;}if(n.kind==='effect'||n.kind==='travel'||n.kind==='complete'){const r=commit(()=>{const begun=J.begin(s,data,n.id);return begun.ok?J.complete(s,data):begun;});if(!r.ok){toast(r.message);return;}const transfer=n.rewards?.position||n.travel;if(transfer&&maps.maps[transfer.map]){await changeMap(transfer.map,{x:transfer.x,y:transfer.y});return;}continue;}if(openDialogue)await continueTask();panel();return;}throw Error('剧情自动分支循环');}
 async function fight(){const n=current();const r=commit(()=>{const started=J.startBattle(s,data);if(!started.ok)return started;const retry=s.journey.retryBattle;if(retry?.node===n.id){s.journey.battle.energyEligible=retry.energyEligible!==false;delete s.journey.retryBattle;}else{const eligible=!n.battle?.original?.noenergy&&WangyouVillageLife.energy(s).value>=6;s.journey.battle.energyEligible=eligible;if(eligible)WangyouVillageLife.spend(s,6);}return started;});if(!r.ok){toast(r.message);return;}const energyEligible=s.journey.battle.energyEligible;busy=true;const spec={...n.battle,roster:n.enemies||n.battle?.enemies,source:n.battle?.original,background:meta.config.battleground,onResult:(won,loot)=>{const result=commit(()=>{const paid=Object.hasOwn(s.journey.claimed,n.id)&&!n.repeatableRewards;const ended=J.battleResult(s,data,won);if(ended.ok&&won&&!paid&&loot){const earned=MallAccount.bonus(s,loot);if(!energyEligible){delete earned.exp;delete earned.yueli;delete earned.gold;earned.partyExp={};}J.apply(s,earned);}return ended;});close();toast(result.ok?(won?'战斗胜利':'整顿后可再次挑战'):result.message);panel();if(result.ok)pump(true);}};await battle.start(spec);}
 async function fightWild(spawn){const r=commit(()=>JianghuEncounters.begin(s,wildData,spawn.id));if(!r.ok){toast(r.message);return;}activeWild=r.attemptId;busy=true;await battle.start({...r.battle,onResult:async(won,loot)=>{const result=commit(()=>JianghuEncounters.result(s,wildData,r.attemptId,won,MallAccount.bonus(s,loot)));activeWild=null;close();if(result.revived&&result.position){await changeMap(result.position.map,{x:result.position.x,y:result.position.y});view.toast('你在南阳客栈醒来。');}else{toast(result.ok?(won?'战斗胜利':'战斗结束'):result.message);panel();}}});}
 const bind=(id,fn)=>overlay.querySelector(`[data-ws="${id}"]`)?.addEventListener('click',fn),btn=(label,id)=>`<button data-ws="${id}">${esc(label)}</button>`;
 function battleOpen(title,content,kind){close();overlay.hidden=false;overlay.dataset.page=kind;overlay.innerHTML=`<div class="ws-sheet ws-${kind}"><header><h2>${esc(title)}</h2><button data-ws="close">返回地图</button></header><div class="ws-content">${content}</div></div>`;bind('close',dismiss);busy=true;}
 puppets=SharedPuppetView.create({state:s,items:S.items,overlay,close,commit,refresh:panel,toast,nodes:puppetNodes});
 mall=SharedMall.create({state:()=>s,items:S.items,overlay,close,commit,refresh:panel,toast,onGift:()=>puppets.gift()});
 serviceUI=JianghuServices.create({state:s,data:services,overlay,close,commit,refresh:panel,toast,esc,items:S.items,unmet:J.unmet,onPuppet:n=>puppets.point(n)});
 cooking=SharedCooking.create({state:s,commit,items:S.items,overlay,close,refresh:panel,toast});
 fishing=SharedFishing.create({state:s,commit,items:S.items,overlay,close,refresh:panel,toast,location:()=>({map:key,...pos,nearWater:SharedLifeCraft.nearWater(map,pos,meta.width)})});
 daily=JianghuDaily.create({state:s,commit,items:S.items,alchemyData,overlay,close,refresh:panel,toast,getInnerType:()=>{const skill=WangyouKungfu.ensure(s).nei.find(k=>k.Active);return Number(WangyouKungfuCatalog[skill?.ID]?.prop)||0;},spendEnergy:n=>WangyouVillageLife.spend(s,n)});
 battle=JianghuBattle.create({state:s,api:{profile,toast},overlay,open:battleOpen,close:dismiss,say,bind,esc,btn});
 function journal(){close();ui.nav('event');}

 ui=WangyouStory.create({state:s,commit,puppetNodes,partners:partyBridge.partners,partnerPortrait:partyBridge.portrait,partnerTalent:partyBridge.talent,partnerBiography:partyBridge.biography,save:persist,onUpdate:update,profile,stage,position:()=>pos,moving:()=>moving,go,toast,refresh:panel,inspectObject:()=>{},changeScene:()=>{}});
 function go(end){if(busy)return false;if(['ambush','fight'].includes(s.journey.escort?.phase)){escortMenu();return false;}if(s.journey.encounters?.pending){const pending=s.journey.encounters.pending;commit(()=>JianghuEncounters.result(s,wildData,pending.id,false,{},Date.now(),'retreat'));}if(key==='nyz_dilao'&&end.y<3&&!s.journey.flags.chapter_dungeon_open){toast('牢门尚未打开。');return false;}if(!g.isWalkable(grid,end))return false;const path=g.pathfind(grid,moving?route[0]:pos,end);if(!path){toast('此处道路无法到达。');return false;}if(moving&&route.length){const back=g.pathfind(grid,from,end);if(back&&progress+back.length<1-progress+path.length){const prev={...from};from={...route[0]};route=[prev,...back];progress=1-progress;}else route=[route[0],...path];}else{from={...pos};route=path;progress=0;moving=!!route.length;}destination={...end};close();if(!moving){if(tracking&&nodeHere()){tracking=false;continueTask();}else arrive(false);}return true;}
 async function arrive(moved){s.journey.position={...pos};if(moved){const msg=Escort.step(s,key,pos);if(msg)toast(msg);}persist();panel();if(!moved)return;if(['ambush','fight'].includes(s.journey.escort?.phase)){route=[];moving=false;tracking=false;escortMenu();return;}const n=current();if(nodeHere(n)&&(n.autoTrigger||n.kind==='battle'||n.id==='1201160_guard')){route=[];moving=false;tracking=false;await continueTask();return;}const spawn=JianghuEncounters.at(s,wildData,key,pos);if(spawn){route=[];moving=false;tracking=false;await fightWild(spawn);return;}if(route.length&&exits.some(e=>e.x===pos.x&&e.y===pos.y&&(e.objectId?.startsWith('sl_')||maps.maps[e.target]?.interior===true)))return;const exit=exits.find(e=>e.x===pos.x&&e.y===pos.y&&!exitReason(e));if(exit){route=[];moving=false;if(exit.target==='nyz_hole_2'){const flags={'2,11':101,'22,8':102,'1,3':103};commit(()=>{s.journey.flags.treasure_nyz=flags[pos.x+','+pos.y]||s.journey.flags.treasure_nyz;});}await changeMap(exit.target,{x:exit.targetX,y:exit.targetY});return;}if(!exit){const locked=exits.find(e=>e.x===pos.x&&e.y===pos.y);if(locked){route=[];moving=false;toast(exitReason(locked));}}if(tracking&&nodeHere(n)){tracking=false;continueTask();}}
 function screen(p){return {x:FOCUS.x+p.x-camera.x,y:FOCUS.y+p.y-camera.y};}
 canvas.onclick=e=>{if(!overlay.hidden||ui.isOpen())return;tracking=false;const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;if(x<VIEW.x||x>VIEW.x+VIEW.w||y<VIEW.y||y>VIEW.y+VIEW.h)return;const a=x-FOCUS.x+camera.x-g.origin,b=y-FOCUS.y+camera.y-32;go({x:Math.round(b/64+a/128),y:Math.round(b/64-a/128)});};
 if(s.journey.claimed['1502060_reply']){
  const rep=document.createElement('button');rep.className='wy-item';rep.dataset.errandBook='1';rep.textContent='声望委托';
  rep.style.cssText='position:absolute;left:4%;top:36%;width:104px;height:36px;z-index:3;color:#ffe0a2;background:#352516de;border:1px solid #967349;border-radius:5px;font-size:19px';
  rep.onclick=()=>{if(!busy&&overlay.hidden&&!moving)errandMenu()};stage.append(rep);
 }
 stage.querySelector('.wy-quest').onclick=()=>{if(!overlay.hidden)dismiss();track();};if(mode==='copy'){
 const save=stage.querySelector('.wy-save');
 const download=save.cloneNode(false);
 download.classList.remove('wy-save');
 download.textContent='导出副本';
 download.setAttribute('aria-label','导出副本');
 download.style.cssText='position:absolute;top:5%;left:44%;z-index:10;background:#432d21;color:#f6e1b9;border:1px solid #ac895d;font-size:12px;';
 download.onclick=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify({journey:storage.getItem(J.KEY),profile:JSON.stringify(profile)})],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='jianghu-copy.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
 };
 save.after(download);
 const toggle=document.createElement('button');
 toggle.dataset.copyEnergy='';toggle.style.cssText=download.style.cssText+'left:52%;white-space:nowrap;';
 const renderToggle=()=>{const on=WangyouVillageLife.unlimited();toggle.textContent='无限体力 '+(on?'开':'关');toggle.setAttribute('aria-pressed',String(on));};
 toggle.onclick=()=>{sessionStorage.setItem('copy:unlimitedEnergy',WangyouVillageLife.unlimited()?'0':'1');renderToggle();};
 renderToggle();download.after(toggle);
}
stage.querySelector('.wy-save').onclick=()=>{try{persist();toast('章节进度已保存');}catch{toast('保存失败，请保持页面打开');}};stage.querySelector('.wy-exit').textContent='返回忘忧';stage.querySelector('.wy-exit').onclick=()=>{persist();location.href='wangyou.html'+(mode?'?playtest=1':'');};
 stage.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{if(s.journey.battle||activeWild){toast('请先结束或退出战斗。');return;}if(b.dataset.nav==='event'){journal();return;}close();ui.nav(b.dataset.nav);});stage.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{if(s.journey.battle||activeWild){toast('请先结束或退出战斗。');return;}if(b.dataset.tool==='商城'){close();mall.open();return;}if(b.dataset.tool==='菜单')say('江湖行程','当前进度自动保存。原忘忧村存档保持独立。',[['保存进度',()=>{persist();toast('已保存');close();}],['查看记事',journal]]);else toast('本轮推进主线与地图。');});function buyEnergy(){
 if(WangyouVillageLife.unlimited()){view?.toast('请先关闭无限体力');return;}
 if(busy||!overlay.hidden)return;
 const price=100,amount=120,day=()=>Math.floor((Date.now()+10800000)/86400000);
 const today=day(),limit=Math.max(1,MallAccount.level(s)?.tlLimit||0);
 const count=()=>s.mall?.energyBuy?.day===today?s.mall.energyBuy.count:0;
 const prior=count();
 if(prior>=limit){toast('今日购买次数已用完');return;}
 let submitted=false;
 say('补充体力','花费 100 元宝购买 120 点体力？　今日可购 '+(limit-prior)+' 次，持有 '+s.yuanbao+' 元宝。',[['确认购买',()=>{
  if(submitted)return;submitted=true;
  const result=commit(()=>{
   if(today!==day()||count()!==prior)return {ok:false,message:'购买状态已变化，请重新打开'};
   if(!(s.yuanbao>=price))return {ok:false,message:'元宝不足'};
   const e=WangyouVillageLife.energy(s);s.stamina=e.value+amount;s.staminaUpdatedAt=e.updatedAt;s.yuanbao-=price;
   s.mall??={};s.mall.energyBuy={day:today,count:prior+1};return {ok:true};
  });
  close();panel();toast(result.ok?'获得 120 点体力':result.message);
 }],['取消',close]]);
}
stage.querySelector('[aria-label="体力补充"]').onclick=buyEnergy;
stage.querySelector('[aria-label="元宝补充"]').onclick=()=>stage.querySelector('[data-tool="商城"]')?.click();

 const keys=e=>{if(!overlay.hidden||ui.isOpen()||moving)return;const d={ArrowUp:[-1,0],w:[-1,0],ArrowDown:[1,0],s:[1,0],ArrowLeft:[0,1],a:[0,1],ArrowRight:[0,-1],d:[0,-1]}[e.key];if(d){e.preventDefault();go({x:pos.x+d[0],y:pos.y+d[1]});}};addEventListener('keydown',keys);
 const resourceMarkers={};for(const n of services.gathering.filter(n=>n.map===key)){const im=new Image();im.src='assets/jianghu/ui/ui_sign_map_'+String(n.raw.sign).padStart(2,'0')+'.png';await im.decode();resourceMarkers[n.id]=im;}const marker=new Image(),wildMarker=new Image();marker.src=UI+'ui_sign_map_01.png';wildMarker.src='assets/jianghu/ui/ui_sign_map_04.png';await Promise.all([marker.decode(),wildMarker.decode()]);const cover=document.createElement('canvas');cover.width=96;cover.height=112;const cc=cover.getContext('2d',{willReadFrequently:true});let occluded=false,coverage=0;
 let clockCheck=0;function draw(now){if(stopped)return;if(!overlay.hidden&&overlay.dataset.page==='battle'){last=now;frame=requestAnimationFrame(draw);return;}if(now-clockCheck>500){clockCheck=now;const n=current(),remaining=n?.waitMs?Math.max(0,n.waitMs-(Date.now()-(s.journey.waits[n.id]||Date.now()))):0;const waiting=overlay.querySelector('[data-finish]');if(n?.waitMs&&n.hint?.includes('#wait')){
 const hint=plain(n.hint);stage.querySelector('.wy-quest>span').textContent=hint;
 if(waiting&&!n.lines?.length){const line=overlay.querySelector('.wv-line');if(line)line.textContent=hint;}
}if(n?.waitMs&&waiting){waiting.disabled=remaining>0;waiting.textContent=remaining?'等待 '+Math.ceil(remaining/1000)+' 秒':'继续';}if(n?.timeoutMs&&J.timeout){const r=commit(()=>J.timeout(s,data));if(r.ok&&s.journey.node!==n.id){close();pump(true);}}}const dt=Math.min((now-last)/1000||0,.05);last=now;const time=WangyouVillageLife.time(s),energy=WangyouVillageLife.energy(s);stage.querySelector('.wy-clock').textContent=WangyouVillageLife.names[(time.index+11)%12]+'　'+time.name+'　'+WangyouVillageLife.names[(time.index+1)%12];stage.querySelector('.wy-currencies>span:first-child b').textContent=WangyouVillageLife.unlimited()?'∞':energy.value+'/'+energy.max;
 if(moving){progress+=dt*4.5;if(progress>=1){pos=route.shift();from={...pos};progress-=1;reveal();if(!route.length){moving=false;progress=0;}arrive(true).catch(e=>toast(e.message));if(stopped)return;}const next=route[0]||pos;visual={x:from.x+(next.x-from.x)*progress,y:from.y+(next.y-from.y)*progress};}else visual={...pos};const focus=project(visual.x,visual.y);camera.x+=(focus.x-camera.x)*(1-Math.exp(-dt*9));camera.y+=(focus.y-camera.y)*(1-Math.exp(-dt*9));ctx.fillStyle='#080909';ctx.fillRect(0,0,W,H);ctx.save();ctx.beginPath();ctx.rect(VIEW.x,VIEW.y,VIEW.w,VIEW.h);ctx.clip();ctx.drawImage(renderer.scene,FOCUS.x-camera.x,FOCUS.y-camera.y);
 exitArt.draw(ctx,now,project,screen,p=>revealed.has(p.y*meta.width+p.x));const layers=renderer.split(focus,visual);renderer.drawObjects(ctx,layers.back,screen);const delta=route[0]?(route[0].x-from.x)-(route[0].y-from.y):0;actor.update(dt,moving,delta);cc.clearRect(0,0,96,112);for(const o of layers.front.filter(o=>o.x+o.t.w>focus.x-48&&o.x-o.t.w<focus.x+48&&o.y>focus.y-98&&o.y-o.t.h<focus.y+14))renderer.tile(cc,o.g,o.x-focus.x+48,o.y-focus.y+98,o.layer);const a=actor.silhouette,b=cc.getImageData(0,0,96,112).data;let total=0,covered=0,upper=0,upperCovered=0;for(let i=3;i<a.length;i+=4)if(a[i]>80){total++;if(b[i]>100)covered++;if(Math.floor(i/4/96)<=actor.upperEnd){upper++;if(b[i]>100)upperCovered++;}}coverage=covered/Math.max(1,total);occluded=coverage>(occluded?.12:.24)&&upperCovered/Math.max(1,upper)>(occluded?.25:.45);const point=screen(focus);const cart=()=>Escort.draw(ctx,s.journey.escort,key,pos,moving?progress:0,screen,project);if(scenery.length)drawScenery(ctx);if(!occluded)cart();if(key==="nyz")drawConvoy(ctx,dt);if(!occluded)ctx.drawImage(actor.canvas,point.x-48,point.y-98);renderer.drawObjects(ctx,layers.front,screen);if(occluded)cart();for(const n of meta.npcs){if(!npcVisible(n)||(String(n.id)==='30231'&&!JianghuEncounters.at(s,wildData,key,n))||!revealed.has(n.y*meta.width+n.x))continue;const p=screen(project(n.x,n.y));ctx.drawImage(String(n.id)==='30231'?wildMarker:marker,p.x-13,p.y-13,26,26);}for(const n of services.gathering.filter(n=>n.map===key)){if(!revealed.has(n.y*meta.width+n.x))continue;const p=screen(project(n.x,n.y));SharedGatherPuppet.drawMarker(ctx,resourceMarkers[n.id],p,s,key,n.id,serviceUI.remaining(n),now);}if(!cave&&time.night){ctx.fillStyle='#06133166';ctx.fillRect(VIEW.x,VIEW.y,VIEW.w,VIEW.h);}ctx.restore();player.hidden=!occluded;player.style.left=point.x+'px';player.style.top=point.y-12+'px';stage.dataset.actorMode=occluded?'icon':'character';stage.dataset.mapPosition=pos.x+','+pos.y;frame=requestAnimationFrame(draw);}
 function destroy(){stopped=true;close();ui.destroy();cancelAnimationFrame(frame);observer.disconnect();removeEventListener('keydown',keys);clearTimeout(toast.timer);}
 panel();frame=requestAnimationFrame(draw);return {pump,go,toast,close,continueTask,destroy,track,journal,get state(){return {map:key,position:{...pos},moving,coverage,occluded,sceneRebuilds:renderer.rebuilds}},get data(){return map}};
}
try{view=await mount(s.journey.map);await view.pump(false);window.JianghuActive={get state(){return structuredClone(s)},get view(){return view},track,changeMap,continueTask:()=>view.continueTask()};}catch(e){entry('章节未能载入：'+e.message);console.error(e);}
})().catch(e=>{document.querySelector('#village').textContent='章节加载失败：'+e.message;console.error(e);});
