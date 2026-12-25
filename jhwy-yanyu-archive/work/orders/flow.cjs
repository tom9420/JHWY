const orders=require('./orders.cjs')();
require('./session.cjs')(async({p,state,shot,goto,walk,click,buttons,ready,check,assert})=>{
 p.setDefaultTimeout(45000);
 const long=process.env.THREE_ROUNDS==='1',prefix=long?'three-':'';
 const guild=p.locator('.guild'),btn=t=>guild.getByRole('button',{name:t,exact:true}).click({timeout:3500});
 const date=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});
 const progress=async k=>orders.read(await state(),k,date());
 const enter=async()=>{if(!await guild.isVisible())await click('门派势力')};
 const trace=[];
 for(const k of (process.env.ONLY||'lingyue,yz,qz').split(',')){
  const d=orders.def[k];
  await enter();
  if((await state()).journey.map!==k){await btn(d.name);await btn('乘车去'+d.map);await check(k,...d.home);await p.waitForFunction(map=>document.querySelector('.wy-coordinate')?.textContent.includes(map),d.map);await enter()}
  await shot(prefix+k+'-start');
  for(let i=0;i<40;i++){
   const r=await progress(k),t=orders.next(k,r);
   console.log(k,r.seq,t.title,r.bank,r.rank,t.x,t.y);
   trace.push({k,seq:r.seq,step:t.title,bank:r.bank,rank:r.rank});
   if(long?r.count===3&&r.rank===3:r.count>0&&r.rank>=(k==='lingyue'?3:2))break;
   const s=await state();
   if(!orders.at(s,k,t.x,t.y)){
    await btn('前往'+t.x+','+t.y);await check(k,t.x,t.y);
    await p.waitForTimeout(370);
    if(t.op==='apply'||t.op==='teacher'||t.op==='load')await shot(prefix+k+'-at');
    await click(t.title);
   }
   if(t.answer!==undefined){
    await btn(t.answers[(t.answer+1)%t.answers.length]);assert.equal((await progress(k)).seq,r.seq);
    await shot(prefix+k+'-choice')
   }
   if(t.op==='pay'){await btn('收起');await p.reload();await ready();await enter();assert.equal((await progress(k)).seq,r.seq)}
   if(t.enemies){
    await btn('开始战斗');
    await p.waitForTimeout(2200);await shot(prefix+k+'-fight-'+i);
    await p.waitForFunction(()=>document.querySelector('.guild')||document.body.innerText.includes('战斗准备失败'),null,{timeout:160000})
   }else await btn(t.answers?t.answers[t.answer??(long&&t.op==='school'?1:0)]:t.title);
   const after=await progress(k);assert.equal(after.seq,r.seq+1);
   if(t.op==='learn')assert.ok((await state()).cultivation.kungfu.taolu.some(x=>x.ID===(long?21450:21410)));
   if(t.op==='graduate')assert.ok((await state()).cultivation.kungfu.nei.some(x=>x.ID===23210));
  }
  assert.equal((await progress(k)).count,long?3:1);if(long)assert.equal((await progress(k)).rank,3);
  await shot(prefix+k+'-done');await btn('兑换');
  const [x,y]=d.shop;
  if(!orders.at(await state(),k,x,y)){await btn('前往'+x+','+y);await check(k,x,y);await p.waitForTimeout(400);await click('兑换物资')}
  const [id,name,n,cost]=d.goods[long?2:1];
  const before=await state(),balance=(await progress(k)).bank;
  await guild.locator('.deal').nth(long?2:1).getByRole('button').click({timeout:4000});
  assert.equal((await state()).bag[id],(before.bag[id]||0)+n);assert.equal((await progress(k)).bank,balance-cost);
  await shot(prefix+k+'-shop');await btn('记录');await shot(prefix+k+'-log');await btn('收起');await p.reload();await ready();assert.equal((await progress(k)).bank,balance-cost);
  console.log('PASS',k,name)
 }
 require('fs').writeFileSync(__dirname+'/flow-'+prefix+(process.env.ONLY||'all')+'.json',JSON.stringify(trace,null,2))
})
