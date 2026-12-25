/* Same-package raster parts, placed by the original Spine 3.4 skeleton. */
(function(){'use strict';
const cache=new Map(),base='assets/creator-v4/';
async function load(sex){
 if(cache.has(sex))return cache.get(sex);
 const pending=(async()=>{
 const folder=sex?'woman':'man',prefix=base+folder+'/',names=['NST_20160621','face_'+folder,'hair_'+folder,'tezheng','clothes_2'];
 const texts=await Promise.all(names.map(n=>fetch(prefix+n+'.atlas').then(r=>r.text())));
 const pages=[...new Set(texts.flatMap(t=>t.split(/\r?\n/).filter(x=>/\.png$/.test(x))))],images={};
 await Promise.all(pages.map(p=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>{images[p]=new spine.canvas.CanvasTexture(im);resolve();};im.onerror=reject;im.src=prefix+p;})));
 const atlases=texts.map(t=>new spine.TextureAtlas(t,p=>images[p]));
 const atlas={findRegion:n=>{for(const a of atlases){const r=a.findRegion(n);if(r)return r;}return null;}};
 const json=await fetch(prefix+'skeleton.json').then(r=>r.json());
 const data=new spine.SkeletonJson(new spine.TextureAtlasAttachmentLoader(atlas)).readSkeletonData(json);
 for(let i=0;i<json.slots.length;i++)for(const [name,source] of Object.entries(json.skins.default[json.slots[i].name]||{})){
  const a=data.defaultSkin.getAttachment(i,name);if(a){a.width=source.width;a.height=source.height;}
 }
 return {data,atlas,atlases,json};})();cache.set(sex,pending);return pending;
}
function replace(slot,region){
 const old=slot.getAttachment();if(!old||!region){slot.setAttachment(null);return;}
 region.renderObject=region;
 if(old instanceof spine.MeshAttachment){
  const mesh=new spine.MeshAttachment(region.name);mesh.region=region;
  for(const k of ['bones','vertices','regionUVs','triangles','hullLength','worldVerticesLength','width','height'])mesh[k]=old[k];
  mesh.updateUVs();slot.setAttachment(mesh);return;
 }
 const a=new spine.RegionAttachment(region.name);
 for(const k of ['x','y','rotation','scaleX','scaleY'])a[k]=old[k];
 a.width=region.originalWidth;a.height=region.originalHeight;a.setRegion(region);a.updateOffset();slot.setAttachment(a);
}
function appearance(model,sex,look){
 const sk=new spine.Skeleton(model.data);model.data.findAnimation('idle_0').apply(sk,0,0,false,[]);sk.creationDiagnostics={unmatched:[]};
 const m=sex?'f':'m';
 const hairSlots=sk.slots.filter(s=>new RegExp(`^fair[123]_${m}_z_`).test(s.data.name)&&s.getAttachment()),hairChosen=new Map();
 for(const group of [1,2,3]){
  const num=model.rawFeatures?(group===1?model.rawFeatures.hairBeforeRegion:model.rawFeatures.hairParts[group-2]):group===1?look[1]:[1,2,3,4,5,6,7,9,10,11,12][look[0]-1],prefix=`fair${group}_${m}_z_${num}`;
  let regions=model.atlases[2].regions.filter(r=>r.name===prefix||r.name.startsWith(prefix+'_'));
  if(!regions.length&&num===1&&group!==3)regions=[model.atlases[0].findRegion(prefix)].filter(Boolean);
  for(const region of regions){
   if(region.originalWidth<=5||region.originalHeight<=5)continue;
   const target=hairSlots.find(s=>s.data.name.startsWith(`fair${group}_`)&&!hairChosen.has(s)&&s.getAttachment().width===region.originalWidth&&s.getAttachment().height===region.originalHeight);
   if(target)hairChosen.set(target,region);
   else if(group===3&&region.originalWidth===24&&region.originalHeight===31){
    // Static top knot shares the top-knot anchor; animated tails use their meshes.
    const knot=hairSlots.find(s=>s.data.name===`fair3_${m}_z_1_2`);if(knot&&!hairChosen.has(knot))hairChosen.set(knot,region);else sk.creationDiagnostics.unmatched.push(region.name);
   }else sk.creationDiagnostics.unmatched.push(region.name);
  }
 }
 const dress=/^zheng_(?:[zy]_)?(?:dabi|xiaobi|datui|xiaotui|xie|yao|yaofeng|yifu|yifudi|yiling|qun|tun)_/;
 const dressSlots=sk.slots.filter(s=>dress.test(s.data.name)&&s.getAttachment());
 const chosen=new Map(),used=new Set();
 for(const region of model.atlases[4].regions){
  if(!dress.test(region.name)||region.originalWidth<=5||region.originalHeight<=5)continue;
  const group=region.name.replace(/_\d.*$/,'');
  const candidates=dressSlots.filter(s=>s.data.name.replace(/_\d.*$/,'')===group&&!used.has(s));
  candidates.sort((a,b)=>{const score=s=>Math.abs(s.getAttachment().width-region.originalWidth)+Math.abs(s.getAttachment().height-region.originalHeight);return score(a)-score(b);});
  if(candidates.length){const target=candidates[0],a=target.getAttachment();if(Math.abs(a.width-region.originalWidth)+Math.abs(a.height-region.originalHeight)<1){chosen.set(target,region);used.add(target);}}
 }
 for(const slot of sk.slots){
  const n=slot.data.name,a=slot.getAttachment();if(!a)continue;
  if(/^(weapon|fuzhu|FZ|[ZY]T_|hulu|gong|dizi|piaodai)/.test(n)||/(toushi|mianju|miansha|beishi|yaoshi|pifeng)/.test(n)){slot.setAttachment(null);continue;}
  if(/^fair/.test(n)){
   replace(slot,hairChosen.get(slot));
   continue;
  }
  if(/^mustache/.test(n)){if(n.includes('_z_')&&look[3]>1)replace(slot,model.atlas.findRegion(n.replace(/_1$/,'_'+look[3])));else slot.setAttachment(null);continue;}
  let feature=n.match(/^zheng_(?:(z|y)_)?(face|bizi|yanjing|meimao|zuiba)_1$/);
  if(feature){const i={face:5,bizi:7,yanjing:6,meimao:2,zuiba:8}[feature[2]],num=look[i];
   if(num>1)replace(slot,model.atlas.findRegion(n.replace(/_1$/,num+'_1')));continue;}
  if(n==='zheng_tezheng_1'){replace(slot,look[9]>1?model.atlases[3].findRegion('zheng_tezheng_'+look[9]):null);continue;}
  if(n==='zheng_zuibad_1'){slot.setAttachment(null);continue;}
  if(dress.test(n))replace(slot,chosen.get(slot));
 }
 sk.updateWorldTransform();return sk;
}
async function draw(canvas){
 if(canvas.dataset.ready)return;canvas.dataset.ready='loading';
 try{const sex=+canvas.dataset.sex,look=JSON.parse(canvas.dataset.look),model=await load(sex),sk=appearance(model,sex,look);
 const ctx=canvas.getContext('2d'),renderer=new spine.canvas.SkeletonRenderer(ctx);renderer.triangleRendering=true;
 const off=new spine.Vector2(),size=new spine.Vector2();sk.getBounds(off,size);
 canvas.width=560;canvas.height=640;ctx.clearRect(0,0,560,640);
 const scale=2.7;ctx.translate(280,605);ctx.scale(scale,-scale);renderer.draw(sk);
 canvas.dataset.ready='true';canvas.dataset.bounds=JSON.stringify({x:off.x,y:off.y,w:size.x,h:size.y});canvas.dataset.parts=JSON.stringify(sk.slots.filter(s=>s.getAttachment()).map(s=>({slot:s.data.name,part:s.getAttachment().name})));canvas._rig=sk;
 canvas.dispatchEvent(new CustomEvent('character-ready',{bubbles:true}));
 }catch(e){canvas.dataset.ready='error';canvas.setAttribute('aria-label','人物素材载入失败：'+e.message);console.error(e);}
}
window.creationFigure=(sex,look,id)=>`<canvas class="layered-character" data-sex="${sex}" data-look='${JSON.stringify(look)}' aria-label="可切换部件的${sex?'女':'男'}角色" id="figure-${id}"></canvas>`;
new MutationObserver(()=>document.querySelectorAll('.layered-character:not([data-ready])').forEach(draw)).observe(document.documentElement,{subtree:true,childList:true});
window.LayeredCreator={load,appearance,draw};
})();
