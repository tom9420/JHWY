// Shared H5 scene. The Creator component owns all listeners and the update clock.
export function mount(scene,cc,[town,hero,moves,coach]){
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
let W,H,D,S,camX,camY,clock=0,buttons=[],down=null,dialog=null,near='',cue='',cueEnd=0,phase=null,step=null,path=[],intent='',panX=0,panY=0,follow=true,oldDir=0,walk=0;
function make(w,h){const t=document.createElement('canvas');t.width=w;t.height=h;return t}
function fit(){W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio,2,2400/W);screen.width=W*D;screen.height=H*D;S=Math.max(W/1691,H/930,Math.min(1.45,Math.max(.77,H/775,W/1510)));down=null}
fit();listen(window,'resize',fit);
const ground=make(1691,930),g=ground.getContext('2d');
g.drawImage(town,0,0);
// Sample a clean section of paving in the same course, feather the seam.
for(let i=0;i<12;i++){g.globalAlpha=(i+1)/12;g.drawImage(town,575+i,389+i,143-i*2,142-i*2,774+i,389+i,143-i*2,142-i*2)}
g.globalAlpha=1;
const k=(x,y)=>x+','+y,xy=(x,y)=>[845+x*66,504+y*60+(y===-2&&x!==0?24:0)],grid=new Set();
for(let x=-12;x<=12;x++)for(let y=-8;y<=6;y++)if((x>=-9&&Math.abs(y)<=1)||y===0||x===0||(y===-2&&[-6,-5,7,8,9].includes(x)))grid.add(k(x,y));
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
const db='jhwy.h5.street.v1';
try{let v=JSON.parse(localStorage.getItem(db));if(v && Array.isArray(v.pos) && v.pos.length===2 && v.pos.every(Number.isInteger) && grid.has(k(...v.pos))){
 state.pos=v.pos;
 for(const key of ['talk','night','reduced','found']) state[key]=v[key]===true;
 for(const key of ['basket','seal','wins']) if(Number.isInteger(v[key])&&v[key]>=0&&v[key]<=(key==='basket'?2:15)) state[key]=v[key];
}}catch{}
function save(){try{localStorage.setItem(db,JSON.stringify(state))}catch{}}
function toast(s,t=2){cue=s;cueEnd=clock+t}
const player=new cc.Node('行旅'),street=new cc.Node('南街');
scene.addChild(street);street.addChild(player);player.setPosition(...xy(...state.pos),0);
const objects={inn:[-5,-2,'掌柜',485,242],kid:[9,-2,'小禾',1408,281],basket:[8,-2,'竹筐',1348,315],bridge:[-10,0,'徐把式',272,300],north:[0,-8,'巷尾',850,-2],south:[0,6,'建宁道',845,850],east:[12,0,'镖门',1600,436],lotus:[-9,-1,'观荷',126,312]};
for(const [id,[x,y]]of Object.entries(objects)){const n=new cc.Node(id);street.addChild(n);n.setPosition(...xy(x,y),0)}
function go(dest,id=''){
 if(phase||dialog)return;
 const r=route(step?step.to:state.pos,dest);if(!r)return;
 cueEnd=0;near='';intent=id;path=r;follow=true;if(!step&&!r.length)arrive()
}
function arrive(){
 near=intent||({ '-12,0':'bridge','12,0':'east','0,6':'south','0,-8':'north','-5,-2':'inn','9,-2':'kid','8,-2':'basket','-10,0':'bridge','-9,-1':'lotus','0,-7':'north'}[k(...state.pos)]||'');intent='';
 if(near){oldDir=near==='bridge'?1:near==='east'?3:near==='south'?0:2}
}
function tickMove(dt){
 if(!step&&path.length){
 let to=path.shift(),[x,y]=state.pos;oldDir=dirs.findIndex(([a,b])=>a===to[0]-x&&b===to[1]-y);step={to,t:0,start:xy(x,y),end:xy(...to)}
 }
 if(!step)return;
 step.t=Math.min(1,step.t+dt*5);walk=(walk+dt*10)%4;
 player.setPosition(mix(step.start[0],step.end[0],step.t),mix(step.start[1],step.end[1],step.t),0);
 if(step.t===1){state.pos=step.to;step=null;save();if(!path.length)arrive()}
}


