const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync('demo/shared-life-craft.js','utf8'),ctx);
const fixture=JSON.parse(fs.readFileSync('work/fishing-source/entry-cells.json','utf8'));
let count=0;
for(const [key,m]of Object.entries(fixture.maps)){
 const map=JSON.parse(fs.readFileSync(m.runtimeMap,'utf8'));
 for(const c of m.cells){assert.equal(ctx.SharedLifeCraft.nearWater(map,c,m.width),c.allow,`${key}(${c.x},${c.y}): ${c.reason}`);count++;}
 for(const p of [{x:-1,y:0},{x:0,y:-1},{x:m.width,y:0},{x:0,y:m.height},{x:0.5,y:1}])assert.equal(ctx.SharedLifeCraft.nearWater(map,p,m.width),false);
}
// Cases that differentiate the original rule from the rejected visual-water heuristic.
const map={width:3,height:3,layers:[{name:'height',data:[0,0,0,0,10,0,0,0,0]},{name:'shade',data:Array(9).fill(0)}],sets:[]};
assert.equal(ctx.SharedLifeCraft.nearWater(map,{x:1,y:1},3),false,'water under player alone is insufficient');
assert.equal(ctx.SharedLifeCraft.nearWater(map,{x:0,y:0},3),false,'diagonal water is insufficient');
assert.equal(ctx.SharedLifeCraft.nearWater(map,{x:0,y:1},3),true,'height10 neighbour');
map.layers[0].data[4]=11;assert.equal(ctx.SharedLifeCraft.nearWater(map,{x:0,y:1},3),true,'height11 neighbour');
map.layers[1].data[3]=9;assert.equal(ctx.SharedLifeCraft.nearWater(map,{x:0,y:1},3),false,'indoor exclusion');
console.log(`PASS ${count} original-TMX cells plus bounds and discriminating cases`);
