const fs=require('fs');
(async()=>{
const base='http://127.0.0.1:42717/';
for(const [key,name] of [['jianghu.js','runtime.js'],['jianghu.html','runtime.html'],['assets/jianghu/lingyue/map.json','original.json'],['assets/jianghu/maps.json','world.json'],['assets/jianghu/items.json','items.json'],['assets/jianghu/services.json','services.json']]){
const r=await fetch(base+key);if(!r.ok)throw Error(key);fs.writeFileSync(__dirname+'/'+name,await r.text())
}
})()
