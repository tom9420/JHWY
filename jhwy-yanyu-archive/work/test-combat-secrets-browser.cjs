const A=require('node:assert/strict'),{chromium}=require('D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});try{
for(const [weapon,secret,cd] of [['fist',485,9],['sword',393,7],['blade',602,12],['staff',496,10]]){
 const p=await browser.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(`http://127.0.0.1:4173/combat-review.html?weapon=${weapon}&endurance=1&level=10&secrets=${secret}&sect=4`);
 await p.evaluate(()=>{Math.random=()=>.01;});
 await p.getByRole('button',{name:'开始切磋',exact:true}).click();for(let i=0;i<3;i++)await p.locator('[data-ws=scene-next]').click();
 await p.locator('[data-ws=skill]').waitFor();
 await p.waitForFunction(()=>document.querySelector('.ws-content')?.dataset.phase==='hit');
 const first=await p.locator('.ws-content').evaluate(e=>({...e.dataset}));
 if(weapon==='fist')A.equal(first.critical,'true');
 if(weapon==='sword')A.equal(Number(first.energy),35);
 await p.locator('[data-ws=skill]').click();
 await p.waitForFunction(()=>document.querySelector('.ws-content')?.dataset.skillCooldown>0);
 A.equal(Number(await p.locator('.ws-content').getAttribute('data-skill-cooldown')),cd);
 A.deepEqual(errors,[]);console.log('PASS',weapon,'equipped original secret participates in live combat; cooldown',cd);await p.close();
}
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
