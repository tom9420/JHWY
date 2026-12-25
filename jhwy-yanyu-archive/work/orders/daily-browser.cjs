const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const A=require('node:assert/strict'),o=require('./orders.cjs')();
(async()=>{const browser=await chromium.launch({channel:'chrome'});try{
const ctx=await browser.newContext({viewport:{width:960,height:540},offline:true});
for(const k of process.argv.slice(2)){
 const p=await ctx.newPage();p.setDefaultTimeout(6500);const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 const ready=()=>p.waitForFunction(k=>window.JianghuActive?.view&&JianghuActive.state.journey.map===k,k,{timeout:15000});
 const shot=async label=>p.screenshot({path:__dirname+'/daily-'+k+'-'+label+'.jpg',quality:87});
 const guild=p.locator('.guild'),btn=name=>guild.getByRole('button',{name,exact:true}).first().click();
 const click=name=>p.getByRole('button',{name,exact:true}).first().click();
 const pin=async()=>{if(!await guild.isVisible())await p.locator('[data-order-pin]').click();await guild.waitFor()};
 const state=()=>p.evaluate(()=>JianghuActive.state);
 const r=async()=>o.read(await state(),k,new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'}));
 const walk=async(x,y)=>{
  if(await guild.isVisible())await btn('收起');
  await p.evaluate(([x,y])=>JianghuActive.view.go({x,y}),[x,y]);
  await p.waitForFunction(([x,y])=>{const a=JianghuActive.state.journey.position;return a.x===x&&a.y===y},[x,y],{timeout:30000});await p.waitForTimeout(420)
 };
 await p.goto(require('url').pathToFileURL(__dirname+'/Play-'+k+'.html').href);await ready();
 await click('每日任务');await shot('initial');await btn('收起');
 const slot='copy:yanyu-jianghu-story-v1';
 async function seed(row,x,y){
  await p.evaluate(({slot,row,k,x,y})=>{const s=JSON.parse(sessionStorage.getItem(slot));s.journey.position={x,y};s.journey.orders={[k]:row};sessionStorage.setItem(slot,JSON.stringify(s))},{slot,row,k,x,y});
  await p.reload();await ready()
 }
 if(k==='yz')await seed({rank:1},22,13);
 for(let i=0;i<12;i++){
  const row=await r(),t=o.next(k,row);console.log(k,t.title,t.x,t.y);
  if(k==='qz'&&t.op==='take'){
   await walk(22,10);await click('每日任务');await btn('提供物资');await shot('goods');
   await guild.locator('.routes button:enabled').first().click();A.equal((await r()).earned,10);
   await btn('伙伴运镖');await shot('team');await guild.locator('.routes button:enabled').first().click();
   A.ok((await r()).dispatch);await p.reload();await ready();A.ok((await r()).dispatch);break
  }
  if(row.count)break;
  await walk(t.x,t.y);await pin();
  if(t.enemies){
   await btn('开始战斗');await p.waitForTimeout(2600);await shot('battle');
   await p.waitForFunction(([k,n])=>JianghuActive.state.journey.orders[k].seq>n,[k,row.seq],{timeout:95000});
   A.ok(!(await r()).retryAt);continue
  }
  await btn(t.answers?t.answers[t.answer??0]:t.title);
  A.equal((await r()).seq,row.seq+1);
  if(t.op==='take')await shot('taken')
 }
 if(k==='lingyue'){
  A.equal((await r()).bank,100);await walk(17,16);await click('每日任务');const g=(await state()).gold;await btn('领俸例');
  A.equal((await state()).gold,g+50);await p.reload();await ready();A.ok((await r()).paid)
 }
 await pin();await btn('每日');await shot('done');console.log((await guild.innerText()).slice(-170));A.deepEqual(errors,[]);await p.close()
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
