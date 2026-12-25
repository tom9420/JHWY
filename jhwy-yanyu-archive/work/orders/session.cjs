const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
module.exports=async function session(run,viewport={width:900,height:510}){
 const b=await chromium.launch({channel:'chrome',args:['--renderer-process-limit=2']});
 const p=await b.newPage({viewport});const errors=[],base='http://127.0.0.1:42717/',slot='copy:yanyu-jianghu-story-v1';
 p.setDefaultTimeout(25000);
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack?.slice(0,500))});
 p.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,180))});
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url().slice(0,140))});
 const ready=()=>p.waitForFunction(()=>window.JianghuActive?.view);
 const state=()=>p.evaluate(()=>JianghuActive.state);
 const shot=async name=>{await p.waitForTimeout(420);await p.screenshot({path:__dirname+'/'+name+'.jpg',quality:94})};
 const goto=async (key,x,y)=>{if(!await p.evaluate(([k,x,y])=>JianghuActive.changeMap(k,{x,y}),[key,x,y]))throw Error(key);await check(key,x,y)};
 const check=(k,x,y)=>p.waitForFunction(([k,x,y])=>{const j=JianghuActive.state.journey;return j.map===k&&j.position.x===x&&j.position.y===y},[k,x,y]);
 const walk=async(k,x,y)=>{const j=(await state()).journey;if(j.map!==k)throw Error('wrong scene');if(j.position.x===x&&j.position.y===y)return;
 await p.evaluate(([x,y])=>JianghuActive.view.go({x,y}),[x,y]);await check(k,x,y);console.log('到达',k,x,y)};
 const click=async name=>{await p.getByRole('button',{name,exact:true}).first().click({timeout:5000})};
 const buttons=()=>p.locator('button:visible').allTextContents();
 try{await p.goto(base+'visit');await ready();await run({p,base,slot,state,shot,goto,walk,click,buttons,check,ready,assert});assert.deepEqual(errors,[])}
 catch(e){console.error(errors.slice(0,12),e.message,(await p.locator('body').innerText()).slice(-480));await shot('failure');throw e}
 finally{await b.close()}
}
