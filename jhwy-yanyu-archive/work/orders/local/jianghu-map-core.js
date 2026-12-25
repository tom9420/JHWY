function finishBanks(c,map,origin,seen){
 const w=map.width,{land1:ground,road,head}=Object.fromEntries(map.layers.map(l=>[l.name,l.data]));
 const at=i=>[origin+(i%w-Math.floor(i/w))*64,(i%w+Math.floor(i/w))*32+32];
 c.save();c.globalCompositeOperation='source-atop';c.lineCap='round';c.lineJoin='round';
 const stroke=(path,width,color)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke(path)};
 function shade(x,y,a,b,tone){
 c.save();c.translate(x,y);c.scale(a,b);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,tone);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 const banks=[],bridges=[];
 for(const i of seen){
 const [x,y]=at(i);
 if(ground[i]!==518){
 if(head[i]===1502)shade(x,y,113,48,'#191f0cd9');
 if(head[i]>=1700||map.district.buildingOffsets[i])shade(x,y+6,72,30,'#301d0d8c');
 if(road[i]===449)bridges.push(i);
 if(road[i]>=1800){
 for(const j of [i+1,i+w])if(seen.has(j)&&road[j]>=1800&&Math.abs(i%w-j%w)<2){
 let p=new Path2D();p.moveTo(x,y);p.lineTo(...at(j));stroke(p,36,'#b69b611c');stroke(p,23,'#977d481c');
 if(road[i]===1800||road[j]===1800||(['gs','swz','hz'].includes(map.district.key)&&[i,j].some(k=>road[k]!== (j===i+1?1802:2147485450)))){
 const [u,v]=at(j);
 c.save();c.translate((x+u)/2,(y+v)/2);c.scale(1,.5);c.rotate(j===i+1?Math.PI/4:-Math.PI/4);
 c.fillStyle='#494b3d';c.fillRect(-15,-21,30,42);
 for(let t=-14;t<15;t+=10){c.fillStyle=t===-4?'#858372':'#757563';c.fillRect(t,-20,9,40);c.fillStyle='#a09c82';c.fillRect(t,-20,1,39)}
 c.restore()
 }
 }
 }
 continue
 }
 if(road[i]===449)bridges.push(i);
 for(let j=0;j<5;j++){const u=x+Math.sin(i*33+j*7)*24,v=y+j*6-13;c.fillStyle='#b4eacc25';c.fillRect(u,v,6+(i+j)%14,1)}
 const corners=[[x,y-32],[x+64,y],[x,y+32],[x-64,y]];
 for(let [k,delta] of [-w,1,w,-1].entries()){
 if(ground[i+delta]!==160||Math.abs((i+delta)%w-i%w)>1)continue;
 banks.push([corners[k],corners[(k+1)%4]])
 }
 }
 const starts=new Map(banks.map(e=>[String(e[0]),e])),ends=new Map(banks.map(e=>[String(e[1]),e]));
 const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],path=new Path2D(),pebbles=[];
 const soften=a=>{
 const left=ends.get(String(a)),right=starts.get(String(a));
 if(!left||!right)return a;
 return a.map((v,k)=>v*.58+.21*(left[0][k]+right[1][k])+Math.sin((a[0]+2*a[1])/198+k)*2)
 };
 for(const [A,B] of banks){const a=soften(A),b=soften(B);
 const l=ends.get(String(A)),u=l?mid(soften(l[0]),a):a,v=mid(a,b);
 path.moveTo(...u);path.quadraticCurveTo(...a,...v);
 if(!starts.has(String(B)))path.lineTo(...b);
 for(let j=0;j<13;j++){
 const t=j/13,f=1-t;
 const [x,y]=a.map((n,k)=>u[k]*f*f+2*f*t*n+v[k]*t*t);
 pebbles.push([x,y+3*Math.sin(x),j])
 }
 }
 for(const [n,color] of [[66,'#73976253'],[58,'#557976'],[35,'#62877d'],[17,'#4d5937'],[11,'#787342']])stroke(path,n,color);
 for(const [x,y,j] of pebbles){
 c.fillStyle=['#565536','#867755','#4d5430','#695f3e'][j%4];c.beginPath();c.ellipse(x,y,3+j%5,2+j%3,0,0,7);c.fill();
 c.fillStyle='#d5c69577';c.fillRect(x-2,y-2,4,1);
 if(j===3||j===8){let p=new Path2D();for(let d=-2;d<=2;d++){p.moveTo(x,y);p.lineTo(x+d*3,y-7-Math.cos(d+x)*4)}stroke(p,1.6,'#485c28')}
 }
 for(const i of bridges){
 const [x,y]=at(i),dir=map.district.eastSpans?.includes(i)||road[i+1]===449||road[i-1]===449?1:-1;
 c.save();c.translate(x,y);c.scale(1,.5);c.rotate(dir*Math.PI/4);
 const step=dir===1?1:w;
 if(map.district.stoneBridges?.includes(i)){
  const begin=road[i-step]===449?-46:-61,end=road[i+step]===449?46:61;
  c.fillStyle='#414544';c.fillRect(begin,-35,end-begin,70);
  for(let t=begin;t<end;t+=13){
   c.fillStyle=t%2?'#a7a589':'#93937d';c.fillRect(t,-30,Math.min(end-t,12),60);
   c.fillStyle='#bab79b';c.fillRect(t,-30,1.5,60);
  }
  for(let side of [-1,1]){
   c.fillStyle='#353934';c.fillRect(begin,side*33-5,end-begin,10);
   c.fillStyle='#bdb698';c.fillRect(begin,side*33-5,end-begin,4);
   for(let u of [begin+5,0,end-5]){
    c.fillStyle='#363830';c.fillRect(u-5,side*33-6,11,12);
    c.fillStyle='#d2cbaa';c.fillRect(u-5,side*33-6,8,8);
   }
  }
  c.restore();continue
 }
 for(const sign of [-1,1]){
 const j=i+sign*step;if(road[j]===449||!road[j])continue;
 c.save();c.scale(sign,1);
 c.fillStyle='#352a1f';c.fillRect(43,-35,34,70);
 for(let n=45;n<74;n+=8){c.fillStyle=n%3?'#806145':'#886949';c.fillRect(n,-32,7,64);c.fillStyle='#bd9f75';c.fillRect(n,-32,1,64)}
 c.restore()
 }
 c.fillStyle='#342319';c.fillRect(-46,-38,92,76);
 for(let j=-45;j<44;j+=9){c.fillStyle=j%2?'#806142':'#745438';c.fillRect(j,-33,8,66);c.fillStyle='#bc9b6a';c.fillRect(j,-33,1,66)}
 for(const s of [-1,1]){c.fillStyle='#433524';c.fillRect(-46,34*s-3,92,6);c.fillStyle='#b39869';c.fillRect(-46,34*s-3,92,2)}
 c.restore()
 }
 c.restore()
}

