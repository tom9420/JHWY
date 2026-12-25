const {chromium}=require('D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});try{
 const page=await browser.newPage({viewport:{width:1280,height:800},hasTouch:true});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/world-map-review.html');await page.waitForSelector('.wm-viewport');
 const client=await page.context().newCDPSession(page);
 const before=await page.locator('.wm-plane').evaluate(e=>getComputedStyle(e).transform);
 await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:450,y:400,id:1},{x:650,y:400,id:2}]});
 await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:380,y:400,id:1},{x:720,y:400,id:2}]});
 await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 const after=await page.locator('.wm-plane').evaluate(e=>getComputedStyle(e).transform);assert.notEqual(after,before,'pinch changes scale');
 assert(await page.locator('.wm-detail').isHidden(),'pinch does not select a region');
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('wangyou-world-map-review-v1')));assert.deepEqual(saved.worldMap.visited,{wangyou:true});
 await page.reload();await page.waitForSelector('.wm-viewport');assert.equal(await page.locator('.wm-plane').evaluate(e=>getComputedStyle(e).transform),after,'pinch camera survives reload');
 await page.getByRole('button',{name:'重置大地图试玩',exact:true}).click();await page.waitForSelector('.wm-viewport');
 await page.locator('[data-place="wangyou"]').click();assert.match(await page.locator('.wm-description').innerText(),/毓秀山庄/);
 await page.locator('.wm-description').evaluate(e=>e.textContent=e.textContent.repeat(12));
 await page.setViewportSize({width:480,height:360});await page.waitForTimeout(120);
 const bounds=await page.evaluate(()=>{const v=document.querySelector('.wm-viewport').getBoundingClientRect(),d=document.querySelector('.wm-detail').getBoundingClientRect(),c=document.querySelector('.wm-detail-close').getBoundingClientRect();return {v:{top:v.top,bottom:v.bottom,left:v.left,right:v.right},d:{top:d.top,bottom:d.bottom,left:d.left,right:d.right},c:{top:c.top,bottom:c.bottom,left:c.left,right:c.right}}});
 for(const r of [bounds.d,bounds.c]){assert(r.top>=bounds.v.top-1);assert(r.bottom<=bounds.v.bottom+1);assert(r.left>=bounds.v.left-1);assert(r.right<=bounds.v.right+1);}
 const scroll=await page.locator('.wm-description').evaluate(e=>{e.scrollTop=e.scrollHeight;return e.scrollTop});assert(scroll>0,'long description scrolls');
 await page.locator('.wm-detail-close').click({timeout:5000});assert(await page.locator('.wm-detail').isHidden());assert.deepEqual(errors,[]);
 console.log('PASS real two-finger pinch, no accidental selection/unlock, saved camera reload, resized long description and close button bounds');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});



