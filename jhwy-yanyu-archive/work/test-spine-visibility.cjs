const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const scope={console,Float32Array,Uint16Array,Math};vm.createContext(scope);vm.runInContext(fs.readFileSync('demo/vendor/spine-canvas-3.4.js','utf8'),scope);
const {spine}=scope,context={globalAlpha:.8,globalCompositeOperation:'source-over'},renderer=new spine.canvas.SkeletonRenderer(context);
const attachment=new spine.RegionAttachment('test');attachment.color.a=0;let sampled=0;
attachment.updateWorldVertices=()=>{sampled++;const vertices=new Float32Array(32);for(let i=0;i<4;i++)vertices[i*8+5]=.5;return vertices;};attachment.region={texture:{getImage:()=>({width:1,height:1})}};
const slot={getAttachment:()=>attachment,color:{a:1},data:{blendMode:1}},skeleton={drawOrder:[slot]};let drawn=[];
renderer.drawTriangle=()=>drawn.push([context.globalAlpha,context.globalCompositeOperation]);
renderer.drawTriangles(skeleton);assert.equal(sampled,0,'Hidden appearance parts must not compute or draw triangles');assert.equal(drawn.length,0);
attachment.color.a=1;renderer.drawTriangles(skeleton);assert.equal(drawn.length,2);for(const [alpha,blend] of drawn){assert(Math.abs(alpha-.4)<1e-6);assert.equal(blend,'lighter');}
assert.equal(context.globalAlpha,.8);assert.equal(context.globalCompositeOperation,'source-over');
console.log('PASS: hidden part culling, animated alpha, additive effect blending, canvas state restoration.');
