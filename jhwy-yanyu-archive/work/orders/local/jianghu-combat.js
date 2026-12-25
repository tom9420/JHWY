/* Pinned NPC adapter. Raw values remain available in jianghu-combat-data.json. */
(function(root){'use strict';
let data,program,loading;const effects=new Map();
async function script(src){await window.localImport('./'+src);}
async function prepare(){return loading??=(async()=>{await Promise.all(['jianghu-npc.js','battle-lab/timeline.js','battle-lab/rules.js','battle-lab/targeting.js','jianghu-resources.js'].map(script));[data,program]=await Promise.all(['jianghu-combat-data.json','battle-lab/target-program.json'].map(p=>fetch(p).then(r=>{if(!r.ok)throw Error(p);return r.json();})));})().catch(error=>{loading=null;throw error;});}
function unit(id,stand,actorState){const n=data.npcs[id];if(!n)throw Error('Missing original NPC '+id);let stats={str:0,con:0,dex:0,int:0,...n.stats,energy:n.raw.mp_f||0,qi:2+(data.books[n.raw.ng?.[1]]?.mp_back||0)};if(+id===10014){const c=actorState?.cultivation,allocation=c?.allocated||[0,0,0,0],r={...n.raw,lv:c?.level??n.raw.lv,str:n.raw.str+allocation[0],dex:n.raw.dex+allocation[1],con:n.raw.con+allocation[2],int:n.raw.int+allocation[3]},role={Level:r.lv,ConHp:r.con_hp,StrAtk:r.str_atk,GrowHp:r.hp_grow,GrowAttack:r.atk_grow,GrowDefence:r.def_grow,GrowHit:r.hit_grow,GrowSpeed:r.speed_grow,DexSpeed:r.dex_speed,DexDodge:r.dex_dodge,GrowDodge:r.dodge_grow,IntMpFirst:r.int_mpf,ExtHp:r.hp,ExtAttack:r.atk,ExtDefence:r.def,ExtHit:r.hit,ExtSpeed:r.speed,ExtDodge:r.dodge,ExtParry:r.parry,ExtMpFirst:r.mp_f};stats={...stats,str:r.str,dex:r.dex,con:r.con,int:r.int,level:r.lv,...WangyouBasicCombat.bodyStats(role,[r.str,r.dex,r.con,r.int])};for(const kind of ['tl','ng']){const b=data.books[r[kind][1]];for(const k of ['atk','hp','def','hit','parry','speed','dodge'])stats[k]+=b[k]||0;}stats.qi=2+(data.books[r.ng[1]].mp_back||0);for(const id of n.initialEquipment||[]){const eq=data.equipment[id];for(const k of ['hp','atk','def','hit','speed','parry','dodge'])stats[k]+=typeof eq[k]==='number'?eq[k]:0;}if(actorState?.chapterOriginalConfigured){const current=WangyouBasicCombat.snapshot(actorState);for(const [key,value] of Object.entries(current))if(typeof value==='number')stats[key]=value;}}return {id:+id,name:n.name,stand,weapon:n.weapon,native:true,npc:n,stats,nativeCooldowns:{}};}
function tempValue(value,state){if(typeof value==='string'){const match=/^GetP\('([^']+)','temp'\)$/.exec(value);if(match)return state?.journey?.flags?.[match[1]];}return value;}
function spec(s,state){const raw=s.source?.original||s.source||s;let roster=s.roster;if(state&&Object.values(raw.npc?.[1]||{}).some(v=>typeof v==='string'&&v.startsWith("GetP('")))roster=null;if(!roster){const wave=raw.npc?.[1];roster=wave?Object.entries(wave).filter(([,id])=>id).map(([stand,id])=>unit(tempValue(id,state),+stand)):(s.enemyIds||[]).map((id,i)=>unit(id,[4,1,6,3,2,7,5][i]));}else roster=roster.map(u=>unit(u.id,u.stand));if(!roster.length)throw Error("原战斗编队为空");let power=raw.gongLi?.[1]??100;if(raw.hongDifficulty) power=(function power(level){
 if(!Number.isSafeInteger(level)||level<1)throw Error('缺少主角等级');
 return level<50?110:100+3*(level-50);
})(state?.cultivation?.level);if(raw.levelPower){const [threshold,low,high]=raw.levelPower;power=(state?.cultivation?.level??1)<threshold?low:high;}if(typeof power==='string'){const match=/^GetP\('([^']+)','temp'\)$/.exec(power);power=match?state?.journey?.flags?.[match[1]]:NaN;}power=Number(power);if(!Number.isFinite(power)||power<=0)throw Error('原战斗功力参数无法解析');for(const u of roster){u.gongLi=power;u.stats.hp=Math.floor(u.stats.hp*power/100);}const background=raw.location??s.background;return {...s,firstZhangXiong:!(state?.journey?.flags?.fight_1302070),roster,partners:s.partners||Object.values(raw.partner||{}).map((id,i)=>({id,stand:[5,2,7][i]})),kind:'jianghu',background,backgroundUrl:s.backgroundUrl||([8,9,10,16,17,18,24].includes(background)?'assets/jianghu/backgrounds/'+background+'.png':null)};}
async function snake(){
 const image=new Image();image.src='assets/jianghu/she1.png';await image.decode();
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const ctx=canvas.getContext('2d');let t=0,elapsed=2,animation='idle';
 function update(dt,moving,dir=-1){
  t+=dt;elapsed+=dt;if(elapsed>1.05)animation=moving?'move':'idle';
  const bite=animation==='attack'?Math.max(0,1-Math.abs(elapsed-.6)*3):0;
  const lean=animation==='idle'||animation==='move'?0:animation==='attack'?bite*32:-16*Math.max(0,1-elapsed*3);
  ctx.clearRect(0,0,512,512);ctx.save();ctx.translate(256,493);ctx.scale(dir*.92,.92);
  ctx.save();ctx.translate(-25,-8);ctx.rotate(Math.sin(t*5)*.1);ctx.drawImage(image,2,23,118,23,-112,-17,118,23);ctx.restore();
  ctx.save();ctx.translate(-39,0);ctx.transform(1,0,-lean/123,1-.18*bite,0,0);ctx.rotate(Math.PI/2);ctx.drawImage(image,2,48,130,78,-130,-78,130,78);ctx.restore();
  ctx.translate(19+lean,-117+Math.sin(3*t)*3+23*bite);
  ctx.save();ctx.rotate(.48*bite);ctx.drawImage(image,134,67,48,23,-15,0,48,23);ctx.restore();ctx.drawImage(image,134,92,55,34,-17,-22,55,34);ctx.restore();
 }
 return {canvas,update,get animation(){return animation},perform(name){animation=name;elapsed=0},idle(){animation='idle'},data:{findAnimation:n=>n==='attack'}};
}

async function woodenActor(id){
 const image=new Image();image.src='assets/jianghu/'+id+'.png';await image.decode();
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const ctx=canvas.getContext('2d'),[body,arm,leg]={
  muren1:[[2,21,71,105],[183,99,64,29],[145,65,36,60]],
  muren2:[[260,277,100,113],[578,306,99,59],[309,232,36,43]],
  muren3:[[512,533,121,115],[636,560,52,88],[262,121,43,74]]
 }[id];
 let elapsed=1,animation='idle',time=0;
 function update(dt,moving,dir=-1){
  elapsed+=dt;time+=dt;if(elapsed>1)animation='idle';
  const hit=animation.startsWith('attack')?Math.sin(Math.min(1,elapsed)*Math.PI):0;
  const draw=(r,x,y,w,h,a)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.drawImage(image,...r,-w/2,-h/2,w,h);ctx.restore()};
  ctx.clearRect(0,0,512,512);ctx.save();ctx.translate(256,490);ctx.scale(dir,1);
  for(const side of [-1,1])draw(leg,side*23,-26,30,52,side*.2);
  ctx.translate(0,-45);ctx.rotate(.25*hit+.025*Math.sin(time*4));
  draw(arm,-45,-65,62,28,1.3+hit);draw(body,0,-54,85,108,0);
  draw(arm,43+hit*18,-51-25*hit,75,32,id==='muren3'?-hit*1.5:1.15-hit*1.45);ctx.restore();
 }
 return {canvas,update,get animation(){return animation},perform(name){animation=name;elapsed=0},idle(){animation='idle'},data:{findAnimation:n=>n.startsWith('attack')}};
}
async function wolf(kind){
 const sheet=new Image();sheet.src='assets/jianghu/'+kind+'.png';await sheet.decode();
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const c=canvas.getContext('2d'),king=kind==='lang2';
 const [torso,tail,head,fore,hind]=kind==="laohu1"?[[1,36,166,84],[296,32,65,90],[361,50,69,71],[167,16,61,106],[229,31,66,91]]:kind==="laohu2"?[[1,270,194,90],[1,201,135,69],[0,0,74,83],[351,399,97,105],[0,84,61,117]]:king?[[13,136,134,85],[2,70,94,60],[98,71,76,63],[175,51,45,82],[2,7,85,61]]:[[4,16,122,80],[128,48,88,48],[362,32,68,64],[432,50,46,46],[292,43,68,53]];
 let time=0,elapsed=1,animation='idle';
 function draw(part,x,y,w,h,rotation=0){c.save();c.translate(x,y);c.rotate(rotation);c.drawImage(sheet,...part,-w/2,-h/2,w,h);c.restore();}
 function update(dt,moving,dir=-1){
  time+=dt;elapsed+=dt;if(elapsed>.92)animation='idle';
  const leap=animation.startsWith('attack')?Math.sin(Math.PI*Math.min(1,elapsed/.86)):0;
  const stride=moving?Math.sin(time*15):0,bob=2*Math.sin(time*4)+Math.abs(stride)*6+leap*15;
  c.clearRect(0,0,512,512);c.save();c.translate(256,490);c.scale(dir*(king?1:.88),king?1:.88);
  c.translate(0,-bob);draw(tail,-90,-70,88,45,-.1+Math.sin(time*5)*.1);
  for(const side of [-1,1]){
   c.globalAlpha=side===1?1:.8;
   draw(hind,-42+side*10,-36,52,68,side*stride*.45+.24-leap*.55);
   draw(fore,42+side*9,-37,34,72,-side*stride*.48-.08-leap*.8);
   if(side<0){c.globalAlpha=1;draw(torso,0,-71,128,79,-.09*leap);}
  }
  if(kind==="laohu1"){c.save();c.translate(74,-82);c.scale(-1,1);draw(head,0,0,72,75);c.restore()}else draw(head,74+leap*13,-86+leap*8,70,64,.05+leap*.22);c.restore();
 }
 return {canvas,update,get animation(){return animation},perform(n){animation=n;elapsed=0},idle(){animation='idle'},data:{findAnimation:n=>n==='attack'||n==='attack2'}};
}
async function machine(u){
 const id=+u.id,kind=u.npc.raw.dute,img=new Image();img.src='assets/jianghu/'+kind+'.png';await img.decode();
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const c=canvas.getContext('2d'),gold='#aa7839',rim='#231814',steel=id===33004?'#20525a':id===33000?'#4e3758':'#674734',eye=id===33000?'#ef7fff':'#ffac43';
 let t=0,e=3,animation='idle';
 function joint(x,y,r,fill=steel){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);const g=c.createRadialGradient(x-r*.35,y-r*.5,0,x,y,r);
  g.addColorStop(0,'#ecd099');g.addColorStop(.25,fill);g.addColorStop(1,rim);c.fillStyle=g;c.fill();c.strokeStyle=rim;c.lineWidth=2;c.stroke()
 }
 function line(x,y,dx,dy,w,color=gold){c.beginPath();c.moveTo(x,y);c.lineTo(dx,dy);c.strokeStyle=rim;c.lineWidth=w+4;c.stroke();c.lineWidth=w;c.strokeStyle=color;c.stroke()}
 function shape(points,color){c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=color;c.strokeStyle=rim;c.lineWidth=2;c.fill();c.stroke()}
 function update(dt,moving,dir=-1){
  t+=dt;e+=dt;const hit=animation.startsWith('attack')?Math.sin(Math.min(1,e/.8)*Math.PI):0,step=moving?Math.sin(t*12):0;
  c.clearRect(0,0,512,512);c.save();c.translate(256,491);c.scale(dir,1);
  if(id>=33050){c.drawImage(img,0,0,105,490,-22,-149,43,149);c.restore();return}
  const bat=id===33001,bull=id===33004,bird=id===33003,ape=id===33002;
  const h=bat?105+Math.sin(t*5)*9:bull?61:bird?76:ape?81:97;
  c.translate(0,-h-2*Math.sin(t*3)-hit*(ape?36:7));c.rotate(hit*(ape?.45:.13));
  for(const side of [-1,1]){
   if(bat){
    c.save();c.scale(side,1);c.rotate(Math.sin(t*9)*.42-hit*.62);
    shape([[6,0],[36,-40],[110,-56],[88,-18],[68,-23],[48,8],[24,-4]],'#53252a');
    for(let j=0;j<3;j++)line(35,-40,110-j*31,-56+j*30,3);line(6,0,35,-40,7);c.restore()
   }else{
    const x=side*(bull?37:18),dx=step*side*14;
    line(x,10,x+dx-7,h*.55,15,steel);line(x+dx-7,h*.55,x+dx,h-6,12);joint(x+dx-7,h*.55,11);line(x+dx-7,h-6,x+dx+9,h-6,9)
   }
  }
  if(bird){
   for(let j=-4;j<=4;j++){const a=j*(.25+hit*.12),x=-Math.cos(a)*96,y=-Math.sin(a)*89-28;line(-12,0,x,y,7,'#305756');joint(x,y,11,gold);joint(x,y,6,'#00c8b7')}
   line(0,0,15,-54,12);joint(17,-54,15);shape([[29,-59],[52,-51],[29,-48]],gold)
  }
  if(bull)c.drawImage(img,600,379,246,227,-64,-48,112,94);
  else joint(0,0,bat?23:bird?29:ape?43:36);
  if(ape)c.drawImage(img,0,10,144,180,-28,-32,58,70);
  if(ape||id===33000)for(const side of [-1,1]){
   const x=side*36,dx=x+side*24+hit*46,dy=ape?36-hit*77:14-hit*26;
   line(x,-18,dx,dy,20,steel);joint(x,-20,19);line(dx,dy,dx+12,dy+25,17);joint(dx+15,dy+27,ape?24:16,gold)
  }
  const x=bull?48:bird?17:10,y=bull?0:bird?-54:bat?-16:-39;
  joint(x,y,bird?13:bull?27:19,gold);
  for(const side of [-1,1]){if(!bird)shape([[x+side*8,y-9],[x+side*(bull?36:21),y-(bull?40:32)],[x+side*17,y-2]],gold);joint(x+side*7+4,y,5,eye)}
  if(hit>.15){c.globalAlpha=hit;const r=id===33000?60:40;c.strokeStyle=eye;c.lineWidth=5;c.beginPath();c.arc(30,0,r+hit*24,-1.4,1.3);c.stroke();if(bat||id===33000)c.drawImage(img,id===33000?336:310,0,294,260,35,-70,120,115)}
  c.restore()
 }
 return {canvas,update,perform(a){animation=a;e=0},idle(){animation='idle'},get animation(){return animation},data:{findAnimation:a=>['attack','attack2','attack_autoline'].includes(a)}}
}
 const moRounds={"33000":{"3":20962,"6":20962,"9":20962},"33001":{"3":20922,"6":20922,"9":20922},"33002":{"3":20932,"6":20932,"9":20932},"33003":{"4":20942,"8":20942,"12":20942},"33004":{"3":20952,"6":20952,"9":20952}};
 function machineEvents(party,number){
  const boss=party.units.find(u=>!u.left&&u.id>=33000&&u.id<=33004);
  if(!boss||boss.hp<=0)return;
  if(+boss.id===33000){
   for(const p of party.units.filter(u=>u.id>=33050&&u.id<=33053&&u.hp<=0&&!u.released)){
    p.released=true;const n=Math.min(boss.hp,Math.floor(boss.maxHp*Math.abs(data.buffs[806].buff_fudu_1)));boss.hp-=n;number(boss,-n)
   }
  }
  if(!boss.activated&&((+boss.id===33001&&boss.hp<=boss.maxHp*.2)||(+boss.id===33004&&boss.hp<=boss.maxHp*.5))){
   boss.activated=true;addBuff(boss,+boss.id===33001?800:808)
  }
 }
 function moSpecial(u,round){
  if(u.left||u.id<33000||u.id>33004)return;
  const id=moRounds[u.id]?.[round];if(!id)return;
  const source=data.skills[id];return {id,name:source.name,source,phases:compile(source.ani),skill:true}
 }

async function actor(u){if((u.id>=33000&&u.id<=33004)||(u.id>=33050&&u.id<=33053))return machine(u);if(/^laohu[12]$/.test(u.npc?.raw?.dute))return wolf(u.npc.raw.dute);if(/^lang[12]$/.test(u.npc?.raw?.dute))return wolf(u.npc.raw.dute);if(/^muren[123]$/.test(u.npc?.raw?.dute))return woodenActor(u.npc.raw.dute);if(u.npc?.raw?.dute==='she1')return snake();const n=u.npc;return JianghuNPC.create('jianghu-'+u.id,{features:n.features,sex:n.sex,weapon:u.weapon,assetRoot:n.assetRoot,viewport:{width:512,height:512,scale:.83}});}
function allies(s,profile){const R=WangyouBasicCombat,slots=s.formationState?.slots,heroStand=(slots?.hero??s.formation?.hero??3)+1,out=[{id:'hero',name:s.name,stand:heroStand,weapon:s.weapon,stats:R.snapshot(s),profile}];const deployed=slots?Object.entries(slots).filter(([name,slot])=>name!=='hero'&&Number.isInteger(slot)&&slot>=0&&slot<7):(s.partner&&s.deployed?[[s.partner,s.formation?.partner??0]]:[]);for(const [key,slot]of deployed){const name=String(key)==='10014'?'田鹏':key;let p=s.companions?.[name];if(!p&&name===s.partner&&name!=='田鹏')p=WangyouStoryState.ui.actor(s,'partner');if(name==='田鹏'){if(p)out.push(unit(10014,slot+1,p));continue;}if(!p)continue;WangyouCharacter.ensure(p);out.push({id:name,name,stand:slot+1,weapon:p.weapon,stats:R.snapshot(p,s),profile:{...profile,sex:name==='苏念雪'?1:0},companion:true});}if(slots&&root.WangyouFormation&&s.formationState.active!=='meihua'){
 const team=structuredClone(s);
 for(const u of out){
  const name=u.id===10014?'田鹏':u.id;
  const effect=root.WangyouFormation.bonus(team,name,u.stats);
  const mapping={damageReduction:'reduction',parryBreak:'breakParry',dodgeBreak:'breakDodge'};
  for(const [key,percent] of Object.entries(effect.percent)){
   const stat=mapping[key]||key;
   u.stats[stat]=(u.stats[stat]||0)+(mapping[key]?1:u.stats[stat]||0)*percent/100;
  }
  u.stats.hp=Math.floor(u.stats.hp);
  for(const [key,amount] of Object.entries(effect.flat)){
   const stat=({energy:'qi',toughness:'tenacity',regen:'formationRegen',shield:'formationShield'})[key]||key;
   u.stats[stat]=(u.stats[stat]||0)+amount;
  }
 }
}
return out;}
function sourceValue(v,u){return BattleLabRules.value(v,{...u.stats,hp:u.hp,maxHp:u.maxHp,qi:u.energy,buffs:{}});}
function moves(u){if(u.moSkills)return u.moSkills;const progress=u.npc.raw.tl?.[2]||1,layer=Math.ceil(progress/4);return u.npc.skillIds.map(id=>data.skills[id]).filter(s=>(s.layer_rel||1)<=layer);}
function compile(id){const a=data.actions[id];if(!a)throw Error('Missing native action '+id);if(a.timeline)return BattleLabTimeline.compile(a.timeline);return BattleLabTimeline.compile({phases:Object.entries(a).filter(([k,v])=>/^act\d+$/.test(k)&&!(v[1]==='effectfen'&&String(v[2]).startsWith('muren'))).sort(([a],[b])=>+a.slice(3)-+b.slice(3)).map(([key,raw])=>{if(['wait','effectsj','effect'].includes(raw[1]))return {reference:raw[1],raw,frame:{time:12,timedot:6},command:raw[1],effect:null};const frame=data.frames[raw[1]];if(!frame)throw Error('Missing native frame '+raw[1]);return {reference:raw[1],raw,frame,animation:frame.ani_name,command:'animation',effect:raw[2]===0||String(raw[1]).startsWith('muren')?null:'effect_'+frame.ani_name.replace('attack_','')+'_'+raw[2],sound:a['yx'+key.slice(3)]};})});}

 function knows(u,id){return moves(u).some(m=>m.id===id)}
 function five(u){
  const req=data.skills[20486].req2;
  return +u.id===33888&&knows(u,20486)&&req[1]===3&&(knows(u,req[2])||(u.npc.raw.ng?.[1]===22050&&u.npc.raw.ng[2]>=1&&req[2]===22051))
 }
 function bossOpening(u){
  if(+u.id===33888&&knows(u,20485))addBuff(u,data.skills[20485].buff);
 }
 function bossTurn(u){
  if(+u.id!==33887||!knows(u,20223))return;
  const mark=data.skills[20223].buff,next=data.skills[20221].buff,gate=data.buffs[next].buff_yb;
  if(u.nativeBuffs?.[next])return;
  addBuff(u,mark);
  if(u.nativeBuffs[mark].stacks>=gate[4]){delete u.nativeBuffs[mark];addBuff(u,next)}
 }
 function bossStats(u,a){
  if(+u.id===33888){
   if(u.nativeBuffs?.[346])a.reduction=(a.reduction||0)+data.buffs[346].buff_fudu_1;
   for(const id of [20482,20483,20486]){
    if(!knows(u,id)||(id===20486&&!five(u)))continue;
    const m=data.skills[id];
    for(const k of ['atk','def','speed','hit','parry','dodge'])if(m[k])a[k]=(a[k]||0)+sourceValue(m[k],u)
   }
  }
  if(+u.id===33887&&knows(u,20224)&&u.hp<u.maxHp*data.skills[20224].req2[2])a.atk+=sourceValue(data.skills[20224].atk,u);
 }
 function staffBonus(u,t){
  if(+u.id!==33886||!knows(u,20254))return 0;
  const [mode,key,rate]=Object.values(data.skills[20254].atk_duibi);
  if(mode!==3||!Number.isFinite(u.stats[key])||!Number.isFinite(t.stats[key]))return 0;
  return Math.max(0,u.stats[key]-t.stats[key])*rate
 }

function choose(u,round){bossTurn(u);if(u.npc?.raw?.dute==='she1')return {id:20801,name:'毒蛇',source:data.skills[20801],phases:compile(20801).map(p=>({...p,effect:null})),skill:false};const options=moves(u);if(u.npc?.raw?.dute==="laohu2"||u.npc?.raw?.dute==="lang2")options.sort((a,b)=>b.cool-a.cool);if(/^muren[123]$/.test(u.npc?.raw?.dute))options.sort((a,b)=>b.cost-a.cost);const active=options.find(s=>s.type===1&&u.energy>=(s.cost||0)*25&&!(u.nativeCooldowns[s.id]>0));if(active){u.energy-=(active.cost||0)*25;u.nativeCooldowns[active.id]=Math.max(0,(active.cool||0)-(five(u)?data.skills[20486].red_cool[2]:0));return {id:active.id,name:active.name,source:active,phases:compile(active.ani||active.id),skill:true};}if(/^muren[123]$/.test(u.npc?.raw?.dute)){const base=moves(u).find(v=>v.type===2&&data.actions[v.ani||v.id]);if(base)return {id:base.id,name:base.name,source:base,phases:compile(base.ani||base.id),skill:false};}const id={fist:21901,sword:21911,blade:21921,staff:21931}[u.weapon]+(u.normalIndex++%3);return {id,name:'普通攻击',source:{range:200},phases:compile(id),skill:false};}
async function preload(units){const names=new Set();for(const u of units){if(u.npc?.raw?.dute==='she1')continue;if(u.id>=33050&&u.id<=33053)continue;if(!u.native){for(const p of [...WangyouBasicCombat.catalog[u.weapon].normal,WangyouBasicCombat.catalog[u.weapon].skill])names.add(p.effect);continue;}for(const s of moves(u)){if([1,2,8].includes(s.type)&&data.actions[s.ani||s.id])for(const p of compile(s.ani||s.id)){if(p.animation&&!u.actor.data.findAnimation(p.animation))throw Error('原骨骼缺动作 '+p.animation);names.add(p.effect);}}for(let i=0;i<3;i++)for(const p of compile({fist:21901,sword:21911,blade:21921,staff:21931}[u.weapon]+i))names.add(p.effect);}await Promise.all([...names].filter(Boolean).map(async n=>{try{await JianghuResources.effectData(n);effects.set(n,true);}catch(e){throw Error('原特效缺失 '+n+': '+e.message);}}));}
function targets(move,u,party,target){const actors=party.units.map(a=>{a.side=a.left?'ally':'enemy';a.qi=a.energy;return a;});return BattleLabTargeting.targets(program,move,u,actors,target);}
function stats(u,target){let a={...u.buffs.stats(target?.buffs)};if(u.bloodSecret)a={...a,atk:a.atk*1.5,hit:a.hit*2};for(const [id,b] of Object.entries(u.nativeBuffs||{})){const cfg=data.buffs[id];for(let i=1;i<=3;i++){const key=cfg['buff_type_'+i],v=cfg['buff_fudu_'+i];if(key in a&&typeof v==='number')a[key]+=Math.abs(v)<1?a[key]*v*b.stacks:v*b.stacks;}}bossStats(u,a);if(u.gongLi&&u.gongLi!==100)for(const key of ['atk','def','hit','dodge','speed','tenacity'])if(typeof a[key]==='number')a[key]*=u.gongLi/100;return a;}
function addBuff(u,id){const cfg=data.buffs[id];if(!cfg)throw Error('Missing original buff '+id);u.nativeBuffs??={};if(cfg.buff_round===0&&cfg.buff_type_1==='hp'){u.hp=Math.min(u.maxHp,u.hp+Math.floor(u.maxHp*cfg.buff_fudu_1));return;}const old=u.nativeBuffs[id];u.nativeBuffs[id]={stacks:Math.min(cfg.buff_die||1,(old?.stacks||0)+1),remaining:cfg.buff_round};}
function afterHit(move,u,t,outcome){
 if(t.npc?.raw?.ng?.[1]===22810)return;
 if(u.moSkills){const palm=u.moSkills.find(a=>a.id===20133);if(palm&&outcome!=='dodge'&&Math.random()<sourceValue(palm.buff_pro,u))addBuff(t,palm.buff);return}
 if(u.id>=33000&&u.id<=33004){const m=move.source;if(outcome!=='dodge'&&m.buff&&Math.random()<m.buff_pro)addBuff(t,m.buff);return}if(!u.native||outcome==='dodge')return;for(const p of moves(u)){if(!(+u.id===33887&&[239,240].includes(p.buff))&&p.buff&&(!p.zs_beidong||p.zs_beidong===move.id)&&!p.req2&&Math.random()<sourceValue(p.buff_pro,u))addBuff(t,p.buff);}}
function tick(u){for(const a of u.moSkills||[])if(a.hp_back&&u.hp>0)u.hp=Math.min(u.maxHp,u.hp+sourceValue(a.hp_back,u));if(u.nativeBuffs?.[800])u.hp=Math.min(u.maxHp,u.hp+Math.floor(u.maxHp*data.buffs[800].buff_fudu_2));if(+u.id===33887&&u.nativeBuffs?.[240])u.energy+=data.buffs[240].buff_fudu_2;for(const [id,b] of Object.entries(u.nativeBuffs||{})){const cfg=data.buffs[id];if(cfg.buff_type_1==='hp')u.hp=Math.max(0,Math.min(u.maxHp,u.hp+Math.floor(u.maxHp*cfg.buff_fudu_1*b.stacks)));if(b.remaining>0&&--b.remaining===0)delete u.nativeBuffs[id];}}
function stunned(u){return Object.keys(u.nativeBuffs||{}).some(id=>data.buffs[id].buff_type_1==='yun');}
// Original standard reward path: ai-210b27c4:10. Caller decides whether this
// encounter has the standard reward flag and sufficient stamina.
function standardReward(roster,random=Math.random){const rows=roster.map(u=>data.npcs[u.id]?.raw).filter(Boolean),level=Math.min(...rows.map(n=>n.lv).filter(Number.isFinite));return {exp:(data.experience[level]?.exp_monster||0)+rows.reduce((n,r)=>n+(r.exp||0),0),yueli:150+rows.reduce((n,r)=>n+(r.yl||0),0),gold:15+Math.min(10,Math.floor(Math.max(0,random())*11))+rows.reduce((n,r)=>n+(r.money||0),0),source:'wapp__ai-210b27c4:10; wapp__excelutils-75f67c42:4; wapp__excel-4c39ec37'};}
function follow(u,move,outcome){if(!u.native&&!u.moSkills)return null;for(const s of moves(u)){if((s.type===8&&outcome==='parry')||(s.type===2&&s.req1?.[1]===1&&s.req1[2]===move.id)){if(Math.random()<sourceValue(s.pro,u))return {id:s.id,name:s.name,source:s,phases:compile(s.ani||s.id),skill:false};}if(outcome==='parry'&&s.buff&&s.req2?.[1]===9&&Math.random()<sourceValue(s.buff_pro,u))addBuff(u,s.buff);}return null;}
function damage(move,u,t){const a={...stats(u,t)},d=stats(t,u);const power=(u.gongLi??100)/100;a.atk+=staffBonus(u,t)+sourceValue(move.source.atk,u)*power;a.hit+=sourceValue(move.source.hit,u)*power;a.speed+=sourceValue(move.source.speed,u)*power;a.penetration=(a.penetration||0)+(move.source.def_ign||0);let rate=move.source.atk_rate??1;for(const passive of moves(u)){if((u.id<33000||u.id>33004||passive.id===move.id)&&passive.xx_prob&&Math.random()<sourceValue(passive.xx_prob,u))rate*=passive.xx||1;}return WangyouBasicCombat.resolve(a,d,{rate});}
async function opening(party,spec,{later,refresh,log}){for(const u of party.units)if(+u.id===33000)addBuff(u,805);for(const u of party.units)bossOpening(u);if(!party.units.some(u=>u.id===30323||u.id===30324))return;const u=party.units.find(u=>u.id===30323||u.id===30324);if(u.bloodSecret)return;log.textContent='张雄施展血煞秘术';u.actor.perform('yungong');await new Promise(resolve=>later(resolve,1000));if(u.id===30323){const ratio=u.hp/u.maxHp,n=unit(30324,u.stand);n.stats.hp=Math.floor(n.stats.hp*(u.gongLi||100)/100);Object.assign(u,{id:n.id,name:n.name,npc:n.npc,stats:n.stats,weapon:n.weapon,maxHp:n.stats.hp,hp:Math.floor(n.stats.hp*ratio)});u.actor=await actor(u);u.buffs=WangyouCombatBuffs.create(u.stats);u.buffs.start();}u.bloodSecret=true;if(spec.firstZhangXiong)u.energy=Math.min(200,u.energy+30);refresh();}
function fourArray(party,round,number,addBuff,data,stats,position,random=Math.random){
 const find=id=>party.units.find(u=>!u.left&&+u.id===id),shi=find(40028);
 if(!shi||shi.hp<=0)return;
 const live=[40032,40033,40034,40035].map(find).filter(u=>u?.hp>0);
 const shift=(u,n)=>{if(!u)return;u.stand=n;u.home=position(n,false);Object.assign(u,u.home)};
 for(const u of live){addBuff(u,274);addBuff(shi,266)}
 shi.formationShield=Math.floor(shi.hp*live.length*data.buffs[266].buff_fudu_1);
 if(!live.length&&!shi.rage){shi.rage=true;addBuff(shi,276)}
 const strike=(u,rate)=>{const n=Math.min(u.hp,Math.floor(u.maxHp*rate/100));u.hp-=n;number(u,-n)};
 if(round>1&&live.length&&live.length<=2&&!shi.combo){
 shi.combo=round;shift(shi,3);live.forEach((u,i)=>shift(u,4+i));
 for(const u of party.living(true)){
 strike(u,live.length===2?18:15);
 if(Math.floor(random()*101)<=50000/(100+(stats(u,shi).tenacity||0))){addBuff(u,275);u.energy=0;u.queued=false}
 }
 }else if(round===shi.combo+3){
 for(const u of live)shift(u,u.stand===4?2:7);shift(shi,4);
 for(const u of party.living(true)){
 if([3,4,5].includes(u.stand))strike(u,12);
 else if(live.some(v=>v.stand===(u.stand<3?2:7)))strike(u,10)
 }
 }
}
function bloodRound(party,round,queue,number){
 const foe=id=>party.units.find(u=>!u.left&&+u.id===id),alive=u=>u&&u.hp>0;
 const extra=(u,id)=>{const source=data.skills[id];u.moExtra={id,source,name:source.name,skill:true,phases:compile(source.ani)};queue.unshift(u)};
 const spring=foe(40027),shi=foe(40028),zhan=foe(40030);
 const qin=foe(40031);
 if(alive(qin)){
 if(round===1)addBuff(qin,287);
 else for(const [limit,id] of [[80,29004],[50,29005],[25,29006]])if(qin.hp*100<=limit*qin.maxHp&&!qin['done'+id]){
 qin['done'+id]=true;if(id===29006){qin.xNext=29007}extra(qin,id);break}
 }
 if(alive(spring)){
 extra(spring,29001);
 if(round>1&&!spring.charmed&&spring.hp<=spring.maxHp*.25){
 spring.charmed=true;for(const u of party.living(true))if((u.sex===1||u.sex===undefined&&u.left&&u.stats.sex===1)&&Math.random()*100<=50000/(100+(stats(u,spring).renxing||0)))addBuff(u,270)
 }}
 if(alive(shi))fourArray(party,round,number,addBuff,data,stats,WangyouBattleParty.position);
 if(alive(zhan)){
 if(zhan.nativeBuffs?.[278]){zhan.hp=Math.min(zhan.maxHp,zhan.hp+Math.floor(data.buffs[278].buff_fudu_2*zhan.maxHp));if(zhan.hp===zhan.maxHp){zhan.hp=0;return}}
 const guards=[foe(40026),foe(40029)],pct=zhan.hp*100/zhan.maxHp;
 if(round>1&&pct<=20&&!zhan.xBlood){
 zhan.xBlood=true;const living=guards.filter(alive);
 for(const u of living){u.hp=0;addBuff(zhan,279)}
 if(!living.length)addBuff(zhan,278);
 const n=Math.floor(zhan.maxHp*(living.length?living.length*.4:.2));zhan.hp=Math.min(zhan.maxHp,zhan.hp+n);number(zhan,n)
 }
 if(!zhan.xBlood&&round%3===0&&round<=18)for(const u of guards)if(u&&!alive(u)&&(zhan.calls||0)<4){zhan.calls=(zhan.calls||0)+1;u.hp=u.maxHp;queue.push(u)}
 if(round>1&&pct<=75&&!zhan.first){zhan.first=true;extra(zhan,29002)}
 else if(round>1&&pct<=50&&!zhan.second){zhan.second=true;extra(zhan,29003)}
 }
}
root.JianghuCombat={bloodRound,machineEvents,moSpecial,prepare,unit,spec,actor,allies,compile,choose,preload,targets,damage,opening,sourceValue,moves,stats,afterHit,tick,stunned,follow,standardReward,get data(){return data;}};
})(globalThis);
