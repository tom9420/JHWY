/* Original chapter services. Atomic mutations are delegated to the host commit. */
(function(root){'use strict';
root.JianghuServices={create({state:s,data,overlay,close,commit,refresh,toast,esc,items,unmet,onPuppet,now=Date.now,rng=Math.random}){
 let timer=null,stopAfter=false,active=false,generation=0,animation=null;
 const count=id=>Number(s.bag[id]||0),fail=message=>({ok:false,message});
 const image=id=>items[id]?.iconPath||('assets/wangyou/items/'+(items[id]?.icon||id)+'.png');
 const art=id=>`<img src="${esc(image(id))}" alt="${esc(items[id]?.name||id)}">`;
 const at=(a,map,p)=>(a||[]).filter(n=>n.map===map&&n.x===p.x&&n.y===p.y);
 const day=(shop,t=now())=>Math.floor((t+(8-(shop.reset?.hour??5))*3600000)/86400000);
 const purse=row=>({money:{key:'gold',label:'文',name:'铜钱'},gold:{key:'yuanbao',label:'元宝',name:'元宝'},banggong:{key:'banggong',label:'贡献',name:'门派贡献'}}[row.currency||'money']);
 const room=id=>count(id)>0||Object.values(s.bag).filter(v=>v>0).length<(s.bagCapacity||200);
 function cancel(){generation++;clearTimeout(timer);timer=null;active=false;stopAfter=false;animation?.cancel();animation=null;}
 function show(kind,html){cancel();close();overlay.hidden=false;overlay.dataset.page=kind;overlay.innerHTML=html;overlay.querySelectorAll('[data-return]').forEach(b=>b.onclick=()=>{cancel();close();});}
 function stock(sh,row){const previous=s.journey.shopDays?.[sh.id],reset=sh.reset?.enabled&&previous!=null&&day(sh)>previous;return Math.max(0,row.stockLimit-(reset?0:s.journey.shopPurchases?.[sh.id]?.[row.item]||0));}
 function buy(sh,id,quantity){return commit(()=>{const row=sh.goods.find(g=>Number(g.item)===Number(id)),currency=row&&purse(row);if(!row||!currency)return fail('此商品暂不可购买。');if(unmet(s,row.requirements||{}))return fail('尚未满足购买条件。');if(!Number.isSafeInteger(quantity)||quantity<1||quantity>stock(sh,row))return fail('请选择库存内的有效数量。');const price=Number(row.price),group=Number(row.group||1),cost=price*quantity,amount=group*quantity;if(!Number.isSafeInteger(cost)||cost<0||!Number.isSafeInteger(amount)||amount<1)return fail('商品数量或价格无效。');if((s[currency.key]||0)<cost)return fail(currency.name+'不足。');if(!room(row.item))return fail('包裹已满。');s.journey.shopPurchases||={};s.journey.shopDays||={};if(sh.reset?.enabled&&s.journey.shopDays[sh.id]!=null&&day(sh)>s.journey.shopDays[sh.id])s.journey.shopPurchases[sh.id]={};s.journey.shopDays[sh.id]=day(sh);s.journey.shopPurchases[sh.id]||={};s.journey.shopPurchases[sh.id][row.item]=(s.journey.shopPurchases[sh.id][row.item]||0)+quantity;s[currency.key]=(s[currency.key]||0)-cost;s.bag[row.item]=count(row.item)+amount;return {ok:true,message:'购得'+(items[row.item]?.name||row.name)+' ×'+amount,quantity:amount};});}
 function shop(sh,id){const goods=sh.goods.filter(g=>purse(g)&&!unmet(s,g.requirements||{}));if(!goods.length){toast('当前没有可购买的商品。');return;}if(s.journey.shopPurchases?.[sh.id]&&s.journey.shopDays?.[sh.id]==null){const r=commit(()=>{s.journey.shopDays||={};s.journey.shopDays[sh.id]=day(sh);return {ok:true};});if(!r.ok){toast(r.message);return;}}const row=goods.find(g=>Number(g.item)===Number(id))||goods[0],it=items[row.item]||row,max=stock(sh,row),currency=purse(row);
 const options={rows:goods,selected:row.item,items,stock:r=>stock(sh,r),count,price:r=>r.price,label:r=>purse(r).label,money:r=>s[purse(r).key]||0,art,esc};
 show('shop',`<div class="ws-sheet ws-shop"><header><h2>${esc(sh.name)}</h2><button data-return data-ws="close">返回地图</button></header><div class="ws-content">${SharedShop.content(options)}</div></div>`);
 SharedShop.bind({...options,overlay,row,select:id=>shop(sh,id),buy:quantity=>{const r=buy(sh,row.item,quantity);toast(r.message);if(r.ok){shop(sh,row.item);refresh();}}});
 }

 const gatherNode=n=>n;
 function resource(n,t=now()){return SharedGathering.resource(s,gatherNode(n),t);}
 const remaining=n=>resource(n).remaining;
 function tool(n){return SharedGathering.tool(s,gatherNode(n),items);}
 function gatherOnce(n){return commit(()=>SharedGathering.apply(s,gatherNode(n),{now:now(),rng,itemDefs:items}));}
 function gather(n){if(root.SharedGatherPuppet?.preview(s,n,{now:now()}).placement){onPuppet?.(n);return;}const old=s.journey.resources?.[n.id];if(!old||old.updatedAt==null){const r=commit(()=>{SharedGathering.initialize(s,gatherNode(n),now());return {ok:true};});if(!r.ok){toast(r.message);return;}}show('gather',`<section class="wv-gather" role="dialog" aria-label="${esc(n.name)}"><div class="wv-resource-paper"><h3>${esc(n.name)}</h3><div class="wv-resource-items">${n.drops.map(d=>`<article>${art(d.item)}<div><b>${esc(d.name)}</b><small>${Math.round(d.weight*100)}%</small></div></article>`).join('')}</div><span class="wv-resource-left">剩余：<b data-left>${remaining(n)}</b> / ${n.capacity}</span></div><div class="wv-gather-meter" hidden><i></i><span role="status">准备采集</span></div><button data-gather ${remaining(n)?'':'disabled'}>${esc(n.action)}</button><button data-cancel hidden>取消</button><button data-return>返回地图</button></section>`);
 const placed=()=>!!root.SharedGatherPuppet?.preview(s,n,{now:now()}).placement;
 const start=overlay.querySelector('[data-gather]'),cancelButton=overlay.querySelector('[data-cancel]'),meter=overlay.querySelector('.wv-gather-meter'),feedback=meter.querySelector('span'),token=generation;
 const alive=()=>token===generation&&!overlay.hidden&&overlay.dataset.page==='gather';function idle(){if(!alive()||active)return;overlay.querySelector('[data-left]').textContent=remaining(n);start.disabled=!remaining(n)||placed();timer=setTimeout(idle,1000);}function end(){active=false;timer=null;start.hidden=false;cancelButton.hidden=true;start.disabled=!remaining(n);idle();}
 function cycle(){clearTimeout(timer);timer=null;if(!alive()||!remaining(n)){end();return;}active=true;start.hidden=true;cancelButton.hidden=false;meter.hidden=false;const duration=tool(n).duration;animation?.cancel();animation=meter.querySelector('i').animate?.([{width:'0%'},{width:'100%'}],{duration,fill:'forwards'});feedback.textContent='正在'+n.action;timer=setTimeout(()=>{timer=null;if(!active||!alive())return;const r=gatherOnce(n);feedback.textContent=r.message;overlay.querySelector('[data-left]').textContent=remaining(n);refresh();if(!r.ok||stopAfter||!remaining(n))end();else cycle();},duration);}
 start.onclick=()=>{if(active)return;if(placed()){toast("此处已放置采集傀儡，请通过傀儡收取资源。");return;}const selected=tool(n);if(!selected.ok){toast(selected.message);return;}stopAfter=false;cycle();};cancelButton.onclick=()=>{clearTimeout(timer);timer=null;animation?.cancel();animation=null;active=false;feedback.textContent='采集已取消。';end();};idle();
 }
 function craft(n){const owned=n.inputs.filter(id=>count(id)>0);show('talk',`<section class="wv-dialog wv-dialog-npc"><div class="wv-dialog-paper"><h2>劈柴</h2><p class="wv-line">${owned.length?'选择要劈开的木材。':'身上没有可劈的木材。'}</p><div class="ws-choices">${owned.map(id=>`<button data-wood="${id}">${esc(items[id]?.name||id)} ×${count(id)}</button>`).join('')}</div></div><button data-return>返回地图</button></section>`);overlay.querySelectorAll('[data-wood]').forEach(b=>b.onclick=()=>{const id=+b.dataset.wood;const r=commit(()=>{const weapon=s.equipment?.weapon,definition=items[weapon?.id||weapon],weaponType=Number(definition?.type)||({fist:1,blade:2,sword:3,staff:4,copper_fist:1,copper_blade:2,copper_sword:3,copper_staff:4}[weapon]);if(!weapon||!(n.weaponTypes||[1,2,3,4]).includes(weaponType))return fail('请先装备可以劈柴的兵器。');if(count(id)<1)return fail('木材不足。');if(!room(n.outputItem)&&count(id)>1)return fail('包裹已满。');const amount=id-3010+(rng()<.5?0:1);s.bag[id]--;s.bag[n.outputItem]=count(n.outputItem)+amount;return {ok:true,message:'获得木柴 ×'+amount};});toast(r.message);if(r.ok){craft(n);refresh();}});}
 function sellSpare(keys){
 return commit(()=>{
 const j=s.journey;
 if(j.map!=='ly'||j.position.x!==15||j.position.y!==21||!keys.length||new Set(keys).size!==keys.length)return fail('请在洛阳铁匠铺出售');
 const used=new Set([s,...Object.values(s.companions)].flatMap(p=>Object.values(p.equipment||{})));
 let gold=0;
 for(const key of keys){
 const v=s.rewardItemDefinitions?.[key];
 if(!key.startsWith('nyz-wild-')||s.bag[key]!==1||used.has(key)||!v?.slot||v.color!==1||!(v.lv<=10)||v.props?.length||!Number.isSafeInteger(v.price)||v.price<=0||v.quest||v.only)return fail('该装备不可出售');
 gold+=v.price
 }
 for(const key of keys)delete s.bag[key];
 s.gold+=gold;return {ok:true,gold}
 })
}

return {sellSpare,cancel,shop,gather,craft,stock,remaining,buy,gatherOnce,tool,at:(map,p)=>({shops:at(data.shops,map,p),gathering:at(data.gathering,map,p),crafting:at(data.crafting,map,p)})};
}};
})(window);
