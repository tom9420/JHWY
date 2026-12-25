const A=require('node:assert/strict'),{chromium}=require('D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright'),copy=require('./partners-copy.json');
(async()=>{const b=await chromium.launch({channel:'msedge'});try{for(const village of [false]){
const p=await b.newPage({viewport:{width:699,height:401}}),k=village?'yanyu-wangyou-story-v1':'yanyu-jianghu-story-v1',s=JSON.parse(village?copy.save:copy.journey),read=()=>p.evaluate(k=>JSON.parse(sessionStorage.getItem(k)),k),click=x=>p.locator(x).click(),open=()=>p.getByRole('button',{name:'商城',exact:true}).click();p.setDefaultTimeout(15000);p.on('pageerror',e=>console.log(e.message));await p.goto('http://127.0.0.1:4173/'+(village?'wangyou':'jianghu')+'.html?playtest=1');await p.evaluate(({k,s,c})=>{localStorage.setItem('yanyu-created-character-v1',c.profile);sessionStorage.setItem(k,JSON.stringify(s))},{k,s,c:copy});await p.evaluate(({k,s})=>localStorage.setItem(k,JSON.stringify(s)),{k,s});await p.goto('http://127.0.0.1:4173/jianghu.html?playtest=escort');

const wait=()=>p.waitForFunction(()=>window.JianghuActive?.view),press=t=>p.getByRole('button',{name:t,exact:true}).first().click(),jump=(map,x,y)=>p.evaluate(({map,x,y})=>JianghuActive.changeMap(map,{x,y}),{map,x,y});
try{
const npc=()=>p.locator('.wy-actions button').filter({hasText:'万青山'}).click(),choice=t=>p.locator('[data-choice]').filter({hasText:t}).first().click(),reload=async()=>{await p.evaluate(({k,s})=>localStorage.setItem(k,JSON.stringify(s)),{k,s});await p.goto('http://127.0.0.1:4173/jianghu.html?playtest=escort');await wait()};

await wait();
await npc();await choice('押镖');await choice('初级镖');await choice('出发');await p.reload();await wait();await press('镖车');await choice('前往');await p.waitForTimeout(2150);
console.log(await p.evaluate(k=>[JSON.parse(localStorage.getItem(k)).cultivation.level,JianghuActive.state.cultivation.level,JianghuActive.state.journey.escort],k));
await p.screenshot({path:'work/cart-play.png'});
}catch(e){console.log((await p.locator('body').innerText()).slice(-320));throw e}
}}finally{await b.close()}})()
