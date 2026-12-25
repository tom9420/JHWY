(function(){'use strict';
window.WangyouEnemy={async create(){
 const base='assets/wangyou/enemy/';const [text,json]=await Promise.all([fetch(base+'daofushou.atlas').then(r=>r.text()),fetch(base+'skeleton.json').then(r=>r.json())]);
 const im=new Image();im.src=base+'daofushou.png';await im.decode();const tex=new spine.canvas.CanvasTexture(im),atlas=new spine.TextureAtlas(text,()=>tex),data=new spine.SkeletonJson(new spine.TextureAtlasAttachmentLoader(atlas)).readSkeletonData(json);
 for(let i=0;i<json.slots.length;i++)for(const [name,source] of Object.entries(json.skins.default[json.slots[i].name]||{})){const a=data.defaultSkin.getAttachment(i,name);if(a){a.width=source.width;a.height=source.height;}}
 const rig=new spine.Skeleton(data),state=new spine.AnimationState(new spine.AnimationStateData(data));state.setAnimation(0,'idle',true);state.apply(rig);rig.updateWorldTransform();const off=new spine.Vector2(),size=new spine.Vector2();rig.getBounds(off,size);const scale=65/size.y,center=off.x+size.x/2;
 const canvas=document.createElement('canvas');canvas.width=96;canvas.height=112;const ctx=canvas.getContext('2d'),renderer=new spine.canvas.SkeletonRenderer(ctx);renderer.triangleRendering=true;
 let walking=false;function update(dt,moving,dx,retreat=false){if(moving!==walking){walking=moving;if(moving){state.setAnimation(0,retreat?'moveback_up':'move_up',false);state.addAnimation(0,retreat?'moveback_loop':'move_loop',true,0);}else{state.setAnimation(0,'move_down',false);state.addAnimation(0,'idle',true,0);}}state.update(dt);state.apply(rig);rig.updateWorldTransform();ctx.clearRect(0,0,96,112);ctx.save();ctx.translate(48,98);ctx.scale((dx<0?-1:1)*scale,-scale);ctx.translate(-center,-off.y);renderer.draw(rig);ctx.restore();}
 function perform(name){const n=name.startsWith('attack')?'attack':name==='idle_0'?'idle':name;if(!data.findAnimation(n))return;state.setAnimation(0,n,false);state.addAnimation(0,'idle',true,0);}
 return {canvas,update,perform};
}};
})();
