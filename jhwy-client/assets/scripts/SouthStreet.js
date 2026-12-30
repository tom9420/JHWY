// Shared H5 scene. The Creator component owns all listeners and the update clock.
export function mount(scene,cc,[ground,hero,people,ui,moves,extension]){
 if(document.getElementById('jhwy-street'))throw Error('Scene already mounted');
 const screen=document.createElement('canvas');
 screen.id='jhwy-street';
 screen.style.cssText='display:block;position:fixed;inset:0;width:100%;height:100%;touch-action:none;z-index:5';
 const c=screen.getContext('2d',{alpha:false});
 if(!c)throw Error('Canvas 2D unavailable');
 const tau=Math.PI*2,clamp=(v,l,h)=>Math.min(h,Math.max(l,v)),mix=(a,b,t)=>a+(b-a)*t;
 const cleanups=[];
 let disposed=false;
 function listen(target,type,fn){
  target.addEventListener(type,fn);
  cleanups.push(()=>target.removeEventListener(type,fn));
 }
 function dispose(){
  if(disposed)return;
  disposed=true;
  cleanups.splice(0).forEach(fn=>fn());
  screen.remove();
 }
 try{
let W,H,D,S,camX,camY,clock=0,buttons=[],down=null,dialog=null,near='',cue='',cueEnd=0,phase=null,step=null,path=[],intent='',panX=0,panY=0,follow=true,oldDir=2,walk=0;
const market=ground;let lane=false;
const mapW=1672,mapH=941;
function fit(){
 W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio,2,2400/W);
 screen.width=W*D;screen.height=H*D;S=Math.max(W/mapW,H/mapH,extension?Math.min(W/1230,H/674):Math.min(.65,W/850));
 c.imageSmoothingQuality='high';down=null;
}
fit();listen(window,'resize',fit);
const k=(x,y)=>x+','+y,xy=(x,y)=>extension?[820+20*(x-y),620+10*(x+y)]:[820+x*20,620+y*20],grid=new Set();
// Walk polygon follows the paving, leaving the roof ridge and the flower bed outside.
const streetRoad=[[195,685],[430,572],[545,536],[737,497],[885,414],[1000,322],
 [1065,265],[1144,203],[1190,194],[1120,364],[1170,446],[1330,481],
 [1480,512],[1580,467],[1590,486],[1410,540],[1265,604],[1155,702],
 [945,834],[890,897],[745,898],[640,852],[456,773],[314,700]];
let road=streetRoad;
function contains(x,y){
 let inside=false;
 for(let a=0,b=road.length-1;a<road.length;b=a++){
  const [u,v]=road[a],[p,q]=road[b];
  if((v>y)!==(q>y)&&x<(p-u)*(y-v)/(q-v)+u)inside=!inside;
 }
 return inside;
}
const streetCrowd=[
 ['inn',0,586,473,152],['kid',1,1248,548,145],['bridge',2,530,668,161],
 ['herb',3,1355,500,152],['guest',4,582,756,166],['silk',5,1116,604,147],
 ['fan',6,1173,600,146],['porter',7,1100,306,122]];
let crowd=streetCrowd;
function rebuild(){
grid.clear();
for(let x=-52;x<=52;x++) for(let y=-52;y<=52;y++){
 const [u,v]=xy(x,y);
 if(!contains(u,v)||crowd.some(([,i,a,b])=>Math.hypot(u-a,(v-b)*1.6)<38))continue;
 if(!lane&&Math.hypot(u-1090,(v-730)*1.6)<42)continue;
 grid.add(k(x,y));
}

}
rebuild();
function nearest(u,v){
 let best,d=Infinity;
 for(const cell of grid){
  const t=cell.split(',').map(Number),[x,y]=xy(...t),r=Math.hypot(u-x,(v-y)*1.7);
  if(r<d){d=r;best=t}
 }
 return best
}
const dirs=[[0,1],[-1,0],[0,-1],[1,0]];
// Walk cardinal cells only. Expand north, east, south, west in a stable order.
function route(a,b){
 const end=k(...b);
 if(!grid.has(end)||!grid.has(k(...a)))return null;
 const q=[a],parent=new Map([[k(...a),null]]);
 for(let head=0;head<q.length;head++){
  const p=q[head];
  if(k(...p)===end){
   const result=[];
   for(let node=p;parent.get(k(...node));node=parent.get(k(...node)))result.push(node);
   return result.reverse();
  }
  for(const i of [2,3,0,1]){
   const next=[p[0]+dirs[i][0],p[1]+dirs[i][1]],key=k(...next);
   if(grid.has(key)&&!parent.has(key)){parent.set(key,p);q.push(next)}
  }
 }
 return null;
}

let state={pos:[0,0],talk:false,basket:0,night:false,seal:0,reduced:false,found:false,wins:0};
const db=extension?'jhwy.fz.zoom.1':'jhwy.h5.street.v2';
try{let v=JSON.parse(localStorage.getItem(db));if(v && Array.isArray(v.pos) && v.pos.length===2 && v.pos.every(Number.isInteger) && grid.has(k(...v.pos))){
 state.pos=v.pos;
 for(const key of ['talk','night','reduced','found']) state[key]=v[key]===true;
 for(const key of ['basket','seal','wins']) if(Number.isInteger(v[key])&&v[key]>=0&&v[key]<=(key==='basket'?2:15)) state[key]=v[key];
}}catch{}
function save(){try{localStorage.setItem(db,JSON.stringify(lane?{...state,pos:[0,0]}:state))}catch{}}
function toast(s,t=2){cue=s;cueEnd=clock+t}
const player=new cc.Node('行旅'),street=new cc.Node('南街');
scene.addChild(street);street.addChild(player);player.setPosition(...xy(...state.pos),0);
const streetObjects={
 inn:[-11,-4,'掌柜',586,390],kid:[19,-3,'小禾',1248,468],
 basket:[20,-2,'竹筐',1280,515],bridge:[-11,2,'徐把式',530,595],
 herb:[25,-4,'药商',1355,420],north:[13,-13,'北巷',1070,320],
 south:[0,12,'建宁道',820,864],east:[30,-5,'镖门',1440,510],lotus:[-9,6,'石刻',640,740]};
const originalPoints=JSON.parse(JSON.stringify(streetObjects));let objects=streetObjects;
const actorNodes=new Map();
function bind(){
 for(const n of actorNodes.values())n.destroy();
 actorNodes.clear();
 if(extension)for(const o of Object.values(objects)){
   const [a,b]=o;
   o.splice(0,2,...nearest(820+20*a,620+20*b));
 }
for(const [id,i,x,y] of crowd){
 const n=new cc.Node(id);street.addChild(n);n.setPosition(x,y,0);actorNodes.set(id,n);
}
for(const [id,[x,y]] of Object.entries(objects))if(!route(state.pos,[x,y])) throw Error('Unreachable '+id);

}
bind();
function changeLane(to){
 dialog=null;near=intent='';path=[];step=null;follow=true;lane=to;
 road=to?extension.road:streetRoad;crowd=to?extension.crowd:streetCrowd;
 ground=to?extension.image:market;
 objects=JSON.parse(JSON.stringify(to?extension.objects:originalPoints));
 rebuild();state.pos=nearest(...(to?extension.spawn:[1030,390]));
 player.setPosition(...xy(...state.pos),0);bind();save();toast(to?'福州 · 镖局前街':'福州 · 南街')
}
function go(dest,id=''){
 if(phase||dialog)return;
 const r=route(step?step.to:state.pos,dest);if(!r)return;
 cueEnd=0;near='';intent=id;path=r;follow=true;if(!step&&!r.length)arrive()
}
function arrive(){
 near=intent||Object.keys(objects).find(id=>k(...state.pos)===k(...objects[id]))||'';intent='';
 if(near){oldDir=near==='bridge'?1:near==='east'?3:near==='south'?0:2}
}
function tickMove(dt){
 if(!step&&path.length){
 let to=path.shift(),[x,y]=state.pos;oldDir=dirs.findIndex(([a,b])=>a===to[0]-x&&b===to[1]-y);step={to,t:0,start:xy(x,y),end:xy(...to)}
 }
 if(!step)return;
 step.t=Math.min(1,step.t+dt*12);walk=(walk+dt*8)%4;
 player.setPosition(mix(step.start[0],step.end[0],step.t),mix(step.start[1],step.end[1],step.t),0);
 if(step.t===1){state.pos=step.to;step=null;save();if(!path.length)arrive()}
}


// Atlas cells are drawn with the foot of each pose at its world position.
function drawActor(atlas,index,x,y,height,flip=false){
 const leading=atlas===hero,scale=height/(leading?430:462);
 c.save();c.translate(x,y);if(flip)c.scale(-1,1);
 const sx=index%4*384,sy=(index>>2)*512;
 c.drawImage(atlas,sx,sy,384,512,-(leading?203:192)*scale,-(leading?463:485)*scale,384*scale,512*scale);
 c.restore();
}
function master(i,x,y,s=1){
 c.save();c.translate(x,y);c.rotate(i===6?1.18:i===4?.20:i===5?.38:i===3?-.14:0);
 drawActor(people,2,0,0,128*s,true);c.restore();
}
function stance(i,x,y,s=1,mirror=false){
 const col=i%4,row=i>>2,top=[0,317,622,940,1254][row],bottom=[0,317,622,940,1254][row+1];
 const left=[0,310,612,982,1254][col],right=[0,310,612,982,1254][col+1];
 const factor=.45*s,anchor=[155,463,770,1100][col];
 c.save();c.translate(x,y);c.scale((mirror?-1:1)*factor,factor);
 c.drawImage(moves,left,top,right-left,bottom-top,left-anchor,top-[301,609,921,1235][row],right-left,bottom-top);
 c.restore();
}
function ellipse(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=color;c.fill()}
function plate(x,y,w,h,red=false){c.drawImage(ui,red?785:18,332,735,139,x,y,w,h)}
function icon(i,x,y,size){
 const [u,v,w,h]=[[105,500,224,261],[440,505,265,264],[793,497,313,275],[1240,486,163,312]][i];
 c.drawImage(ui,u,v,w,h,x-size*w/h/2,y-size/2,size*w/h,size);
}

function word(s,x,y,size,color='#fff5cf',align='center',stroke=0){
 c.textAlign=align;c.textBaseline='middle';c.font='bold '+size+'px KaiTi, STKaiti, "Microsoft YaHei", serif';c.lineJoin='round';
 if(stroke){c.strokeStyle='#241e17df';c.lineWidth=stroke;c.strokeText(s,x,y)}
 c.fillStyle=color;c.fillText(s,x,y)
}
function box(x,y,w,h,fill='#172d2cec',edge='#bd985c',r=7){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();c.strokeStyle=edge;c.lineWidth=1;c.stroke()
}
function btn(s,x,y,w,fn,on=false,h=44){
 plate(x,y,w,h,on);
 word(s,x+w/2,y+h/2+1,Math.min(17,(w-8)/s.length),'#fff1cd');
 buttons.push({x,y,w,h,fn,s})
}

function world(){
 const p=player.position;
 const viewW=W/S,viewH=H/S;
 camX=clamp(follow?p.x:panX,viewW/2,mapW-viewW/2);
 camY=clamp(follow?p.y-(lane?212:extension?113:96):panY,viewH/2,mapH-viewH/2);
 c.save();c.translate(W/2,H/2);c.scale(S,S);c.translate(-camX,-camY);
 c.drawImage(ground,0,0,mapW,mapH);
 if(path.length){
  const [a,b]=xy(...path[path.length-1]);
  c.strokeStyle='#fff0ad';c.lineWidth=3;c.beginPath();c.ellipse(a,b,20,9,0,0,tau);c.stroke()
 }
 const persons=crowd.filter(([id])=>!state.night||!['kid','silk','fan'].includes(id)).map(([id,i,x,y,h])=>{
  const n=actorNodes.get(id);
  const drift=!lane&&!state.reduced&&[4,7].includes(i)?Math.sin(clock*.38+i)*11:0;
  n.setPosition(x+drift,y-drift*.4,0);
  return [i,n.position.x,n.position.y,h]
 });
 persons.push([-1,p.x,p.y,clamp(169+(p.y-620)*.12,119,191)]);
 persons.sort((a,b)=>a[2]-b[2]);
 for(const [i,x,y,h] of persons){
  c.save();c.translate(x,y);c.rotate(-.17);ellipse(-h*.14,0,h*.285,h*.046,'#30271b41');c.restore();
  if(i>=0)drawActor(people,i,x,y,h);
  else{
   const stride=step?[0,1,2,3][Math.floor(walk)]:3;
   drawActor(hero,(oldDir===2||oldDir===3?4:0)+stride,x,y,h-(phase?Math.sin(phase.t*5)*18:0),oldDir===1);
  }
 }
 // Redraw only the physically nearer eaves, leaves and lanterns above the actors.
 for(const polygon of lane?extension.foreground:[
  [[0,423],[334,468],[488,549],[531,577],[465,628],[339,669],[147,717],[0,792]],
  [[961,941],[961,819],[1112,751],[1269,688],[1371,636],[1425,574],[1672,479],[1672,941]],
  [[1011,580],[1029,580],[1082,571],[1101,561],[1104,600],[1166,616],[1156,728],[1110,724],[1101,771],[1082,771],[1082,623],[1070,620],[1070,728],[1017,728]]
 ]){
  c.save();c.beginPath();for(const [x,y] of polygon)c.lineTo(x,y);c.closePath();c.clip();c.drawImage(ground,0,0,mapW,mapH);c.restore()
 }
 if(state.night){c.fillStyle='#1c254775';c.fillRect(0,0,mapW,mapH);for(const [x,y] of lane?[]:[[315,300],[750,250],[1048,667],[1132,691]]){c.save();c.globalCompositeOperation='screen';ellipse(x,y,25,40,'#ff993c75');c.restore()}}
 if(extension&&!state.reduced){
 for(let i=0;i<7;i++){
  const t=(clock*.073+i*.161)%1;
  c.save();c.translate((i*287+Math.sin(t*9)*32+t*143)%mapW,60+t*770);c.rotate(i+t*8);c.globalAlpha=.69*Math.sin(t*Math.PI);ellipse(0,0,5,1.8,'#b88939');c.restore()
 }
}
 if(phase){const t=phase.t/.6;ellipse(1260-58*t,520+62*t-32*Math.sin(t*Math.PI),9,9,'#df7427')}
 if(location.hash==='#walk'){
  c.fillStyle='#03625472';
  for(const key of grid){
   const [x,y]=xy(...key.split(',').map(Number));if(extension){c.beginPath();c.moveTo(x-20,y);c.lineTo(x,y-10);c.lineTo(x+20,y);c.lineTo(x,y+10);c.fill()}else c.fillRect(x-10,y-10,19,19)
  }
  for(const [id,[a,b,name]] of Object.entries(objects)){
   const [x,y]=xy(a,b);
   ellipse(x,y,8,8,'#ffdd83');
   word(name,x,y+(id==='basket'?30:-26),23,'#fff3be','center',5)
  }
 }
 c.restore();
}

const books=[
 ['拦槽三手','抬闩',10,14,12,48,46,'#ffe696','挑起对手，趁势接回栏','回栏',40],
 ['檐下六尺','扫檐',8,12,10,42,23,'#aeffef','贴地横扫，变招直取后位','穿后',28],
 ['开篷刀','断篾',12,14,12,64,108,'#ff9954','重劈破势，变招打断蓄力','截势',52],
 ['搭桥短打','搭桥',6,10,8,38,35,'#f8edc1','掌击后格挡，变招护住同伴','援护',0]
];
let enemyTime=0,shield=0,score=0,react=0,flash='',timer=0,pending=false;
function resetBout(){
 enemyTime=0;react=0;shield=0;score=0;timer=0;flash='';pending=false
}
function resolveHit(a){
 const i=school;let note='';
 if(i===0){if(a.alt){score=2;note='回栏 · 连招成功'}else{score=1;note='挑势 · 趁势接回栏'}}
 if(i===1){score|=a.alt?2:1;note=a.alt?'剑尖越过前位':'横扫前位';if(score===3)score=4}
 if(i===2){if(a.alt){enemyTime=0;note='截势 · 蓄力中断';score=2}else{note='重劈命中';score=1}}
 if(i===3){shield=a.alt?2:1;enemyTime=.52;note=a.alt?'架臂护人':'接劲 · 待反击'}
 if((i===0&&score===2)||(i===1&&score===4)||(i===2&&score===2))award();
 return note
}
function award(){state.wins|=1<<school;save();timer=2.2}
function drill(dt){
 if(!practice)return;
 const d=dt*(slow?.48:1);timer-=d;react=Math.max(0,react-d);
 if(school===2&&enemyTime<=0&&health[0]>0&&timer<=0)enemyTime=2.45;
 if(enemyTime>0){
 enemyTime=Math.max(0,enemyTime-d);
 if(!enemyTime){
 react=.58;
 if(school===3){flash=shield===2?'替同伴挡下':'格挡成功';score|=shield;shield=0;if(score===3)award()}
 else{flash='重拳 · 未能打断';chain=0}
 result=flash
 }
 }
}
const instruction=['先抬闩，再接回栏','先扫前位，再穿后位','蓄力结束前用截势','分别格挡与援护'];
let school=0,act=null,result='',chain=0,practice=false,slow=false,health=[160,100],lesson=0;
function training(){resetBout();dialog=null;practice=true;act=null;chain=0;result='';health=[160,100];lesson=clock}
function strike(alt){
 if(act){if(school===0&&alt&&act.hit&&!act.alt)pending=true;return}
 if(school===2&&health[0]<=0){health=[160,100];enemyTime=2.45}if(school===2&&alt&&enemyTime<.21){result="等对方再次蓄力";return}
 if(alt&&school===0&&clock>chain){result='先用抬闩挑起对手';return}
 let b=books[school],slot=alt&&school===1?1:0;
 if(health[slot]<=0){health=[160,100];if(school===2)enemyTime=2.45}
 act={t:0,alt,slot,hit:false,damage:alt?b[10]:b[5]};result='';
}
function edge(x1,y1,x2,y2,x3,y3,w,color){
 c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(x2,y2,x3,y3);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke()
}
function arc(x,y,a,b,ex,ey,w,color){
 c.save();c.beginPath();c.moveTo(x,y);
 c.quadraticCurveTo(a,b,ex,ey);
 c.quadraticCurveTo(a-w,b+w*.72,x,y);
 c.fillStyle=color;c.fill();c.restore()
}
function combat(dt){
 drill(dt);let b=books[school],a=act,pre=b[2]/60,stop=state.reduced?0:b[6]/1000,end=pre+stop+(b[3]+b[4])/60;
 if(a){
 a.t+=dt*(slow?.48:1);
 if(!a.hit&&a.t>=pre){
 a.hit=true;health[a.slot]=Math.max(0,health[a.slot]-a.damage);
 result=resolveHit(a)+(a.damage?"　−"+a.damage:"");
 chain=school===0&&!a.alt?clock+(slow?3.4:1.85):0;
 state.seal|=1<<school;save()
 }
 }
 let t=a?a.t:0,hit=a?.hit,u=hit?clamp((t-pre-stop)/(.001+b[3]/60),0,1):0,ret=hit?clamp((t-end+b[4]/60)*60/b[4],0,1):0;
 let i=school,alt=a?.alt,shrug=hit?1-u:0,shake=state.reduced?0:shrug*[2,1,6,2][i];
 let scale=Math.min(W/(i===0||i===2?442:590),(H-176)/245,1.8);scale=Math.max(.36,scale);
 const cover=Math.max(W/1672,H/941);
 c.drawImage(ground,W/2-845*cover,H*.46-498*cover,1672*cover,941*cover);
 const shade=c.createLinearGradient(0,0,0,H);shade.addColorStop(0,'#071d20f0');shade.addColorStop(.5,'#17252288');shade.addColorStop(1,'#0c1d1dfd');c.fillStyle=shade;c.fillRect(0,0,W,H);
 c.save();c.translate(W/2+(i===0||i===2?32*scale:0)+shake*Math.sin(t*182),(H-10)*.5+shake*Math.cos(t*164));c.scale(scale,scale);
 const tx=a?.slot?209:66,ty=a?.slot?0:38;
 const dist=alt&&i===3?142:tx+173-[78,93,82,56][i];
 const prep=clamp(t/pre,0,1),push=hit?1-ret:Math.pow(prep,3);
 let px=-173+dist*push-(!hit?[14,7,29,4][i]*Math.sin(prep*Math.PI):0),py=38+(ty-38)*push;
 const ally=school===3;
 if(ally){ellipse(-250,61,34,8,'#17151288');stance(12,-250,61,.8);word('同伴',-250,81,16)}
 for(let j=1;j>=0;j--){
 if(j&&i!==1)continue;
 let rush=react?Math.sin(react/.58*Math.PI):0;let xx=j?209:66-rush*(school===3?105:175),yy=j?0:38;
 let force=a?.slot===j&&a.damage?shrug:0;
 ellipse(xx,yy,41,9,'#18120e88');
 let ex=xx+force*[9,35,26,12][i],ey=yy-(force&&i===0?Math.sin((.35+u*.65)*Math.PI)*37:0);
 c.save();c.translate(ex,ey);c.rotate(force*[.22,.08,.34,.13][i]);
 master(!health[j]?6:force?(i===0&&!alt?5:4):rush>.15?3:enemyTime>0?2:0,0,0,1.08);c.restore();
 let barY=j?-110:-96;
 if(!j&&i===0)barY=-120;
 box((j?209:66)-51,barY,102,8,'#261919','#e3c490',3);c.fillStyle='#cc593b';c.fillRect((j?209:66)-49,barY+2,98*health[j]/(j?100:160),4);
 word((j?'后位':i===2&&enemyTime>0?'蓄力 '+enemyTime.toFixed(1):'前位')+'  '+health[j],j?209:66,barY-15,16,'#fff4da','center',3)
  }
 ellipse(px,py,35,8,'#221b1488');
 let col=!a?0:!hit?1:u<.78?2:3;
 if(alt&&i===3)col=3;
 if(i===1&&a&&!state.reduced&&push>.2&&ret===0){c.globalAlpha=.24;stance(6,px-46,py);c.globalAlpha=1}
 if(react>0&&i===2){c.save();c.translate(px-23*Math.sin(react*5),py);stance(11,0,0);c.restore()}
 else stance(react>0&&i===3?15:i*4+col,px,py,1.08);
 if(react>.12&&i===3){edge(px+27,py-92,px+96,py-60,px+30,py-11,5,'#ffdd97');word('挡',px,py-112,24,'#ffd996','center',4)}
 if(hit){
 let dx=alt&&i===3?px+26:tx,dy=ty-48;
 c.save();c.globalAlpha=Math.max(0,1-u);
 if(!state.reduced){
 const color=b[7],r=1+u;
 if(i===0){arc(dx-64,dy+42,dx+38,dy-12,dx-10,dy-88,22,color);edge(dx-44,dy+18,dx+15,dy-12,dx+7,dy-62,3,'white')}
 if(i===1){arc(dx-208,dy-12,dx-65,dy+37,dx+63,dy+4,23,color);edge(dx-132,dy+4,dx-8,dy+32,dx+68,dy,2,'white')}
 if(i===2){arc(dx-112,dy-116,dx+20,dy-96,dx+20,dy+52,37,color);edge(dx-88,dy-102,dx-5,dy-65,dx+20,dy+54,5,'#fffad7');ellipse(dx+12,ty,62*r,6,'#ffbc6fb0')}
 if(i===3){c.strokeStyle=color;c.lineWidth=5;c.beginPath();c.arc(alt?px:dx,dy,18+42*u,0,tau);c.stroke()}
 for(let z=0;z<12;z++){let v=z*2.4,len=(14+z*3)*r,xx=Math.cos(v),yy=Math.sin(v);edge(dx+xx*len*.5,dy+yy*len*.5,dx+xx*len*.8,dy+yy*len*.8,dx+xx*len,dy+yy*len,2,color)}
 }
 c.restore();word(a.damage?'−'+a.damage:'护',dx+105,dy-96-27*u,i===2?31:26,b[7],'center',4);
 if(i===3&&u>.48){edge(px+29,py-105,px+79,py-60,px+29,py-10,5,'#9debd7');word(alt?'护':'挡',px,py-114,23,'#b5ffe7','center',3)}
 }
 c.restore();
 btn('离开',W-84,10,72,()=>{practice=false;act=null;near='bridge'});
 btn(slow?'慢放中':'慢放',12,10,74,()=>slow=!slow,slow);
 word(b[0],W/2,31,24,'#ffe6ad','center',4);
 word(timer>0?"印记已得 · "+result:result||(H>460?b[8]:instruction[i]),W/2,H-127,18,'#fff6dc','center',4);
 if(H>460)word(instruction[i],W/2,60,16,'#ffe3ae','center',3);
 let bw=Math.min(174,(W-36)/2);
 btn(b[1],W/2-bw-5,H-105,bw,()=>strike(false),true);
 btn(i===0&&chain>clock?'接 · 回栏':b[9],W/2+5,H-105,bw,()=>strike(true),chain>clock);
 let gap=Math.min(148,(W-12)/4);
 books.forEach((v,j)=>btn(v[0],W/2+gap*(j-2)+2,H-53,gap-4,()=>{if(!act){school=j;training()}},i===j));
 if((state.wins&(1<<i))&&H>460)word('印',W/2+73,31,18,'#ffe49a','center',4);if(a&&a.t>=end){act=null;if(pending){pending=false;strike(true)}}
}


function ask(name,text,opts){dialog={name,text,opts};down=null}
function closePanel(){dialog=null}
function seek(id){
 dialog=null;go(objects[id].slice(0,2),id)
}
function use(id){
 if(!id||step||path.length)return;
 if(extension&&id==='north'){changeLane(true);return}
 if(lane){extension.act(id,{ask,seek,closePanel,training,back:()=>changeLane(false)});return}
 if(id==='herb'){
 ask('药商','白芷要晾，陈皮要藏。若是找卖橘子的姑娘，往摊前走几步就到了。',[['找小禾',()=>seek('kid')],['告辞',closePanel]])
 }else if(id==='inn'){
 state.talk=true;save();
 ask('掌柜',state.night?'马队进城啦。小禾歇了，门口是提灯的徐师傅。要问归期，等天亮再去。':state.basket===1?'小禾给你的橘子？剥一瓣尝尝。西桥那位师傅，最爱拿根短棍教人。':'茶壶替我压了半天的图。你一来，它也该歇歇了。客官，往哪儿去？',[
 ['问前街',()=>ask('掌柜',state.night?'循着镖门那盏灯过去，有人值夜。':'往东瞧，红门下有个卖橘子的小姑娘。她爹赶着马队，几时回来她最清楚。',[['去镖门',()=>seek('kid')],['再逛逛',closePanel]])],
 [state.night?'歇到白天':'歇到黄昏',()=>{state.night=!state.night;save();closePanel();toast(state.night?'酉时 · 华灯初上':'辰时 · 南街开市')}],['告辞',closePanel]])
 }else if(id==='kid'||id==='basket'||id==='east'){
 if(state.night){ask('提灯人','收摊喽。小禾跟着马队回了家。明早再来，桥边倒是还有人练武。',[['去桥边',()=>seek('bridge')],['告辞',closePanel]]);return}
 if(state.basket){ask('小禾',state.basket===1?'你接住的那颗最甜，给你！爹说等马队傍晚回来，我就能收摊了。':'橘子捡齐啦！爹的马队傍晚回来。你要等他，去西桥看人练招吧。',[['去西桥',()=>seek('bridge')],['回南街',closePanel]]);return}
 if(id==='east'){ask('镖门','门口传来一声惊呼，一颗橘子滴溜溜地滚下台阶。',[['走近看看',()=>seek('kid')],['离开',closePanel]]);return}
 ask('小禾','哎！我的橘子！快，帮我扶住筐——',[['扶稳竹筐',()=>{closePanel();phase={type:'pick',t:0}}],['往旁让路',()=>{state.basket=2;save();use('kid')}]])
 }else if(id==='bridge'){
 ask('徐把式',state.wins===15?'四路手法都得了印。记住，棍要挑准，剑要走远，刀要断势，拳要护人。再走一趟？':'来，借你一根短棍。看我的腕子，挑起来，再顺势扣下去。刀剑拳脚也都能试。',[['过两招',training],['暂且告辞',closePanel]])
 }else if(id==='south'){
 ask('建宁道','界石上写着「往建宁」。徒步两时辰，路费零文。此次只开放福州南街，行程不会扣费。',[['折回南街',()=>{closePanel();go([0,0])}]])
 }else if(id==='north'||id==='lotus'){
 state.found=true;save();ask(id==='north'?'巷尾题字':'临水石刻','「脚下三寸留余地，手里一招莫使尽。」落款的竹印，和西桥徐把式腰间的一模一样。',[['去找徐把式',()=>seek('bridge')],['记下',closePanel]])
 }
}
function journal(){
 if(lane){extension.act('book',{ask,seek,closePanel});return}
 ask('行旅手记','南街问路 '+(state.talk?'✓':'○')+'　镖门归期 '+(state.basket?'✓':'○')+'　石刻 '+(state.found?'✓':'○')+'　试招 '+state.seal.toString(2).replace(/0/g,'').length+'/4　印记 '+state.wins.toString(2).replace(/0/g,'').length+'/4',[
 ['回到街心',()=>{closePanel();go([0,0])}],[state.reduced?'恢复特效':'减少动效',()=>{state.reduced=!state.reduced;save();closePanel()}],['重新游历',()=>ask('重游南街','将清除这份南街本地进度。',[['保留',closePanel],['重新开始',()=>{try{localStorage.removeItem(db);if(extension)localStorage.removeItem('fz.saddle')}catch{}location.reload()}]])]])
}
function hud(){
 const px=14,small=W<600;
 const goal=lane?extension.hint():extension?'前往镖局':state.night&&!state.basket?'回店歇息':!state.talk?'寻访掌柜':!state.basket?'探听归期':state.wins!==15?'西桥试招':!state.found?'寻访石刻':'南街重游';
 if(!dialog){
  const w=small?156:205;
  plate(px,14,w,49);icon(0,px+26,38,small?33:42);
  word(lane?'镖局前街':'福州南街',px+w*.56,39,small?17:22,'#f7dfac');
  word(state.night?'酉':'辰',px+w-22,39,15,'#f4a561');
  c.drawImage(ui,23,803,1498,202,px,66,w-10,47);
  word('◇  '+goal,px+(w-10)/2,89,small?15:18,'#533621');
  buttons.push({x:px,y:66,w:w-10,h:47,s:goal,fn:()=>seek(lane?extension.target():extension?'north':!state.talk||state.night&&!state.basket?'inn':!state.basket?'kid':state.wins!==15?'bridge':!state.found?'north':'inn')});
  for(const [i,label,fn] of [[1,'手记',journal],[2,'试招',()=>near==='bridge'?use('bridge'):seek('bridge')]]){
   const x=W-43-(i-1)*69;
   c.save();c.shadowColor='#291811';c.shadowBlur=8;icon(i,x,39,43);c.restore();
   word(label,x,76,16,'#fff5d2','center',4);
   buttons.push({x:x-31,y:12,w:62,h:78,s:label,fn});
  }
  if(lane&&follow&&near!=='back')btn('回南街',W-110,H-64,98,()=>seek('back'));if(!follow)btn('归位',W-86,H-64,72,()=>follow=true);
  if(near&&!phase&&follow)btn(lane?objects[near][2]:extension&&near==='north'?'穿过北巷':({inn:'与掌柜交谈',kid:'与小禾交谈',basket:'查看竹筐',bridge:'向徐把式请教',herb:'询问药商'})[near]||objects[near][2],W/2-95,H-75,190,()=>use(near),true,49);
  else if(clock<cueEnd){plate(W/2-122,H-66,244,45);word(cue,W/2,H-44,16)}
  return;
 }
 const w=Math.min(820,W-10),x=(W-w)/2,indent=Math.round(w*.088);
 const size=small?15:18,cols=Math.floor((w-2*indent)/size);
 const lines=Array.from(dialog.text.matchAll(new RegExp('.{1,'+cols+'}','gu')),m=>m[0]);
 const h=169+(lines.length-1)*23,y=H-h-4;
 c.drawImage(ui,25,8,1484,294,x,y,w,h);
 word(dialog.name,x+indent,y+44,small?18:22,'#873d25','left');
 lines.forEach((v,i)=>word(v,x+indent,y+76+i*23,size,'#382719','left'));
 const bw=(w-2*indent)/dialog.opts.length;
 dialog.opts.forEach(([s,fn],i)=>btn(s,x+indent+i*bw+2,H-70,bw-4,fn,i===0,40));
 word('×',x+w-indent,y+43,25,'#6b4b33');
 buttons.push({x:x+w-indent-22,y:y+21,w:44,h:44,s:'×',fn:closePanel});
}

function frame(delta){
 if(disposed||document.hidden)return;
 let dt=Math.min(delta,.06);clock+=dt;buttons=[];
 if(!practice&&!dialog)tickMove(dt);
 if(phase&&(phase.t+=dt)>.6){phase=null;state.basket=1;save();use('kid')}
 c.setTransform(D,0,0,D,0,0);if(practice)combat(dt);else{world();hud()}
}
function hit(x,y){return buttons.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)}
function point(x,y){
 let u=(x-W/2)/S+camX,v=(y-H/2)/S+camY;
 const pick=id=>near===id?use(id):seek(id);
 if(lane){
   const id=extension.hit(u,v);if(id){pick(id);return}
 }else{
 if(u>435&&u<730&&v>185&&v<475){pick('inn');return}
 if(u>1285&&u<1540&&v>230&&v<460){pick('herb');return}
 if(!state.night&&u>1244&&u<1289&&v>490&&v<544){ask('药摊前','你要查看什么？',[['小禾',()=>seek('kid')],['竹筐',()=>seek('basket')]]);return}
 }
 for(const [id,[,,name,xx,yy]] of Object.entries(objects)){
  if(Math.abs(u-xx)<Math.max(40,23/S)&&Math.abs(v-yy)<74){pick(id);return}
 }
 let dest=extension?[Math.round((u-820)/40+(v-620)/20),Math.round((v-620)/20-(u-820)/40)]:[Math.round((u-820)/20),Math.round((v-620)/20)];
 if(grid.has(k(...dest)))go(dest);else toast('此处无法通行',1);
}

