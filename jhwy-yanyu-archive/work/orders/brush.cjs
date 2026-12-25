'use strict';
// 只共享画笔与通行检查，每张图独立编排。
module.exports=function brush(m,v,start){
 const W=m.width=v.width,H=m.height=v.height,N=W*H;
 m.sets=m.sets.filter(t=>t.first<800);
 for(const l of m.layers)if(l.kind==='tiles'){l.width=W;l.height=H;l.data=Array(N).fill(0)}else l.objects=[];
 function sheet(first,name,w=128,h=128,iw=512,ih=iw){
  m.sets.push({first,name,w,h,iw,ih,image:'../orders/'+name+'.png',tiles:{}})
 }
 sheet(1600,'map_wall01');
  const at=(x,y)=>{if(x<0||y<0||x>=W||y>=H)throw Error([x,y]);return y*W+x};
 const flip=g=>g+2147483648;
 const layer=name=>m.layers.find(a=>a.name===name).data;
 const ground=layer('land1'),soil=layer('land2'),road=layer('road'),head=layer('head'),move=layer('move');
 const add=name=>{const data=Array(N).fill(0);m.layers.splice(m.layers.findIndex(a=>a.name==='head'),0,{name,kind:'tiles',visible:true,data,width:W,height:H});return data};
 const rock=add('cliff'),rim=add('crown'),detail=add('detail');
 const anchors=new Set([...v.npcs,...v.exits].map(o=>at(o.x,o.y)));
 for(let i=0;i<N;i++){let x=i%W,y=Math.floor(i/W);move[i]=+(x>0&&x<W-1&&y>0&&y<H-1)}
 ground.fill(160);
 const path=new Set();
 function walk(points,fn){
  let [x,y]=points[0];fn(x,y);
  for(const [u,w]of points.slice(1)){
   if(u!==x&&w!==y)throw Error('斜切 '+[x,y,u,w]);
   while(x!==u||y!==w){x+=Math.sign(u-x);y+=Math.sign(w-y);fn(x,y)}
  }
 }
 function trail(points,style=0){
  let n=0;walk(points,(x,y)=>{const i=at(x,y);path.add(i);soil[i]=style===1?162:169;
  road[i]=style===1?[449,449,450,449,451][n%5]:[321,324,326,323,322,325,327,324,328][n%9];n++})
 }
 function block(i){if(!anchors.has(i)&&!path.has(i))move[i]=0}
 function place(x,y,g){const i=at(x,y);head[i]=g;block(i)}
 function group(rows){for(const p of rows)place(...p)}
 function beds(x,y,w,h,g){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){soil[at(i,j)]=g}}
 // 明确画出每一折崖线。纵向为朝右的崖面，横向镜像，转角单独收口。
 function ledge(points,high=false){
  const line=[];walk(points,(x,y)=>line.push([x,y]));
  for(const [k,[x,y]]of line.entries()){
   const prev=line[k-1],next=line[k+1],i=at(x,y);
   const vertical=next?next[0]===x:prev[0]===x;
   const corner=prev&&next&&prev[0]===x&&next[1]===y;
   const inner=prev&&next&&prev[1]===y&&next[0]===x;
   let gid=high?182:174;
   if(corner)gid=high?181:173;
   else if(!vertical)gid=flip(gid);
   if(inner)rim[i]=flip(high?183:175);
   if(!k)gid=vertical?(high?183:175):flip(high?183:175);
   if(k===line.length-1&&vertical)gid=high?183:175;
   rock[i]=gid;block(i);
  }
 }
 const forest={A:193,H:213,I:214,J:215,U:216,V:217,p:220,P:218,f:219,s:197,S:198,t:199,o:202,O:204,a:211,b:205,B:206,c:194,C:195,y:210,w:192,r:165,d:189,D:190,e:191,u:200,v:201};
 function grove(x,y,rows){
  rows.forEach((row,j)=>[...row].forEach((ch,k)=>{
   if(ch===' '||ch==='.')return;
   let i=at(x+k,y+j);if(path.has(i)||anchors.has(i)||rock[i]||head[i]||ground[i]===518)return;
   if(!forest[ch])throw Error(ch);
   head[i]=forest[ch];block(i);if(!soil[i])soil[i]='dDe'.includes(ch)?161:171
  }))
 }
 function stair(x,y,g=185){const i=at(x,y);rock[i]=g;rim[i]=0;road[i]=0;move[i]=1}
 function pool(x0,y0,x1,y1){
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const i=at(x,y),a=x===x0,b=x===x1,c=y===y0,d=y===y1;
   const g=c?(a?520:b?flip(519):532):d?(a?519:b?521:533):a?flip(532):b?flip(533):518;
   ground[i]=518;soil[i]=0;head[i]=0;road[i]=0;rock[i]=0;rim[i]=0;detail[i]=g;move[i]=0
  }
 }
 function strip(points,g){walk(points,(x,y)=>place(x,y,g))}
 function square(x,y,w,h,g=449){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)road[at(i,j)]=g}
 function finish(){
  const first=at(...start),seen=new Set([first]);
  for(const i of seen)for(const k of [i-1,i+1,i-W,i+W])if(move[k])seen.add(k);
  for(let i=0;i<N;i++)if(!seen.has(i))move[i]=0;
  for(const [name,x,y] of [...v.npcs,...v.exits].map(o=>[o.name||o.target,o.x,o.y]).concat(v.trails)){
   if(!move[at(x,y)])throw Error(v.name+' 不可达 '+[name,x,y])
  }
  const blocked=[...path].filter(i=>!move[i]).map(i=>[i%W,i/W|0,head[i],rock[i]]);if(blocked.length)throw Error('断路 '+JSON.stringify(blocked));
  m.sets.sort((a,b)=>a.first-b.first);
  return m
 }
 return {W,H,at,sheet,flip,ground,soil,road,head,move,rock,rim,detail,walk,trail,place,group,beds,ledge,grove,stair,pool,strip,square,finish,path}
}
