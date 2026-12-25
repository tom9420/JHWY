module.exports=function town(v,width,height,people,stops,views){
 const id='map_'+v.key,config=require('../chapter-48024c04.json')[id],master=require('../chapter-npc-master.json');
 const npcs=people.map(([n,x,y,guide])=>{const config=master[n];return {id:String(n),name:config.name,x,y,config,raw:{visible:'1'},guide}});
 const locations=Object.fromEntries(Object.entries(require('../chapter-40329fdc.json')).filter(([,o])=>o.id===id));
 Object.assign(v,{width,height,name:config.name,id,config,npcs,path:v.key+'/map.json',interior:false,events:[],amenities:[],exits:[],locations,stops,views,trails:[...npcs.map(n=>[n.name,n.x,n.y]),...stops.filter(([,x,y])=>!npcs.some(n=>n.x===x&&n.y===y))]})
}