// Separate each painted pose at the ink contour. Keep white cloth inside the outline.
function slice(im,x,y,w,h,ink){
 let a=make(w,h),ctx=a.getContext('2d');ctx.drawImage(im,-x,-y);
 const px=ctx.getImageData(0,0,w,h),d=px.data;
 if(ink){
 let seen=new Uint8Array(w*h),q=[0];
 while(q.length){
 let i=q.pop();if(i<0||i>=seen.length||seen[i])continue;seen[i]=1;
 let j=i*4;if(d[j+3]>215&&d[j]+d[j+1]+d[j+2]<177)continue;
 d[j+3]=0;q.push(i+1,i-1,i+w,i-w)
 }
 // Eliminate separated flecks outside the main silhouette
 let best=[];seen.fill(0);
 for(let n=0;n<seen.length;n++){
 if(!d[4*n+3]||seen[n])continue;
 let comp=[],todo=[n];while(todo.length){const p=todo.pop();if(seen[p]||!d[p*4+3])continue;seen[p]=1;comp.push(p);todo.push(p-1,p+1,p+w,p-w)}
 if(comp.length>best.length)best=comp
 }
 seen.fill(0);for(const p of best)seen[p]=1;
 for(let p=0;p<seen.length;p++)if(!seen[p])d[p*4+3]=0;
 ctx.putImageData(px,0,0)
 }
 return a
}
const poses=[],stride=[];
for(let i=0;i<16;i++){
 const row=i>>2,col=i%4,xs=row===1?[0,302,614,998,1254]:[0,308,605,931,1254],ys=[0,321,614,944,1254];
 poses.push(slice(moves,xs[col],ys[row],xs[col+1]-xs[col],ys[row+1]-ys[row],true));
 stride.push(slice(hero,[23,326,628,945][col],[0,312,626,940][row],295,307,false));
}
const feet=[170,452,761,1085,151,450,756,1101,149,447,728,1060,155,443,752,1085];
function master(i,x,y,s=1){
 const row=i/3|0,col=i%3,sy=[0,403,797][row],hh=[398,388,431][row];
 c.save();c.translate(x,y);c.scale(s*.28,s*.28);
 c.drawImage(coach,col*418,sy,418,hh,-[218,195,217,239,173,198,203,190,242][i],-[373,373,373,370,370,327,410,413,413][i],418,hh);c.restore()
}
function stance(i,x,y,s=1,mirror=false){
 let col=i%4,idx=i>>2;
 let off=feet[i]-(idx===1?[0,302,614,998]:[0,308,605,931])[col];
 c.save();c.translate(x,y);c.scale((mirror?-1:1)*s*.4,s*.4);c.drawImage(poses[i],-off,-[295,271,297,281][idx]);c.restore()
}
function ellipse(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fillStyle=color;c.fill()}
function paintHero(x,y){
 let f=step?Math.floor(walk):1,i=(oldDir===3?1:oldDir)*4+f;
 ellipse(x,y,29,7,'#291c1160');c.save();c.translate(x,y);c.scale(oldDir===3?-.425:.425,.425);
 if(phase?.type==='pick'){c.scale(-1,1);c.drawImage(stride[12],-143,-263)}
 else c.drawImage(stride[i],-[143,144,151,142][f],-[267,263,262,261][i>>2]-(step?0:Math.sin(clock*3)*1.8));
 c.restore()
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
 box(x,y,w,h,on?'#99432a':'#17332ff5',on?'#ffdb92':'#d8b67b',6);
 word(s,x+w/2,y+h/2+1,Math.min(17,(w-8)/s.length),'#fff1cd');
 buttons.push({x,y,w,h,fn,s})
}

