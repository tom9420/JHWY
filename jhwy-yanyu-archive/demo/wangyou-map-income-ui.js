import { mountPuppetIncome } from './wangyou-map-puppets-ui.js';
import './wangyou-map-income.js';
const I=window.WangyouMapIncome;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function mountIncome({s,viewport,persist,puppetContext}){
 if(puppetContext&&!s.worldMapReviewSimulation)return mountPuppetIncome({s,viewport,...puppetContext});
 if(!s.worldMapReviewSimulation)return;
 const now=()=>Date.now()+(s.mapReviewOffset||0),items=window.WangyouStoryState.items;
 const host=document.createElement('section');host.className='wm-income';viewport.append(host);
 host.innerHTML='<div class="wm-income-tools"><button data-resource>采集傀儡</button><button data-log>查看离线日志</button><button data-collect>收取资源</button></div><section class="wm-income-panel" hidden role="dialog"><button data-dismiss aria-label="关闭收益窗口"></button><h3></h3><div class="wm-income-body"></div></section><output aria-live="polite"></output>';
 const panel=host.querySelector('.wm-income-panel'),body=host.querySelector('.wm-income-body'),out=host.querySelector('output');let mode='';
 for(const event of ['pointerdown','pointermove','pointerup','click','wheel'])host.addEventListener(event,e=>e.stopPropagation());
 host.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();close();}});
 const duration=n=>`${Math.floor(n/3600000)}小时${Math.floor(n/60000)%60}分${Math.floor(n/1000)%60}秒`;
 function render(){
  const m=I.ensure(s);panel.hidden=false;host.querySelector('h3').textContent=mode==='resources'?'采集傀儡':'离线日志';
  const note='<p class="wm-income-note">独立试玩样本：入口和收益类型已核对；产出概率、离线公式及此窗口布局尚未完成同版核准。</p>';
  if(mode==='resources')body.innerHTML=note+I.points.filter(p=>s.worldMap.visited?.[p.region]).map(p=>`<article><img src="assets/wangyou/items/${p.icon}.png" alt="${p.product}"><div><b>${window.WangyouWorldMap.find(p.region).name} · ${p.name}</b><p>坐标 ${p.x},${p.y} · ${p.product}</p><small>${m.puppets[p.id]?`傀儡效率 ${m.puppets[p.id].efficiency}% · 待收 ${I.collectable(s,p.id,now())}`:'尚未放置傀儡'}</small></div></article>`).join('')+'<p>材料收取后存入包裹。</p>';
  else {const r=I.preview(s,now()),a=m.offline;body.innerHTML=`<div class="wm-offline-events">${r.events.map(e=>`<p><time>[${String(Math.floor(e.offset/3600000)).padStart(2,'0')}:${String(Math.floor(e.offset/60000)%60).padStart(2,'0')}]</time><span>${esc(e.text)}${e.gold?`<b> ${e.gold} 文</b>`:''}${e.yueli?`<b> ${e.yueli} 阅历</b>`:''}</span></p>`).join('')||'<p>暂无离线事件记录</p>'}</div><p class="wm-offline-summary">在您离开的这段时间内，获得如下收益：（最长累计8小时）</p><div class="wm-offline-rewards"><span class="wm-reward" aria-label="铜钱 ${r.gold}"><img src="assets/wangyou/ui/sign_money.png" alt="铜钱"><b>${r.gold}</b></span><span class="wm-reward" aria-label="阅历 ${r.yueli}"><img src="assets/wangyou/ui/ui_sign_yueli.png" alt="阅历"><b>${r.yueli}</b></span></div>`;}
  panel.classList.toggle('offline',mode==='offline');

 }
 async function transact(action){
  // Re-read the isolated save while holding a cross-tab lock. Never award from a stale page.
  const run=()=>{if(s.worldMapReviewSimulation){const fresh=JSON.parse(localStorage.getItem('wangyou-world-map-review-v1')||'null');if(fresh){const map=s.worldMap;Object.assign(map,fresh.worldMap);Object.assign(s,fresh);s.worldMap=map;Object.assign(items,s.rewardItemDefinitions||{});}}const before=structuredClone(s);try{action();s.mapIncomeRevision=(s.mapIncomeRevision||0)+1;window.WangyouStoryState.save(s);persist();}catch(error){Object.assign(s,before);out.textContent='保存失败，收益未结算，请重试。';return;}if(!panel.hidden)render();};
  if(navigator.locks)await navigator.locks.request('wangyou-map-income-review',run);else run();
 }
 host.querySelector('[data-resource]').onclick=()=>{mode='resources';render();};
 host.querySelector('[data-log]').onclick=()=>transact(()=>{mode='offline';I.resume(s,now());render();});
 function close(){if(mode==='offline')return transact(()=>{const r=I.claim(s,now());if(r.ok)out.textContent=`获得 ${r.gold} 文、${r.yueli} 阅历`;panel.hidden=true;});panel.hidden=true;}
 host.querySelector('[data-dismiss]').onclick=close;
 host.querySelector('[data-collect]').onclick=()=>transact(()=>{const r=I.collect(s,items,now());out.textContent=r.ok?r.rewards.map(x=>`${x.name} × ${x.n}`).join('、')+' 已放入包裹':'暂无可收取材料';});
 const timer=setInterval(()=>{if(!host.isConnected){clearInterval(timer);return;}if(!panel.hidden)render();},1000);
}
