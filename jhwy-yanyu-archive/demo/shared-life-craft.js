/* Shared life-craft item definitions and original map affordances. */
(function(root){'use strict';let loaded;
async function load(){if(!loaded)loaded=Promise.all(['cooking/items.json','fishing/items.json'].map(p=>fetch('assets/jianghu/'+p).then(r=>{if(!r.ok)throw Error('生活技艺资源未载入：'+p);return r.json();}))).then(parts=>Object.assign({},...parts)).catch(e=>{loaded=null;throw e;});return loaded;}
function register(state,items,definitions){state.rewardItemDefinitions||={};for(const [id,it]of Object.entries(definitions)){const category=Number(it.type)===52?'酒食':Number(it.type)===53?'材料':it.category||'杂项';const item={...it,category,originalId:+id,rewardItem:true};items[id]={...item,...items[id],iconPath:items[id]?.iconPath||item.iconPath};state.rewardItemDefinitions[id]={...item,...state.rewardItemDefinitions[id],iconPath:state.rewardItemDefinitions[id]?.iconPath||item.iconPath};}}
// Original JHPlaceFile (3ab70ed7, proto16 PC81-157): outside + four-neighbour altitude < 0.
// Static TMX altitude/shade: JHTmxMap proto193 / proto139 / proto119.
// The caller separately applies GetSkillLevel(317)>0. No current-cell or terrain-name test.
function nearWater(map,p,width){
 const height=map.height||map.layers.find(l=>l.name==='height')?.data?.length/width;
 if(!Number.isInteger(p.x)||!Number.isInteger(p.y)||p.x<0||p.y<0||p.x>=width||p.y>=height)return false;
 const shade=map.layers.find(l=>l.name==='shade')?.data;
 if((shade?.[p.y*width+p.x]&0x1fffffff)===9)return false;
 const altitude=map.layers.find(l=>l.name==='height')?.data;
 if(!altitude)return false;
 return [[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{
  const x=p.x+dx,y=p.y+dy;if(x<0||y<0||x>=width||y>=height)return false;
  const gid=altitude[y*width+x]&0x1fffffff;return gid===10||gid===11;
 });
}
root.SharedLifeCraft={load,register,nearWater};
})(globalThis);
