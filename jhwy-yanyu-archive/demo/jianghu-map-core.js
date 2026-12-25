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
 function collectForeground(){foreground=[];for(const l of data.layers){if(l.name==='head'){l.data.forEach((g,i)=>{if(!g||!revealed.has(i))return;const t=data.sets.findLast(t=>t.first<=(g&0x1fffffff));foreground.push({g,x:origin+(i%width-Math.floor(i/width))*64,y:(i%width+Math.floor(i/width))*32+64,depth:i%width+Math.floor(i/width),layer:true,t});});}else if(['item','head_patch'].includes(l.name)){for(const o of l.objects){const g=+o.gid,t=data.sets.findLast(t=>t.first<=(g&0x1fffffff));if(!showObject(o)||o.visible==='0'||t.name.startsWith('sign')||t.name==='map_light'||!revealed.has(objectCell(o)))continue;foreground.push({g,x:origin+(+o.x)-(+o.y),y:((+o.x)+(+o.y))/2,depth:(+o.x+ +o.y)/64-1,layer:false,t});}}}foreground.sort((a,b)=>a.depth-b.depth||a.x-b.x);}

function refresh(revision=''){const key=revealed.size+'|'+revision;if(key===cacheKey)return false;buildScene();collectForeground();cacheKey=key;rebuilds++;return true;}
function split(focus,position){const front=[],back=[];for(const o of foreground){const id=(o.g&0x1fffffff)-o.t.first;
 // Ground and cliff lips are part of the footing, not an overhead silhouette.
 const footing=o.t.name==='map03'&&id>=0&&id<32&&![9,10,11,27].includes(id);
 const entrance=o.t.name.startsWith('chapter-pic_hole')&&Math.abs(o.x-focus.x)<32&&Math.abs(o.y-focus.y-32)<20;
 if(footing||entrance){back.push(o);continue}
 const bridge=String(o.t.tiles[(o.g&0x1fffffff)-o.t.first]?.name||'').includes('桥');( !bridge&&o.depth>position.x+position.y-.15?front:back).push(o);}return {front,back};}
function drawObjects(ctx,objects,screen){for(const o of objects){const q=screen(o),span=Math.max(o.t.w,o.t.h);if(q.x+span<0||q.x-span>ctx.canvas.width||q.y<0||q.y-span>ctx.canvas.height)continue;tile(ctx,o.g,q.x,q.y,o.layer);}}
return {scene,tile,refresh,split,drawObjects,get foreground(){return foreground;},get rebuilds(){return rebuilds;}};
}
return {project,pathfind,isWalkable,objectCell,createRenderer,width,height,origin};}
const api={geometry};if(typeof module!=='undefined')module.exports=api;else root.JianghuMapCore=api;
})(typeof window!=='undefined'?window:globalThis);
