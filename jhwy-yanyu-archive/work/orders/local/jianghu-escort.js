// Personal deliveries. Local tables: fun 15aa1b98, events 133fcf4a, 0e451032 and 2834db95.
window.Escort=(()=>{
 const tiers=[['初级镖',0],['中级镖',5],['高级镖',15]];
 const routes=[
 [[30160,'南阳渡张家 · 张玄清'],[30210,'南阳渡布庄 · 掌柜'],[30560,'嵩山少林 · 玄慈方丈'],[30683,'落霞镇天刀门 · 谢毅'],[30801,'泰安镇 · 林有雄']],
 [[34004,'姑苏紫金庵 · 慧因师太'],[31407,'太乙山 · 程灵素'],[30941,'双王镇铃音阁 · 徐婉儿']],
 [[33090,'敦煌牧月酒馆 · 掌柜'],[34052,'杭州楼外楼 · 余掌柜'],[32003,'衡山派 · 莫无极'],[30967,'凤鸣集武馆 · 叶琦蔷'],[32710,'泉州郑家 · 郑文德'],[31202,'泠月宫 · 赵月芙'],[32815,'成都八卦门 · 董三川'],[32109,'龙泉镇铸剑山庄 · 欧潭林']]
 ].map((a,i)=>a.map(([id,name],j)=>({id,name,weight:10000+j,tier:i+1})));
 function destinations(maps){
  for(const r of routes.flat())for(const [map,m] of Object.entries(maps)){
   const n=m.npcs?.find(n=>+n.id===r.id);
   if(n&&!m.interior)Object.assign(r,{map,x:n.x,y:n.y});
  }
 }
 const day=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});
 const active=e=>e&&['road','ambush','safe','fight'].includes(e.phase);
 const level=s=>s.cultivation?.level||1;
 const pick=rows=>{let w=Math.random()*rows.reduce((v,r)=>v+r.weight,0);return rows.find(r=>(w-=r.weight)<0)};
 function target(e){return routes.flat().find(r=>r.id===e?.dest)}
 function accept(s,t){
  const old=s.journey.escort, count=old?.count||0;
  if(active(old)||level(s)<20||old?.completed===day()||old?.phase==='done'&&old.day===day()||count<tiers[t][1])return {ok:false,message:'当前不能接镖'};
  const r=pick(routes[t].filter(r=>r.map));if(!r)return {ok:false,message:'目的地尚未开放'};
  s.journey.escort={phase:'road',dest:r.id,tier:t+1,count,steps:0,initial:s.arts?.驾驭术||0,last:{map:'ly',x:33,y:13},day:day()};
  return {ok:true,message:'镖车开始跟随你！'};
 }
 function step(s,map,pos){
  const e=s.journey.escort;if(!active(e)||e.phase!=='road')return;
  e.tail=e.last;e.last={...pos,map};e.steps++;
  const arts=s.arts??={},rec=(s.craftProgress??={}).驾驭术??={xp:0};
  let lv=arts.驾驭术||0;
  if(lv<300&&lv-e.initial<20){rec.xp=(rec.xp||0)+1;if(rec.xp>=10+lv/3){rec.xp=0;arts.驾驭术=++lv}}
  const hit=Math.max(0,e.steps-10-Math.floor(lv/5)),miss=Math.max(0,110-e.steps);
  if(!hit||Math.random()*(hit+miss)>=hit)return;
  e.steps=0;
  if(level(s)>=20+20*e.tier)return '一伙盗匪见到你之后就没敢劫镖…';
  if(s.bag?.[3730]>0)return '驮马跑得飞快，甩开了盗匪。';
  e.phase='ambush';
 }
 function resolve(s,choice){
  const e=s.journey.escort;
  if(e.phase!=='ambush')return {ok:false,message:'劫镖已处理'};
  const cost=e.tier*300,lv=s.arts?.驾驭术||0;
  if(choice==='pay'&&s.gold<cost)return {ok:false,message:'铜钱不足'};
  if(choice==='pay'&&Math.random()<.9){s.gold-=cost;e.phase='road';return {ok:true,message:'劫匪收下了'+cost+'文，退到路旁。'}}
  if(choice==='run'&&Math.random()*(100+lv)<25+lv){e.phase='road';return {ok:true,message:'你摆脱了劫匪的包围。'}}
  const l=level(s);e.phase='fight';e.power=Math.max(100,5*l);e.enemies=[];
  [6,6,6,9,12].forEach((n,i)=>{if(i===3&&l<30||i===4&&l<40)return;const k=Math.floor(Math.random()*n);if(k<6)e.enemies.push({stand:i+1,id:11000+k})});
  return {ok:true,fight:true};
 }
 function finish(s,map,p){
  const e=s.journey.escort,r=target(e);
  if(e?.phase!=='road'||!r||map!==r.map||p.x!==r.x||p.y!==r.y||e.completed===day())return {ok:false,message:'暂不能交镖'};
  const amount=e.tier*((['qz','lingyue','cd','lqz'].includes(map)?4100:3300)+Math.floor(Math.random()*201));
  s.gold+=amount;e.phase='done';e.count++;e.completed=e.day=day();e.amount=amount;
  return {ok:true,message:'交镖完成，获得'+amount+'文'};
 }
 const art=new Image();art.src='assets/jianghu/biao.png';
 function draw(ctx,e,map,pos,t,screen,project){
  if(!active(e)||!art.naturalWidth)return;
  const a=e.tail?.map===map?e.tail:{x:pos.x-.6,y:pos.y+.6};
  const p=screen(project(a.x+(pos.x-a.x)*t,a.y+(pos.y-a.y)*t)),h=screen(project(pos.x,pos.y));
  const delta=pos.x-pos.y-a.x+a.y,up=pos.x+pos.y<a.x+a.y;
  ctx.save();ctx.translate(p.x,p.y);ctx.scale(delta<0?-.48:.48,.48);
  ctx.fillStyle='#24160955';ctx.beginPath();ctx.ellipse(0,0,88,22,0,0,Math.PI*2);ctx.fill();
  ctx.drawImage(art,up?1:113,up?22:18,up?110:109,up?105:109,-54,-96,110,106);
  ctx.drawImage(art,274,1,17,43,up?-24:19,-114,17,43);
  ctx.translate(up?-5:-16,-15);ctx.rotate((e.steps+t)*Math.PI);ctx.drawImage(art,380,89,33,38,-16,-19,33,38);ctx.restore();
 }
 return {tiers,routes,destinations,active,day,level,target,accept,step,resolve,finish,draw};
})();
