/* Rebind textures on original attachments: preserve deformation timelines and facing changes. */
(function(){'use strict';
function apply(model,sex,look){
 const data=model.data,reference=LayeredCreator.appearance(model,sex,look),m=sex?'f':'m';
 const dress=/^(zheng|ce|beice)_(?:[zy]_)?(?:dabi|xiaobi|datui|xiaotui|xie|yao|yaofeng|yifu|yifudi|yiling|qun|tun)_/;
 const hairMap=[1,2,3,4,5,6,7,9,10,11,12];
 function closest(regions,a){return regions.filter(r=>Math.abs(r.originalWidth-a.width)+Math.abs(r.originalHeight-a.height)<1)[0];}
 for(let i=0;i<model.json.slots.length;i++){
  const slotName=model.json.slots[i].name;
  for(const [key,source] of Object.entries(model.json.skins.default[slotName]||{})){
   const a=data.defaultSkin.getAttachment(i,key);if(!a||!a.region)continue;const n=source.path||key;let region=a.region,hide=false;
   if(/^(fuzhu|FZ|[ZY]T_|hulu|gong|dizi|piaodai)/.test(slotName)||/(toushi|mianju|miansha|beishi|yaoshi|pifeng)/.test(slotName))hide=true;
   else if(/^weapon/.test(slotName))hide=true;
   else if(dress.test(n)){const prefix=n.replace(/_\d.*$/,'');region=closest(model.atlases[4].regions.filter(r=>r.name.replace(/_\d.*$/,'')===prefix),a);hide=!region;}
   else if(/^fair/.test(slotName)&&/_z_/.test(slotName)){region=reference.slots[i].getAttachment()?.region;hide=!region;}
   else if(/^fair/.test(n)){const h=n.match(/^fair([123])_[mf]_([zch])_/);if(h){const num=model.rawFeatures?(+h[1]===1?model.rawFeatures.hairBeforeRegion:model.rawFeatures.hairParts[+h[1]-2]):+h[1]===1?look[1]:hairMap[look[0]-1];const prefix=`fair${h[1]}_${m}_${h[2]}_${num}`;const pool=model.atlases[2].regions.concat(model.atlases[0].regions).filter(r=>r.name===prefix||r.name.startsWith(prefix+'_'));region=closest(pool,a);hide=!region;}else hide=true;}
   else if(/^mustache/.test(n)){const beard=model.rawFeatures?(n.includes('_u_')?model.rawFeatures.beardUp:model.rawFeatures.beardDown):look[3];region=beard>1?model.atlas.findRegion(n.replace(/_1$/,'_'+beard)):null;hide=!region;}
   else {const f=n.match(/^(zheng|ce|beice)_(?:(z|y)_)?(face|bizi|yanjing|meimao|zuiba)_1$/);if(f){const number=look[{face:5,bizi:7,yanjing:6,meimao:2,zuiba:8}[f[3]]];region=number>1?model.atlas.findRegion(n.replace(/_1$/,number+'_1')):region;hide=!region;}else if(/tezheng/.test(n)){region=look[9]>1?model.atlases[3].findRegion(n.replace(/_1$/,'_'+look[9])):null;hide=!region;}else if(n==='zheng_zuibad_1')hide=true;}
   a.color.a=hide?0:1;if(!region)continue;region.renderObject=region;
   if(a instanceof spine.MeshAttachment){a.region=region;a.updateUVs();}else{a.setRegion(region);a.updateOffset();}
  }
 }
 const rig=new spine.Skeleton(data);rig.combatSource=model.json;return rig;
}
async function weapon(data,kind){if(kind==='fist')return;const name=kind==='staff'?'w_qiang_1':'w_dao',slotName=kind==='staff'?'weapon_2':'weapon_1';const im=new Image();im.src='assets/wangyou/npc/'+name+'.png';await im.decode();const texture=new spine.canvas.CanvasTexture(im);const text=`\n${name}.png\nsize: ${im.width},${im.height}\nformat: RGBA8888\nfilter: Linear,Linear\nrepeat: none\n${name}\n  rotate: false\n  xy: 0, 0\n  size: ${im.width}, ${im.height}\n  orig: ${im.width}, ${im.height}\n  offset: 0, 0\n  index: -1\n`;const atlas=new spine.TextureAtlas(text,()=>texture),region=atlas.findRegion(name);region.renderObject=region;const i=data.findSlotIndex(slotName),a=data.defaultSkin.getAttachment(i,name);if(a){a.color.a=1;a.setRegion(region);a.updateOffset();}}
// Correct only the facing sign. Keep Spine's interpolated magnitude and transition mix;
// snapping the magnitude to a keyframe made hips/feet pop during attack recovery.
function stabilize(rig,state){const track=state.getCurrent(0);if(!track)return;const bones=rig.combatSource?.animations?.[track.animation.name]?.bones;for(const name of ['zheng_tun','zheng_y_jiao_1','zheng_z_jiao_1']){const frames=bones?.[name]?.scale;if(!frames?.length)continue;const time=track.loop&&track.endTime>0?track.time%track.endTime:Math.min(track.time,track.endTime);let f;for(const candidate of frames)if((candidate.time||0)<=time)f=candidate;if(!f)continue;const bone=rig.findBone(name);if(bone)bone.scaleX=Math.sign(bone.data.scaleX*(f.x??1))*Math.abs(bone.scaleX);}}
window.WangyouCombatSkin={apply,weapon,stabilize};
})();
