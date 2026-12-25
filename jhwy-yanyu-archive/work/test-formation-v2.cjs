const assert=require('node:assert/strict'),F=require('../demo/wangyou-formation.js'),S=require('../demo/wangyou-story-state.js');
const make=()=>({...S.fresh(),partner:'苏念雪',deployed:true,formationRoster:['苏念雪','厉若海','陈元封'],learnedFormations:Object.keys(F.catalog)});
const s=make();F.ensure(s);assert(F.activate(s,'sixiang').ok);assert.deepEqual(F.ensure(s).slots,{},'switch clears everyone, including hero');assert.equal(s.deployed,false);
for(const p of [2,3,4])assert.equal(F.move(s,'hero',p).ok,false,'closed sixiang slots reject');
assert(F.move(s,'hero',1).ok);assert(F.move(s,'苏念雪',0).ok);const same=JSON.stringify(F.ensure(s).slots);F.activate(s,'sixiang');assert.equal(JSON.stringify(F.ensure(s).slots),same,'same formation does not reset');
assert(F.activate(s,'sifang').ok);assert.deepEqual(F.ensure(s).slots,{});assert(!F.move(s,'hero',2).ok);assert(F.move(s,'hero',3).ok);
for(const id of ['meihua','sifang','yinyang','sixiang','yanyue','junzheng']){F.activate(s,id);for(let p=0;p<7;p++){const r=F.move(s,'hero',p);assert.equal(r.ok,F.allowed(id).includes(p));}}
F.activate(s,'yinyang');let val;S.save(s,{getItem:()=>val,setItem:(k,v)=>val=v});const restored=S.load({getItem:()=>val},{});assert.deepEqual(F.ensure(restored).slots,{},'empty arrangement persists');
// Geometry ignores sprites overlapping another slot and picks closest base centre.
const cells=F.positions.map((p,i)=>({id:i,left:p[1],top:p[2],width:91,height:65}));
for(const c of cells)assert.equal(F.pickSlot(cells,c.left+c.width/2,c.top+c.height*.35),c.id);
assert.equal(F.pickSlot(cells,-200,-200),null);
const scaled=cells.map(c=>({...c,left:c.left*.6+90,top:c.top*.6+30,width:c.width*.6,height:c.height*.6}));for(const c of scaled)assert.equal(F.pickSlot(scaled,c.left+c.width/2,c.top+c.height*.35),c.id);
console.log('PASS: switch clears all, same selection preserves, allowed slots, empty persistence, occlusion-independent scaled targets');

F.activate(s,'sifang');F.move(s,'hero',3);F.move(s,'苏念雪',0);
assert.equal(F.values(s,'hero',{hp:1000,tenacity:50}).rows.find(r=>r.key==='shield').after,20);
assert.equal(F.values(s,'苏念雪',{atk:100,def:200}).rows.find(r=>r.key==='def').after,204);
console.log('PASS: formation numeric previews');
