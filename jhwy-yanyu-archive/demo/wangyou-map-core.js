/* Shared village/cave projection, paths, cached terrain and single-pass depth rendering. */
(function(root){'use strict';
const project=(x,y)=>({x:2304+(x-y)*64,y:(x+y)*32+32});
function isWalkable(grid,p){return Number.isInteger(p.x)&&Number.isInteger(p.y)&&p.x>=0&&p.y>=0&&p.x<36&&p.y<36&&grid[p.y*36+p.x]>=1&&grid[p.y*36+p.x]<=5;}
function pathfind(grid,start,end){
 const valid=(x,y)=>x>=0&&y>=0&&x<36&&y<36&&grid[y*36+x]>=1&&grid[y*36+x]<=5;
 if(!valid(end.x,end.y))return null;
 const q=[start],seen=new Map([[start.y*36+start.x,null]]);
 for(let i=0;i<q.length;i++){const a=q[i],id=a.y*36+a.x;if(a.x===end.x&&a.y===end.y){let path=[],n=id;while(seen.get(n)!==null){path.push({x:n%36,y:Math.floor(n/36)});n=seen.get(n);}return path.reverse();}
 for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){let x=a.x+dx,y=a.y+dy,k=y*36+x;if(valid(x,y)&&!seen.has(k)&&grid[id]!==({"0,-1":3,"1,0":4,"0,1":5,"-1,0":2}[[dx,dy]])&&grid[k]!==({"0,-1":5,"1,0":2,"0,1":3,"-1,0":4}[[dx,dy]])){seen.set(k,id);q.push({x,y});}}}return null;
}

function objectCell(o){const half=Number(o.height||0)/2;return Math.floor((+o.y-half)/64)*36+Math.floor((+o.x-half)/64);}
function createRenderer({data,images,revealed,showObject,groundDecals=[]}){
const scene=document.createElement('canvas');scene.width=4700;scene.height=2500;const sc=scene.getContext('2d');let foreground=[],cacheKey=null,rebuilds=0;
const decal=document.createElement('canvas');decal.width=128;decal.height=128;const dc=decal.getContext('2d');
function decoration(g,x,y){if(!groundDecals.includes(g&0x1fffffff)){tile(sc,g,x,y);return;}dc.clearRect(0,0,128,128);tile(dc,g,64,128);dc.globalCompositeOperation='destination-in';dc.drawImage(scene,x-64,y-128,128,128,0,0,128,128);dc.globalCompositeOperation='source-over';sc.drawImage(decal,x-64,y-128);}
 function tile(ctx,g,x,y,isLayer=false){let gid=g&0x1fffffff;if(!gid)return;let t=data.sets.findLast(t=>t.first<=gid);if(t.name.startsWith('sign')||t.name==='map_light')return;let n=gid-t.first,cols=Math.floor(t.iw/t.w);ctx.save();ctx.translate(x+(isLayer?(t.w-128)/2:0),y);if(g&0x20000000){ctx.transform(0,1,1,0,0,0);}ctx.scale(g&0x80000000?-1:1,g&0x40000000?-1:1);ctx.drawImage(images[t.name],n%cols*t.w,Math.floor(n/cols)*t.h,t.w,t.h,-t.w/2,-t.h,t.w,t.h);ctx.restore();}
 function buildScene(){sc.clearRect(0,0,scene.width,scene.height);for(const l of data.layers){if(l.kind==='tiles'&&l.visible&&l.name!=='head'){l.data.map((g,i)=>({g,i})).sort((a,b)=>l.name==="head"?((a.i%36+Math.floor(a.i/36))-(b.i%36+Math.floor(b.i/36))||a.i%36-b.i%36):a.i-b.i).forEach(({g,i})=>{if(revealed.has(i))tile(sc,g,2304+(i%36-Math.floor(i/36))*64,(i%36+Math.floor(i/36))*32+64,true);});}else if(l.name==='02'){for(const o of l.objects){if(!showObject(o)||o.visible==='0'||!revealed.has(objectCell(o)))continue;decoration(+o.gid,2304+(+o.x)-(+o.y),((+o.x)+(+o.y))/2);}}}
 }
 function collectForeground(){foreground=[];for(const l of data.layers){if(l.name==='head'){l.data.forEach((g,i)=>{if(!g||!revealed.has(i))return;const t=data.sets.findLast(t=>t.first<=(g&0x1fffffff));foreground.push({g,x:2304+(i%36-Math.floor(i/36))*64,y:(i%36+Math.floor(i/36))*32+64,depth:i%36+Math.floor(i/36),layer:true,t});});}else if(['item','head_patch'].includes(l.name)){for(const o of l.objects){const g=+o.gid,t=data.sets.findLast(t=>t.first<=(g&0x1fffffff));if(!showObject(o)||o.visible==='0'||t.name.startsWith('sign')||t.name==='map_light'||!revealed.has(objectCell(o)))continue;foreground.push({g,x:2304+(+o.x)-(+o.y),y:((+o.x)+(+o.y))/2,depth:(+o.x+ +o.y)/64-1,layer:false,t});}}}foreground.sort((a,b)=>a.depth-b.depth||a.x-b.x);}

function refresh(revision=''){const key=revealed.size+'|'+revision;if(key===cacheKey)return false;buildScene();collectForeground();cacheKey=key;rebuilds++;return true;}
function split(focus,position){const front=[],back=[];for(const o of foreground){const id=(o.g&0x1fffffff)-o.t.first;
 // Ground and cliff lips are part of the footing, not an overhead silhouette.
 const footing=o.t.name==='map03'&&id>=0&&id<32&&![9,10,11,27].includes(id);
 if(footing){back.push(o);continue}
 const bridge=String(o.t.tiles[(o.g&0x1fffffff)-o.t.first]?.name||'').includes('桥');( !bridge&&o.depth>position.x+position.y-.15?front:back).push(o);}return {front,back};}
function drawObjects(ctx,objects,screen){for(const o of objects){const q=screen(o),span=Math.max(o.t.w,o.t.h);if(q.x+span<0||q.x-span>ctx.canvas.width||q.y<0||q.y-span>ctx.canvas.height)continue;tile(ctx,o.g,q.x,q.y,o.layer);}}
return {scene,tile,refresh,split,drawObjects,get foreground(){return foreground;},get rebuilds(){return rebuilds;}};
}
const api={project,pathfind,isWalkable,objectCell,createRenderer};if(typeof module!=='undefined')module.exports=api;else root.WangyouMapCore=api;
})(typeof window!=='undefined'?window:globalThis);
