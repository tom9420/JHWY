const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const fs=require('node:fs'),A=require('node:assert/strict'),url='http://127.0.0.1:42717/';
(async()=>{
 const b=await chromium.launch({channel:'chrome'}),context=await b.newContext({viewport:{width:1240,height:810}}),errors=[];
 context.on('page',page=>{
  page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 });
 try{
  const p=await context.newPage();await p.goto(url+'review');
  for(const [k,name,town]of [['lingyue','明月山','泠月宫'],['yz','幽州','六扇门'],['qz','泉州','巨鲸帮']]){
   await p.locator('nav button').filter({hasText:name}).click();
   await p.waitForFunction(()=>[...document.images].filter(i=>i.src).every(i=>i.complete&&i.naturalWidth>0));
   await p.screenshot({path:__dirname+'/review-'+k+'.jpg',fullPage:true,quality:92});
   await p.locator('figure button').click();await p.waitForFunction(()=>document.querySelector('dialog img').naturalWidth===3000);
   await p.locator('dialog button').click();
   for(const mode of ['自由走图','进入试玩']){
    const popup=context.waitForEvent('page');await p.getByText(mode,{exact:true}).first().click();
    const q=await popup;await q.setViewportSize({width:706,height:405});
    await q.waitForLoadState('domcontentloaded');
    if(mode==='自由走图'){
     await q.waitForFunction(()=>document.querySelectorAll('nav button').length>0);
     await q.locator('nav button').nth(2).click();await q.locator('#all').click();
     await q.waitForTimeout(350);await q.screenshot({path:__dirname+'/offline-'+k+'.jpg',quality:90});
     A.equal(await q.locator('nav button').count(),(await (await fetch(url+'assets/jianghu/maps.json')).json()).maps[k].stops.length)
    }else{
     await q.waitForFunction(()=>window.JianghuActive?.view);
     A.equal(await q.evaluate(()=>JianghuActive.state.journey.map),k);
     A.equal(await q.evaluate(()=>JianghuActive.state.sex),1);
     await q.waitForTimeout(400);await q.screenshot({path:__dirname+'/entry-'+k+'.jpg',quality:94});
     await q.locator('[data-order-pin]').click();
     A.equal(await q.locator('.guild header .active').textContent(),town);
     const bounds=await q.locator('.guild').boundingBox();A.ok(bounds.x>=0&&bounds.y>=0&&bounds.x+bounds.width<=707&&bounds.y+bounds.height<=406);
     await q.getByRole('button',{name:'驿路',exact:true}).click();
     await q.screenshot({path:__dirname+'/travel-'+k+'.jpg',quality:94});
     A.equal(await q.evaluate(()=>localStorage.getItem('yanyu-jianghu-story-v1')),null)
    }
    console.log('PASS',k,mode);await q.close()
   }
  }
  A.deepEqual(errors,[])
 }finally{await b.close()}
})()