// Extend paved lane beyond the crop so that the hat and foot markers stay on screen.
function extendMap(){
 if(camY-H/S/2<0){
 c.save();c.scale(1,-1);c.drawImage(ground,0,0,1691,240,0,0,1691,240);c.restore();
 c.drawImage(ground,797,115,114,160,790,-160,114,160);
 c.drawImage(ground,9,410,210,46,733,-130,224,57);c.drawImage(ground,172,602,240,90,745,-193,215,76)
 }
 if(camY+H/S/2>930){c.save();c.translate(0,1860);c.scale(1,-1);c.drawImage(ground,0,690,1691,240,0,690,1691,240);c.restore();c.drawImage(ground,975,784,291,113,960,930,328,125);c.drawImage(ground,761,736,151,152,759,930,151,153)}
}
function gate(){
 // Cover daytime actors at closing with the adjacent empty threshold.
 c.drawImage(ground,1318,230,44,75,1317,277,44,46);
 c.drawImage(ground,1318,245,44,70,1361,277,47,46);
 c.drawImage(ground,1318,245,44,70,1408,277,34,46);
 c.drawImage(ground,1501,329,130,40,1317,323,130,40);
 ellipse(1388,353,30,6,'#33271266');master(8,1388,352,.87)
}
function world(){
 const {x,y}=player.position;
 let a=follow?x:panX,b=follow?y:panY;
 let vx=W/S,vy=H/S;
 let targetX=clamp(a,vx/2,1691-vx/2),targetY=clamp(b,vy/2-170,994-vy/2);
 camX=mix(camX??targetX,targetX,.17);camY=mix(camY??targetY,targetY,.17);
 camX=clamp(camX,vx/2,1691-vx/2);camY=clamp(camY,vy/2-170,1060-vy/2);
 c.save();c.translate(W/2,H/2);c.scale(S,S);c.translate(-camX,-camY);
 extendMap();c.drawImage(ground,0,0);if(state.night)gate();
 if(state.night){c.fillStyle='#13255777';c.fillRect(0,-200,1691,1280)}
 for(let [u,v]of [[369,235],[572,235],[1245,195],[1476,195]]){
 let r=state.night?82:42,gl=c.createRadialGradient(u,v,0,u,v,r);gl.addColorStop(0,'rgba(255,189,65,'+((state.night?.8:.32)+.08*Math.sin(clock*4+u))+')');gl.addColorStop(1,'#ffac3600');c.fillStyle=gl;c.fillRect(u-r,v-r,2*r,2*r)
 }
 for(let j=0;j<9;j++){let t=(clock*.44+j*.29)%1;c.strokeStyle='rgba(220,255,231,'+(.6*(1-t))+')';c.lineWidth=1.5;c.beginPath();c.ellipse(53+j*11,j<5?94+j*68:636+(j-5)*67,28*t,9*t,0,0,tau);c.stroke()}
 for(let j=0;j<23;j++){let u=(j*137+clock*17)%1680,v=(j*359+clock*23)%930;ellipse(u+Math.sin(clock+j)*11,v,3.5,1.6,j%2?'#ffcebab0':'#ffec9eaa')}
 for(const p of path){let [u,v]=xy(...p);ellipse(u,v,5,4,'#274039b0');ellipse(u,v,3,2,'#ffe093')}
 if(path.length||step){let [u,v]=xy(...(path.at(-1)||step.to));c.strokeStyle='#fff3af';c.lineWidth=3;c.beginPath();c.ellipse(u,v,20+Math.sin(clock*8)*2,9,0,0,tau);c.stroke()}
 if(!state.night&&!phase&&state.basket!==2)for(let i=0;i<(state.basket===1?4:1);i++)ellipse(state.basket===1?1334+i*8:1314,state.basket===1?330-i%2*4:364,5,5,'#e58227');
 if(phase?.type==='pick')ellipse(1314+Math.min(1,phase.t*2)*34,363-Math.sin(Math.min(1,phase.t*2)*1.57)*32,5,5,'#ffa328');
 if(!practice){ellipse(272,380,22,6,'#261f184d');master(7,272,380,.84);paintHero(x,y)}
 for(let id of ['inn','kid','bridge','north','south','lotus','east']){
 let [,,name,u,v]=objects[id];if(id==='kid'&&state.night)name='提灯人';
 if(id==='lotus'&&x>500||id==='east'&&x<1200||id==='north'&&y>375||id==='south'&&y<635)continue;
 if(id==='bridge'){u=272;v=300}if(id===near||state.night&&id==='basket')continue;
 let sz=clamp(17/S,15,22),w=name.length*sz+24;
 if(id==='north')v=-38;if(Math.abs((u-camX)*S)>W/2-w*S/2-2||Math.abs((v-24-camY)*S)>H/2-18)continue;box(u-w/2,v-38,w,sz+10,'#1a3029de','#e5bf7c',5);word(name,u,v-32+sz/2,sz);
 if(id==='inn'&&!state.talk||id==='kid'&&!state.basket)word('！',u+w/2,v-39+Math.sin(clock*4)*3,26,'#ffd566','center',4)
 }
 c.restore()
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
 const cover=Math.max(W/1691,H/930);
 c.drawImage(ground,W/2-845*cover,H*.46-498*cover,1691*cover,930*cover);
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
 if(react>0&&i===2){c.save();c.translate(px-23*Math.sin(react*5),py);c.drawImage(stride[15],-63,-108,125,130);c.restore()}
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
 c.restore();word(a.damage?'−'+a.damage:'护',dx+71,dy-31-27*u,i===2?39:31,b[7],'center',4);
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
 if(id==='inn'){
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
 ask('行旅手记','南街问路 '+(state.talk?'✓':'○')+'　镖门归期 '+(state.basket?'✓':'○')+'　石刻 '+(state.found?'✓':'○')+'　试招 '+state.seal.toString(2).replace(/0/g,'').length+'/4　印记 '+state.wins.toString(2).replace(/0/g,'').length+'/4',[
 ['回到街心',()=>{closePanel();go([0,0])}],[state.reduced?'恢复特效':'减少动效',()=>{state.reduced=!state.reduced;save();closePanel()}],['重新游历',()=>ask('重游南街','将清除这份南街本地进度。',[['保留',closePanel],['重新开始',()=>{try{localStorage.removeItem(db)}catch{}location.reload()}]])]])
}
function hud(){
 const compact=W<590,px=compact?10:22;
 box(px,15,compact?124:167,49,'#1b342ff0','#e4bd76');
 word('福州南街',px+50,40,20);word(state.night?'酉':'辰',px+(compact?106:134),40,17,'#f6bb73');
 btn('手记',W-px-67,16,67,journal);
 btn('试招',W-px-142,16,68,()=>near==='bridge'?use('bridge'):seek('bridge'),true);
 let goal=!state.talk?'寻访掌柜':!state.basket?'探听归期':state.wins!==15?'西桥试招':!state.found?'寻访石刻':'南街重游';
 if(!dialog){
 if(state.night&&!state.basket)goal='回店歇息';btn('◇ '+goal,px,73,130,()=>seek(!state.talk||state.night&&!state.basket?'inn':!state.basket?'kid':state.wins!==15?'bridge':!state.found?'north':'inn'));
 if(!follow)btn('归位',W-86,H-64,72,()=>follow=true);
 if(near&&!phase&&follow){
 let label=({inn:'与掌柜交谈',kid:state.night?'询问提灯人':'与小禾交谈',basket:'查看竹筐',north:'读题字',south:'查看路程',east:'查看镖门',bridge:'向徐把式请教',lotus:'查看石刻'})[near];
 btn(label,W/2-85,H-74,170,()=>use(near),true,50)
 }else if((clock<5||clock<cueEnd)&&!step&&follow){
 let msg=clock<cueEnd?cue:'点地面行走 · 点人物走近后交谈';
 box(W/2-140,H-60,280,38,'#152522d9','#ae905a');word(msg,W/2,H-40,15)
 }
 return
 }
 buttons=[];const boxw=Math.min(642,W-20),x=(W-boxw)/2;
 const cols=Math.floor((boxw-42)/18),lines=Array.from(dialog.text.matchAll(new RegExp('.{1,'+cols+'}','gu')),m=>m[0]),h=126+lines.length*26,y=H-h-12;
 c.fillStyle='#161b1822';c.fillRect(0,0,W,H);
 box(x,y,boxw,h,'#112b29f7','#f1ce8a',10);word(dialog.name,x+22,y+30,22,'#ffc979','left');
 lines.forEach((v,i)=>word(v,x+22,y+65+i*26,17,'#fff5dc','left'));
 btn('×',x+boxw-49,y+6,44,closePanel);
 const w=(boxw-26)/dialog.opts.length;
 dialog.opts.forEach(([s,fn],i)=>btn(s,x+13+i*w+3,H-71,w-6,fn,i===0))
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
 if(Math.abs(u-850)<42&&v<-13&&v>-105){pick('north');return}
 if(u>236&&u<307&&v>257&&v<387){pick('bridge');return}
 if(u>=1319&&u<=1437&&v>227&&v<367&&!state.night){
 if(Math.abs(u-1376)<7){ask('镖门前','你要查看什么？',[['小禾',()=>seek('kid')],['竹筐',()=>seek('basket')],['走到台阶',()=>{closePanel();go([8,-2])}]]);return}
 pick(u<1376&&v>297?'basket':'kid');return
 }
 for(const [id,[,,name,xx,yy]]of Object.entries(objects)){
 if(id==='lotus'&&player.position.x>500||id==='east'&&player.position.x<1200||id==='north'&&player.position.y>375||id==='south'&&player.position.y<635)continue;
 if(Math.abs(u-xx)<Math.max(34,name.length*11+10,23/S)&&v>=yy-44&&v<yy+(['inn','kid'].includes(id)?88:34)){pick(id);return}
 }
 if(u<208&&(v<448||v>514))return;
 let dest=[Math.round((u-845)/66),Math.round((v-504)/60)];if(v>363&&v<422&&[-6,-5,7,8,9].includes(dest[0]))dest[1]=-2;
 if(!step&&k(...dest)===k(...state.pos)){path=[];intent='';return}
 if(grid.has(k(...dest)))go(dest);else toast('此处无法通行',1)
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
