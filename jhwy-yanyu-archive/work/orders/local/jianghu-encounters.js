/* Original nyz_enemy encounter lifecycle; caller persists after each successful mutation. */
(function(root){'use strict';
const J=typeof module!=='undefined'?require('./jianghu-state.js'):root.JianghuState,Life=typeof module!=='undefined'?require('./wangyou-village-life.js'):root.WangyouVillageLife;
const clone=x=>structuredClone(x),fail=message=>({ok:false,message}),idOf=(map,p)=>map+':'+p.x+','+p.y+':'+p.npc;
function ensure(s){if(!s.journey)throw Error('尚未进入江湖');return s.journey.encounters||=( {version:1,sequence:0,spawns:{},pending:null,settled:{}} );}
function placements(data){return (data.trigger?.placements||[]).map(p=>({...p,map:data.map,id:idOf(data.map,p)}));}
function at(s,data,map=s.journey.map,pos=s.journey.position,now=Date.now()){const e=s.journey.encounters,p=placements(data).find(p=>p.map===map&&p.x===pos.x&&p.y===pos.y);return p&&(!(e?.spawns[p.id]?.respawnAt>now)||e?.pending?.spawnId===p.id)?p:null;}
function random(rng,n){const r=Number(rng());if(!Number.isFinite(r)||r<0||r>=1)throw Error('随机数无效');return Math.floor(r*n);}
const propNames={atk_add:'攻击',hit_add:'命中',def_add:'防御',hp_add:'气血',speed_add:'速度',dodge_add:'闪避',parry_add:'招架',unarmed_add:'拳脚',sword_add:'剑法',blade_add:'刀法',stick_add:'棍法',renxing:'韧性'};
function weighted(weights,rng){const r=Number(rng());if(!Number.isFinite(r)||r<0||r>=1)throw Error('随机数无效');let n=r*weights.reduce((a,b)=>a+b,0);for(let i=0;i<weights.length;i++){n-=weights[i];if(n<0)return i;}return weights.length-1;}
function rollEquipment(raw,color,rng){if(!raw)throw Error('缺少原装备定义');const result={...clone(raw),originalId:raw.id,rewardItem:true,category:'装备',slot:raw.slot||({1:'weapon',2:'weapon',3:'weapon',4:'weapon',5:'belt',6:'wrist',7:'armor',8:'ring',9:'pendant'})[raw.type],color,props:[]};
for(const k of ['atk','def','hp','hit','speed','dodge','parry'])if(raw[k])result[k]=Math.floor(raw[k]*[1,1.02,1.05,1.08][color-1]);const pool=Object.keys(propNames).filter(k=>raw[k]);for(let i=0;i<color-1&&pool.length;i++){const key=pool[weighted(pool.map(k=>Number(raw[k][2])),rng)],band=weighted([70,25,4,1],rng),range=[[75,95],[95,110],[110,120],[120,125]][band],pct=(range[0]+random(rng,range[1]-range[0]+1))*[1,.75,.5][i],baseValue=raw[key][1];let value=baseValue>1&&baseValue<2?baseValue:baseValue*pct/100;if(value>1)value=Math.floor(Math.max(1,value));result.props.push({Key:key,Value:value});}result.desc=(raw.desc||raw.name)+(result.props.length?'\n附加属性：'+result.props.map(p=>propNames[p.Key]+' +'+(p.Value<1?Math.round(p.Value*10000)/100+'%':p.Value)).join('、'):'');return result;}
function drops(data,ids,eligible,rng){const items={},equipment=[];if(!eligible)return {items,equipment};for(const id of ids){let roll=random(rng,100),chosen=null;for(const row of Object.values(data.npcs[id]?.drop||{})){roll-=Number(row[2]||0);if(roll<0){chosen=row[1];break;}}if(chosen)items[chosen]=(items[chosen]||0)+1;}
 if(ids[2]===30234){const category=random(rng,100);if(category<50){const q=random(rng,10000),quality=q<10?4:q<510?3:q<3510?2:1,pool=category<10?[4001,4201,4401,4601]:[4801,5001,5201,5401,5601];const item=pool[random(rng,pool.length)];equipment.push({item,quantity:1,quality,sourceNpc:30234,definition:rollEquipment(data.items?.[item],quality,rng)});}}return {items,equipment};}
function encounter(data,d,p,e,now,rng,Life){
 const level=d.cultivation.level,energy=Life.energy(d,now),eligible=energy.value>=6;
 const random=n=>Math.floor(rng()*n),flags=d.journey.flags;
 const ids=[30760+random(3),30761+random(3)];
 const boss=eligible&&random(1000)+1-(flags.eat_2659||0)*10<=(flags.rollenemy_hua2||0);
 if(eligible){
  const r=Life.spend(d,6,now);if(!r.ok)return r;
  flags.rollenemy_hua2=(flags.rollenemy_hua2||0)+(boss?-700:300);
 }
 ids.push(boss?30764:30761+random(3));
 const power=level<=30?150:level<40?150-(level-30)*5:100+level-40;
 const battle={kind:'jianghu',background:data.background,source:{npc:{1:{1:ids[0],2:ids[1],3:ids[2]}},gongLi:{1:power},location:data.background,quickLv:40},energy:eligible,subenergy:eligible};
 const generatedDrops=drops(data,ids,eligible,rng);
 if(boss){
  const category=random(100);
  if(category<40){
   const q=random(10000),quality=q<10?4:q<510?3:q<3510?2:1;
   const pool=category<8?[4004,4204,4404,4604]:[4804,5004,5204,5404,5604];
   const item=pool[random(pool.length)];
   generatedDrops.equipment.push({item,quantity:1,quality,sourceNpc:30764,definition:rollEquipment(data.items[item],quality,rng)});
  }
 }
 const id='hua-wild-'+(++e.sequence);
 e.pending={id,spawnId:p.id,map:p.map,x:p.x,y:p.y,startedAt:now,energyPaid:eligible?6:0,eligible,battle,generatedDrops};
 return {ok:true,resumed:false,attemptId:id,battle:clone(battle)};
}
function begin(s,data,spawnId,now=Date.now(),rng=Math.random){const d=clone(s),e=ensure(d),p=at(d,data,undefined,undefined,now);if(!p||p.id!==spawnId)return fail('请先走到强盗所在位置');if(e.pending){if(e.pending.spawnId!==spawnId)return fail('请先结束当前战斗');return {ok:true,resumed:true,attemptId:e.pending.id,battle:clone(e.pending.battle)};}if(d.journey.battle)return fail('请先结束主线战斗');
 if(data.map==='hua'){const r=encounter(data,d,p,e,now,rng,Life);if(r.ok)Object.assign(s,d);return r;}const level=d.cultivation?.level||1,low=level<14,energy=Life.energy(d,now),pool=low?data.team.firstTwo.belowLevel14:data.team.firstTwo.fromLevel14,ids=[pool[random(rng,pool.length)],pool[random(rng,pool.length)]];d.journey.flags||={};
 const third=data.team.third,flag=third.thresholdFlag,rule=low?third.belowLevel14:third.fromLevel14;let boss=false;
 if(energy.value>=6){const roll=1+random(rng,1000)-(low?(d.journey.flags.eat_2659||0)*10:0);boss=roll<=(d.journey.flags[flag]||0);d.journey.flags[flag]=(d.journey.flags[flag]||0)+(boss?rule.bossThresholdDelta:rule.normalThresholdDelta);}
 ids.push(boss?third.boss:third.normalPool[random(rng,third.normalPool.length)]);
 const eligible=energy.value>=6;if(eligible){const spent=Life.spend(d,6,now);if(!spent.ok)return spent;}
 const battle={kind:'jianghu',background:data.background,source:{npc:{1:Object.fromEntries(ids.map((id,i)=>[i+1,id]))},gongLi:{1:level<=14?100:100+level-14},location:data.background,quickLv:data.quickLevel},energy:eligible,subenergy:eligible};
 const generatedDrops=drops(data,ids,eligible,rng);const id='nyz-wild-'+(++e.sequence);e.pending={id,spawnId,map:p.map,x:p.x,y:p.y,startedAt:now,energyPaid:eligible?6:0,eligible,battle,generatedDrops};Object.assign(s,d);return {ok:true,resumed:false,attemptId:id,battle:clone(battle)};
}
function result(s,data,attemptId,won,loot={},now=Date.now(),reason='defeat'){const existing=s.journey.encounters;if(existing?.settled[attemptId])return {ok:true,duplicate:true,won:existing.settled[attemptId].won};if(existing?.pending?.id!==attemptId)return fail('战斗记录不匹配');const d=clone(s);let e=ensure(d);const p=e.pending;let reward={};
 if(won){reward=clone(loot);if(!(d.journey.flags.addition_Adv_7||0)){reward.flags={...(reward.flags||{}),addition_Adv_7:1};reward.addFlags={...(reward.addFlags||{}),addition_Adventure:1};}reward.items||={};for(const [id,count]of Object.entries(p.generatedDrops?.items||{}))reward.items[id]=(reward.items[id]||0)+count;if(!p.eligible){for(const k of ['exp','yueli','gold','yuanbao'])delete reward[k];reward.partyExp={};}d.rewardItemDefinitions||={};for(const [index,item]of (p.generatedDrops?.equipment||[]).entries()){const key=attemptId+':equipment:'+index;if(!item.definition)throw Error('缺少持久化装备属性');d.rewardItemDefinitions[key]=clone(item.definition);reward.items[key]=(reward.items[key]||0)+1;}J.apply(d,reward,now);e=ensure(d);if(p.generatedDrops?.equipment?.length){e.equipmentDrops||=[];e.equipmentDrops.push(...p.generatedDrops.equipment.map((item,index)=>({...item,id:attemptId+':equipment:'+index,attemptId})));}e.spawns[p.spawnId]={defeatedAt:now,respawnAt:now+data.respawn.seconds*1000};}
 if(!won&&reason==='defeat'){const born=d.journey.born||{map:'nyz',x:31,y:17};J.apply(d,{position:born,addFlags:{all_Dead:1},flags:{fill_6003:0,task_WaterDrop_1:0,task_WaterDrop_2:0}},now);e=ensure(d);}
 e.settled[attemptId]={won:!!won,reason:won?'victory':reason,at:now,spawnId:p.spawnId,energyPaid:p.energyPaid};e.pending=null;Object.assign(s,d);return {ok:true,won:!!won,rewards:reward,equipmentDrops:won?clone(p.generatedDrops?.equipment||[]):[],revived:!won&&reason==='defeat',position:!won&&reason==='defeat'?{map:d.journey.map,...d.journey.position}:null,respawnAt:won?e.spawns[p.spawnId].respawnAt:null};
}
const api={ensure,at,begin,result,placements,rollEquipment};if(typeof module!=='undefined')module.exports=api;else root.JianghuEncounters=api;
})(typeof window!=='undefined'?window:globalThis);
