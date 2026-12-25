(()=>{
const levels=[{"expAdd": 100, "name": "江湖虾米", "guaji": 100, "tlsx": 180, "wudao": 10, "goldReq": 0, "bagLimit": 200, "tongji_sx": 0, "extra_fuben": 0, "jfShop": 0, "tlLimit": 0, "gongxian": 100, "moneyAdd": 100, "reset_bazhe": 0, "yueliAdd": 100, "id": 1, "gsshop_sx": 3}, {"expAdd": 110, "name": "江湖新贵", "guaji": 110, "tlsx": 210, "wudao": 12, "goldReq": 200, "bagLimit": 250, "tongji_sx": 0, "extra_fuben": 0, "jfShop": 0, "tlLimit": 1, "gongxian": 110, "moneyAdd": 150, "reset_bazhe": 0, "yueliAdd": 150, "id": 2, "gsshop_sx": 9}, {"expAdd": 120, "name": "江湖名俊", "guaji": 115, "tlsx": 240, "wudao": 14, "goldReq": 1000, "bagLimit": 300, "tongji_sx": 0, "extra_fuben": 1, "jfShop": 0, "tlLimit": 2, "gongxian": 120, "moneyAdd": 200, "reset_bazhe": 0, "yueliAdd": 200, "id": 3, "gsshop_sx": 12}, {"expAdd": 130, "name": "江湖豪杰", "guaji": 120, "tlsx": 280, "wudao": 16, "goldReq": 5000, "bagLimit": 350, "tongji_sx": 0, "extra_fuben": 1, "jfShop": 1, "tlLimit": 3, "gongxian": 130, "moneyAdd": 250, "reset_bazhe": 0, "yueliAdd": 250, "id": 4, "gsshop_sx": 16}, {"expAdd": 140, "name": "江湖巨擘", "guaji": 125, "tlsx": 320, "wudao": 18, "goldReq": 20000, "bagLimit": 400, "tongji_sx": 0, "extra_fuben": 2, "jfShop": 1, "tlLimit": 4, "gongxian": 140, "moneyAdd": 300, "reset_bazhe": 1, "yueliAdd": 300, "id": 5, "gsshop_sx": 21}, {"expAdd": 150, "name": "江湖泰斗", "guaji": 130, "tlsx": 360, "wudao": 20, "goldReq": 50000, "bagLimit": 500, "tongji_sx": 0, "extra_fuben": 3, "jfShop": 1, "tlLimit": 5, "gongxian": 150, "moneyAdd": 400, "reset_bazhe": 1, "yueliAdd": 350, "id": 6, "gsshop_sx": 27}];
const level=s=>levels.filter(v=>v.goldReq<=(s.mall?.paid||0)).at(-1);
const day=t=>Math.floor((t+3*3600000)/86400000);
const fail=message=>({ok:false,message}),ok=message=>({ok:true,message});
function grant(s){
 if(s.mall?.grant100k)return fail('本档已到账');
 const sum=(s.yuanbao??0)+100000;
 if(!Number.isSafeInteger(sum))return fail('余额异常');
 s.mall??={};s.mall.grant100k=true;s.yuanbao=sum;return ok('元宝已到账');
}
function bonus(s,loot){
 const v=level(s),r={...loot};
 for(const [k,rate] of [['exp',v.expAdd],['gold',v.moneyAdd],['yueli',v.yueliAdd]])if(r[k]>0)r[k]=Math.floor(r[k]*rate/100);
 if(r.partyExp)r.partyExp=Object.fromEntries(Object.entries(r.partyExp).map(([k,q])=>[k,Math.floor(q*v.expAdd/100)]));
 return r;
}
const amounts=[6,30,68,128,328,648];
// Historical catalogue. Quantities and intra-tier weights are local settings.
const monthly=['凌波微步','太玄真经','冰魂雪魄石'];
const monthKey=t=>new Date(t+8*3600000).toISOString().slice(0,7);
function pool(m,t){
 const month=monthKey(t),first=monthly[(Number(month.slice(5))-1)%monthly.length];
 return [[m.wonMonth===month||m.uniques?.includes(first)?'烟雨钱':first,m.wonMonth===month||m.uniques?.includes(first)?2500:1],
 ['紫炼石',10,3030],['蓝炼石',10,3029],['洗髓丹',5,'xisui'],['顺脉丹',5,'shunmai'],['白炼石',10,3027],['绿炼石',10,3028],['银两',5000],['烟雨钱',50],['烟雨钱',100]];
}
function draw(s,count,now,random=Math.random){
 const m=structuredClone(s.mall),month=monthKey(now),bag={...s.bag},defs={...s.rewardItemDefinitions};
 if(!level(s).jfShop||!Number.isSafeInteger(m.points)||m.points<count*100)return fail('等级或积分不足');
 if(m.rollMonth>month)return fail('请检查系统时间');
 let gold=s.gold||0;const results=[];
 for(let n=0;n<count;n++){
  const roll=random(),index=(m.pity||0)>=79||roll<.02?0:roll<.28?1+Math.floor(random()*2):3+Math.floor(random()*7);
  const [name,q,id]=pool(m,now)[index];
  m.pity=index===0?0:(m.pity||0)+1;
  if(index===0)m.wonMonth=month;
  if(name==='烟雨钱')m.tokens=(m.tokens||0)+q;
  else if(name==='银两')gold+=q;
  else{
   const k=id||'wheel:'+name;
   if(!id){m.uniques=[...(m.uniques||[]),name];defs[k]={name,rewardItem:true,category:name==='冰魂雪魄石'?'材料':'秘籍',desc:'积分转盘所得'};}
   if(typeof id==='number')defs[k]??=SharedMall.config.goods.find(g=>g.item===id).definition;
   bag[k]=(bag[k]||0)+q;
   if(!Number.isSafeInteger(bag[k]))return fail('物品数量异常');
  }
  results.push({index,name,q});
 }
 if(Object.values(bag).filter(v=>v>0).length>(s.bagCapacity||200))return fail('包裹已满，积分未扣除');
 m.points-=count*100;m.rollMonth=month;m.results=results;m.serial=(m.serial||0)+1;
 Object.assign(s,{mall:m,bag,gold,rewardItemDefinitions:defs});
 return ok('抽奖完成');
}
function transact(s,action,serial,now=Date.now()){
 const m=s.mall,today=day(now);
 if(!m||serial!==(m.serial||0))return fail('请重新打开商城');
 let msg;
 if(action==='daily'){
  if(!(m.until>today)||m.claim===today||m.claim>today)return fail('今日不可领取');
  const e=WangyouVillageLife.energy(s,now);
  s.stamina=e.value+60;s.staminaUpdatedAt=e.updatedAt;s.gold+=1000;s.yuanbao+=20;m.claim=today;
  msg='获得 20 元宝、1000 文、60 体力';
 }else if(action==='spin'||action==='ten'){
  return draw(s,action==='ten'?10:1,now);
 }else{
  const card=action==='card',amount=card?30:Number(action);
  if(!amounts.includes(amount))return fail('无效档位');
  if(card&&m.until>today)return fail('月卡已生效');
  if(card)m.until=today+30;
  const old=level(s);m.paid=(m.paid||0)+amount*10;m.points=(m.points||0)+amount;s.yuanbao+=amount*10;
  s.bagCapacity=Math.max(old.bagLimit,s.bagCapacity||200)+level(s).bagLimit-old.bagLimit;
  msg='模拟到账 '+amount*10+' 元宝，积分 +'+amount;
 }
 m.serial=serial+1;return ok(msg);
}
function mount({overlay,state,commit,refresh,toast,open,category}){
 const shop=overlay.querySelector('.shared-mall'),q=x=>shop.querySelector(x);
 const button=(k,label,disabled=false)=>'<button data-account="'+k+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
 let viewed,returnTab='shop';
 const coin='<img class="gold-art" src="assets/mall/sign_gold.png" alt="">';
 function render(tab){
  const s=state(),m=s.mall||{},v=level(s),serial=m.serial||0,days=Math.max(0,(m.until||0)-day(Date.now()));
  shop.dataset.service=tab;shop.querySelectorAll('.mall-services button').forEach(b=>b.setAttribute('aria-current',b.classList.contains('mall-service-'+tab)?'page':'false'));
  q('nav').hidden=true;q('.shared-mall-list').hidden=true;q('.shared-mall-list').style.display='none';q('.mall-balance').style.display='none';
  q('.account-scroll')?.remove();
  const area=document.createElement('section');area.className='account-scroll '+tab;shop.append(area);
  const balance='<div class="money-line">'+coin+' '+s.yuanbao+' 两　积分 '+(m.points||0)+'</div>';
  if(tab==='charge'){
   area.innerHTML='<h2><img class=rank-thumb src=assets/mall/pic_vip'+v.id+'.png> '+v.name+' · 元宝充值</h2>'+balance+'<div class="gold-grid">'+amounts.map((n,i)=>button(n,'<b>'+n*10+' 元宝</b><div class="gold-stack">'+(i<4?coin.repeat(i+1):'<img class="chest" src="assets/mall/pic_goldbox'+(i===5?'_open':'')+'.png" alt="">')+'</div><span>模拟 ¥'+n+'</span>')).join('')+'</div><footer>本地模拟到账，不发生实际支付</footer>';
  }else if(tab==='member'){
   const u=levels[viewed??v.id-1],next=levels[v.id],rate=next?Math.min(100,100*((m.paid||0)-v.goldReq)/(next.goldReq-v.goldReq)):100;
   area.innerHTML='<h2>会员权益</h2>'+balance+'<div class="vip-progress">'+v.name+'<span><i style="width:'+rate+'%"></i><em>'+(m.paid||0)+' / '+(next?.goldReq||'已满级')+'</em></span>'+(next?.name||'江湖泰斗')+'</div><div class="vip-book"><aside><img src="assets/mall/pic_vip'+u.id+'.png"><div><button data-rank="-1" aria-label="上一级" '+(u.id===1?'disabled':'')+'>〈</button>'+u.name+'<button data-rank="1" aria-label="下一级" '+(u.id===6?'disabled':'')+'>〉</button></div><small>累计充值 '+u.goldReq+' 元宝</small></aside><article>'+[['包裹容量',u.bagLimit],['体力上限',u.tlsx],['战斗经验','+'+(u.expAdd-100)+'%'],['战斗铜钱','+'+(u.moneyAdd-100)+'%'],['战斗阅历','+'+(u.yueliAdd-100)+'%'],['离线收益','+'+(u.guaji-100)+'%'],['体力购买',u.tlLimit+' 次'],['武道挑战',u.wudao+' 次'],['额外副本',u.extra_fuben+' 次'],['门派贡献','+'+(u.gongxian-100)+'%'],['通缉刷新',u.tongji_sx+' 次'],['千宝阁刷新',u.gsshop_sx+' 次']].map(([k,n])=>'<span>'+k+' <b>'+n+'</b></span>').join('')+'</article></div><div class="card-line"><div>月卡 · '+(days?'剩余 '+days+' 天':'30 天，开通即得 300 元宝')+'<br><small>每日 20 元宝、1000 文、60 体力</small></div>'+(days?button('daily',m.claim===day(Date.now())?'今日已领取':'领取今日奖励',m.claim===day(Date.now())):button('card','模拟开通 ¥30'))+button('points','积分转盘')+'</div>';
   area.querySelectorAll('[data-rank]').forEach(b=>b.onclick=()=>{viewed=u.id-1+Number(b.dataset.rank);render(tab)});
  }else{
   const entries=pool(m,Date.now());
   area.innerHTML='<div class="history-wheel">'+entries.map(([name,n],i)=>'<div style="--r:'+i*36+'deg">'+name+'<br>×'+n+'</div>').join('')+'<b>距保底<br>'+(80-(m.pity||0))+' 次</b></div><aside><h2>积分转盘</h2><p>积分 '+(m.points||0)+'　烟雨钱 '+(m.tokens||0)+'</p><small>历史混合池 · 非当期<br>2% / 26% / 72% · 80 次保底</small><p class="roll-result">'+(!v.jfShop?'江湖豪杰开放':(m.results||[]).map(r=>r.name+' ×'+r.q).join('、')||'每月更新头奖')+'</p>'+button('spin','单抽 · 100 积分',!v.jfShop||!(m.points>=100))+button('ten','十连 · 1000 积分',!v.jfShop||!(m.points>=100))+'<button data-return-shop>返回</button></aside>';
   q('[data-return-shop]').onclick=()=>returnTab==='member'?render('member'):q('[data-mall-category="1"]').click();
  }
  area.querySelectorAll('[data-account]').forEach(b=>b.onclick=e=>{if(e.detail>1)return;
   if(!b.isConnected||b.disabled)return;
   const action=b.dataset.account;
   if(action==='points'){returnTab='member';return render('points');}
   const execute=()=>{const previous=q(".history-wheel");if(!b.isConnected||b.disabled)return;b.disabled=true;const r=commit(()=>transact(state(),action,serial));refresh();render(tab);if(r.ok&&tab==='points'){
 const w=q('.history-wheel'),i=state().mall.results.at(-1).index;w.replaceChildren(...previous.childNodes);area.querySelectorAll('[data-account]').forEach(x=>x.disabled=true);
 w.animate([{transform:'rotate(0deg)'},{transform:'rotate('+(1080-i*36)+'deg)'}],{duration:1500,easing:'ease-out',fill:'forwards'}).onfinish=()=>{if(w.isConnected)render(tab)};
 }else toast(r.message);};
   if(action==='daily')return execute();
   const mask=document.createElement('div');mask.className='shared-mall-buy-mask';
   mask.innerHTML='<section class="account-confirm"><h3>'+(action==='ten'?'消耗 1000 积分？':action==='spin'?'消耗 100 积分？':action==='card'?'模拟开通 30 天月卡？':'模拟充值 ¥'+action+'？')+'</h3><p>'+(['ten','spin'].includes(action)?'历史混合池，数量及档内权重为本地设定':'仅在本存档生效，不会实际扣款')+'</p><button data-cancel-pay>取消</button><button data-confirm-pay>确认</button></section>';
   shop.append(mask);mask.querySelector('[data-cancel-pay]').onclick=()=>mask.remove();
   mask.querySelector('[data-confirm-pay]').onclick=()=>{if(mask.isConnected){mask.remove();execute();}};
  });
 }
 q('.mall-service-shop').onclick=()=>q('[data-mall-category="1"]').click();
 for(const [k,label] of [['charge','充值'],['member','会员']]){const b=q('.mall-service-'+k);b.disabled=false;b.setAttribute('aria-label',label);b.onclick=()=>render(k);}
 if(category===5){
  const m=state().mall||{};
  q('.shared-mall-list').innerHTML='<article class="points-ledger"><h2>充值积分</h2><p>当前积分　'+(m.points||0)+'</p><p>累计充值　'+(m.paid||0)+' 元宝</p><p>每模拟充值 1 元获得 1 积分，赠送元宝不计积分。</p><p>会员达到江湖豪杰后可使用积分转盘。</p><button data-ledger>查看会员权益</button></article>';
  q('[data-ledger]').onclick=()=>render('member');
 }
}
globalThis.MallAccount={level,levels,grant,transact,bonus,mount};
})();

