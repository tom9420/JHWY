(function(root){'use strict';
const C=typeof module!=='undefined'&&module.exports?require('./shared-mall-config.js'):root.SharedMallConfig;
const fail=message=>({ok:false,message}),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pillKeys={2601:'xisui',2602:'shunmai',2603:'large_minghui',2604:'large_lingxu',2605:'large_dali',2606:'large_zhenlong'};
function mergePills(s){
 for(const [id,key] of Object.entries(pillKeys)){
  if(!s.bag?.[id])continue;
  const n=(s.bag[key]||0)+s.bag[id];
  if(!Number.isSafeInteger(n))continue;
  s.bag[key]=n;delete s.bag[id];
 }
}
function stock(s,row){if(row.category===7&&(s.companions?.[row.name]||s.partner===row.name||s.bag?.[row.item]>0))return 0;return row.stockLimit==null?Infinity:Math.max(0,row.stockLimit-Number(s.mall?.purchases?.[row.id]||0));}
function apply(s,id,n){
 const row=C.goods.find(r=>r.id===Number(id));
 if(!row)return fail('这件商品尚未上架。');
 if(!Number.isSafeInteger(n)||n<1||n>999)return fail('购买数量须为1至999的整数。');
 if(n>stock(s,row))return fail('商品库存不足。');
 if(row.price==null)return fail('此商品不在元宝商城出售。');
 const balance=s.yuanbao??0,cost=row.price*n,quantity=row.quantity*n;
 if(!Number.isSafeInteger(balance)||balance<cost)return fail('元宝不足。');
 const bag={...s.bag},defs={...s.rewardItemDefinitions};
 let gold=s.gold??0;
 for(const r of row.rewards){
  const amount=r.quantity*n;
  if(r.item===3001){gold+=amount;if(!Number.isSafeInteger(gold))return fail('铜钱数量异常。');continue;}
  const key=pillKeys[r.item]||Object.keys(bag).find(k=>defs[k]?.originalId===r.item)||String(r.item);
  const held=bag[key]??0;
  if(!Number.isSafeInteger(held)||held<0||!Number.isSafeInteger(held+amount))return fail('包裹数量异常。');
  bag[key]=held+amount;
  if(!pillKeys[r.item]&&!defs[key])defs[key]={...r.definition,category:r.item>=2600&&r.item<2700?'丹药':r.item>=3010&&r.item<3100?'材料':r.definition.category};
 }
 if(Object.values(bag).filter(v=>v>0).length>Math.max(Number(s.bagCapacity||200),Object.values(s.bag||{}).filter(v=>v>0).length))return fail('包裹已满，请先整理包裹。');
 s.yuanbao=balance-cost;s.gold=gold;s.bag=bag;s.rewardItemDefinitions=defs;
 s.mall??={};s.mall.purchases??={};s.mall.purchases[row.id]=Number(s.mall.purchases[row.id]||0)+n;
 return {ok:true,item:row.item,quantity,cost,message:'获得 '+row.rewards.map(r=>(r.item===3001?'铜钱':r.definition.name)+' ×'+r.quantity*n).join('、')};
}
function create(o){
 const state=()=>typeof o.state==='function'?o.state():o.state;
 const {overlay,commit,close=()=>{},refresh=()=>{},toast=()=>{}}=o;let category=1;
 const description=r=>esc((r.description||r.name).replace(/#[a-fA-F0-9]{6}#/g,'').replace(/#/g,''));
 function buy(id,n){const result=commit(()=>apply(state(),id,n));if(result.ok){refresh();if(overlay&&!overlay.hidden&&overlay.dataset.page==='mall')open();}toast(result.message||'购买完成。');return result;}
 function detail(id){
  const row=C.goods.find(r=>r.id===Number(id));if(!row)return;
  if(row.category===7&&state().bag?.[row.item]>0){toast('已有邀请凭证，请在包裹的杂项中招募'+row.name);return;}
  if(row.category===7&&(state().companions?.[row.name]||state().partner===row.name)){toast(row.name+'已入队');return;}
  if(row.price==null||!stock(state(),row)){toast(row.price==null?row.description:'已经购买');return;}
  overlay.querySelector('.shared-mall-buy-mask')?.remove();
  const mask=document.createElement('div');mask.className='shared-mall-buy-mask';
  mask.innerHTML=`<section class="shared-mall-buy-dialog" role="dialog" aria-modal="true" aria-label="购买${esc(row.name)}"><div class="mall-dialog-paper"></div><img class="mall-detail-icon" src="${row.iconPath}" alt=""><h3>${esc(row.name)}</h3><p class="mall-unit">单价 <img src="assets/mall/sign_gold.png" alt="元宝"> ${row.price}</p><p class="mall-description">${description(row)}</p><div class="mall-quantity"><button data-mall-step="min" aria-label="最少数量"></button><button data-mall-step="minus" aria-label="减少数量"></button><input data-mall-quantity type="number" min="1" max="999" value="1" aria-label="购买数量"><button data-mall-step="plus" aria-label="增加数量"></button><button data-mall-step="max" aria-label="最大可购买数量"></button></div><p class="mall-total">总计花费：<img src="assets/mall/sign_gold.png" alt="元宝"> <output data-mall-total>${row.price}</output></p><button data-mall-buy>确认购买</button><small data-mall-status role="status"></small><button data-mall-detail-close aria-label="关闭购买窗口"></button></section>`;
  overlay.querySelector('.shared-mall').append(mask);
  const input=mask.querySelector('[data-mall-quantity]'),button=mask.querySelector('[data-mall-buy]');
  function update(){const n=Number(input.value),valid=Number.isSafeInteger(n)&&n>0&&n<=999&&n<=stock(state(),row),enough=valid&&Number(state().yuanbao||0)>=n*row.price;mask.querySelector('[data-mall-total]').textContent=valid?n*row.price:'—';button.disabled=!enough;mask.querySelector('[data-mall-status]').textContent=!valid?'请输入有效数量':!enough?'元宝不足':'';}
  mask.querySelectorAll('[data-mall-step]').forEach(b=>b.onclick=()=>{let n=Number(input.value)||1;const cap=Math.max(1,Math.min(999,stock(state(),row),Math.floor(Number(state().yuanbao||0)/row.price)));input.value=b.dataset.mallStep==='min'?1:b.dataset.mallStep==='max'?cap:Math.max(1,Math.min(999,n+(b.dataset.mallStep==='plus'?1:-1)));update();});
  input.oninput=update;button.onclick=()=>{if(!mask.isConnected||button.disabled)return;button.disabled=true;const result=buy(row.id,Number(input.value));if(!result.ok&&mask.isConnected)update();};mask.querySelector('[data-mall-detail-close]').onclick=()=>mask.remove();update();
 }
 function open(){
  if(!state().mall?.grant100k&&root.MallAccount){
   const grant=commit(()=>root.MallAccount.grant(state()));
   if(!grant.ok){toast(grant.message);return;}
   refresh();
  }
  const s=state(),goods=C.goods.filter(r=>r.category===category);
  overlay.hidden=false;overlay.dataset.page='mall';
  overlay.innerHTML=`<section class="shared-mall" role="dialog" aria-modal="true" aria-label="商城"><div class="mall-side-paper"></div><img class="mall-decoration" src="assets/mall/pic_goldshop.png" alt=""><div class="mall-title" aria-label="商城"><img src="assets/mall/txt_word35.png" alt="商"><img src="assets/mall/txt_word36.png" alt="城"></div><nav aria-label="商品分类">${C.categories.filter(c=>c.id!==5).map(c=>`<button data-mall-category="${c.id}" class="mall-category cat-${c.id}" aria-selected="${c.id===category}">${esc(c.label)}</button>`).join('')}</nav><div class="shared-mall-list">${goods.length?goods.map(r=>`<button data-mall-item="${r.id}" aria-label="查看${esc(r.name)}"><img class="mall-item-icon" src="${r.iconPath}" alt=""><strong>${esc(r.name)}</strong><span class="mall-item-desc">${description(r)}</span><span class="mall-item-price"> ${r.price==null?'其他途径获取':!stock(s,r)?'已购':r.price+'两 <img src="assets/mall/sign_gold.png" alt="元宝">'}</span></button>`).join(''):'<p class="mall-empty">暂无可兑换商品</p>'}</div><div class="mall-balance">${category===5?'当前积分':'当前元宝'} <span>${category===5?'':'<img src="assets/mall/sign_gold.png" alt="">'}${esc(category===5?s.mall?.points??0:s.yuanbao??0)}</span></div><div class="mall-services" aria-label="商城服务"><button class="mall-service-shop" aria-label="商城" aria-current="page"></button><button class="mall-service-charge" aria-label="充值暂未开放" disabled></button><button class="mall-service-member" aria-label="会员暂未开放" disabled></button></div><button data-mall-close aria-label="关闭商城"></button></section>`;
  overlay.querySelector('[data-mall-close]').onclick=close;
  overlay.querySelectorAll('[data-mall-category]').forEach(b=>b.onclick=()=>{category=Number(b.dataset.mallCategory);open();});
  overlay.querySelectorAll('[data-mall-item]').forEach(b=>b.onclick=()=>detail(Number(b.dataset.mallItem)));
  MallAccount.mount({overlay,state,commit,refresh,toast,open,category});

 }
 return {open,buy};
}
const api={mergePills,create,apply,stock,config:C};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SharedMall=api;
})(globalThis);
