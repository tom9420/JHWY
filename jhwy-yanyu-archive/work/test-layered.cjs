const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'../demo');
class Image{set src(value){const b=fs.readFileSync(path.join(root,value));this.width=b.readUInt32BE(16);this.height=b.readUInt32BE(20);queueMicrotask(()=>this.onload());}}
const c={console,Image,MutationObserver:class{observe(){}},document:{documentElement:{}},fetch:async url=>({text:async()=>fs.readFileSync(path.join(root,url),'utf8'),json:async()=>JSON.parse(fs.readFileSync(path.join(root,url),'utf8'))}),Float32Array,Uint16Array,Math,Map,Set};c.window=c;vm.createContext(c);
for(const file of ['vendor/spine-canvas-3.4.js','creation-layered.js','creation-data.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);
(async()=>{let checked=0,misses=[];
for(const sex of [0,1]){const model=await c.LayeredCreator.load(sex),baseline=c.LayeredCreator.appearance(model,sex,Array(10).fill(1));
const bones=sk=>sk.bones.map(b=>[b.data.name,b.worldX,b.worldY,b.a,b.b,b.c,b.d]);
for(let i=0;i<10;i++)for(let value=1;value<=c.CreationData.fields[i][1];value++){
 if(sex&&i===3)continue;
 const look=Array(10).fill(1);look[i]=value;const sk=c.LayeredCreator.appearance(model,sex,look);
 assert.deepStrictEqual(bones(sk),bones(baseline),'Skeleton changed with selection');
 for(const part of sk.slots.map(s=>s.getAttachment()).filter(Boolean)){assert(part.region);const verts=part.vertices||part.offset;assert([...verts].every(Number.isFinite),part.name);}
 if(sk.creationDiagnostics.unmatched.length)misses.push({sex,i,value,parts:sk.creationDiagnostics.unmatched});
 const face=['zheng_face_1','zheng_y_yanjing_1','zheng_z_yanjing_1','zheng_bizi_1','zheng_zuiba_1'];for(const name of face)assert(sk.findSlot(name).getAttachment(),`${sex}/${i}/${value} missing ${name}`);
 checked++;
}}
console.log(JSON.stringify({checked,unmatched:misses},null,2));if(misses.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