function paintTai(c,data,origin,images){
 const {stream,ways,bridges}=data.tai;
 const p=(x,y)=>[origin+(x-y)*64,(x+y)*32+32];
 let seed=224;const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 c.save();c.globalCompositeOperation='source-atop';
 function line(seq,w,col){c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let [x,y] of seq)c.lineTo(...p(x,y));c.stroke()}

 const rock=(x,y,size,col,edge)=>{
  c.fillStyle=col;c.strokeStyle=edge;c.lineWidth=.9;c.beginPath();
  for(let a=0;a<7;a++){let z=2*Math.PI*a/7,d=size*(.7+r()*.45);c.lineTo(x+Math.cos(z)*d,y+Math.sin(z)*d*.56)}
  c.closePath();c.fill();c.stroke();
 };
 const shade=(x,y,w,h,inner,outer=inner.slice(0,7)+'00')=>{
  c.save();c.translate(x,y);c.scale(w,h);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,inner);g.addColorStop(1,outer);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 };
 function pick(a){return a[Math.floor(r()*a.length)]}
 const banks=[[],[]];
 for(let j=0;j<=1050;j++){
  const y=j/25-.5,i=Math.floor(y),u=y-i,s=k=>stream[Math.max(0,Math.min(41,k))];
  const x=s(i)+(s(i+1)-s(i))*u*u*(3-2*u);
  for(let n of [0,1])banks[n].push([x+(2*n-1)*1.46+.025*Math.sin(j*.64+n),y]);
 }
 for(const bank of banks)line(bank,20,'#67563c');
 c.save();c.beginPath();
 for(let v of banks[0].concat([...banks[1]].reverse()))c.lineTo(...p(...v));
 c.closePath();c.clip();c.fillStyle='#426f70';c.fill();
 for(const bank of banks)for(let [w,col] of [[90,'#527c77'],[54,'#688f84'],[28,'#98aa90'],[9,'#c1c3a1']])line(bank,w,col);
 for(let j=0;j<1050;j++){
  const [u,v]=banks[0][j],[x,y]=p(u+r()*2.92,v);
  shade(x,y,58,24,pick(['#315d641b','#75948429']));
  c.fillStyle=pick(['#31525641','#c5e8d43d']);c.fillRect(x,y,r()*14+2,1);
 }
 c.restore();
 for(let n of [0,1])for(let j=0;j<1050;j++){
  const [u,v]=banks[n][j],[x,y]=p(u+(2*n-1)*r()*.22,v);
  shade(x,y,28,14,'#43573440');
  const size=2+7*r()+6*Math.sin(j*.051)**4;
  rock(x,y,size,'#615745','#3c3629');rock(x,y-size*.22,size*.84,pick(['#928261','#807b64','#aba883']),'#39382f77');
  if(r()<.13){const d=18+r()*31;c.drawImage(images.map03,((j%2)+3)*128,5*128,128,128,x-d/2,y-d*.92,d,d)}
 }
 for(let y of bridges){
   let x=stream[y];for(const side of [-1,1]){
    const [a,b]=p(x+side*2.3,y);shade(a,b,81,40,'#9c8559cb');
    for(let j=0;j<18;j++)rock(a+(r()-r())*44,b+(r()-r())*20,r()*5,'#988061','#604a3480');
   }
   c.save();c.translate(...p(x,y));c.transform(1,.177,0,1,0,0);c.shadowColor='#112421ae';c.shadowBlur=10;c.shadowOffsetY=12;c.drawImage(images.crossing,-189,-93,378,201);c.restore();
 }
 // Narrow flagstone joints at the gate crossings.
 for(const [x,y] of [[25.5,15],[26,14.5],[29.5,35],[30.5,35],[30,34.5]]){
 const [u,v]=p(x,y);c.save();c.translate(u,v);if(x%1===0)c.scale(-1,1);c.drawImage(images.lane,42,74,44,44,-22,-22,44,44);c.restore()
 }
 // The summit trail follows the shoulder, fading into scree at the lookout.
 const trail=[[29,4.3],[29.2,5.1],[29.8,5.8],[30.55,6.25],[31.6,6.78],[32.04,7.25],[32.15,8],[32,8.94]];
 for(let j=1;j<trail.length;j++){
 const a=p(...trail[j-1]),b=p(...trail[j]),n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/14);
 for(let i=0;i<n;i++){
 const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;
 shade(x,y,42,22,'#93724787');
 for(let h of [-1,1]){
 const X=x+h*10+r()*9,Y=y+h*4+r()*7,w=4+r()*8;
 rock(X,Y+2,w,'#473d31','#292b1c');rock(X,Y,w,pick(['#787368','#878172','#645e54']),'#373633')
 }
 }
 }
 escarpments(c,data,p,images);eastMarsh(c,data,p,images);c.restore()
}
function escarpments(c,data,p,images){
 const stairs=[];
 function prop(x,y,t,w=48,mirror=false,drop=0){
 const [a,b]=p(x,y);c.save();c.translate(a,b+drop);if(mirror)c.scale(-1,1);
 c.drawImage(images.map04,t%8*64,(t>>3)*64,64,64,-w/2,-w,w,w);c.restore()
 }
 const polygon=(points,col,edge)=>{c.beginPath();for(let q of points)c.lineTo(...q);c.closePath();c.fillStyle=col;c.fill();if(edge){c.lineWidth=1.2;c.strokeStyle=edge;c.stroke()}};
 // Rounded spurs, recessed gullies and a shadowed east face.
 const rim=[[26.5,10.5,46],[27.7,10.35,50],[28.6,10.9,56],[29.4,10.7,53],[30,10.26,61],[30.65,10.19,76],[31.6,10.95,102],[32.35,11.15,120],[32.9,10.74,113],[33.3,10.28,104],[34.17,10.58,122],[34.72,10.2,127],[34.97,9.52,118],[34.64,8.94,99],[34.21,8.25,99],[34.42,7.66,107],[34.93,7.21,116],[34.84,6.5,94],[34.31,5.61,89],[34.19,5.04,93],[34.72,4.42,103],[34.82,3.71,100],[34.42,2.77,98],[34.5,1.5,94]].map(([x,y,h])=>[...p(x,y),h]);
 const at=(i,t,z=0)=>{
 const [x,y,h]=rim[i], [X,Y,H]=rim[i+1],u=x+(X-x)*t;
 return [u,y+(Y-y)*t+z*(h+(H-h)*t)+Math.sin(u*.087)*3+Math.sin(u*.27)*1.8+Math.cos(u*1.4)];
 };
 c.save();c.shadowBlur=17;c.shadowColor='#0c180ed9';c.shadowOffsetY=13;
 polygon([...rim.map(([x,y])=>[x,y]),...rim.slice().reverse().map(([x,y,h])=>[x,y+h])],'#242931');c.restore();
 let offset=0;
 for(let i=0;i<rim.length-1;i++){
 const w=rim[i+1][0]-rim[i][0], [x,y,h]=rim[i];
 for(let a=0;a<w;a+=2){
 const t=a/w,[u,v]=at(i,t),height=at(i,t,1)[1]-v;
 const sx=(offset+a)%124;
 c.drawImage(images.map03,sx,431,3,69,u,v-1,3,height+3);
 const g=c.createLinearGradient(0,v,0,v+height);
 g.addColorStop(0,'#101a1daa');g.addColorStop(.23,i>10?'#18262e66':'#c3ad7929');g.addColorStop(1,'#101820cf');
 c.fillStyle=g;c.fillRect(u,v,2,height+3);
 }
 offset+=w;
 polygon([at(i,0,.05),at(i,.55,.43),at(i,1,.61),at(i,.74,.58),at(i,.29,.87),at(i,.45,.46)],'#09151a55');
 for(let a=0;a<w;a+=3){
 const [u,v]=at(i,a/w),d=4+3*Math.sin(u*.19)+3*Math.cos(u*.037);
 c.fillStyle='#1c2417';c.fillRect(u,v-5,4,d+9);c.fillStyle='#506724';c.fillRect(u,v-7,4,d+8);
 c.fillStyle='#899947';c.fillRect(u,v-2,3,1.3+Math.sin(u*.13))
 }
 }
 for(const [x,y,t,w,h] of [[29,10.63,41,102,6],[31.6,10.9,43,59,1],[33.78,10.54,40,82,5],[34.7,6.8,43,76,3],[32,10.9,44,63,117],[34.6,9.8,41,100,134],[30.6,10.3,44,55,85],[30.1,7.6,43,46,0]]){
 const [u,v]=p(x,y);c.drawImage(images.map03,t%8*128,(t>>3)*128,128,128,u-w/2,v+h-w*.91,w,w)
 }
 for(const {x,y,dx,dy,len,depth,steps} of data.tai.faces.slice(3)){
 const side=dx?1:-1,H=depth*49,orient=dx?1:-1;
 const origin=p(x+.5*dy-.5*dx,y+.5*dx-.5*dy);
 const jog=t=>{const f=Math.sin(Math.PI*t/(len*64));return f*(10*Math.sin(t*.037+x*.4)+5*Math.sin(t*.071+y)+2*Math.cos(t*.175))};
 const q=(t,z)=>[origin[0]+side*t,origin[1]+t*.5+z+jog(t)];
 const stone=side>0?['#545753','#757873','#606564','#484e4e']:['#3d4549','#525a5e','#454e52','#353e43'];
 const ridge=t=>2*Math.sin(t*.15)+1.8*Math.sin(t*.46)+.7*Math.sin(t*1.81);
 const lip=t=>q(t,ridge(t));
 for(let j=0;j<len;j++){
 const a=j*64;
 if(steps.includes(j)){
 stairs.push(()=>{
 const span=depth*64,edge=(u,d,h)=>[origin[0]+side*(a+u-d),origin[1]+(a+u+d)*.5+h];
 const pt=(u,d,z=0)=>edge(u,d,z+d*.22);
 polygon([edge(-1,0,-3),edge(65,0,-3),edge(65,0,H),edge(-1,0,H)],'#373a35');
 c.save();
 polygon([pt(64,0),pt(64,span),edge(64,0,H)],'#494b40','#272c25');
 c.clip();
 const [sx,sy]=pt(64,0);c.translate(sx,sy);c.scale(side,1);
 c.drawImage(images.map03,0,432,126,67,-span,-2,span+1,H+7);c.restore();
 for(let n=0;n<depth*7;n++){
 const d=n*64/7,e=d+64/7,l=4+Math.sin(n*7)*2,r=60+Math.cos(n*4)*2,j=18+(n*19)%31;
 polygon([pt(l,e,-5),pt(r,e,-5),pt(r,e,1),pt(l,e,1)],'#504d40','#292e25');
 polygon([pt(l,d),pt(r,d),pt(r,e,-5),pt(l,e,-5)],['#99937a','#81816c','#aaa38d','#8c8b76'][n%4],'#464638');
 polygon([pt(l,e,-5),pt(r,e,-5),pt(r-4,e,-4),pt(l+1,e,-5)],'#d1c6a1');
 polygon([pt(j,d),pt(j+2,e,-6),pt(j,e,0),pt(j-1,e,-6)],'#433e33');
 }
 for(const sign of [-1,1]){
 const u=32+sign*32;
 for(let n=0;n<depth*4;n++){
 const d=n*16;
 polygon([pt(u-5,d,-4),pt(u+5,d,-4),pt(u+5,d+16,-4),pt(u+5,d+16,2),pt(u-5,d+16,2),pt(u-5,d+16,-4)],'#787b62','#383d32');
 }
 }
 const [u,v]=pt(32,span);
 for(const [a,b,t,w] of [[-37,-8,27,44],[36,16,25,50],[51,30,6,50],[48,27,27,41],[-29,-6,5,33],[63,3,27,31]])c.drawImage(images.map04,t%8*64,(t>>3)*64,64,64,u+a*side-w/2,v+b-w,w,w);
 });continue}
 for(let n=0;n<64;n+=4){
 polygon([q(a+n,-3),q(a+n+4,-3),q(a+n+4,H+5),q(a+n,H+5)],'#232b2b','#232b2b');
 }
 const split=[[0,11,27,38,56,64],[0,6,16,40,48,64],[0,21,32,41,55,64]][(x+j)%3];
 for(let k=0;k<5;k++){
 const t=a+split[k],u=a+split[k+1],f=t+(u-t)*.45,bend=7*Math.sin(t*4),z=H*(.41+.18*Math.sin(t)),b=H+4*Math.sin(t);
 polygon([lip(t),lip(u),q(u+bend,z),q(u-1,b-3),q(t,b+3),q(t+bend,z+6)],stone[(j+k)%4],'#242d2c');
 polygon([lip(t),lip(f),q(f+bend,z-4),q(t+2,b),q(t+bend,z+5)],side>0?'#dadbb727':'#b9d6d820');
 polygon([q(u-2,8),q(u+bend,z),q(u-2,b-7),q(f+bend,z+5)],'#151b204d');
 polygon([q(t,b+1),q(f,b-6),q(u,b+1),q(f+1,b+5)],'#565643','#32352b');
 }
 for(let m=0;m<3;m++){
 const u=a+11+17*m,z=H*(.28+.17*m)+9*Math.cos(j+m);
 polygon([q(u-8,z-4),q(u+4,z-1),q(u+9,z+5),q(u+3,z+1)],'#252f3099');
 }
 for(let d=0;d<64;d+=4){
 let t=a+d,u=t+4,h=6+3*Math.sin(t*.28)+2*Math.sin(t*2);
 polygon([q(t,-8),q(u,-8),q(u,ridge(u)+h),q(t,ridge(t)+h+1)],'#29341e');
 polygon([q(t,-9),q(u,-9),q(u,ridge(u)+h-2),q(t,ridge(t)+h-2)],d%3?'#5a772c':'#657f33');
 polygon([q(t,-5),q(u,-6),lip(u),lip(t)],'#92a34888');
 }
 }
 }

 for(const draw of stairs)draw();
 // Ledges, scree, lichen, and old incense stones
 for(const [x,y,id,w] of [
 [27,9.8,25,67],[28.4,10.4,27,44],[29.6,10.45,5,45],[30.2,10.4,26,37],[32.9,10.3,27,40],[33.7,10,25,54],
 [34.35,9,6,49],[34.3,6.6,27,64],[34,4,25,51],[31.7,5,27,48],[31.9,4.8,6,30],[28,6.5,6,41],[29.1,7.8,5,30],
 [27.5,11.5,25,78],[28.1,11.5,27,41],[29.7,11.4,26,64],[29.4,11.5,5,45],[31,12.6,25,52],[32.3,12.45,27,62],
 [36.4,8.3,27,78],[36.5,7,26,50],[36.2,5.7,25,65],[36.5,10.3,16,88],[39.4,14.8,27,44],[38.6,13.9,25,68],[39.8,19.8,26,41],[39.3,17.4,6,34],[40.8,18.6,27,49],[37.1,14.7,27,58],[37.5,17.7,25,38],[35.4,11.4,16,86],
 [1.1,13.5,25,50],[3.5,13.4,5,58],[5,13.4,27,50],[6.9,13.2,6,43],[7.2,12.8,27,38],[7.35,9.7,26,37],
 [7.6,8.1,25,72],[9.5,8.2,16,90],[9.5,9.1,27,47],[9.4,12.5,26,59],[7.9,15.2,27,51],[4,15.5,25,61],
 [3.8,15.6,6,38],[1.1,15.5,27,52],[5.1,10.4,20,50],[5.1,11.6,20,50],[1.6,9.2,15,51],[5,12.6,15,44],
 [18,5.4,27,53],[20.1,5.4,6,36],[22.6,5.4,26,46],[32,22.4,25,52],[34.5,22.6,27,40],[33.8,23.7,17,55]
 ])prop(x,y,id,w);
 for(const [x,y,flip] of [[27.8,10.5,0],[30.3,10.5,1],[33.5,10.45,0],[34.5,7.5,1],[7.5,9,0],[2,13.5,1],[5,13.5,0],[21,5.5,0]])prop(x,y,30,53,flip,44);
}
function eastMarsh(c,m,p,images){
 c.save();
 const water=new Set(m.tai.marsh);
 for(const k of water){
  const [x,y]=p(k%42,k/42|0);
  c.beginPath();c.moveTo(x-65,y);c.lineTo(x,y-33);c.lineTo(x+65,y);c.lineTo(x,y+33);c.closePath();
  c.fillStyle='#497771';c.fill();
 }
 for(const k of water){
 const a=k%42,b=k/42|0,[x,y]=p(a,b);
 for(let j=0;j<6;j++){
 c.fillStyle=j%2?'#c6e2b94a':'#20494680';c.fillRect(x+Math.sin(k+j*9)*25-11,y+j*5-14,7+j*3,1);
 }
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
 if(a+dx>=42||b+dy>=42||water.has(k+dx+42*dy))continue;
 const u=x+32*(dx-dy),v=y+16*(dx+dy),sg=dx?1:-1;
 for(const [size,col] of [[22,'#73947c'],[14,'#999461'],[10,'#554631'],[6,'#655a39']]){
 c.beginPath();c.moveTo(u-32,v+16*sg);c.lineTo(u+32,v-16*sg);c.lineWidth=size;c.strokeStyle=col;c.lineCap='round';c.stroke()
 }
 for(const j of [-30,-22,-16,-11,-4,3,12,18,26,31]){
 let t=u+j,w=v-j*.5*sg+3*Math.sin(j*7+u);c.fillStyle='#565d39';c.beginPath();c.ellipse(t,w,8,4,.1,0,7);c.fill();c.fillStyle='#93875a';c.fillRect(t-3,w-3,6,2)
 }
 }
 }
 for(const [x,y,d] of [[38.7,31,55],[39.2,30.7,40],[39,33.3,64],[39.3,33.5,55],[40.4,34.4,51],[41,38,67],[39.6,38,54],[39,39,43],[40.7,40.5,45]]){
 const [u,v]=p(x,y);c.drawImage(images.map03,384,640,128,128,u-d/2,v-d*.9,d,d)
 }
 const [u,v]=p(38,32);
 c.save();c.translate(u,v);c.scale(-1,1);c.drawImage(images.map01,128,640,128,128,-77,-97,154,154);c.restore();
 for(const [x,y] of [[1.1,2.3],[1.4,2.35],[1.7,2.3],[2.25,1.15],[2.32,1.5],[2.28,1.85]]){
 const [xx,yy]=p(x,y);c.drawImage(images.map04,320,192,64,64,xx-24,yy-35,48,48)
}
 for(let [x,y,t,w] of [[1,1.7,5,56],[1.5,1.7,6,46],[2,1.2,7,55],[2,2.3,5,44],[2.3,2,6,57],[7.5,40,17,52],[6.2,39,2,52],[26.23,13.68,20,46],[7.2,4.3,5,45],[20.4,38,6,43],[33,23.35,27,44],[33.5,23.3,17,46]]){
 const [a,b]=p(x,y);c.drawImage(images.map04,t%8*64,(t>>3)*64,64,64,a-w/2,b-w,w,w)
 }
 c.restore()
}
function drawDai(c,x,y,atlas){
 c.save();c.translate(x,y-30);
 const slab=(u,v,w,h,a,b)=>{c.fillStyle=a;c.strokeStyle=b;c.lineWidth=1.6;c.fillRect(u,v,w,h);c.strokeRect(u,v,w,h)};
 for(const d of [-1,1]){
 c.save();c.translate(82*d,40*d);c.scale(1.14,1.14);c.drawImage(atlas,640,640,128,128,-64,-110,128,128);c.restore()
 }
 c.drawImage(atlas,640,640,128,128,-119,-191,238,238);
 c.save();c.transform(1,.48,0,1,0,0);
 for(let x of [-48,48]){
 slab(x-16,-8,32,13,'#797263','#29251f');slab(x-12,-18,24,12,'#998d76','#40382b');slab(x-9,-30,18,14,'#655844','#32251a');
 slab(x-7,-106,14,77,'#743e24','#301e18');slab(x-8,-39,16,5,'#b79758','#453021');
 }
 slab(-64,-113,128,11,'#865636','#241e19');slab(-41,-124,82,34,'#b48c52','#291e15');slab(-38,-121,76,28,'#293634','#6e4e2b');
 c.font='bold 22px KaiTi,serif';c.fillStyle='#f4d282';c.textAlign='center';c.fillText('岱宗坊',0,-99);
 c.restore();c.restore()
}

