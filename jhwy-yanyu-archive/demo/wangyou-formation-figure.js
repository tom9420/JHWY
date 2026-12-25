// Formation-only rendering. Shared creator data and the battle renderer are not modified.
import './wangyou-formation.js';
const presets=window.WangyouFormation.companions;
const atlasCache=new Map();
async function costume(sex,num){const key=sex+':'+num;if(!atlasCache.has(key))atlasCache.set(key,(async()=>{const prefix=`assets/wangyou/formation/${sex?'woman':'man'}/clothes_${num}`;const response=await fetch(prefix+'.atlas');if(!response.ok)throw Error('服装图集无法载入');const text=await response.text(),im=new Image();im.src=prefix+'.png';await im.decode();return new spine.TextureAtlas(text,()=>new spine.canvas.CanvasTexture(im));})());return atlasCache.get(key);}
export async function create(id,profile){const p=id==='hero'?{sex:profile.sex||0,clothes:2,look:profile.looks?.[profile.sex||0]||Array(10).fill(1)}:presets[id];if(!p)throw Error('缺少伙伴骨骼配置：'+id);if(p.create)return p.create();
 const base=await LayeredCreator.load(p.sex),atlases=[...base.atlases];if(p.clothes!==2)atlases[4]=await costume(p.sex,p.clothes);
 const atlas={findRegion:n=>{for(const a of atlases){const r=a.findRegion(n);if(r)return r;}return null;}};
 const model={...base,atlases,atlas},rig=LayeredCreator.appearance(model,p.sex,p.look),parts=rig.slots.map(s=>s.getAttachment()),state=new spine.AnimationState(new spine.AnimationStateData(base.data));state.setAnimation(0,'idle_0',true);
 const canvas=document.createElement('canvas');canvas.width=192;canvas.height=224;canvas.dataset.formationRig=id;canvas.dataset.ready='true';canvas.setAttribute('aria-label',id==='hero'?'主角原骨骼站姿':id+'原骨骼站姿（暂定五官组合）');
 const ctx=canvas.getContext('2d'),renderer=new spine.canvas.SkeletonRenderer(ctx);renderer.triangleRendering=true;
 function update(dt){state.update(dt);state.apply(rig);rig.slots.forEach((s,i)=>s.setAttachment(parts[i]));rig.updateWorldTransform();ctx.clearRect(0,0,192,224);ctx.save();ctx.translate(96,205);ctx.scale(.83,-.83);renderer.draw(rig);ctx.restore();}
 update(0);return {canvas,update,rig,preset:p};
}
