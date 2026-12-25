(function(root){'use strict';
const C=typeof module!=='undefined'?require('./wangyou-character'):root.WangyouCharacter;
const F=typeof module!=='undefined'?require('./vendor/wangyou-formulas'):root.WangyouFormulaReference;
const types=['taolu','nei','qing'],weaponIds={fist:20010,sword:20020,blade:20030,staff:20040};
const costs={"1":[[4,8,10],[14,20,24],[28,34,40],[44,50,56],[62,68,74],[80,86,94],[100,106,134],[120,128,144],[142,150,156],[164,172,180]],"2":[[100,114,130],[148,166,184],[200,220,242],[260,280,300],[324,344,366],[388,410,432],[454,476,500],[522,546,570],[594,618,642],[666,692,716]],"3":[[500,570,660],[780,940,1110],[1300,1510,1740],[1990,2260,2540],[2850,3170,3510],[3860,4240,4620],[5030,5450,5890],[6340,6810,7300],[7800,8310,8840],[9390,9950,10520]],"4":[[2000,2290,2680],[3150,3720,4370],[5120,5950,6880],[7890,9000,10190],[11480,12850,14320],[15870,17520,19250],[21080,22990,25000],[27090,29280,31550],[33920,36370,38920],[41550,44280,47090]],"5":[[10000,10540,11230],[12110,13180,14460],[15970,17690,19660],[21860,24300,27000],[29960,33170,36650],[40400,44420,48710],[53290,58150,63290],[68720,74440,80460],[86770,93380,100300],[107510,115040,122870]]};
// Standard unmodified training costs and durations; BWIKI 武学篇, page 3250.
const seconds={"1":[12,60,120,180,300,480,720,1200,1800],"2":[120,180,300,600,960,1920,2880,3840,5160],"3":[300,900,1800,3600,7200,14400,28800,43200,86400],"4":[1800,3600,10800,21600,43200,64800,86400,129600,194400],"5":[3600,5400,16200,32400,69600,108000,172800,324000,583200]};
const fullCatalog=typeof module!=='undefined'?require('./wangyou-kungfu-catalog'):root.WangyouKungfuCatalog;
const catalog={};for(const d of Object.values(fullCatalog))catalog[d.id]={...d,book:'book_'+d.id,moves:d.moves.map(m=>({...m}))};
const descriptions={taolu:'入门武学，重在熟练基本招式与攻守运用。',nei:'调息运气的入门心法，通过修习增强气血与内力。',qing:'修习步法与呼吸，提升行动速度和闪避能力。'};
// New player entries replace the obsolete reserved IDs only; existing formulas are unchanged.
for(const id of [22560,24040]){const d=catalog[id];F.kongfu[d.category][id]={...F.kongfu[d.category][id],...d};}
function ensure(p){const c=C.ensure(p);c.kungfu??={};
 if(!Array.isArray(c.kungfu.taolu))c.kungfu.taolu=p.skillLevel&&weaponIds[p.weapon]?[{ID:weaponIds[p.weapon],Chong:p.skillLevel,Level:Math.min(3,Math.floor((p.training||0)*3/100)),Active:true}]:[];
 if(!Array.isArray(c.kungfu.nei))c.kungfu.nei=(c.innerSkills||[]).map((name,i)=>({ID:+Object.keys(F.kongfu.nei).find(id=>F.kongfu.nei[id].name===name),Chong:1,Level:0,Active:i===0})).filter(v=>v.ID);
 c.kungfu.qing??=[];
 const legacy=weaponIds[p.weapon];if(p.skillLevel&&legacy&&!c.kungfu.taolu.some(v=>v.ID===legacy))c.kungfu.taolu.push({ID:legacy,Chong:p.skillLevel,Level:Math.min(3,Math.floor((p.training||0)*3/100)),Active:!c.kungfu.taolu.some(v=>v.Active)});
 for(const type of types)for(const v of c.kungfu[type])if(catalog[v.ID])v.Zhaos=catalog[v.ID].moves.filter(m=>F.zhaos[m.id]&&m.layer<=v.Chong).map(m=>({ID:m.id}));return c.kungfu;
}
function list(p,type){return ensure(p)[type]||[];}
function find(p,id){const def=catalog[id];return def&&list(p,def.category).find(x=>x.ID===+id);}
function sync(p){const c=C.ensure(p),k=ensure(p),active=k.taolu.find(x=>x.Active);if(active&&active.ID===weaponIds[p.weapon]){p.skillLevel=active.Chong;p.skillProgress=active.Level;p.training=active.Level/3*100;}c.innerSkills=k.nei.map(x=>F.kongfu.nei[x.ID]?.name).filter(Boolean);}
function cost(p,id){const d=catalog[id],v=find(p,id);return d&&v&&v.Level<3?costs[d.grade]?.[v.Chong-1]?.[v.Level]??null:null;}
function duration(p,id){const d=catalog[id],v=find(p,id);return d&&v&&v.Chong<10?seconds[d.grade]?.[v.Chong-1]??null:null;}
function formatTime(seconds){let n=Math.max(0,Math.ceil(seconds));const days=Math.floor(n/86400);n%=86400;const hours=Math.floor(n/3600);n%=3600;const minutes=Math.floor(n/60);return (days?days+'天':'')+(hours?hours+'时':'')+(minutes?minutes+'分':'')+(n%60||!days&&!hours&&!minutes?n%60+'秒':'');}
const fail=message=>({ok:false,message}),ok=message=>({ok:true,message});
function activate(p,id){const d=catalog[id],v=find(p,id);if(!v)return fail('尚未学会这门武学。');for(const row of list(p,d.category))row.Active=row===v;sync(p);return ok('已激发'+d.name+'。');}
function ownedBook(s,d){
 if(!d)return;
 if(s.bag[d.book]>0)return d.book;
 return Object.keys(s.rewardItemDefinitions||{}).find(k=>{
  const item=s.rewardItemDefinitions[k];
  return s.bag[k]>0 && item?.type===32 && +item.study_kf===+d.id && item.book_layer?.[1]===1 && item.book_layer?.[2]===10;
 });
}
function learn(s,p,id){const d=catalog[id],book=ownedBook(s,d);if(!book)return fail('包裹中没有这本秘籍。');if(find(p,id))return fail('已学会这门武学。');
const required=s.rewardItemDefinitions?.[book]?.xw_req||0;
const field=d.category==='nei'?5:d.category==='qing'?4:[1,3,2,4].indexOf(d.type);
if(required && !(C.masteryValues(p)[field]>=required))return fail('修为不足，需要'+required+'点对应武学修为。');
const rows=list(p,d.category);rows.push({ID:+id,Chong:1,Level:0,Active:!rows.some(x=>x.Active)});s.bag[book]--;sync(p);return ok(p.name+'习得'+d.name+'。');}
function train(s,p,id,now=Date.now()){if(!Number.isFinite(now))return fail('时间无效。');settle(s,now);const v=find(p,id),n=cost(p,id);if(!v||v.breakthroughAt||!Number.isFinite(n))return fail('当前不能修炼。');if(!Number.isFinite(s.yueli)||s.yueli<n)return fail('阅历不足。');s.yueli-=n;v.Level++;sync(p);return ok('境界提升。');}
function mastered(v){return v?.Chong===10&&v?.Level===3;}
// BWIKI WuXuePage calcValue/calcProb, cross-checked with convertZhaoValue in the
// pinned client-formula reference. Passive bonuses have a layer gate, not a universal level multiplier.
function parameterValue(p,value=0){
 const b=Number(p.base)||0,k=p.factor??1;
 let v=Math.max(0,Number(value)||0);if(Number.isFinite(p.cap))v=Math.min(v,p.cap);
 let n=p.mode==='fixed'?b:p.mode==='linear'?b+v*k:p.mode==='wound'?b*k*Math.min(100,v)/100:b*(1+(k-1)*(p.scale??2.2)*v/(v+(p.decay||400)));
 if(p.probability){n=p.mode==='fixed'?n:n*100;return Math.max(0,Math.min(100,n));}
 if(n>1&&n<65535)n=Math.floor(n+1e-6);
 return p.percent?n*100:n;
}
function describeMove(person,id,moveId,party=person,combat=null){
 const row=find(person,id),m=catalog[id]?.moves.find(m=>m.id===moveId);if(!m)return null;
 const calc=C.calculate(person,party),d=calc.dimensions;
 const values={'臂力':d[0],'身法':d[1],'根骨':d[2],'内息':d[3],'真元':combat?.energy??calc.values.energy,'气血减损幅度':combat?.hpLossPercent??0,'层数':combat?.stacks??0,'自身负面状态数目':combat?.debuffCount??0,'「渴血」层数':combat?.thirstStacks??0,'「缘难断」层数':combat?.bondStacks??0};
 for(const key of ['饮血祭凶','道学','冰心诀','佛法','儒学','经络学','寒引术','书法'])values[key]=person.arts?.[key]??person.secrets?.[key]??0;
 const notes=new Set(),results={},dynamic=m.dynamic;
 const text=dynamic.template.replace(/\{(\w+)\}/g,(_,key)=>{
  const p=dynamic.parameters[key];
  if(!p){if(Object.hasOwn(dynamic.fixed,key))return String(dynamic.fixed[key]);throw Error('Missing move parameter '+moveId+':'+key);}
  const input=values[p.attribute]??0,n=parameterValue(p,input);results[key]=n;
  if(!combat&&['真元','气血减损幅度','层数','自身负面状态数目','「渴血」层数','「缘难断」层数'].includes(p.attribute))notes.add(p.attribute==='真元'?'真元加成按当前入场真元计算。':'当前为战斗外预览，气血按满值、临时状态按零层计算；战斗中随状态变化。');
  return String(Math.round(n*10)/10)+(p.percent||p.probability?'%':'');
 });
 return {text,notes:[...notes],values:results,unlocked:!!row&&row.Chong>=m.layer,chong:row?.Chong??0,level:row?.Level??0};
}
function pending(p,now=Date.now()){for(const t of types){const v=list(p,t).find(x=>Number.isFinite(x.breakthroughAt)&&x.breakthroughAt>now);if(v)return {id:v.ID,name:catalog[v.ID]?.name||'武学',endsAt:v.breakthroughAt,remaining:Math.ceil((v.breakthroughAt-now)/1000)};}return null;}
function start(s,p,id,now=Date.now()){if(!Number.isFinite(now))return fail('时间无效。');settle(s,now);const v=find(p,id),d=catalog[id];if(!v||v.Level!==3||v.Chong>=10)return fail('尚不能突破。');const busy=pending(p,now);if(busy)return {...fail('正在突破'+busy.name+'。'),code:'BREAKTHROUGH_BUSY',pending:busy};const duration=seconds[d.grade]?.[v.Chong-1];if(!Number.isFinite(duration))return fail('这门武学的突破时长尚未核对，当前仅供查看。');v.breakthroughAt=now+duration*1000;return ok('开始突破'+d.name+'。');}
// User-confirmed rule: remaining time <= five minutes can finish for free.
function freeFinish(s,p,id,now=Date.now()){
 const v=find(p,id);if(!Number.isFinite(now)||!v||!Number.isFinite(v.breakthroughAt))return fail('没有正在突破的武学。');
 if(v.breakthroughAt-now>300000)return fail('剩余时间在5分钟以内才能免费完成。');
 v.breakthroughAt=now;settle(s,now);return ok('突破完成。');
}
function settle(s,now=Date.now()){let changed=false;for(const p of [s,...Object.values(s.companions||{})])for(const type of types)for(const v of list(p,type)){if(Number.isFinite(v.breakthroughAt)&&v.breakthroughAt<=now){delete v.breakthroughAt;v.Chong=Math.min(10,v.Chong+1);v.Level=0;sync(p);changed=true;}}
 if(s.step===11&&list(s,'taolu').some(v=>v.ID===weaponIds[s.weapon]&&v.Chong>=2)){s.history.push('将基础武学突破至二重');s.step=12;changed=true;}return changed;
}
function register(S){for(const d of Object.values(catalog))S.items[d.book]??={name:d.name+'秘籍',category:'秘籍',kungfu:d.id,desc:'研读可习得'+d.name+'。',icon:'kungfu_book'};}
const api={types,catalog,descriptions,ensure,list,find,cost,seconds,duration,formatTime,activate,ownedBook,learn,train,start,freeFinish,settle,pending,mastered,register,parameterValue,describeMove};if(typeof module!=='undefined')module.exports=api;else root.WangyouKungfu=api;
})(typeof window!=='undefined'?window:globalThis);
