(function(root){
// Navigation follows the visible paths of village-v2.png. Isometric steps are 64x32 diamonds.
const roads=[
 {width:32,points:[[64,704],[288,608],[544,512],[880,432],[1136,304],[1312,208]]},
 {width:30,points:[[544,512],[480,464],[432,432],[400,400]]},
 {width:25,points:[[608,496],[688,400]]},
 {width:29,points:[[544,512],[608,544],[816,608],[992,672],[1088,688],[1184,704],[1264,752]]}
];
function segmentDistance(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);}
function walkable(x,y){if(!Number.isFinite(x)||!Number.isFinite(y)||x<40||x>1450||y<160||y>940)return false;return roads.some(r=>r.points.slice(1).some((b,i)=>segmentDistance(x,y,r.points[i],b)<=r.width));}
const cell=p=>{const u=Math.round(p.x/64+p.y/32),v=Math.round(p.y/32-p.x/64);return {x:(u-v)*32,y:(u+v)*16};};
function nearest(p){p=cell(p);if(walkable(p.x,p.y))return p;for(let r=1;r<=4;r++)for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){const q={x:p.x+(u-v)*32,y:p.y+(u+v)*16};if(walkable(q.x,q.y))return q;}return null;}
function findPath(start,end){
 start=nearest(start);end=nearest(end);if(!start||!end)return [];
 const key=p=>p.x+','+p.y,queue=[start],seen=new Map([[key(start),null]]);let found=null;
 for(let i=0;i<queue.length;i++){const p=queue[i];if(key(p)===key(end)){found=p;break;}
 for(const [dx,dy] of [[32,16],[-32,-16],[32,-16],[-32,16]]){const n={x:p.x+dx,y:p.y+dy};if(walkable(n.x,n.y)&&!seen.has(key(n))){seen.set(key(n),p);queue.push(n);}}}
 if(!found)return [];const path=[];while(found){path.push(found);found=seen.get(key(found));}return path.reverse();
}
function strike(a,b,type,mitigation=1){const cost=type==='skill'?24:0;if(a.hp<=0||b.hp<=0||a.mp<cost)return {ok:false,damage:0};a.mp-=cost;const damage=Math.max(1,Math.round((a.atk*(type==='skill'?2.1:1)-(b.def||0))*mitigation));b.hp=Math.max(0,b.hp-damage);return {ok:true,damage};}
function initialState(){return {version:2,name:'沈行舟',x:576,y:544,hp:260,mp:80,gold:120,quest:0,joined:false,potions:3,level:5,xp:0,sound:false};}
function claim(s){if(s.quest!==2)return false;s.gold+=300;s.xp+=150;s.quest=3;s.level=6;s.hp=300;s.mp=90;return true;}
function restore(raw){const s=initialState();if(!raw||typeof raw!=='object')return s;
 for(const k of ['quest','gold','potions','level','xp','hp','mp']){const limits={quest:[0,3],gold:[0,100000],potions:[0,99],level:[5,6],xp:[0,10000],hp:[1,300],mp:[0,90]};if(Number.isInteger(raw[k])&&raw[k]>=limits[k][0]&&raw[k]<=limits[k][1])s[k]=raw[k];}
 if(raw.version===2&&walkable(raw.x,raw.y)){s.x=raw.x;s.y=raw.y;}if(typeof raw.name==='string'&&raw.name.trim())s.name=raw.name.trim().slice(0,8);s.joined=raw.joined===true;s.sound=raw.sound===true;return s;}
const api={walkable,findPath,strike,claim,initialState,restore,nearest};
if(typeof module!=='undefined')module.exports=api;else root.Engine=api;
})(typeof window!=='undefined'?window:globalThis);
