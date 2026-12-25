const P=window.SharedGatherPuppet;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const regionMap={wangyou:'wyc',nanyang:'nyz'};
export function mountPuppetIncome({s,viewport,nodes,commit,items,toast,refresh}){
 const host=document.createElement('section');host.className='wm-live-puppets';viewport.append(host);host.innerHTML='<button data-puppet-collect-all aria-label="采集傀儡一键收取" title="采集傀儡一键收取"></button><output class="wm-puppet-result" hidden role="status"></output>';
 const out=host.querySelector('output');let inFlight=false,lastRegion=null,lastDetail=null,hideTimer;
 for(const event of ['pointerdown','pointermove','pointerup','click','wheel','keydown'])host.addEventListener(event,e=>e.stopPropagation());
 function image(id){return items[id]?.iconPath||(items[id]?.icon?'assets/wangyou/items/'+items[id].icon+'.png':/^\d+$/.test(String(id))?'assets/wangyou/items/'+id+'.png':'assets/wangyou/story/'+id+'.png');}
 function rewards(rows){return (rows||[]).map(r=>'<span><img src="'+esc(image(r.item))+'" alt=""><b>'+esc(items[r.item]?.name||r.item)+' ×'+r.quantity+'</b></span>').join('');}
 function message(r){out.hidden=false;out.innerHTML=r.ok&&r.rewards?.length?rewards(r.rewards):esc(r.ok?(P.list(s).length?'当前傀儡没有可以采集的资源':'尚未放置傀儡'):(r.message||'操作未完成。'));clearTimeout(hideTimer);hideTimer=setTimeout(()=>{out.hidden=true;},5500);}
 // Same-version map proto4: additive 5px trail, 0.7s fade, cubic Bezier at 200..250 px/s.
 const trailImage=new Image();trailImage.src='assets/jianghu/mall/common__box02.png';
 function animateCollection(result){
  const maps=[...new Set((result.results||[]).filter(r=>r.status==='collected').map(r=>r.key.split(':')[0]))];
  if(!maps.length)return;
  const run=()=>{if(!host.isConnected)return;const canvas=document.createElement('canvas');canvas.className='wm-puppet-trails';canvas.width=viewport.clientWidth;canvas.height=viewport.clientHeight;host.prepend(canvas);const ctx=canvas.getContext('2d'),rect=viewport.getBoundingClientRect(),scale=canvas.width/rect.width;
   const center=el=>{const r=el.getBoundingClientRect();return {x:(r.left+r.width/2-rect.left)*scale,y:(r.top+r.height/2-rect.top)*scale};};
   const end=center(host.querySelector('[data-puppet-collect-all]')),random=(min,max)=>Math.floor(Math.random()*(max-min+1))+min;
   const paths=maps.flatMap(map=>{const id=Object.keys(regionMap).find(k=>regionMap[k]===map),marker=id&&viewport.querySelector('[data-place="'+id+'"]');if(!marker)return [];const start=center(marker),dx=Math.abs(start.x-end.x),dy=Math.abs(start.y-end.y),rx=Math.random()<.5?random(-100,-50):random(50,100),ry=Math.random()<.5?random(-50,0):random(50,100);return [{start,end,control:{x:start.x+rx*dx/100,y:start.y-ry*dy/100},duration:Math.max(1,Math.hypot(dx,dy)/random(200,250)*1000),tail:[]}];});
   const started=performance.now();function frame(now){if(!host.isConnected){canvas.remove();return;}ctx.clearRect(0,0,canvas.width,canvas.height);ctx.globalCompositeOperation='lighter';let alive=false;for(const p of paths){const elapsed=now-started,t=Math.min(1,elapsed/p.duration),u=1-t,x=(u*u*u+3*u*u*t)*p.start.x+3*u*t*t*p.control.x+t*t*t*p.end.x,y=(u*u*u+3*u*u*t)*p.start.y+3*u*t*t*p.control.y+t*t*t*p.end.y,last=p.tail.at(-1);if(elapsed<=p.duration&&(!last||Math.hypot(x-last.x,y-last.y)>=2))p.tail.push({x,y,at:now});p.tail=p.tail.filter(v=>now-v.at<700);for(let i=1;i<p.tail.length;i++){const a=p.tail[i-1],b=p.tail[i],length=Math.hypot(b.x-a.x,b.y-a.y);ctx.save();ctx.globalAlpha=Math.max(0,1-(now-a.at)/700);ctx.translate(a.x,a.y);ctx.rotate(Math.atan2(b.y-a.y,b.x-a.x));ctx.drawImage(trailImage,0,-2.5,length,5);ctx.restore();}if(elapsed<p.duration+700)alive=true;}if(alive)requestAnimationFrame(frame);else canvas.remove();}requestAnimationFrame(frame);
  };if(trailImage.complete&&trailImage.naturalWidth)run();else trailImage.addEventListener('load',run,{once:true});
 }
 function transact(fn){if(inFlight)return;inFlight=true;const button=host.querySelector('[data-puppet-collect-all]');button.disabled=true;try{const r=commit(fn);message(r);if(r.ok){animateCollection(r);refresh?.();}if(lastDetail?.isConnected)renderRegion(lastRegion,lastDetail);return r;}finally{inFlight=false;button.disabled=false;}}
 host.querySelector('[data-puppet-collect-all]').onclick=()=>transact(()=>P.collectAll(s,nodes,{itemDefs:items}));
 function renderRegion(region,detail){lastRegion=region;lastDetail=detail;detail.querySelector('.wm-puppet-resources')?.remove();const rows=nodes.filter(n=>n.map===regionMap[region]);if(!rows.length)return;const list=document.createElement('div');list.className='wm-puppet-resources';const deployed=rows.flatMap(n=>{const a=P.preview(s,n).placement;return a?['<div class="wm-puppet-deployed">'+esc(items[a.item]?.name||P.items[a.item]?.name||a.item)+'（'+esc(n.name)+'）</div>']:[];});list.insertAdjacentHTML('beforeend',deployed.join(''));detail.append(list);}
 return {renderRegion};
}
