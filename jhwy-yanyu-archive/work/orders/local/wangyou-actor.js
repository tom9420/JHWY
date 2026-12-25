(function(){'use strict';
async function create(profile,practice=false){
 const sex=profile.sex||0,look=profile.looks?.[sex]||[1,1,1,1,1,1,1,1,1,1],loaded=await LayeredCreator.load(sex);let base=loaded;
 if(profile.costume){const [text,image]=await Promise.all([fetch(profile.costume+'.atlas').then(r=>{if(!r.ok)throw Error('服装图集加载失败');return r.text();}),(async()=>{const im=new Image();im.src=profile.costume+'.png';await im.decode();return im;})()]);const atlases=[...loaded.atlases];atlases[4]=new spine.TextureAtlas(text,()=>new spine.canvas.CanvasTexture(image));const atlas={findRegion:n=>{for(const a of atlases){const r=a.findRegion(n);if(r)return r;}return null;}};base={...loaded,atlases,atlas};}
 const movement=await fetch(`assets/creator-v4/${sex?'woman':'man'}/locomotion.json`).then(r=>r.json());
 const combat=practice?await fetch(`assets/creator-v4/${sex?'woman':'man'}/practice.json`).then(r=>r.json()):{};
 const json={...base.json,animations:{...base.json.animations,...movement,...combat}};
 const data=new spine.SkeletonJson(new spine.TextureAtlasAttachmentLoader(base.atlas)).readSkeletonData(json);
 for(let i=0;i<json.slots.length;i++)for(const [name,source] of Object.entries(json.skins.default[json.slots[i].name]||{})){const a=data.defaultSkin.getAttachment(i,name);if(a){a.width=source.width;a.height=source.height;}}
 const rig=practice?WangyouCombatSkin.apply({...base,data,json,rawFeatures:profile.rawFeatures},sex,look):LayeredCreator.appearance({...base,data},sex,look),parts=rig.slots.map(s=>s.getAttachment());if(practice)await WangyouCombatSkin.weapon(data,profile.combatWeapon);
 const stateData=new spine.AnimationStateData(data);stateData.defaultMix=.10;
 const wanted=profile.combatWeapon==='fist'?'idle_empty1':profile.combatWeapon==='staff'?'idle_spear2':'idle_sword1';const state=new spine.AnimationState(stateData),idle=practice&&data.findAnimation(wanted)?wanted:'idle_0';state.setAnimation(0,idle,true);
 const canvas=document.createElement('canvas');canvas.width=practice?512:96;canvas.height=practice?512:112;const ctx=canvas.getContext('2d',{willReadFrequently:true}),renderer=new spine.canvas.SkeletonRenderer(ctx);renderer.triangleRendering=true;
 let walking=false,facing=1,time=0,clip=null;
 // Use an invariant body silhouette for occlusion, not flapping sleeves or stride frames.
 let silhouette;
 function update(dt,moving,dx,retreat=false){if(Math.abs(dx)>.001)facing=dx<0?-1:1;if(moving!==walking){walking=moving;if(moving){clip=null;if(retreat)state.setAnimation(0,'moveback_loop',true);else{state.setAnimation(0,'move_up',false);state.addAnimation(0,'move_loop',true,0);}}else{state.setAnimation(0,'move_down',false);state.addAnimation(0,idle,true,0);}}time+=moving?dt:0;if(clip){clip.remaining-=dt;if(clip.remaining<=0){if(!clip.hold)state.setAnimation(0,idle,true);clip=null;}}state.update(dt);state.apply(rig);if(practice)WangyouCombatSkin.stabilize(rig,state);
  // Animation timelines must not replace the appearance chosen in the creator.
  if(!practice)rig.slots.forEach((s,i)=>s.setAttachment(parts[i]));rig.updateWorldTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.translate(canvas.width/2,practice?400:98);ctx.scale((practice?.83:.25)*facing,practice?-.83:-.25);renderer.draw(rig);ctx.restore();
 }
 function perform(name,options){if(!data.findAnimation(name))throw new Error('Missing character animation: '+name);const track=state.setAnimation(0,name,false);if(options){track.time=options.start||0;track.timeScale=.5;if(options.hold)track.endTime=Number.MAX_VALUE;clip={remaining:options.duration,hold:!!options.hold};}else{clip=null;state.addAnimation(0,idle,true,0);}}
 update(0,false,0);silhouette=ctx.getImageData(0,0,96,112).data;let top=112,bottom=0;for(let i=3;i<silhouette.length;i+=4)if(silhouette[i]>80){const y=Math.floor(i/4/96);top=Math.min(top,y);bottom=Math.max(bottom,y);}const upperEnd=top+(bottom-top)*.55;return {get animation(){return state.getCurrent(0)?.animation?.name;},canvas,silhouette,upperEnd,update,stopMoving:()=>{walking=false;},perform,get phase(){return time;},get walking(){return walking;}};
}
window.WangyouActor={create};
})();
