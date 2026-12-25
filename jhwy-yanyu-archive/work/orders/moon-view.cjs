'use strict';
const fs=require('fs');
module.exports=function moonView(js){
 const once=(before,after)=>{
  if(js.includes(after))return;
  if(js.split(before).length!==2)throw Error('缺少唯一挂接点 '+before);
  js=js.replace(before,()=>after)
 };
 const start='reveal();objectRevision();const renderer=g.createRenderer({data:map,images,';
 once(start+'revealed,showObject:',start+"revealed:key==='lingyue'?{has:()=>true,get size(){return revealed.size}}:revealed,showObject:");
 // Keep the original exploration gate on interactive map objects.
 once("showObject:o=>o.visible!=='0'});renderer.refresh();",
  "showObject:o=>o.visible!=='0'&&(key!=='lingyue'||!moonItems.has(o)||revealed.has(g.objectCell(o)))});renderer.refresh();");
 once(start,"const moonItems=new Set(key==='lingyue'?map.layers.filter(l=>l.name==='item').flatMap(l=>l.objects||[]):[]);"+start);
 const markers='for(const n of shown){const p=slots?.get(n)';
 once(markers,"for(const n of shown){if(key==='lingyue'&&n.x===pos.x&&n.y===pos.y&&!moving)continue;const p=slots?.get(n)");
 const say=",'npc');overlay.querySelectorAll('[data-choice]')";
 once(say,",'npc');if(key==='lingyue')moonPortrait(name);overlay.querySelectorAll('[data-choice]')");
 const block=/\/\*moonFaces\*\/[\s\S]*?\/\*endMoonFaces\*\//;
 const code='/*moonFaces*/const moonFaces='+fs.readFileSync(__dirname+'/moon-portraits.json','utf8')+';/*endMoonFaces*/';
 if(block.test(js))js=js.replace(block,()=>code);
 else once('async function mount(key){',code+'\nasync function mount(key){');
 return js;
};
