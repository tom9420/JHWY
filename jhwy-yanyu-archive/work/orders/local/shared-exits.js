/* ani_gateway: source parent scaleY=.5, additive sprite, linear rotation. */
(function(root){'use strict';
async function create(map){
 const points=(map.layers.find(l=>l.name==='ani')?.objects||[]).filter(o=>o.name==='ani_gateway').map(o=>({x:Math.floor((Number(o.x)-48)/64),y:Math.floor((Number(o.y)-48)/64)}));
 if(!points.length)return {draw(){},points};
 const image=new Image();image.src='assets/jianghu/gateway/pic_gateway.png';await image.decode();
 return {points,draw(ctx,time,project,screen,visible=()=>true){for(const p of points){if(!visible(p))continue;const q=screen(project(p.x,p.y));ctx.save();ctx.translate(q.x,q.y);ctx.scale(1,.5);ctx.rotate(time/2000*Math.PI*2);ctx.globalCompositeOperation='lighter';ctx.drawImage(image,-43,-43,86,86);ctx.restore();}}};
}
root.SharedExits={create};
})(globalThis);