screen.onpointerdown=e=>{
 if(!e.isPrimary||phase||e.button!==0){down=null;return}
 screen.setPointerCapture(e.pointerId);down={pointer:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now(),button:hit(e.clientX,e.clientY),cx:camX,cy:camY}
};
screen.onpointermove=e=>{
 if(!down||down.pointer!==e.pointerId)return;
 let dx=e.clientX-down.x,dy=e.clientY-down.y;
 if(Math.hypot(dx,dy)>10)down.drag=true;
 if(down.drag&&!dialog&&!practice&&!down.button){follow=false;panX=down.cx-dx/S;panY=down.cy-dy/S}
};
screen.onpointerup=e=>{
 if(!down||down.pointer!==e.pointerId)return;let v=down;down=null;if(!v||v.drag||phase||Math.hypot(v.x-e.clientX,v.y-e.clientY)>10)return;
 const b=hit(e.clientX,e.clientY);
 if(v.button||b){if(b&&v.button?.s===b.s)b.fn();return}
 if(dialog||practice)return;
 if(performance.now()-v.at>350){toast('轻点前往 · 拖动查看街道');return}
 point(e.clientX,e.clientY)
};
screen.onlostpointercapture=screen.onpointercancel=()=>down=null;
screen.oncontextmenu=e=>e.preventDefault();
listen(document,'visibilitychange',()=>down=null);
listen(window,'keydown',e=>{
 if(document.hidden||phase||e.repeat)return;if(e.key==='Escape'){if(practice){act=null;practice=false}else if(dialog)closePanel();else{path=[];intent='';follow=true}return}
 if(dialog||phase)return;
 if(practice){if(e.code==='Space')strike(false);if(e.key==='e')strike(true);return}
 if(e.key==='Enter'||e.key==='e')use(near);
 let dir=['ArrowDown','ArrowLeft','ArrowUp','ArrowRight','s','a','w','d'].indexOf(e.key);if(dir<0||path.length)return;
 let [x,y]=step?step.to:state.pos,[dx,dy]=dirs[dir%4];go([x+dx,y+dy])
});

 document.body.appendChild(screen);
 cleanups.push(()=>{if(cc.isValid(street))street.destroy()});
 arrive();frame(0);
 return {frame,dispose};
 }catch(error){dispose();throw error}
}
