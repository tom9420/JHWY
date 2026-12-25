/* Multi-unit presentation shares the basic combat calculators, clips and effects. */
(function(){'use strict';
window.JianghuBattle={create(host){
 const {state:s,api,overlay,open,close,say,bind,esc,btn,skillArt}=host;
 let token=null,frame=0,timers=[],sounds=[];
 function stop(){token=null;cancelAnimationFrame(frame);timers=[];sounds.forEach(a=>a.pause());sounds=[];}
 async function start(spec){
  stop();open('行侠仗义','<div class="ws-battle-loading">正在准备战斗……</div>','battle');let own={};token=own;
  const ready=async(label,promise)=>{overlay.dataset.preparing=label;let timer;try{return await Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(label+'加载超时，请重试')),30000);})]);}finally{clearTimeout(timer);}};
  try{
   await ready('战斗规则',Promise.all([WangyouBasicCombat.prepare(),JianghuCombat.prepare()]));spec=JianghuCombat.spec(spec,s);if(token!==own)return;
   const R=WangyouBasicCombat,ally=JianghuCombat.allies(s,api.profile);
   const firstCount=spec.roster.length;
   if(spec.errandWaves)for(const wave of Object.values(spec.errandWaves).slice(1)){
    for(const [stand,id]of Object.entries(wave))if(id)spec.roster.push(JianghuCombat.unit(id,+stand));
   }
   for(const partner of spec.partners||[]){const stand=ally.some(u=>u.stand===partner.stand)?[1,2,3,4,5,6,7].find(n=>!ally.some(u=>u.stand===n)):partner.stand;if(!stand)throw Error('剧情助战角色没有可用阵位');ally.push(JianghuCombat.unit(partner.id,stand));}const party=WangyouBattleParty.create(ally,spec.roster),feedback=await ready('战斗界面',R.feedback()),effects=new Map(),buffIcons={};
   const reserves=spec.errandWaves?party.units.filter(u=>!u.left).slice(firstCount):[];
   for(const u of reserves)u.hp=0;
   
 if(party.units.some(v=>!v.left&&((v.id>=33000&&v.id<=33053)||(v.id>=40018&&v.id<=40035)))){
 for(const u of party.units.filter(v=>v.left)){
 const p=u.id==='hero'?s:s.companions?.[u.name];if(!p)continue;
 const t=p.cultivation?.kungfu?.taolu?.find(x=>x.Active);
 if(!t)continue;
 const skill=JianghuCombat.data.skills[+t.ID+1];
 if(!skill||skill.type!==1||skill.layer_rel>t.Chong)continue;
 if(+u.id===10014){
 u.stats=R.snapshot(p,s);u.hp=u.maxHp=u.stats.hp;u.energy=u.stats.energy;u.weapon=p.weapon;
 }
 const role=WangyouCharacter.rawRole(p);
 u.stats.int=WangyouCombatAttributes.compute(role,[]).combat.int;
 u.moSkills=[];
 for(const list of [p.cultivation.kungfu.taolu,p.cultivation.kungfu.nei]){
 const active=list?.find(v=>v.Active);if(!active)continue;
 for(let n=1;n<=9;n++){const a=JianghuCombat.data.skills[+active.ID+n];if(a&&a.layer_rel<=active.Chong)u.moSkills.push(a)}
 }
 u.moMove={...skill,cost:skill.cost*25,cooldown:skill.cool};
 }}
 for(const u of party.units){u.nativeCooldowns={};u.x=u.home.x;u.y=u.home.y;u.formationShield=u.stats.formationShield||0;u.normalIndex=0;u.buffs=WangyouCombatBuffs.create(u.stats,u.stats.secrets?.effects,u.weapon);u.buffs.start();}
   await ready('角色造型',Promise.all(party.units.map(async u=>{
    if(!u.native){if(u.companion){await window.localImport('./wangyou-formation.js');await window.MallRecruit?.ready;const n=window.MallRecruit?.byName[u.id],f=n?.features;const p=WangyouFormation.companions[u.id]||(f&&{sex:n.sex,clothes:f.cloth,look:[f.hairParts[0]||1,n.sex?f.hairBeforeRegion:f.hairBefore,f.brow,f.beardUp,1,f.face,f.eye,f.nose,f.mouth,f.tezheng]});if(!p)throw Error('伙伴造型未登记 '+u.id);u.profile={sex:p.sex,looks:{[p.sex]:p.look},rawFeatures:window.MallRecruit?.byName[u.id]?.features,costume:window.MallRecruit?.byName[u.id]?.features?.cloth===p.clothes?MallRecruit.byName[u.id].assetRoot+'clothes_'+p.clothes:u.id==='厉若海'?'assets/creator-v4/man/clothes_2':`assets/wangyou/formation/${p.sex?'woman':'man'}/clothes_${u.id==='苏念雪'?212:p.clothes}`};}u.actor=await WangyouActor.create({...u.profile,combatWeapon:u.weapon},true);}
    else u.actor=await JianghuCombat.actor(u);
   })));
   await ready('招式特效',JianghuCombat.preload(party.units));
   await ready('状态图标',Promise.all([...new Set(Object.values(WangyouCombatBuffs.data).map(b=>b.icon_buff).filter(Boolean))].map(async name=>{const im=new Image();im.src='assets/wangyou/combat/'+name+'.png';await im.decode();buffIcons[name]=im;})));
   if(token!==own)return;open('行侠仗义','', 'battle');own={};token=own;overlay.dataset.battleKind=spec.kind;
   const content=overlay.querySelector('.ws-content');content.innerHTML=`<div class="ws-battle-scene"><canvas width="1138" height="640" aria-label="${esc(spec.roster.map(u=>u.name).join('、'))}战斗"></canvas><div class="ws-health-readout" aria-live="off"><output id="ws-hp"></output><output id="ws-enemy"></output></div><p class="ws-battle-log" role="status"></p></div><div class="ws-battle-actions"><div class="ws-party-skills">${party.units.filter(u=>u.left&&(!u.native||u.moMove)).map(u=>`<div class="ws-skill-panel" data-skill-owner="${u.uid}"><span>${esc(u.name)}</span><button ${u.id==='hero'?'data-ws="skill"':''} data-unit-skill="${u.uid}" aria-label="${esc(u.name+' · '+(u.moMove||R.catalog[u.weapon]).name)}"><img src="assets/wangyou/moves/${u.moMove?.icon||{fist:20011,sword:20021,blade:20031,staff:20041}[u.weapon]}.png" alt=""><i class="ws-skill-mask"></i><b class="ws-skill-count"></b></button><i class="ws-skill-empty"></i><i class="ws-skill-empty"></i><div class="ws-energy" role="meter" aria-label="${esc(u.name)}真气" aria-valuemin="0" aria-valuemax="200"><i></i></div><small data-skill-status></small></div>`).join('')}</div><button data-ws="auto-skill" aria-label="自动战斗" aria-pressed="false"><img src="assets/wangyou/combat/sign_ai2.png" alt=""></button>${btn('暂停','pause')}${btn('退出战斗','flee')}</div>`;
   if(spec.backgroundUrl){const scene=content.querySelector('.ws-battle-scene');scene.style.backgroundImage=`url('${spec.backgroundUrl}')`;scene.style.backgroundSize='cover';scene.style.backgroundPosition='center';}const ctx=content.querySelector('canvas').getContext('2d'),log=content.querySelector('.ws-battle-log'),hero=party.units[0];let now=0,last=0,paused=false,round=1,queue=[],auto=false,ended=false,floats=[],fx=null,motion=null;
   const later=(fn,ms)=>timers.push({at:now+ms,fn}),alive=()=>token===own;
   function refresh(){content.dataset.units=JSON.stringify(party.units.map(u=>({id:u.id,uid:u.uid,left:u.left,stand:u.stand,hp:u.hp,maxHp:u.maxHp,energy:u.energy,cooldown:u.cooldown,queued:!!u.queued,x:u.x,y:u.y})));content.dataset.round=round;content.dataset.hp=hero.hp;content.dataset.enemyHp=party.living(false).reduce((n,u)=>n+u.hp,0);content.dataset.energy=hero.energy;content.dataset.skillCooldown=hero.cooldown;content.querySelector('#ws-hp').textContent=hero.hp+' / '+hero.maxHp;content.querySelector('#ws-enemy').textContent=party.living(false).map(u=>u.name+' '+u.hp+'/'+u.maxHp).join('　');for(const u of party.units.filter(u=>u.left&&(!u.native||u.moMove))){const cfg=(u.moMove||R.catalog[u.weapon]),ready=u.hp>0&&!u.nativeBuffs?.[275]&&u.energy>=cfg.cost&&u.cooldown===0&&!ended,panel=content.querySelector(`[data-skill-owner="${u.uid}"]`),button=panel.querySelector('button');if(u.hp<=0||ended)u.queued=false;button.disabled=!u.queued&&!ready;button.classList.toggle('ready',ready);button.setAttribute('aria-pressed',String(!!u.queued));button.title=u.name+' · '+cfg.name+' · 真气 '+Math.floor(u.energy)+' / '+cfg.cost;const count=button.querySelector('.ws-skill-count');count.textContent=u.queued?'待发':u.cooldown||'';count.classList.toggle('queued',!!u.queued);button.style.setProperty('--cool-angle',(u.cooldown?360:0)+'deg');panel.querySelector('.ws-energy i').style.width=Math.min(166,u.energy/200*166)+'px';panel.querySelector('.ws-energy').setAttribute('aria-valuenow',Math.floor(u.energy));panel.querySelector('[data-skill-status]').textContent=u.queued?'待发（再次点击取消）':'真气 '+Math.floor(u.energy)+' · 消耗'+cfg.cost;}}

   function move(u,x,y,done){motion={u,from:{x:u.x,y:u.y},to:{x,y},at:now};u.actor.update(0,true,u.left?1:-1,x===u.home.x);later(()=>{u.x=x;u.y=y;if(x===u.home.x&&y===u.home.y)u.actor.update(0,false,u.left?1:-1);else u.actor.stopMoving?.();motion=null;done();},400);}
   function number(u,value,outcome='hit',kind='hp',skill=false){floats.push({value,x:u.x,y:u.y-180,outcome,kind,skill,at:now});}
   function finish(won){if(ended)return;ended=true;party.units.forEach(u=>u.queued=false);content.dataset.phase='complete';refresh();log.textContent=won?'战斗胜利':'战斗结束';later(()=>{const reward=won?JianghuCombat.standardReward(party.units.filter(u=>!u.left)):{exp:0,yueli:0,gold:0};reward.partyExp=Object.fromEntries(party.units.filter(u=>u.left&&u.id!=='hero'&&(!u.native||u.id===10014)).map(u=>[u.id,reward.exp]));spec.onResult(won,reward,round);},700);}
   let shiftedRound=0;
   function next(){if(!alive()||ended)return;JianghuCombat.machineEvents(party,number);if(party.units.some(x=>+x.id===33000&&x.hp<=0)){finish(true);return}const outcome=party.result();
   if(outcome===true&&reserves.length){
    if(!party.living(true).length){finish(false);return;}
    for(const u of reserves.splice(0))u.hp=u.maxHp;
    queue=order();refresh();later(next,450);return;
   }
   if(outcome!==null){finish(outcome);return;}if(!queue.length){const trial=spec.source?.trial;
 if(trial&&round>=(trial===3?10:9)){finish(trial===3);return;}
 const shifts=spec.source?.shifts?.[round];
 if(trial===2&&shifts?.length&&shiftedRound!==round){
  shiftedRound=round;
  let index=0;
  const advance=()=>{
   if(!alive()||ended)return;
   while(index<shifts.length){
    const [from,to]=shifts[index++],unit=party.units.find(u=>!u.left&&u.hp>0&&u.stand===from);
    if(!unit)continue;
    unit.stand=to;unit.home=WangyouBattleParty.position(to,false);
    move(unit,unit.home.x,unit.home.y,()=>{refresh();advance()});return;
   }
   next();
  };
  advance();return;
 }
 if(round>=99){finish(false);return;}round++;for(const u of party.units.filter(u=>u.hp>0)){u.formationShield=u.stats.formationShield||0;const healed=Math.min(u.maxHp-u.hp,u.buffs.recoverRound(u.hp)+(u.stats.formationRegen||0));if(healed){u.hp+=healed;number(u,healed);}u.buffs.tick('round');JianghuCombat.tick(u);u.buffs.beginRound(round,u.hp);u.energy=u.nativeBuffs?.[275]?0:Math.min(200,u.energy+(u.stats.qi||0));for(const id in u.nativeCooldowns)u.nativeCooldowns[id]=Math.max(0,u.nativeCooldowns[id]-1);u.cooldown=Math.max(0,(u.readyRound||0)-round);}queue=order();JianghuCombat.bloodRound(party,round,queue,number);for(const u of [...queue]){const extra=JianghuCombat.moSpecial(u,round);if(extra){u.moExtra=extra;queue.unshift(u)}}}
    const u=queue.shift();if(!u||u.hp<=0){next();return;}let target=party.target(u);
 if(u.left&&+target?.id===33000&&target.nativeBuffs?.[805]){
   const distance=p=>Math.abs(p.home.y-u.home.y)*4+Math.abs(p.home.x-u.home.x);
   target=party.units.filter(p=>!p.left&&p.hp>0&&p.id>=33050&&p.id<=33053)
     .sort((a,b)=>distance(a)-distance(b)||a.stand-b.stand)[0]||target;
 }if(!target){finish(u.left);return;}const extra=u.moExtra;delete u.moExtra;if(u.xNext){const id=u.xNext,source=JianghuCombat.data.skills[id];u.moExtra={id,source,name:source.name,skill:true,phases:JianghuCombat.compile(source.ani)};delete u.xNext;queue.unshift(u)}attack(u,target,extra);
   }
   function order(){return party.units.filter(u=>u.hp>0&&!(u.id>=33050&&u.id<=33053)).sort((a,b)=>JianghuCombat.stats(b,a).speed-JianghuCombat.stats(a,b).speed||a.uid.localeCompare(b.uid));}
   function attack(u,target,forced=null){
    if(JianghuCombat.stunned(u)){log.textContent=u.name+' 被点穴，无法行动';later(next,400);return;}
    const native=u.native&&!u.moMove,cfg=native?null:(u.moMove||R.catalog[u.weapon]),useSkill=native||forced?false:u.energy>=cfg.cost&&!u.cooldown&&(u.queued||auto);
    const basic=native?null:R.choose(u.weapon,useSkill,u.normalIndex++),selected=forced||(useSkill&&u.moMove?{id:cfg.id,name:cfg.name,source:cfg,skill:true,phases:JianghuCombat.compile(cfg.ani||cfg.id)}:null)||(native?JianghuCombat.choose(u,round):{id:basic.id,name:useSkill?cfg.name:'普通攻击',skill:useSkill,source:{range:200},phases:[{...basic,weight:100,speed:.5}]});
    if(useSkill){u.energy-=cfg.cost;u.readyRound=round+(u.stats.secrets?.cooldown(cfg.cooldown)??cfg.cooldown);u.cooldown=u.readyRound-round;u.queued=false;}
    const targets=native?JianghuCombat.targets(selected,u,party,target):[target],prepared=new Map(),total=selected.phases.reduce((n,p)=>n+p.weight,0)||100;
    content.dataset.attacker=u.uid;content.dataset.target=target.uid;content.dataset.phase='approach';content.dataset.move=selected.id;log.textContent='回合 '+round+' / 99 · '+u.name+' · '+selected.name;refresh();
    move(u,target.x+(u.left?-110:110),target.y,()=>phase(0));
    function phase(index){if(!alive()||ended)return;if(index>=selected.phases.length){u.buffs.tick('attack');content.dataset.phase='return';move(u,u.home.x,u.home.y,()=>{refresh();if(!forced&&u.hp>0&&target.hp>0){const counter=JianghuCombat.follow(target,selected,prepared.get(target)?.outcome);if(counter){later(()=>attack(target,u,counter),200);return;}const follow=JianghuCombat.follow(u,selected,null);if(follow){later(()=>attack(u,target,follow),200);return;}}later(next,200);});return;}
     const p=selected.phases[index];content.dataset.action=p.animation;content.dataset.actionPhase=index+1;content.dataset.phase='windup';if(p.animation)u.actor.perform(p.animation,{...p,hold:true});
     if(p.effect){JianghuResources.createEffect(p.effect).then(effect=>{if(alive()){effect.facing=u.left?1:-1;fx={native:true,effect,u,until:now+p.duration*1000};}}).catch(error=>{stop();say('战斗资源缺失',error.message,[['返回地图',close]]);});}
     if(p.sound){const sound=new Audio((['atk_fist03','atk_sword05'].includes(p.sound)?'assets/jianghu/audio/':'assets/wangyou/audio/')+p.sound+'.mp3');sounds.push(sound);sound.play().catch(()=>{});}
     later(()=>{for(const t of targets){if(t.hp<=0)continue;content.dataset.phase='hit';let hit=prepared.get(t);if(!hit){t.buffs.tick('defence');const atk=JianghuCombat.stats(u,t),def=JianghuCombat.stats(t,u),critical=u.stats.procs?.critical(atk,def,{skill:useSkill,actionId:selected.id,hp:u.hp,targetHp:t.hp})||{rate:1,triggered:false};hit=native?JianghuCombat.damage(selected,u,t):R.resolve(useSkill&&u.moMove?{...atk,atk:atk.atk+JianghuCombat.sourceValue(cfg.atk,u)}:atk,def,{weapon:u.weapon,skill:useSkill&&!u.moMove,rate:critical.rate*(u.moMove&&forced?forced.source.atk_rate||1:1)});prepared.set(t,hit);JianghuCombat.afterHit(selected,u,t,hit.outcome);u.buffs.afterAttack(t.buffs,{outcome:hit.outcome,skill:selected.skill,critical:critical.triggered});const heal=u.buffs.drainInstant(u.hp);if(heal){u.hp+=heal;number(u,heal);}const qi=u.stats.secrets?.attackQi(useSkill)||0;u.energy=u.nativeBuffs?.[275]?0:Math.min(200,u.energy+qi);if(qi)number(u,qi,'hit','qi');}
      const splash=targets.indexOf(t)>0&&selected.source.dmg_transfer?.[1]===1?selected.source.dmg_transfer[2]:1,incoming=Math.floor(hit.damage*p.weight/total*splash),blocked=Math.min(t.formationShield||0,incoming),damage=party.hurt(t,t.buffs.absorb(incoming-blocked).damage);if(+u.id===33001)u.hp=Math.min(u.maxHp,u.hp+Math.floor(damage*JianghuCombat.data.skills[22801].blood));t.formationShield-=blocked;number(t,-damage,hit.outcome,'hp',selected.skill);t.actor.perform(R.reaction(t.weapon||'fist',hit.outcome));content.dataset.damage=damage;content.dataset.outcome=hit.outcome;content.dataset.hitPhase=index+1;t.buffs.afterDefence(hit.outcome);refresh();}
     },(p.hit??p.duration/2)*1000);later(()=>phase(index+1),p.duration*1000);
    }
   }
   function draw(t){if(!alive())return;const dt=paused||!last?0:Math.min(.1,(t-last)/1000);last=t;now+=dt*1000;const due=timers.filter(j=>j.at<=now);timers=timers.filter(j=>j.at>now);for(const j of due){if(!alive())return;j.fn();}if(!alive())return;
    if(motion){const f=Math.min(1,(now-motion.at)/400),u=motion.u;u.x=motion.from.x+(motion.to.x-motion.from.x)*f;u.y=motion.from.y+(motion.to.y-motion.from.y)*f;}
    WangyouBattle.beginFrame(ctx);for(const u of [...party.units].sort((a,b)=>a.y-b.y)){u.actor.update(dt,motion?.u===u,u.left?1:-1,motion?.to.x===u.home.x);if(u.hp<=0)continue;ctx.fillStyle='#30261944';ctx.beginPath();ctx.ellipse(u.x,u.y,30,7,0,0,Math.PI*2);ctx.fill();const scale=.76,origin=u.native?u.actor.canvas.height-19:400;ctx.drawImage(u.actor.canvas,u.x-u.actor.canvas.width*scale/2,u.y-origin*scale,u.actor.canvas.width*scale,u.actor.canvas.height*scale);ctx.font='17px Wangyou,serif';ctx.textAlign='center';ctx.fillStyle='#e5d99c';ctx.fillText(u.name,u.x,u.y-165);ctx.drawImage(feedback.rate_battle_hp_1,u.x-54,u.y-155);const w=102*u.hp/u.maxHp;if(w>0)ctx.drawImage(feedback.rate_battle_hp_2,0,0,w,9,u.x-51,u.y-152,w,9);u.buffs.view().filter(b=>b.icon).forEach((b,i)=>ctx.drawImage(buffIcons[b.icon],u.x-50+i*25,u.y-140,23,23));}
    if(fx?.native&&now<fx.until){fx.effect.update(dt);fx.effect.x=fx.u.x;fx.effect.y=fx.u.y;fx.effect.draw(ctx);}if(fx&&!fx.native&&now<fx.until){fx.effect.update(dt*.5);const sc=.83*.76/fx.effect.renderScale;ctx.save();ctx.globalCompositeOperation='screen';ctx.translate(fx.u.x,fx.u.y);ctx.scale((fx.u.left?1:-1)*sc,sc);ctx.drawImage(fx.effect.canvas,-fx.effect.origin.x,-fx.effect.origin.y);ctx.restore();}
    content.dataset.animations=JSON.stringify(party.units.filter(u=>u.hp>0).map(u=>({uid:u.uid,animation:u.actor.animation,x:u.x,y:u.y,home:u.home})));floats=floats.filter(f=>now-f.at<1800);floats.forEach(f=>R.drawNumber(ctx,feedback,f,now-f.at));frame=requestAnimationFrame(draw);
   }
   content.querySelectorAll('[data-unit-skill]').forEach(button=>button.onclick=()=>{const u=party.units.find(u=>u.uid===button.dataset.unitSkill);if(button.disabled||!u||ended)return;u.queued=!u.queued;refresh();});bind('auto-skill',()=>{if((s.cultivation?.level||1)<10){api.toast('人物达到10级后可开启自动战斗。');return;}auto=!auto;const b=content.querySelector('[data-ws=auto-skill]');b.setAttribute('aria-pressed',String(auto));b.querySelector('img').src='assets/wangyou/combat/sign_ai'+(auto?'1':'2')+'.png';});bind('pause',()=>{paused=!paused;content.querySelector('[data-ws=pause]').textContent=paused?'继续':'暂停';});bind('flee',close);queue=order();refresh();frame=requestAnimationFrame(draw);later(()=>JianghuCombat.opening(party,spec,{later,refresh,log}).then(next).catch(e=>{stop();say('战斗准备失败',e.message, [['返回地图',close]]);}),1300);
  }catch(error){if(token===own)say('战斗准备失败','资源未能载入：'+error.message,[['重试',()=>start(spec)],['返回地图',close]]);console.error(error);}
 }
 return {start,stop};
}};
})();
