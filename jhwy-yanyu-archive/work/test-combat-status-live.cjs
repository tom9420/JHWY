const A=require('node:assert/strict'),{chromium}=require('D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});try{await Promise.all(['fist','sword','blade','staff'].map(async weapon=>{
 const p=await browser.newPage({viewport:{width:1280,height:800}}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.install();
 await p.goto(`http://127.0.0.1:4173/combat-review.html?weapon=${weapon}&level=10&endurance=1&secrets=610,612,617,631`);await p.evaluate(()=>Math.random=()=>.01);
 const start=async()=>{await p.getByRole('button',{name:'开始切磋',exact:true}).click();for(let i=0;i<3;i++)await p.locator('[data-ws=scene-next]').click();await p.locator('[data-ws=skill]').waitFor();};await start();
 const read=()=>p.locator('.ws-content').evaluate(e=>({...e.dataset}));let d=await read();A(JSON.parse(d.buffs).some(b=>b.id===3038));A(JSON.parse(d.buffs).some(b=>b.id===5010));
 const seen=new Set();let transformed=false,recoveryExpired=false;
 for(let i=0;i<90;i++){await p.clock.runFor(1000);d=await read();for(const b of [...JSON.parse(d.buffs),...JSON.parse(d.enemyBuffs)])seen.add(b.id);transformed||=JSON.parse(d.buffs).some(b=>b.id===1723);recoveryExpired||=+d.round>=4&&!JSON.parse(d.buffs).some(b=>b.id===3038);if(transformed&&recoveryExpired)break;}
 for(const id of [1722,1723,1986,5010,5011])A(seen.has(id),weapon+' live status '+id);A(transformed);A(recoveryExpired);
 await p.locator('[data-ws=pause]').click();const frozen=await read();await p.clock.runFor(10000);A.equal((await read()).buffs,frozen.buffs);await p.screenshot({path:`work/combat-expanded-${weapon}.png`});
 await p.locator('[data-ws=flee]').click();await p.reload();await start();d=await read();A(!JSON.parse(d.buffs).some(b=>b.id===1723));A(JSON.parse(d.buffs).some(b=>b.id===3038&&b.remaining===3));A.deepEqual(errors,[]);
 console.log('PASS',weapon,'live five-stack transformation, normal-hit debuff, alternating successors, recovery expiry, pause and fresh reload');await p.close();
}));}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
