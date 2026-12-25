// 只在 Playwright 新建的隔离标签内构造边界条件，正式角色与原有存档均不写入。
require('./session.cjs')(async({p,slot,state,shot,ready,click,assert:A,check,walk})=>{
 const base=await state(),book=p.locator('.guild');
 const btn=text=>book.getByRole('button',{name:text,exact:true}).click({timeout:3800});
 const date=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});
 const seed=async(k,x,y,r,sex=1,night=false)=>{
  const copy=structuredClone(base);
  copy.sex=sex;copy.cultivation.sex=sex+1;copy.ordersPreview=sex===1;
  copy.journey.map=k;copy.journey.position={x,y};copy.journey.orders={[k]:{...r,date,today:0,bought:[]}};
  copy.villageClock={epoch:Date.now(),ticks:night?0:2400000,lastSleep:null};
  await p.evaluate(([slot,s])=>sessionStorage.setItem(slot,JSON.stringify(s)),[slot,copy]);await p.reload();await ready();await check(k,x,y);
 };
 const pin=()=>p.locator('[data-order-pin]').click();
 await seed('lingyue',12,9,{},0);await pin();A.equal(await book.locator('button.primary').count(),0);A.ok((await book.innerText()).includes('只收女弟子'));console.log('PASS male');
 await seed('yz',22,13,{},1,true);await pin();await btn('歇到辰时');await btn('递交名帖');A.ok((await state()).journey.orders.yz.applied);console.log('PASS night');
 await seed('lingyue',19,14,{});await walk('lingyue',20,14);await p.reload();await ready();await check('lingyue',20,14);console.log('PASS old route');
 await seed('lingyue',21,13,{rank:1,seq:7,school:'palm',teacher:'赵南菁',bank:60,total:60,count:1});
 await pin();await btn('请教飘雪穿云掌');await p.reload();await ready();
 A.ok((await state()).cultivation.kungfu.taolu.some(r=>r.ID===21450));console.log('PASS palm');
 await seed('qz',21,23,{rank:1,seq:4,step:2});
 await pin();await btn('领取鱼篓');await btn('收起');await shot('cargo');
 await pin();await btn('前往25,10');await check('qz',25,10);await p.waitForTimeout(390);await pin();await btn('开始战斗');
 await p.getByRole('button',{name:'退出战斗',exact:true}).click({timeout:35000});await p.waitForTimeout(400);
 await shot('retreat');A.equal((await state()).journey.orders.qz.step,3);
 await p.reload();await ready();await pin();A.ok((await book.innerText()).includes('保护镖货'));console.log('PASS retreat');
 const content=await book.innerText();A.ok(!content.includes('领取鱼篓'));
 await seed('yz',23,17,{rank:3,count:3,bank:100,total:180,seq:18});
 await p.evaluate(slot=>{const s=JianghuActive.state;s.journey.orders.yz.today=3;sessionStorage.setItem(slot,JSON.stringify(s))},slot);
 await p.reload();await ready();await pin();A.ok((await book.innerText()).includes('今日已结清'));console.log('PASS limit');
 await seed('lingyue',12,9,{rank:1,seq:1});
 await pin();await p.evaluate(slot=>{const s=JianghuActive.state;s.journey.revision++;sessionStorage.setItem(slot,JSON.stringify(s))},slot);
 await btn('剑宗');A.equal((await state()).journey.orders.lingyue.school,undefined);A.ok((await book.innerText()).includes('另一页面'));console.log('PASS conflict')
},{width:706,height:405})
