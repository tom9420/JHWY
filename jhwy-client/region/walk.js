function mount(node,cc,[art,hero,folk]){
const $=s=>document.getElementById(s),canvas=$('stage'),c=canvas.getContext('2d'),W=1672,H=941;
const project=([x,y])=>[836+16*(x-y),8*(x+y)], key=p=>p.join(','),land=new Map(),adj=[[0,-1],[1,0],[0,1],[-1,0]];
const dist=(a,b)=>Math.hypot(a[0]-b[0],(a[1]-b[1])*1.45);
function cell([u,v]){return [Math.round((u-836)/32+v/16),Math.round((836-u)/32+v/16)]}
for(const road of roads){
 let [x,y]=cell(road[0]);land.set(key([x,y]),[x,y]);
 for(const end of road.slice(1)){
  let [a,b]=cell(end),dx=a-x,dy=b-y,n=Math.abs(dx)+Math.abs(dy),u=x;
  for(let i=1;i<=n;i++){
   if(Math.round(u+i*dx/n)!==x)x+=Math.sign(dx);else y+=Math.sign(dy);
   land.set(key([x,y]),[x,y]);
  }
 }
}
const tiles=[...land.values()];
function closest(p){return tiles.reduce((a,b)=>dist(project(a),p)<=dist(project(b),p)?a:b)}
function route(a,b){
 const q=[a],seen=new Map([[key(a),null]]);
 for(let i=0;i<q.length;i++){
  let t=q[i];if(key(t)===key(b)){const r=[];while(seen.get(key(t))){r.push(t);t=seen.get(key(t))}return r.reverse()}
  for(const [dx,dy] of adj){let n=[t[0]+dx,t[1]+dy],k=key(n);if(land.has(k)&&!seen.has(k)){q.push(n);seen.set(k,t)}}
 }
 throw Error('断路 '+key(b))
}
const groups=layers.map((g,i)=>g.map(([name,x,y,note],j)=>({name,x,y,note,t:closest([x,y]),type:i,id:i+'-'+j})));
const points=groups.flat(),lookup=name=>points.find(p=>p.name===name);
let pos=lookup('南街').t,actor=new cc.Node('行旅');node.addChild(actor);
function flood(sources){
 const queue=[...sources],d=new Map(sources.map(p=>[key(p),0]));
 for(let i=0;i<queue.length;i++){
 const p=queue[i];for(const [x,y] of adj){const t=[p[0]+x,p[1]+y],k=key(t);if(land.has(k)&&!d.has(k)){d.set(k,d.get(key(p))+1);queue.push(t)}}}
 return d
}
const reached=flood([pos]);
if(reached.size!==tiles.length)throw Error('断路 '+tiles.filter(t=>!reached.has(key(t))).map(project).slice(0,8));
let mode=0,zoom=1,scale,cx=W/2,cy=H/2,w,h,marks=[],path=[],dest=null,leg=0,task=0,dt=0,old=0,down=null,follow=false,dirty=true;
const legs=quests.map(([title,...ids])=>ids.map(lookup));
for(const row of legs)if(row.some(x=>!x))throw Error('任务目标缺失');
const steps=row=>row.slice(1).map((p,i)=>route(row[i].t,p.t).length);
const gaps=[...flood(points.filter(p=>p.type>0).map(p=>p.t)).values()];
const report={tiles:tiles.length,maxGap:Math.max(...gaps),counts:groups.map(g=>g.length),branches:legs.map(steps)};
window.review={report,points,tiles,quests,get pos(){return pos},get path(){return path},go,route,project};
function fit(){
 w=innerWidth;h=innerHeight-122;
 let d=Math.min(2,devicePixelRatio,2600/w);canvas.width=w*d;canvas.height=h*d;canvas.style.width=w+'px';canvas.style.height=h+'px';c.setTransform(d,0,0,d,0,0);
 scale=Math.min(w/W,h/H)*zoom;dirty=true
}
function focus(z,x=cx,y=cy){zoom=Math.min(5,Math.max(1,z));cx=x;cy=y;fit()}
function say(a,b=''){ $('msg').innerHTML=a+'<br><small>'+b+'</small>'}
function go(p){
 dest=p;path=route(pos,p.t);follow=true;dt=0;dirty=true;
 say('前往 '+p.name+'　·　'+path.length+' 格',p.note);
 if(!path.length)arrive()
}
function arrive(){
 if(!dest)return;
 say(dest.name+'　（'+key(pos)+'）',dest.note);
 if(mode===5&&dest===legs[task][leg]){
  if(++leg===legs[task].length){leg=0;$('next').textContent='重走';say('走完「'+quests[task][0]+'」',dest.note)}
  else $('next').textContent='下一站 · '+legs[task][leg].name;
 }
 dest=null;dirty=true
}
function select(i){
 mode=i;dirty=true;leg=task=0;
 document.querySelectorAll('#top button').forEach((b,j)=>b.classList.toggle('active',i===j));
 let sel=$('where');sel.innerHTML='';sel.hidden=i===6;
 $('next').hidden=i!==5;
 if(i===5){
  quests.forEach(([name],j)=>sel.add(new Option(name,j)));
  sel.onchange=()=>{task=+sel.value;leg=0;dirty=true;let row=legs[task];say(row.map(x=>x.name).join(' → '),'各段步数　'+steps(row).join(' / ')+'　·　逐站走查，剧情待制作');$('next').textContent='前往 · '+row[0].name};sel.onchange()
 }else if(i<5){
  const list=i===4?points.slice(groups[0].length):groups[i];
  sel.add(new Option('查找地点',''));list.forEach((p,j)=>sel.add(new Option(p.name,j)));
  sel.onchange=()=>{if(sel.value!=='')go(list[+sel.value])};
  say(['地名与路网','建筑门前 · '+list.length+' 处','人物站位 · '+list.length+' 人','调查物件 · '+list.length+' 件','青格可走，金点可互动，其余阻挡'][i],i===4?'共 '+tiles.length+' 格，任一通路距最近交互点最多 '+report.maxGap+' 步':'点标记走到交互格，查看位置与规划用途。滚轮缩放，拖动平移。')
 }else say('纯景走图','点击道路行走，人物脚下为当前逻辑格。')
}
const screen=([x,y])=>[(x-cx)*scale+w/2,(y-cy)*scale+h/2];
function line(row,color,width){
 c.beginPath();for(const p of row)c.lineTo(...project(p));c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.stroke()
}
function draw(){
 const [a,b]=project(pos),[u,v]=path.length?project(path[0]):[a,b],x=a+(u-a)*dt,y=b+(v-b)*dt;
 actor.setPosition(x,y,0);
 if(follow&&zoom>1){cx=x;cy=y}
 function clamp(n,max,s){return max<=s?max/2:Math.max(s/2,Math.min(n,max-s/2))}
 cx=clamp(cx,W,w/scale);cy=clamp(cy,H,h/scale);
 c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.scale(scale,scale);c.translate(-cx,-cy);c.drawImage(art,0,0,W,H);
 if(mode===4){
 c.fillStyle='#10242764';c.fillRect(0,0,W,H);
 for(const p of tiles){const [i,j]=project(p);c.beginPath();c.moveTo(i-16,j);c.lineTo(i,j-8);c.lineTo(i+16,j);c.lineTo(i,j+8);c.closePath();c.fillStyle='#48e9ceae';c.fill();c.strokeStyle='#11443e';c.lineWidth=.8;c.stroke()}
 for(const p of points.filter(p=>p.type)){c.fillStyle='#ffcf52';c.beginPath();c.arc(...project(p.t),5,0,7);c.fill()}
 }
 if(mode===5){let r=legs[task],chain=[r[0].t];for(let i=1;i<r.length;i++)chain.push(...route(r[i-1].t,r[i].t));line(chain,'#682f1c',8);line(chain,'#ffcd56',4)}
 if(path.length){line([pos,...path],'#163c36',6);line([pos,...path],'#91ffdd',3)}
 if(zoom>1.3||mode===2)groups[2].forEach(({x,y},i)=>{c.drawImage(folk,i%4*384,Math.floor(i%8/4)*512,384,512,x-11,y-28,22,30)});
 c.fillStyle='#9c321e';c.strokeStyle='#fff6b6';c.lineWidth=2;c.beginPath();c.ellipse(x,y,12,5,0,0,7);c.fill();c.stroke();
 const frame=path.length?Math.floor(dt*4)%4:3;if(v!==b)old=v<b?4:0;
 c.drawImage(hero,frame*384,old?512:0,384,512,x-18,y-42,35,47);c.restore();
 $('stat').textContent='〔 '+key(pos)+' 〕'+(path.length?'　余 '+path.length+' 格':'');
 marks=[];let list=mode===5?legs[task]:groups[mode]||[];
 let size=Math.max(12,Math.min(19,w/80));c.font='bold '+size+'px KaiTi,serif';c.textAlign='center';c.textBaseline='middle';
 list.forEach((p,j)=>{
 const [px,py]=screen([p.x,p.y]);if(px<0||py<0||px>w||py>h)return;
 const label=(mode===5?(j+1)+' · ':'')+p.name,l=c.measureText(label).width+18,m=size+11;
 const [hx,hy]=screen([x,y]);let left=Math.max(2,Math.min(w-l-2,px-l/2+(Math.abs(px-hx)<l/2+14*scale&&Math.abs(py-hy)<50*scale?l/2+24*scale:0))),top=py-m-8;
 for(let off of [-m-10,10,-2*m-14,m+14,-3*m-18,2*m+18]){
 let t=py+off;if(t<0||t+m>h||(left<hx+16*scale&&left+l>hx-16*scale&&t<hy+6*scale&&t+m>hy-42*scale)||marks.some(([a,b,r,s])=>left<a+r+3&&a<left+l+3&&t<b+s+3&&b<t+m+3))continue;top=t;break}
 c.strokeStyle='#ffe6a5';c.lineWidth=1.5;c.beginPath();c.moveTo(px,py);c.lineTo(left+l/2,top+m/2);c.stroke();c.beginPath();c.arc(px,py,3,0,7);c.fillStyle='#ffda88';c.fill();
 c.fillStyle=p===dest||p===lookup('南街')?'#923a23f5':'#183932f5';c.fillRect(left,top,l,m);c.strokeRect(left,top,l,m);c.fillStyle='#fff0c7';c.fillText(label,left+l/2,top+m/2+1);marks.push([left,top,l,m,p])
 })
}
document.querySelectorAll('#top button').forEach((el,i)=>el.onclick=()=>select(i));
$('next').onclick=()=>go(legs[task][leg]);$('plus').onclick=()=>focus(zoom*1.5,...project(pos));$('minus').onclick=()=>focus(zoom/1.5);$('home').onclick=()=>focus(1);
canvas.onwheel=e=>{e.preventDefault();follow=false;let z=Math.max(1,Math.min(5,zoom*(e.deltaY<0?1.25:.8)));focus(z,cx+(e.offsetX-w/2)/scale*(1-zoom/z),cy+(e.offsetY-h/2)/scale*(1-zoom/z))};
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);down=[e.offsetX,e.offsetY,cx,cy]};
canvas.onpointermove=e=>{if(!down)return;let [x,y,a,b]=down;if(Math.hypot(x-e.offsetX,y-e.offsetY)>6){follow=false;cx=a+(x-e.offsetX)/scale;cy=b+(y-e.offsetY)/scale;dirty=true}};
canvas.onpointercancel=()=>down=null;
canvas.onpointerup=e=>{
 if(!down)return;let x=e.offsetX,y=e.offsetY,[i,j]=down;down=null;if(Math.hypot(i-x,j-y)>6)return;
 let mark=marks.find(([a,b,l,m])=>x>=a&&y>=b&&x<=a+l&&y<=b+m);if(mark)return go(mark[4]);
 let q=[cx+(x-w/2)/scale,cy+(y-h/2)/scale],t=cell(q);
 let hit=(groups[mode]||[]).find(p=>dist(q,[p.x,p.y])<13);if(hit)return go(hit);if(!land.has(key(t)))return say('此格不可通行','请从道路、桥面或建筑门前经过。边界图层可查看全部通路。');
 go(points.find(p=>p.type&&key(p.t)===key(t))||{name:'路面',t,note:'已抵达，可继续探索。'})
};
window.addEventListener('resize',fit);fit();select(0);
return {frame(delta){if(!dirty&&!path.length)return;dirty=false;
 if(path.length){dt+=Math.min(.12,delta)*8;while(dt>=1&&path.length){pos=path.shift();dt--;if(!path.length){dt=0;arrive()}}}
 draw()},dispose(){window.removeEventListener('resize',fit)}}
}
