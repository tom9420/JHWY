require('./session.cjs')(async({p,state,shot,goto,walk,click,ready,assert:A,base,slot,check})=>{
 const services=await (await fetch(base+'assets/jianghu/services.json')).json(),keys=['lingyue','yz','qz'];
 const left=()=>p.locator('.wy-actions');
 const act=async name=>left().getByRole('button',{name,exact:true}).first().click({timeout:3500});
 const delay=()=>p.waitForTimeout(365);
 const jump=async (k,x,y)=>{await goto(k,x,y);await delay()};
 const count=async id=>(await state()).bag[id]||0;
 const shop=async(sh,id)=>{
  const row=sh.goods.find(g=>g.item===id);
  await jump(sh.map,sh.x,sh.y);const old=await count(id),gold=(await state()).gold;
  await act('买卖');await p.locator('[data-shop-item="'+id+'"]').click();await shot('market-'+sh.id);
  await p.locator('[data-shop-buy]').click();A.equal(await count(id),old+1);A.equal((await state()).gold,gold-row.price);
  await click('返回地图');console.log('BUY',sh.name,row.name,row.price);
 };
 const fast=process.env.SKIP_ROOMS;
 if(!fast)for(const k of keys){
  const m=await(await fetch(base+'assets/jianghu/'+k+'/map.json')).json();
  for(const r of m.buildings){
   const xy=i=>[i%m.width,Math.floor(i/m.width)];
   await jump(k,...xy(r.outside));A.equal(await left().getByRole('button',{name:r.action,exact:true}).count(),0);
   await act('入内');await check(k,...xy(r.inside));await delay();
   await act(r.action);if(r.action==='歇脚')await shot('inn-'+k);
   await click(r.action==='歇脚'?'暂离对话':'合上');
   await act('走出房屋');await check(k,...xy(r.outside));await delay();
   console.log('ROOM',k,r.name)
  }
 }
 if(!process.env.ONLY_ROOMS){
  for(const sh of services.shops.filter(h=>['yz','qz'].includes(h.map)))await shop(sh,sh.goods[0].item);
  for(const node of services.gathering.filter(n=>keys.includes(n.map))){
   await jump(node.map,node.x,node.y);const prior=await state();await act(node.name);
   await p.locator('[data-gather]').click();await p.locator('[data-cancel]').click();await p.waitForTimeout(600);
   A.deepEqual((await state()).bag,prior.bag);
   await p.locator('[data-gather]').click();await shot('gather-'+node.id);
   await p.waitForFunction(n=>JianghuActive.state.journey.resources[n.id]?.remaining===n.capacity-1,node,{timeout:6000});
   await p.locator('[data-cancel]').click();const after=await state();await p.reload();await ready();
   const saved=await state();A.deepEqual(saved.bag,after.bag);
   A.equal(saved.journey.resources[node.id].remaining,node.capacity-1);
   A.equal(node.drops.reduce((n,d)=>n+(saved.bag[d.item]||0)-(prior.bag[d.item]||0),0),1);
   console.log('GATHER',node.map,node.name,node.capacity-1)
  }
 }
 await jump('qz',11,15);await act('血衣楼');await check('xyl_gate',4,4);await p.waitForFunction(()=>document.querySelector('.wy-coordinate')?.textContent.includes('血衣楼'));
 await shot('gate-xyl');await act('门派势力');await click('巨鲸帮');await click('乘车去泉州');await check('qz',21,23);await p.waitForFunction(()=>document.querySelector('.wy-coordinate')?.textContent.includes('泉州'));await delay();console.log('PASS xyl');
 await jump('lingyue',29,16);await p.evaluate(()=>JianghuActive.view.go({x:30,y:16}));await check('gs',15,30);await p.waitForFunction(()=>document.querySelector('.wy-coordinate')?.textContent.includes('姑苏'));console.log('PASS gs');await shot('gate-gs');await act('前往明月山');await check('lingyue',30,16);await p.waitForFunction(()=>document.querySelector('.wy-coordinate')?.textContent.includes('明月山'));console.log('PASS return');
 await p.evaluate(slot=>{const copy=JianghuActive.state;copy.journey.map='lingyue';copy.journey.position={x:12,y:4};delete copy.journey.orders;sessionStorage.setItem(slot,JSON.stringify(copy))},slot);
 await p.reload();await ready();await check('lingyue',29,16);console.log('PASS relocated')
},{width:706,height:405})
