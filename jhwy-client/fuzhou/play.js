function mount(host,cc,images){
const M=fuzhou(),{key,P,open,tiles,objects,byName,stops,path}=M;
const $=id=>document.getElementById(id),cv=$('street'),c=cv.getContext('2d',{alpha:false});
skin(images);
const main=new cc.Node('行旅');host.addChild(main);
for(const o of stops){o.node=new cc.Node(o.name);host.addChild(o.node);o.node.setPosition(...o.base,0)}
const memory='jhwy.fuzhou.roads.1';
let raw,life;let pos=[0,0],seen=new Set(),speed=7,paused=false;
try{const s=JSON.parse(localStorage.getItem(memory));raw=s?.life;seen=new Set(s?.seen);if(s?.pos&&open.has(key(...s.pos)))pos=s.pos}catch{}
function save(data){try{localStorage.setItem(memory,JSON.stringify({life:data||life?.s||raw,pos,seen:[...seen]}))}catch{}}
let W,H,S,D,X,Y,clock=0,phase=0,face=0,left=false,steps=[],target=null,near=null,overlay=false,drawn=[],dirty=true,tipUntil=0;
const types=new Map(tiles.map(t=>[key(t.x,t.y),t.type]));
const terrain=document.createElement('canvas'),tc=terrain.getContext('2d');
let ox=Infinity,oy=Infinity;
function fit(){
 W=cv.clientWidth;H=cv.clientHeight;S=Math.max(W/2020,H/1080,Math.min(W/1620,H/890));D=Math.min(2,devicePixelRatio,2450/W);
 cv.width=W*D;cv.height=H*D;
 terrain.width=Math.ceil(W/S)+620;terrain.height=Math.ceil(H/S)+510;ox=Infinity;dirty=true
}
fit();window.addEventListener('resize',fit);
function diamond(g,x,y){g.beginPath();g.moveTo(x,y-26);g.lineTo(x+52,y);g.lineTo(x,y+26);g.lineTo(x-52,y);g.closePath()}
function terrainAt(){
 ox=Math.floor(X-terrain.width/2);oy=Math.floor(Y-terrain.height/2);
 const g=tc,img=images[3],q=img.width/2;
 g.setTransform(1,0,0,1,-ox,-oy);
 for(let i=Math.floor(ox/480)*480;i<ox+terrain.width;i+=480)for(let j=Math.floor(oy/480)*480;j<oy+terrain.height;j+=480)g.drawImage(img,5,5,q-10,q-10,i,j,480,480);
 const local=tiles.filter(t=>Math.abs(t.base[0]-X)<terrain.width/2+110&&Math.abs(t.base[1]-Y)<terrain.height/2+65);
 for(const t of local){
  const [x,y]=t.base;
  if(t.type==='grass'){
    if(t.y<-10||t.x<-27){diamond(g,x,y);g.fillStyle='#29412624';g.fill()}
    continue
  }
  g.save();g.translate(x,y);g.transform(52,26,-52,26,0,-26);
  if(t.type==='stone'){
    let a=(t.x%4+4)%4,b=(t.y%4+4)%4;
    g.drawImage(img,q+a*q/4,b*q/4,q/4,q/4,-.034,-.034,1.068,1.068)
  }else if(t.type==='deck'){
    g.fillStyle='#49351e';g.fillRect(-.02,-.02,1.04,1.04);
    for(let i=0;i<5;i++){g.fillStyle=['#c39863','#b58551','#cc9f70'][(i+Math.abs(t.x))%3];g.fillRect(i/5,0,.186,.976)}
  }else{
    g.drawImage(img,(t.type==='water'?q:0)+8+Math.abs(t.x%5)*119,q+8+Math.abs(t.y%5)*119,118,118,-.016,-.016,1.032,1.032)
  }
  g.restore()
 }
 // Hand-drawn tufts, pebbles and irregular banks break the hard tile boundary.
 const detail=(n,x,y,w,h=w)=>{const im=images[4],q=im.width/4;g.drawImage(im,n%4*q+1,Math.floor(n/4)*q+1,q-2,q-2,x-w/2,y-h*.81,w,h)};
 for(const {x,y,base:[u,v],r,type} of local){
  if(type==='grass'){
   if(x<=-16&&x>=-25&&y>12&&y<23){
    for(let a=-1;a<=1;a++)detail(0,u+a*24,v+a*12,54+r*10,39+r*9)
   }else if(x<-14&&x>-30&&y>1&&y<9){
    for(let a=-1;a<=1;a++)detail(1,u+a*24,v+a*12,43,39+r*8)
   }else if(r<.22)detail(3,u,v,23+r*90);
   continue
  }
  if(type==='deck')continue;
  for(let j=0;j<4;j++){
   const [dx,dy]=M.dirs[j];if(types.get(key(x+dx,y+dy))!=='grass')continue;
   const [a,b]=P(dx,dy),[m,n]=P(dy,-dx);
   for(let i=-2;i<=2;i++){
    const f=Math.abs(Math.sin(1234*r+34*i+j)),px=u+a*.50+m*i*.20,py=v+b*.50+n*i*.20;
    if(type==='water'){
     detail(2,px,py+6,26+f*25,18+f*11);
     if(f<.25)detail(3,px,py,36,28);
    }else if(type==='soil'){
     g.fillStyle=f>.5?'#8b73395f':'#cfac6d9a';g.beginPath();g.ellipse(px,py,11+f*8,3+f*4,Math.atan2(n,m),0,7);g.fill();
     if(f>.73)detail(3,px,py+5,18+f*12,19);
    }else if(f>.77)detail(3,px,py,20+f*15,20)
   }
  }
 }
 g.setTransform(1,0,0,1,0,0)
}
const box=(o)=>{const w=o.w,h=o.t===0||o.t===6?w*2/3:w;return [o.base[0]-w/2,o.base[1]-h*(o.t===0?.81:o.t===2?.947:.90),w,h]};
function sprite(t,i,b,fade=1,flip=false){
 const im=images[t],n=t===0||t===6?3:4,sw=im.width/n,sh=im.height/n;
 c.save();c.globalAlpha=fade;c.translate(b[0]+(flip?b[2]:0),b[1]);if(flip)c.scale(-1,1);
 const top=t===6?[0,348,665][Math.floor(i/3)]:t===0?[0,344,672][Math.floor(i/3)]:Math.floor(i/n)*sh;
 const bottom=t===6?[345,661,1024][Math.floor(i/3)]:t===0?[342,668,1024][Math.floor(i/3)]:(Math.floor(i/n)+1)*sh;
 c.drawImage(im,(i%n)*sw+1,top+1,sw-2,bottom-top-2,0,0,b[2],b[3]);c.restore()
}
function oval(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=color;c.fill()}
const avatar={t:2,i:1,w:86,base:[0,0],self:true};
const posts=[];
for(const y of [0,18])for(const side of [-1,1])for(let x=13;x<=19;x++){
 let [u,v]=P(x,y+side*1.46);posts.push({base:[u,v],rail:x!==19?1:2})
}
function render(){
 if(Math.abs(X-ox-terrain.width/2)>265||Math.abs(Y-oy-terrain.height/2)>209)terrainAt();
 c.setTransform(S*D,0,0,S*D,(W/2-X*S)*D,(H/2-Y*S)*D);c.drawImage(terrain,ox,oy);
 const vis=([x,y])=>Math.abs(x-X)<W/2/S+255&&Math.abs(y-Y)<H/2/S+390;
 if(overlay)for(const p of M.cells){let [x,y]=P(...p);if(!vis([x,y]))continue;diamond(c,x,y);c.fillStyle='#1478566e';c.fill();c.strokeStyle='#fef3ce7d';c.lineWidth=1.2;c.stroke()}
 for(let j=0;j<steps.length;j++){const [a,b]=P(...steps[j]);if(vis([a,b])){oval(a,b,6,3.8,'#624727');oval(a,b,4.5,2.6,'#fff3bf')}}
 const room=life.roomName?.(), occupants=life.occupants?.()||[];
 // Extend a weathered run of stone under each doorstep, behind all sprites.
 for(const door of stops){
  if(door.t!==0||!vis(door.base)||Math.abs(door.x)>10||Math.abs(door.y)>10)continue;
  const [tx,ty]=P(...door.to), [ax,ay]=door.base;
  const q=images[3].width/2;
  for(let i=1;i<=4;i++){
    const px=ax+(tx-ax)*i/4+(door.name==='回春堂'?48:0), py=ay+(ty-ay)*i/4;
    c.save(); c.translate(px,py);c.transform(1,.17,-.6,1,0,0);
    c.drawImage(images[3],q+15+i*34,25+32*i,115,52,-36,-11,72,23);c.restore()
  }
 }
 const visible=objects.concat(posts).filter(o=>vis(o.base)&&(!o.name||(!occupants.includes(o.name)&&life.redirect(o.name)===o.name)));
 if(!room)visible.push(avatar);visible.sort((a,b)=>a.base[1]-b.base[1]);
 drawn=[];
 for(const o of visible){
  const [u,v]=o.base;
  if(o.rail){
   c.fillStyle='#503522';c.fillRect(u-5,v-39,10,41);c.fillStyle='#ba8854';c.fillRect(u-3,v-39,5,36);
   if(o.rail===1){for(const [a,b] of [[9,'#49321e'],[5,'#c49a64']]){c.beginPath();c.moveTo(u,v-30);c.lineTo(u+52,v-4);c.lineWidth=a;c.strokeStyle=b;c.stroke()}}
   continue
  }
  const b=box(o),fade=!o.self&&o.t!==2&&v>avatar.base[1]&&Math.abs(u-avatar.base[0])<o.w*.44+12&&b[1]<avatar.base[1]-15;
  oval(u,v,o.t===2?20:o.w*.34,o.t===2?7:o.w*.073,'#21170f33');
  if(o.self){
    c.strokeStyle='#f7df87';c.lineWidth=2;c.beginPath();c.ellipse(u,v,24,10,0,0,7);c.stroke();
    sprite(2,face+(steps.length?[0,1,2,3][Math.floor(clock*10)%4]:1),b,1,left)
  }else{
    sprite(o.art!=null?6:o.t,o.art??o.i,b,fade?.39:1,o.t===2&&o.x>0);
    if(o.name){
     drawn.push([o,b]);
     if(o.t===0&&!fade&&!overlay){
       if(o.name===room){
         const top=Math.max(Y-H/2/S+6,b[1]+b[3]*.13-31);
         c.save();c.shadowColor='#fff1be';c.shadowBlur=4;
         for(let n=0;n<3;n++)c.drawImage(images[8],645,603,295,305,u-35,top,70,70);
         c.restore()
       }else c.drawImage(images[8],671,918,215,321,u+o.w*.22,v-62,21,31)
     }
     if(overlay||target===o){oval(u,b[1]-6,8,8,'#712a18');oval(u,b[1]-6,5,5,'#ffcf68')}
    }
  }
 }
 if(life?.s.night){c.fillStyle='#10153869';c.fillRect(X-W/2/S,Y-H/2/S,W/S,H/S);
 for(const o of visible.filter(o=>o.t===4&&o.i===8)){const [x,y]=o.base;const g=c.createRadialGradient(x,y-50,0,x,y-50,98);g.addColorStop(0,'#ffb848aa');g.addColorStop(1,'#ffb84800');c.fillStyle=g;c.fillRect(x-98,y-148,196,196)}}
 const label=(room||M.zone(...pos))+' <small> '+(pos[0]+32)+' · '+(pos[1]+32)+'</small>';
 if($('place').innerHTML!==label)$('place').innerHTML=label
}
const destinations=['福州镖局','南街布庄','回春堂','春来茶楼','水碓房','竹隐寺','风鸣洞','建宁道碑','杉木场','双柳渡','芦花滩','茶寮','榕下驿','南驿道','东岭道'];
function hint(s,duration=0){$('tip').textContent=s;$('tip').hidden=!s;tipUntil=duration?clock+duration:0}
document.addEventListener('click', e=>{if(steps.length&&e.target.closest('#here,#dock,#place')&&!e.target.closest('#layer')){if(e.target.closest('#here'))e.stopPropagation();halt()}},true);
function dismiss(){life.close();$('menu').hidden=true}
function halt(){
 steps=[];phase=0;near=target=null;life.stopped();save();$('stop').hidden=true;hint('');dirty=true
}
function go(end,o=null){
 if(!open.has(key(...end))){if(!steps.length)near=null;hint('此处不通，沿路或过桥',1.3);return}
 const inside=byName.get(life.roomName()),inFlight=steps[0],frac=phase;
 dismiss();halt();target=o;
 steps=inside?[inside.exit,...path(inside.exit,end)]:path(pos,end);
 if(inFlight&&frac>0&&steps.length){
   if(steps[0].every((v,i)=>v===inFlight[i]))phase=frac;
   else {steps.unshift(pos);pos=inFlight;phase=1-frac}
 }
 if(!steps.length){near=o;if(o)life.enter(o);dirty=true;return}
 $('stop').hidden=false;if(o)hint('前往 · '+o.name+'　'+steps.length+' 格')
}
function visit(name){let o=byName.get(life.redirect(name));go(o.to,o)}
function arrived(){
 $('stop').hidden=true;save();near=target;target=null;
 hint('');if(!near)near=stops.find(o=>o.t===0&&o.to[0]===pos[0]&&o.to[1]===pos[1])||null;life.arrive(near)
}
function page(i){
 const out=$('list');out.replaceChildren();
 function item(label,fn){let b=document.createElement('button');b.textContent=label;b.onclick=fn;out.append(b)}
 if(i===4){life.tasks();return}else for(const n of i===0?destinations:stops.filter(o=>(o.t>=4?1:o.t)===[0,0,2,1][i]).map(o=>o.name))item((seen.has(n)?'✓ ':'')+n,()=>visit(n));
 for(const [j,b] of [...$('group').children].entries())b.className=j===i?'red':''
}
for(const [i,t] of ['地标','建筑','人物','物件'].entries()){const b=document.createElement('button');b.textContent=t;b.onclick=()=>page(i);$('group').append(b)}
$('book').onclick=$('place').onclick=()=>{dismiss();$('menu').hidden=false;$('count').textContent='已访 '+seen.size+' / '+stops.length+'　·　选地点步行前往';page(0)};
$('start').onclick=()=>go([0,0]);$('stop').onclick=halt;$('quit').onclick=dismiss;
$('tip').onclick=()=>{if(near)life.enter(near)};
$('layer').onclick=()=>{dirty=true;overlay=!overlay;$('layer').textContent=overlay?'收起':'边界'};
let tap;
cv.onpointerdown=e=>{
 tap=e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null
};
cv.onpointermove=e=>{if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>10)tap=null};
cv.onpointercancel=()=>{tap=null};
cv.onpointerup=e=>{
 if(!tap||tap.id!==e.pointerId||!e.isPrimary)return;
 tap=null;
 if(!$('talk').hidden||!$('menu').hidden){dismiss();return}
 const rect=cv.getBoundingClientRect(),u=(e.clientX-rect.left-W/2)/S+X,v=(e.clientY-rect.top-H/2)/S+Y;
 const gate=M.gateAt(u,v,pos);
 if(gate){go(gate);return}
 for(let j=drawn.length-1;j>=0;j--){const [o,[a,b,w,h]]=drawn[j];
 if(Math.abs(u-a-w/2)<(o.t===2?Math.max(15/S,w*.37):w*.41)&&v>b&&v<b+h*.95){if(o===near)life.enter(o);else visit(o.name);return}}
 go([Math.round(u/104+v/52),Math.round(v/52-u/104)])
};
function keyboard(e){
 if(e.key==='Escape'){if(!$('talk').hidden||!$('menu').hidden){dismiss();return}halt();return}
 if(!$('talk').hidden||!$('menu').hidden)return;
 if(e.code==='Space'){e.preventDefault();halt();return}
 if(e.key==='Enter'&&near){life.enter(near);return}
 const i=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','w','d','s','a'].indexOf(e.key);
 if(i<0||steps.length&&e.repeat)return;
 const [dx,dy]=M.dirs[i%4];go([pos[0]+dx,pos[1]+dy])
}
life=townLife({$,M,seen,save,visit,go,position:()=>pos,halt,dirty:()=>dirty=true,raw});
life.sync();life.refresh();
window.addEventListener('keydown',keyboard);
function frame(dt){
 if(document.hidden)return;
 clock+=dt;
 if(tipUntil&&clock>tipUntil)hint('');
 if(!dirty&&!steps.length)return;
 dirty=false;
 if(steps.length){
  phase+=Math.min(.12,dt)*speed;
  while(steps.length&&phase>=1){
   pos=steps.shift();phase--;save();if(!steps.length){phase=0;arrived()}else if(target)hint('前往 · '+target.name+'　'+steps.length+' 格')
  }
 }
 let [x,y]=P(...pos);
 if(steps.length){
  const [u,v]=P(...steps[0]);face=v<y?4:0;left=u<x;x+=(u-x)*phase;y+=(v-y)*phase
 }
 avatar.base=[x,y];main.setPosition(x,y,0);X=x;Y=y-42;render()
}
if(location.hash==='#verify')window.checkMap={life,M,visit,go,get pos(){return pos},get busy(){return !!steps.length},fast:()=>speed=55,normal:()=>speed=7};
frame(0);
return {frame,dispose(){window.removeEventListener('resize',fit);window.removeEventListener('keydown',keyboard);delete window.checkMap}}
}
