/* Real engine boundary tests; completion is seeded near 100% to isolate settlement,
   while browser tests cover the full interactive heat-control cycle. */
const A=require('node:assert/strict');
const {create}=require('../demo/jianghu-daily');
const items=require('../demo/assets/jianghu/alchemy/extra-items.json');
const alchemyData=require('../demo/assets/jianghu/alchemy/recipes.json');
function fixture(level=300){
 let state={bag:{},bagCapacity:200,arts:{炼丹:level},journey:{flags:{},daily:{day:0}},energy:10},engine;
 const init=()=>{engine=create({state,items,alchemyData,now:()=>0,getInnerType:()=>2,spendEnergy:n=>{if(state.energy<n)return {ok:false,message:'体力不足'};state.energy-=n;return {ok:true};},commit(fn){const before=structuredClone(state);try{const result=fn();if(result?.ok===false){Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,before);}return result;}catch(e){Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,before);throw e;}}});};
 init();return {get s(){return state},get d(){return engine},reload(){engine.cancel();state=structuredClone(state);init();}};
}
const recipe=id=>alchemyData.recipes.find(r=>r.id===id);
const mats=(id,n=1)=>Object.fromEntries(recipe(id).ingredients.map(i=>[i.id,i.count*n]));
function reserve(f,m){Object.assign(f.s.bag,m);A.equal(f.d.startBrewing(m).ok,true);}
function finish(f,negative=false){A.equal(f.d.fan().ok,true);const b=f.s.journey.daily.brew;Object.assign(b,{temperature:(b.range.low+b.range.high)/2*(negative?-1:1),state:negative?1:2,velocity:0,progress:99.9});return f.d.tickBrew(.1);}
function rangeEqual(actual,expected){for(const k of ['low','high'])A.ok(Math.abs(actual[k]-expected[k])<1e-9,k+' range mismatch');}
let checks=0;function check(name,fn){fn();checks++;console.log('PASS '+name);}
check('unequal ratios and surplus ingredients fail, produce one residue, and never unlock',()=>{
 const uneven=mats(2612);uneven[recipe(2612).ingredients[1].id]++;
 const surplus={...mats(2612),2109:1};
 for(const m of [uneven,surplus]){const f=fixture();A.equal(f.d.matchRecipe(m),null);reserve(f,m);const out=finish(f);A.equal(out.finished,true);A.equal(out.failed,true);A.equal(f.s.bag[2699],1);A.equal(f.s.bag[2612]||0,0);A.deepEqual(f.d.knownRecipes(),[]);A.equal(f.d.status().brew,undefined);for(const id of Object.keys(m))A.equal(f.s.bag[id],0);f.reload();A.equal(f.d.tickBrew(.1).ok,false);A.equal(f.s.bag[2699],1);}
});
check('known recipe batch bounds reject zero, 100 and fractional batches; 99 is accepted',()=>{
 const f=fixture();f.s.journey.daily.drugBooks=[2108];f.s.bag[2109]=99;
 for(const n of [0,100,1.5,-1,NaN]){const before=structuredClone(f.s);A.equal(f.d.placeRecipe(2108,n).ok,false);A.deepEqual(f.s,before);}
 A.equal(f.d.placeRecipe(2108,99).ok,true);A.deepEqual(f.d.status().brew.ingredients,{2109:99});A.equal(f.s.bag[2109],0);A.equal(f.d.returnIngredients().ok,true);A.equal(f.s.bag[2109],99);
});
check('skill thresholds enforce supported distinct ingredient counts and source heat windows',()=>{
 const herbs=Object.keys(items).filter(id=>items[id].type===55&&id!=='2109').slice(0,7);
 for(const [lv,max]of [[49,2],[50,2],[99,2],[100,3],[149,3],[150,4],[199,4],[200,5],[249,5],[250,6]]){
  const f=fixture(lv),valid=Object.fromEntries(herbs.slice(0,max).map(id=>[id,1]));reserve(f,valid);A.equal(f.d.returnIngredients().ok,true);const tooMany=Object.fromEntries(herbs.slice(0,max+1).map(id=>[id,1]));Object.assign(f.s.bag,tooMany);const before=structuredClone(f.s);A.equal(f.d.startBrewing(tooMany).ok,false,'level '+lv);A.deepEqual(f.s,before);
 }
 const f=fixture(49);rangeEqual(f.d.heatRange({3042:1}),{low:100/3,high:175/3});rangeEqual(f.d.heatRange({3042:1,3043:1}),{low:100/3,high:50});
 f.s.arts.炼丹=50;rangeEqual(f.d.heatRange({3042:1,3043:1}),{low:100/3,high:175/3});
 const cold=Object.keys(items).find(id=>items[id].type===55&&items[id].dz_num===1);A.ok(cold);rangeEqual(f.d.heatRange({[cold]:1}),{low:200/3,high:275/3});
 const untrained=fixture(0);untrained.s.bag[2109]=1;A.equal(untrained.d.startBrewing().ok,false);A.equal(untrained.s.bag[2109],1);
});
check('bag capacity failure rolls back both material deduction and partial return',()=>{
 const start=fixture();Object.assign(start.s.bag,{2109:2,99999:1});start.s.bagCapacity=2;const before=structuredClone(start.s);A.equal(start.d.startBrewing({2109:1}).ok,false);A.deepEqual(start.s,before);
 const back=fixture();reserve(back,{3042:1,3043:1});back.s.bag[99999]=1;back.s.bagCapacity=2;const saved=structuredClone(back.s);A.equal(back.d.returnIngredients().ok,false);A.deepEqual(back.s,saved);back.s.bagCapacity=3;A.equal(back.d.returnIngredients().ok,true);A.equal(back.s.bag[3042],1);A.equal(back.s.bag[3043],1);A.equal(back.d.returnIngredients().ok,false);
});
check('started furnace survives refresh, rejects refund, and charges inner energy once',()=>{
 const f=fixture();reserve(f,{2109:1});A.equal(f.d.channelInner(true).ok,true);A.equal(f.s.energy,9);f.d.tickBrew(.1);const before=structuredClone(f.s);f.reload();A.equal(f.d.status().brew.started,true);A.equal(f.d.status().brew.innerHeld,false);A.equal(f.d.returnIngredients().ok,false);A.deepEqual(f.s,before);A.equal(f.d.channelInner(true).ok,true);A.equal(f.s.energy,9);f.d.channelInner(false);A.equal(f.d.channelInner(true).ok,true);A.equal(f.s.energy,9);
});
check('double-yield products grant XP per output and ordinary medicines do not count as work pills',()=>{
 const f=fixture(100);reserve(f,mats(2612,2));const out=finish(f);A.equal(out.quantity,4);A.equal(f.s.bag[2612],4);A.equal(f.s.arts.炼丹,101);A.ok(Math.abs(f.s.journey.flags.exp_312_Now-(200-(.002*100**2.4+50)))<1e-9);A.equal(f.s.journey.flags.time_JianYao||0,0);A.equal(f.s.journey.flags.make_2612,1);const before=structuredClone(f.s);f.reload();A.equal(f.d.tickBrew(.1).ok,false);A.deepEqual(f.s,before);
 const work=fixture(1);reserve(work,{2109:2});A.equal(finish(work).quantity,2);A.equal(work.s.journey.flags.time_JianYao,1);A.equal(work.s.arts.炼丹,2);A.ok(Math.abs(work.s.journey.flags.exp_312_Now-49.998)<1e-9);
});
console.log(checks+' alchemy boundary groups passed');
