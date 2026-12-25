const assert=require('node:assert/strict'),fs=require('node:fs');
const {pathfind,project}=require('../demo/wangyou.js');
const d=JSON.parse(fs.readFileSync('demo/assets/wangyou/map.json')),g=d.layers.find(l=>l.name==='move').data;
const start={x:22,y:19},places=[[22,16],[22,13],[22,18],[21,21],[24,21],[22,25],[17,21],[9,30],[26,28],[30,19]];
for(const [x,y] of places){const path=pathfind(g,start,{x,y});assert(path?.length>0,`unreachable ${x},${y}`);let prev=start;for(const p of path){assert.equal(Math.abs(p.x-prev.x)+Math.abs(p.y-prev.y),1);assert(g[p.y*36+p.x]>0);prev=p;}assert.deepEqual(prev,{x,y});assert(pathfind(g,{x,y},start),'return route');}
assert.equal(pathfind(g,start,{x:-1,y:19}),null);assert.equal(pathfind(g,start,{x:36,y:19}),null);assert.equal(pathfind(g,start,{x:0,y:0}),null);
// A shared wall must prevent crossing from both directions, even if both cells are walkable.
const isolated=Array(1296).fill(0);isolated[10*36+10]=4;isolated[10*36+11]=1;
assert.equal(pathfind(isolated,{x:10,y:10},{x:11,y:10}),null);assert.equal(pathfind(isolated,{x:11,y:10},{x:10,y:10}),null);
isolated[10*36+10]=1;assert.equal(pathfind(isolated,{x:10,y:10},{x:11,y:10}).length,1);
for(let y=0;y<36;y++)for(let x=0;x<36;x++){const p=project(x,y),a=p.x-2304,b=p.y-32;assert.equal(Math.round(b/64+a/128),x);assert.equal(Math.round(b/64-a/128),y);}
console.log('PASS: ten house round trips, blocked terrain, bidirectional walls, 1296 coordinate round trips.');
