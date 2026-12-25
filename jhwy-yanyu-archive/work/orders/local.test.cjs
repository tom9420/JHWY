const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const ctx=await b.newContext({viewport:{width:900,height:510},offline:true}),p=await ctx.newPage();
ctx.on('page',q=>{
 q.on('requestfailed',r=>console.log('FAIL',r.url().slice(0,130)))
 q.on('pageerror',e=>console.log(e.stack.slice(0,360)))
 q.on('console',m=>{if(m.type()!=='log')console.log(m.text().slice(0,100))})
});
await p.goto(require('url').pathToFileURL(__dirname+'/Play.html').href)
for(const k of (process.env.ONLY||'lingyue,yz,qz').split(',')){
 await p.locator('nav button').nth(['lingyue','yz','qz'].indexOf(k)).click()
 const pop=ctx.waitForEvent('page');await p.getByText('进入试玩',{exact:true}).first().click()
 const q=await pop;await q.waitForFunction(k=>window.JianghuActive?.view&&JianghuActive.state.journey.map===k,k,{timeout:15000})
 await q.getByRole('button',{name:'门派势力',exact:true}).first().click({timeout:5000})
 await q.locator('.guild').waitFor();await q.screenshot({path:__dirname+'/local-'+k+'.jpg'})
 console.log('PASS',k);
 if(!process.env.SMOKE){
 await q.evaluate(k=>{const s=JianghuActive.state;const [x,y,r]=({lingyue:[21,20,{rank:2,school:'sword',teacher:'周清澜',learned:21410,count:1}],yz:[21,27,{rank:2,count:1,step:2}],qz:[25,10,{rank:1,step:3}]})[k];Object.assign(s.journey,{map:k,position:{x,y},orders:{[k]:{...r,seq:5}}});sessionStorage.setItem('copy:yanyu-jianghu-story-v1',JSON.stringify(s))},k)
 await q.reload();await q.locator('[data-order-pin]').click();await q.getByRole('button',{name:'开始战斗',exact:true}).click()
 await q.waitForTimeout(3400);await q.screenshot({path:__dirname+'/local-fight.jpg'})
 await q.waitForFunction(()=>JianghuActive.state.journey.orders[JianghuActive.state.journey.map].seq===6,null,{timeout:75000})
 console.log('PASS battle')
 }
await q.close()
}
}finally{await b.close()}})()
