(function(){'use strict';
const M=CombatMotion,TAU=Math.PI*2;
window.createCombatView=function(canvas,images){
 const ctx=canvas.getContext('2d');let active=null,time=0,particles=[],numbers=[],trails=[],shake=0,speed=1;
 const aspect=()=>canvas.clientHeight/1024/(canvas.clientWidth/1536);
 const lerp=(a,b,t)=>a+(b-a)*t;
 function reset(){const old=active;active=null;old?.timeline.cancel();particles=[];numbers=[];trails=[];shake=0;}
 function play(actor,target,type,onImpact){return new Promise(resolve=>{if(active)throw new Error('An action is already playing');const a={actor,target,type,startX:actor.x,startY:actor.y,endX:target?target.x-actor.facing*155*aspect():actor.x,endY:target?target.y:actor.y,timeline:null};a.timeline=new M.Timeline(type,()=>{onImpact();if(type==='guard'||type==='heal')burst(actor.x,actor.y-110,type);},result=>{if(active===a)active=null;resolve(result);});active=a;});}
 function burst(x,y,type){const color=type==='breeze'?'#bce3c0':type==='rain'?'#b0dce8':type==='heal'?'#a9cf83':'#eed3a0';for(let i=0;i<(type==='attack'?12:24);i++){const angle=i*2.39996+time,r=70+(i%5)*35;particles.push({x,y,vx:Math.cos(angle)*r,vy:Math.sin(angle)*r,life:.35+(i%4)*.08,max:.6,color,type});}if(type==='rain'||type==='attack')shake=type==='rain'?3.2:1.5;}
 function hit(target,damage,type,guarded=false){target.reactionStart=time;target.deadAt=target.hp<=0?time:null;burst(target.x,target.y-124,type);numbers.push({x:target.x,y:target.y-252,text:guarded?'格挡 −'+damage:'−'+damage,life:1.0,color:guarded?'#d6e5dc':'#eed7ad'});}
 function heal(actor,value){numbers.push({x:actor.x,y:actor.y-232,text:'+'+value,life:1,color:'#c3dfa2'});}
 function geometry(unit,at){let p=active?.actor===unit?M.pose(active.type,at??active.timeline.time):{...M.base};
  if(!active||active.actor!==unit){p.drop=Math.sin(time*2.5+unit.x)*.55;if(unit.guarding){p.handX=34;p.handY=-155;p.sword=-1.45;p.offHandX=31;p.offHandY=-140;p.drop+=9;}}
  const r=unit.reactionStart!=null?M.reaction(time-unit.reactionStart,unit.hp<=0):{lean:0,drop:0,fall:0,push:0};p={...p,lean:p.lean+r.lean,drop:p.drop+(unit.hp>0?r.drop:0)};if(unit.hp>0&&r.brace){p.handX-=r.brace*15;p.handY-=r.brace*12;p.sword-=r.brace*.24;p.offHandX+=r.brace*9;p.frontFoot-=r.brace*5;p.backFoot-=r.brace*9;p.cloth-=r.brace*.08;}
  let x=unit.x,y=unit.y;if(active?.actor===unit){x=lerp(active.startX,active.endX,p.travel);y=lerp(active.startY,active.endY,p.travel);}x-=unit.facing*r.push;
  return {p,r,x,y};
 }
 function part(atlas,id,x,y,w,h){const rect=RIG_RECTS[atlas][id];ctx.drawImage(images['rig-'+atlas],...rect,x,y,w,h);}
 function segment(atlas,id,a,b,width){ctx.save();ctx.translate(a.x,a.y);ctx.rotate(Math.atan2(b.y-a.y,b.x-a.x)-Math.PI/2);part(atlas,id,-width/2,-8,width,Math.hypot(b.x-a.x,b.y-a.y)+16);ctx.restore();}
 function skeleton(unit,g,opacity=1){const {p,r,x,y}=g,atlas=unit.sprite===1?'companion':unit.sprite===3?'bandit':'hero',sx=aspect(),size=unit.sprite===1?.94:1;
  ctx.save();ctx.globalAlpha=opacity*(unit.hp<=0?.62:1);ctx.translate(x,y);ctx.scale(unit.facing*sx*size,size);if(r.fall){ctx.translate(0,-5);ctx.rotate(-r.fall);}
  const hip={x:0,y:-96+p.drop},lean=p.lean;
  const shoulder={x:Math.sin(lean)*71+7*Math.cos(lean),y:hip.y-Math.cos(lean)*71+7*Math.sin(lean)+7},backShoulder={x:shoulder.x-14,y:shoulder.y+2};
  const frontHand={x:p.handX,y:p.handY+p.drop},backHand={x:p.offHandX,y:p.offHandY+p.drop};
  const leg=(front)=>{const start={x:hip.x+(front?11:-10),y:hip.y+4},foot={x:front?p.frontFoot:p.backFoot,y:-(front?p.frontLift:p.backLift)},knee=M.ik(start,foot,50,56,-1);segment(atlas,6,start,knee,front?27:25);segment(atlas,7,knee,foot,front?29:27);};
  const arm=(front)=>{const start=front?shoulder:backShoulder,hand=front?frontHand:backHand,elbow=M.ik(start,hand,36,40,1);// A continuous cloth silhouette closes gaps at the bend; overlapping sleeves sit inside it.
   ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=atlas==='hero'?'#35434b':atlas==='companion'?'#b5b6a2':'#665343';ctx.lineWidth=front?19:17;ctx.beginPath();ctx.moveTo(start.x,start.y);ctx.lineTo(elbow.x,elbow.y);ctx.lineTo(hand.x,hand.y);ctx.stroke();ctx.restore();
   segment(atlas,5,elbow,hand,front?21:19);segment(atlas,4,start,elbow,front?26:23);};
  ctx.save();ctx.filter='brightness(.92)';leg(false);arm(false);ctx.restore();leg(true);
  ctx.save();ctx.translate(hip.x,hip.y);ctx.rotate(lean*.25+p.cloth);part(atlas,2,-39,-4,78,69);ctx.restore();
  ctx.save();ctx.translate(hip.x,hip.y);ctx.rotate(lean);part(atlas,1,-32,-82,64,94);ctx.translate(0,-78);ctx.rotate(-lean*.22);if(atlas==='companion')part(atlas,0,-35,-61,67,96);else part(atlas,0,-32,-61,64,67);ctx.restore();
  // Sword is attached to the articulated wrist; its trail samples this same transform.
  ctx.save();ctx.translate(frontHand.x,frontHand.y);ctx.rotate(p.sword+Math.PI/2);part(atlas,3,atlas==='bandit'?-13:-10,-112,atlas==='bandit'?27:21,130);ctx.restore();arm(true);
  if(unit.guarding&&unit.hp>0){ctx.strokeStyle='#a0c4b581';ctx.lineWidth=2;ctx.beginPath();ctx.arc(8,-118,88,-1.1,1.1);ctx.stroke();}ctx.restore();
  return {tip:{x:x+unit.facing*sx*size*(frontHand.x+Math.cos(p.sword)*112),y:y+size*(frontHand.y+Math.sin(p.sword)*112)},inner:{x:x+unit.facing*sx*size*(frontHand.x+Math.cos(p.sword)*38),y:y+size*(frontHand.y+Math.sin(p.sword)*38)}};
 }
 function update(dt){dt=Math.min(.05,Math.max(0,dt))*speed;time+=dt;active?.timeline.advance(dt);shake=Math.max(0,shake-dt*14);
  for(const p of particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.exp(-dt*5);p.vy+=dt*110;}particles=particles.filter(p=>p.life>0);for(const n of numbers){n.life-=dt;n.y-=dt*36;}numbers=numbers.filter(n=>n.life>0);trails=trails.filter(p=>time-p.time<.20);
 }
 function label(t,x,y,size,color='#ead9b7'){ctx.font=size+'px KaiTi, STKaiti, serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=3;ctx.strokeStyle='#231d15';ctx.strokeText(t,x,y);ctx.fillStyle=color;ctx.fillText(t,x,y);}
 function draw(battle,dt){let remaining=Math.min(1,Math.max(0,dt));while(remaining>0){const step=Math.min(.05,remaining);update(step);remaining-=step;}ctx.save();if(shake)ctx.translate(Math.sin(time*71)*shake,Math.cos(time*63)*shake*.5);ctx.drawImage(images.battle,0,0,1536,1024);
  const shade=ctx.createLinearGradient(0,0,0,1024);shade.addColorStop(0,'#17201c50');shade.addColorStop(.35,'#17201c12');shade.addColorStop(1,'#211c2855');ctx.fillStyle=shade;ctx.fillRect(0,0,1536,1024);
  if(active&&['rain','breeze'].includes(active.type)){const p=active.timeline.time;if(p>.45&&p<1.25){ctx.fillStyle='#111c2522';ctx.fillRect(0,0,1536,1024);}}
  const units=[...battle.allies,...battle.enemies],sorted=units.slice().sort((a,b)=>geometry(a).y-geometry(b).y);
  for(const u of sorted){const g=geometry(u);ctx.fillStyle=u.hp>0?'#28201840':'#28201822';ctx.beginPath();ctx.ellipse(g.x,g.y+3,45*aspect(),11,0,0,TAU);ctx.fill();if(u===battle.enemies[battle.target]&&u.hp>0){ctx.strokeStyle='#b98750';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(u.x,u.y+3,53*aspect(),15,0,0,TAU);ctx.stroke();}
   if(active?.actor===u&&active.type==='breeze'&&active.timeline.time>.3&&active.timeline.time<.65){for(let i=3;i>0;i--)skeleton(u,geometry(u,Math.max(0,active.timeline.time-i*.035)),.07);}
   const weapon=skeleton(u,g);if(active?.actor===u){const t=active.timeline.time,range=active.type==='attack'?[.66,.91]:active.type==='rain'?[.79,1.12]:active.type==='breeze'?[.67,1.02]:null;if(range&&t>=range[0]&&t<=range[1])trails.push({...weapon,time,type:active.type});}
  }
  if(trails.length>1){const type=trails.at(-1).type;ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=type==='rain'?'#90cbe48c':type==='breeze'?'#98d4b88c':'#e4dfbd81';ctx.beginPath();trails.forEach((p,i)=>i?ctx.lineTo(p.tip.x,p.tip.y):ctx.moveTo(p.tip.x,p.tip.y));for(let i=trails.length-1;i>=0;i--)ctx.lineTo(trails[i].inner.x,trails[i].inner.y);ctx.closePath();ctx.fill();ctx.strokeStyle=type==='breeze'?'#e1f4c6':'#f4f1d9';ctx.lineWidth=type==='attack'?2.5:4;ctx.shadowBlur=type==='attack'?5:13;ctx.shadowColor=ctx.strokeStyle;ctx.beginPath();trails.forEach((p,i)=>i?ctx.lineTo(p.tip.x,p.tip.y):ctx.moveTo(p.tip.x,p.tip.y));ctx.stroke();ctx.restore();}
  for(const p of particles){ctx.save();ctx.globalAlpha=Math.min(1,p.life/.4);ctx.strokeStyle=p.color;ctx.lineWidth=p.type==='attack'?2:3;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.025,p.y-p.vy*.025);ctx.stroke();ctx.restore();}
  for(const u of units){if(u.hp<=0)continue;const g=geometry(u),x=g.x,y=g.y-251;label(u.name,x,y-18,19);ctx.fillStyle='#261e18cc';ctx.fillRect(x-53,y,106,9);ctx.fillStyle=battle.enemies.includes(u)?'#a74b39':'#71936a';ctx.fillRect(x-51,y+2,102*Math.max(0,u.hp/u.maxHp),5);ctx.strokeStyle='#c3ae7b';ctx.lineWidth=1;ctx.strokeRect(x-53,y,106,9);if(battle.allies.includes(u)){ctx.fillStyle='#20313a';ctx.fillRect(x-51,y+12,102,4);ctx.fillStyle='#81a6ad';ctx.fillRect(x-51,y+12,102*(u.mp/u.maxMp),4);}}
  for(const n of numbers){ctx.globalAlpha=Math.min(1,n.life*3);label(n.text,n.x,n.y,34,n.color);}ctx.globalAlpha=1;ctx.restore();
 }
 return {draw,play,hit,heal,reset,get active(){return active;},setSpeed(value){speed=value;}};
};})();
