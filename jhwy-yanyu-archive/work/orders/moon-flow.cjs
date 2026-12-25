const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({channel:'chrome'});
const p=await browser.newPage({viewport:{width:960,height:540},offline:true});
p.setDefaultTimeout(4500);
const shot=name=>p.screenshot({path:__dirname+'/moon-'+name+'.jpg',quality:90});
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
const click=async name=>{await p.getByRole('button',{name,exact:true}).last().click();await p.waitForTimeout(150);assert.equal(await p.locator('.guild').count(),0)};
const travel=async(name,x,y)=>{await click(name+'（'+x+','+y+'）');await p.waitForFunction(([x,y])=>{let q=JianghuActive.state.journey.position;return q.x===x&&q.y===y},[x,y],{timeout:30000});await p.waitForTimeout(500);console.log(name,x,y)};
try{
 await p.goto(require('url').pathToFileURL(__dirname+'/Play-lingyue.html').href);
 await p.waitForFunction(()=>window.JianghuActive?.view,null,{timeout:20000});
 await p.waitForTimeout(650);await shot('start');
 await click('问路');await travel('齐无月',12,9);await click('齐无月');await shot('join');await click('拜入泠月');await click('返回');await click('齐无月');await click('剑宗');
 await travel('周清澜',12,14);await click('周清澜');await click('行拜师礼');
 await travel('赵月芙',23,16);await shot('hall');await click('赵月芙');await shot('clerk');await click('门派任务');await shot('task');await click('领取师门任务');
 await travel('荷花池',14,7);await shot('pond');await click('采莲藕');await click('采三根莲藕');
 await travel('伙房丫头',15,25);await click('伙房丫头');await click('交付莲藕');
 await travel('赵月芙',23,16);await click('赵月芙');await click('门派任务');await click('交付师门任务');await shot('paid');
 const read=()=>p.evaluate(()=>JianghuActive.state.journey.orders.lingyue);
 assert.equal((await read()).bank,100);assert.equal((await read()).today,1);
 await click('门派任务');await click('领取师门任务');await travel('灯座',25,17);
 await click('检查灯座');await click('检查灯座');await click('返回');await click('修好灯座');await click('重新固定榫头');
 await travel('赵月芙',23,16);await click('赵月芙');await click('门派任务');await click('交付师门任务');assert.equal((await read()).bank,200);assert.deepEqual(errors,[]);console.log('OK');
}catch(e){console.log(await p.locator('button:visible').allTextContents());await shot('error');throw e}finally{await browser.close()}
})()

