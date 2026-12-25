const A=require('node:assert/strict'),{chromium}=require('D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});try{await Promise.all(['fist','sword','blade','staff'].map(async weapon=>{
 const p=await browser.newPage({viewport:{width:1280,height:800}}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.install();
 await p.goto(`http://127.0.0.1:4173/combat-review.html?weapon=${weapon}&level=10&chong=5&endurance=1&secrets=${weapon==='fist'?'485,342':weapon==='blade'?'609,361,362':'634,342'}&sect=1`);await p.evaluate(()=>Math.random=()=>.01);
 await p.getByRole('button',{name:'开始切磋',exact:true}).click();for(let i=0;i<3;i++)await p.locator('[data-ws=scene-next]').click();await p.locator('[data-ws=skill]').waitFor();
 const read=()=>p.locator('.ws-content').evaluate(e=>({...e.dataset}));let critical=false,debuff=false,hits=0;
 for(let i=0;i<100;i++){await p.clock.runFor(500);const d=await read();if(d.damage!=null){hits++;A.equal(+d.innerDamage,0);critical||=d.critical==='true';debuff||=JSON.parse(d.enemyBuffs).some(b=>b.id===2858);}if(hits>0&&+d.round>=2&&(!['fist','blade'].includes(weapon)||critical)&&(weapon!=='blade'||debuff))break;}
 A(hits>0);A.equal(critical,['fist','blade'].includes(weapon));if(weapon==='blade')A(debuff,'blade passive drives actual Abidao debuff');A.deepEqual(errors,[]);
 await p.locator('[data-ws=pause]').click();await p.screenshot({path:`work/combat-procs-${weapon}.png`});const before=await read();await p.clock.runFor(3000);A.equal((await read()).hp,before.hp);await p.locator('[data-ws=flee]').click();await p.reload();A(await p.getByRole('button',{name:'开始切磋',exact:true}).isVisible());
 console.log('PASS',weapon,'live original critical gate, damage/debuff, no fabricated inner pursuit, pause/reload, no browser errors');await p.close();
}));}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});

