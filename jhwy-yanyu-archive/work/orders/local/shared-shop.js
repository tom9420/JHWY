(function(root){'use strict';
function content({rows,selected,items,stock,count,price,label,money,art,esc}){
 const row=rows.find(r=>String(r.item)===String(selected))||rows[0],it=items[row.item]||row,max=stock(row);
 return `<nav class="wv-shop-tabs"><span>购买</span></nav><div class="wv-shop-list">${rows.map(r=>`<button class="wv-shop-item ${r===row?'selected':''}" data-shop-item="${esc(r.item)}" aria-pressed="${r===row}">${art(r.item)}<b>${esc(items[r.item]?.name||r.name)}${r.group>1?' ×'+r.group:''}</b><small>${stock(r)}</small><span>${price(r)}${label(r)}</span></button>`).join('')}</div><aside class="wv-shop-detail"><div class="wv-shop-description"><h3>${esc(it.name)}</h3>${root.SharedItemView.details(it,esc)}<p>持有 ${count(row.item)}</p></div><div class="wv-shop-quantity"><label>数量</label><button data-buy-minus aria-label="减少数量">◀</button><input aria-label="购买数量" type="number" min="1" max="${max}" value="${max?1:0}"><button data-buy-plus aria-label="增加数量">▶</button></div><p class="wv-shop-cost">花费 <output data-buy-total>${max?price(row):0}</output>${label(row)}</p><p class="wv-shop-own">拥有 ${money(row)}${label(row)}</p><button class="shared-shop-buy" data-shop-buy>购买</button></aside>`;
}
function bind({overlay,row,stock,price,money,select,buy}){
 const input=overlay.querySelector('input'),button=overlay.querySelector('[data-shop-buy]'),minus=overlay.querySelector('[data-buy-minus]'),plus=overlay.querySelector('[data-buy-plus]');
 function update(){const n=Number(input.value),max=stock(row),valid=Number.isSafeInteger(n)&&n>=1&&n<=max;button.disabled=!valid||n*price(row)>money(row);minus.disabled=!valid||n<=1;plus.disabled=!valid||n>=max;overlay.querySelector('[data-buy-total]').textContent=valid?n*price(row):max?'—':'已售罄';}
 minus.onclick=()=>{input.value=+input.value-1;update();};plus.onclick=()=>{input.value=+input.value+1;update();};input.oninput=update;
 let hold=null,repeat=null;const stop=()=>{clearTimeout(hold);clearInterval(repeat);};
 for(const control of [minus,plus]){control.onpointerdown=e=>{if(e.button!==0)return;stop();control.setPointerCapture(e.pointerId);hold=setTimeout(()=>{repeat=setInterval(()=>{if(control.isConnected&&!control.disabled)control.click();else stop();},100);},400);};control.onpointerup=stop;control.onpointercancel=stop;control.onlostpointercapture=stop;}
 overlay.querySelectorAll('[data-shop-item]').forEach(b=>b.onclick=()=>{stop();select(b.dataset.shopItem);});button.onclick=()=>{stop();buy(Number(input.value));};update();
}
root.SharedShop={content,bind};
})(globalThis);