/* Variable-size chapter maps; village renderer remains unchanged. */
(function(root){'use strict';
function geometry(width,height=width){
if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width>160||height>160)throw Error("地图尺寸不正确");
const origin=height*64;
const project=(x,y)=>({x:origin+(x-y)*64,y:(x+y)*32+32});
function isWalkable(grid,p){return Number.isInteger(p.x)&&Number.isInteger(p.y)&&p.x>=0&&p.y>=0&&p.x<width&&p.y<height&&grid[p.y*width+p.x]>=1&&grid[p.y*width+p.x]<=5;}
function pathfind(grid,start,end){
 if(!isWalkable(grid,start)||!isWalkable(grid,end))return null;
 const valid=(x,y)=>x>=0&&y>=0&&x<width&&y<height&&grid[y*width+x]>=1&&grid[y*width+x]<=5;
 if(!valid(end.x,end.y))return null;
 const q=[start],seen=new Map([[start.y*width+start.x,null]]);
 for(let i=0;i<q.length;i++){const a=q[i],id=a.y*width+a.x;if(a.x===end.x&&a.y===end.y){let path=[],n=id;while(seen.get(n)!==null){path.push({x:n%width,y:Math.floor(n/width)});n=seen.get(n);}return path.reverse();}
 for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){let x=a.x+dx,y=a.y+dy,k=y*width+x;if(valid(x,y)&&!seen.has(k)&&grid[id]!==({"0,-1":3,"1,0":4,"0,1":5,"-1,0":2}[[dx,dy]])&&grid[k]!==({"0,-1":5,"1,0":2,"0,1":3,"-1,0":4}[[dx,dy]])){seen.set(k,id);q.push({x,y});}}}return null;
}

function objectCell(o){const half=Number(o.height||0)/2;return Math.floor((+o.y-half)/64)*width+Math.floor((+o.x-half)/64);}
function createRenderer({data,images,revealed,showObject,groundDecals=[]}){
const scene=document.createElement('canvas');scene.width=(width+height)*64+256;scene.height=(width+height)*32+256;const sc=scene.getContext('2d');let foreground=[],cacheKey=null,rebuilds=0;
const decal=document.createElement('canvas');decal.width=128;decal.height=128;const dc=decal.getContext('2d');
function decoration(g,x,y){if(!groundDecals.includes(g&0x1fffffff)){tile(sc,g,x,y);return;}dc.clearRect(0,0,128,128);tile(dc,g,64,128);dc.globalCompositeOperation='destination-in';dc.drawImage(scene,x-64,y-128,128,128,0,0,128,128);dc.globalCompositeOperation='source-over';sc.drawImage(decal,x-64,y-128);}
 function tile(ctx,g,x,y,isLayer=false){let gid=g&0x1fffffff;if(!gid)return;let t=data.sets.findLast(t=>t.first<=gid);if(t.name.startsWith('sign')||t.name==='map_light')return;let n=gid-t.first,cols=Math.floor(t.iw/t.w);ctx.save();ctx.translate(x+(isLayer?(t.w-128)/2:0),y);if(g&0x20000000){ctx.transform(0,1,1,0,0,0);}ctx.scale(g&0x80000000?-1:1,g&0x40000000?-1:1);ctx.drawImage(images[t.name],n%cols*t.w,Math.floor(n/cols)*t.h,t.w,t.h,-t.w/2,-t.h,t.w,t.h);ctx.restore();}
 function buildScene(){sc.clearRect(0,0,scene.width,scene.height);for(const l of data.layers){if(l.kind==='tiles'&&l.visible&&l.name!=='head'){l.data.map((g,i)=>({g,i})).sort((a,b)=>l.name==="head"?((a.i%width+Math.floor(a.i/width))-(b.i%width+Math.floor(b.i/width))||a.i%width-b.i%width):a.i-b.i).forEach(({g,i})=>{if(revealed.has(i))tile(sc,g,origin+(i%width-Math.floor(i/width))*64,(i%width+Math.floor(i/width))*32+64,true);});}else if(l.name==='02'){for(const o of l.objects){if(!showObject(o)||o.visible==='0'||!revealed.has(objectCell(o)))continue;decoration(+o.gid,origin+(+o.x)-(+o.y),((+o.x)+(+o.y))/2);}}}
 }
 function collectForeground(){foreground=[];for(const l of data.layers){if(l.name==='head'){l.data.forEach((g,i)=>{if(!g||!revealed.has(i))return;const t=data.sets.findLast(t=>t.first<=(g&0x1fffffff));foreground.push({g,adjust:(data.tai||data.district)?.buildingOffsets?.[i],x:origin+(i%width-Math.floor(i/width))*64,y:(i%width+Math.floor(i/width))*32+64,depth:i%width+Math.floor(i/width),layer:g<1500&&g!==118&&g!==119,t});});}else if(['item','head_patch'].includes(l.name)){for(const o of l.objects){const g=+o.gid,t=data.sets.findLast(t=>t.first<=(g&0x1fffffff));if(!showObject(o)||o.visible==='0'||t.name.startsWith('sign')||t.name==='map_light'||!revealed.has(objectCell(o)))continue;foreground.push({g,x:origin+(+o.x)-(+o.y),y:((+o.x)+(+o.y))/2,depth:(+o.x+ +o.y)/64-1,layer:false,t});}}}foreground.sort((a,b)=>a.depth-b.depth||a.x-b.x);}

function refresh(revision=''){const key=revealed.size+'|'+revision;if(key===cacheKey)return false;buildScene();if(data.tai)paintTai(sc,data,origin,images);if(data.district)finishBanks(sc,data,origin,revealed);collectForeground();cacheKey=key;rebuilds++;return true;}
function split(focus,position){const front=[],back=[];for(const o of foreground){const id=(o.g&0x1fffffff)-o.t.first;
 // Ground and cliff lips are part of the footing, not an overhead silhouette.
 const footing=o.t.name==='map03'&&id>=0&&id<32&&![9,10,11,27].includes(id);
 const entrance=o.t.name.startsWith('chapter-pic_hole')&&Math.abs(o.x-focus.x)<32&&Math.abs(o.y-focus.y-32)<20;
 if(footing||entrance){back.push(o);continue}
 const bridge=(data.tai&&[94,1706,1707].includes(o.g)&&Math.abs(o.depth-position.x-position.y)<.52&&Math.abs(o.x-focus.x)<42)||String(o.t.tiles[(o.g&0x1fffffff)-o.t.first]?.name||'').includes('桥');( !bridge&&o.depth>position.x+position.y-.15?front:back).push(o);}return {front,back};}
function drawObjects(ctx,objects,screen){for(const o of objects){const q=screen(o),span=Math.max(o.t.w,o.t.h);if(q.x+span<0||q.x-span>ctx.canvas.width||q.y<0||q.y-span>ctx.canvas.height)continue;if(data.tai&&o.g===94){drawDai(ctx,q.x,q.y,images.map01);continue}
 if(o.adjust){const [dx,dy,z]=o.adjust;ctx.save();ctx.translate(q.x+dx,q.y+dy);ctx.scale(z,z);tile(ctx,o.g,0,0,o.layer);ctx.restore()}else tile(ctx,o.g,q.x,q.y,o.layer);}}
return {scene,tile,refresh,split,drawObjects,get foreground(){return foreground;},get rebuilds(){return rebuilds;}};
}
return {project,pathfind,isWalkable,objectCell,createRenderer,width,height,origin};}
const api={geometry};if(typeof module!=='undefined')module.exports=api;else root.JianghuMapCore=api;
})(typeof window!=='undefined'?window:globalThis);
