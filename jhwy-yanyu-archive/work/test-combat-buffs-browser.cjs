const A=require('node:assert/strict'),{chromium}=require('D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});try{await Promise.all(['fist','sword','blade','staff'].map(async weapon=>{
 const p=await b.newPage({viewport:{width:1280,height:800}}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.install();
 const extra={fist:400,sword:503,blade:364,staff:410}[weapon];
 await p.goto(`http://127.0.0.1:4173/combat-review.html?weapon=${weapon}&endurance=1&level=10&secrets=342,${extra}&sect=1`);
 await p.evaluate(()=>Math.random=()=>.01);
 await p.getByRole('button',{name:'开始切磋',exact:true}).click();for(let i=0;i<3;i++)await p.locator('[data-ws=scene-next]').click();await p.locator('[data-ws=skill]').waitFor();
 const read=()=>p.locator('.ws-content').evaluate(e=>({...e.dataset}));const initial=await read();A(+initial.shield>0);A(JSON.parse(initial.buffs).some(x=>x.id===327&&x.remaining===5));
 await p.locator('[data-ws=pause]').click();const paused=await read();await p.clock.runFor(10000);A.equal((await read()).shield,paused.shield);A.equal((await read()).buffs,paused.buffs);await p.locator('[data-ws=pause]').click();
 let absorbed=false,applied=false,expired=false;
 for(let i=0;i<65;i++){
  await p.clock.runFor(1000);const d=await read();
  if(+d.absorbed>0)absorbed=true;
  if(JSON.parse(d.enemyBuffs).length)applied=true;
  if(+d.round>=6&&!JSON.parse(d.buffs).some(x=>x.id===327)){expired=true;break;}
  if(i===3)await p.screenshot({path:'work/combat-status-'+weapon+'.png'});
 }
 A(absorbed,weapon+' shield actually takes damage');A(expired,weapon+' shield ends by round 6');if(['fist','sword'].includes(weapon))A(applied,weapon+' attack applies original debuff');
 A.deepEqual(errors,[]);await p.locator('[data-ws=flee]').click();await p.reload();await p.getByRole('button',{name:'开始切磋',exact:true}).click();for(let i=0;i<3;i++)await p.locator('[data-ws=scene-next]').click();await p.locator('[data-ws=skill]').waitFor();const fresh=await read();A.equal(+fresh.shield,+initial.shield);A(JSON.parse(fresh.buffs).some(x=>x.id===327&&x.remaining===5));
 console.log('PASS',weapon,'live shield absorption, debuff, round expiry, paused timers, clean exit/reload, original assets');await p.close();
}));}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
