'use strict';
module.exports=function hooks(js){
 const patch=(anchor,value)=>{
  if(js.split(anchor).length!==2)throw Error('客户端接口已变化 '+anchor);
  js=js.replace(anchor,()=>value)
 };
 const source=client.toString();
 patch('async function mount(key){','async function mount(key){\nif(mode==="copy"&&s.ordersPreview)profile={...profile,sex:1};const orders=('+require('./orders.cjs').toString()+')();\n'+source.slice(source.indexOf('{')+1,-1)+'\n');
 patch("if(staffed(sh))button(sh.name,'wy-item',()=>serviceUI.shop(sh))","if(staffed(sh))button(meta.stops?'买卖':sh.name,'wy-item',()=>serviceUI.shop(sh))");
 patch('zdraw();raidDraw();moDraw();xDraw();','zdraw();raidDraw();moDraw();xDraw();paintOrder(point);');
 patch('xPanel(button);','xPanel(button);orderButtons(button);');
 patch('function npc(n){','function npc(n){if(contact(n))return;');
 patch('renderer.drawObjects(ctx,layers.front,screen);',`if(meta.stops&&occluded&&!indoor?.room(pos)){
   for(const item of layers.front){
    const center=item.x+(item.layer?(item.t.w-128)/2:0);
    const near=Math.abs(center-focus.x)<item.t.w/2+14&&item.y>focus.y-68&&item.y-item.t.h<focus.y+10;
    ctx.save();if(near)ctx.globalAlpha=.32;renderer.drawObjects(ctx,[item],screen);ctx.restore()
   }
  }else renderer.drawObjects(ctx,layers.front,screen);`);
 patch('let pos={...s.journey.position};',`let pos={...s.journey.position};
 if(meta.stops&&!g.isWalkable(grid,pos)){
   const [x,y]=orders.def[key].home;
   pos={x,y};const moved=commit(()=>{s.journey.position={x,y}});
   if(!moved.ok)throw Error(moved.message);
 }`);
 patch('function location(){',`function location(){
  if(meta.stops){
   const building=indoor?.room(pos);if(building)return building;
   const label=meta.stops.find(([,x,y])=>x===pos.x&&y===pos.y)?.[0];
   const service=services.gathering.find(o=>o.map===key&&o.x===pos.x&&o.y===pos.y);
   if(service)return {name:service.name==='桦树'?'红桦林':service.name==='雪银矿'?'戴云山':'山径',description:service.description};
   if(label)return {name:label,description:Object.values(meta.locations).find(l=>l.name===label)?.desc||label};
  }`);
 patch('if(occluded)cart();',`if(occluded){cart();if(meta.stops&&!indoor?.room(pos)){ctx.save();ctx.shadowColor='#f6d392';ctx.shadowBlur=6;ctx.drawImage(actor.canvas,point.x-48,point.y-98);ctx.restore();}}`);
 patch('player.hidden=!occluded;','player.hidden=!occluded||!!meta.stops&&!indoor?.room(pos);');
 return require('./moon-view.cjs')(js.replace('/*STYLE*/',()=>require('fs').readFileSync(__dirname+'/orders.css','utf8').trim().replaceAll('\n',' ')))
};
function client(){
 function moonPortrait(name){
  const dialog=overlay.querySelector('.wv-dialog-npc');
  if(!dialog)return;
  const person=meta.npcs.find(n=>n.name===name);
  const src=person&&moonFaces[person.id];
  const paper=dialog.querySelector('.wv-dialog-paper');
  if(src){
   const face=new Image();
   face.className='jh-portrait';face.alt=name;face.src=src;paper.prepend(face)
  }
  dialog.classList.add('moon-talk');
  const style=document.createElement('style');
  style.textContent=`
  .jh-overlay .moon-talk{left:159px;top:75px;width:662px}
  .jh-overlay .moon-talk .wv-dialog-paper{box-sizing:border-box;min-height:146px;padding:14px 37px 18px 30px}
  .jh-overlay .moon-talk .jh-portrait{left:28px;top:18px;width:99px;height:112px;object-fit:contain}
  .jh-overlay .moon-talk h2{margin:0 0 5px 122px;line-height:30px;font-size:24px}
  .jh-overlay .moon-talk .wv-line{font-size:20px;line-height:27px;min-height:75px;margin-left:116px}
  .jh-overlay .moon-talk .wv-dialog-paper:not(:has(.jh-portrait)) :is(h2,.wv-line){margin-left:6px}
  .jh-overlay .moon-talk .ws-choices{top:calc(100% + 9px);left:441px;gap:9px;max-height:323px}
  .jh-overlay .moon-talk .ws-choices button{font-size:21px;min-height:52px;padding:7px 4px}
  .jh-overlay .moon-talk:has([data-choice])>[data-close]{display:none}
  `;
  dialog.append(style)
 }
 const dateCN=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});
 const orderState=k=>orders.read(s,k,dateCN());
 const here=(k,t)=>orders.at(s,k,t.x,t.y);
 function orderEnv(){
  return {date:dateCN(),night:WangyouVillageLife.time(s).night,teach(state,id){
    const skill=WangyouKungfu.catalog[id];
    if(!skill)return {ok:false,message:'武学库缺少此招，请检查资源。'};
    if(WangyouKungfu.find(state,id))return {ok:true,message:'温习'+skill.name};
    const n=state.bag[skill.book];state.bag[skill.book]=(n||0)+1;
    const result=WangyouKungfu.learn(state,state,id);
    if(n===undefined)delete state.bag[skill.book];else state.bag[skill.book]=n;
    return result
  }}
 }
 let orderPin=null;
 function carried(k,r,t){
  if(!r.step)return '';
  if(k==='lingyue')return ({offer:'一壶净水',cook:r.errandVersion===2?'莲藕 ×3':'白花',shelf:'木材 ×4',light:'桐油',pay:'师门回帖'})[t.op]||'差事签';
  if(k==='yz')return ({pay:'案卷与物证',identify:'目击口供',arrest:'缉捕令'})[t.op]||'空白案卷';
  if(t.op==='pay')return '签收回执';
  if(t.op==='guard'||t.op==='deliver')return ['蓝印鱼篓','白印绸布','朱印药箱'][r.count%3];
  return '巨鲸镖单'
 }
 function pinOrder(t){
  const r=orderState(key),carry=carried(key,r,t);
  orderPin={t,carry,freight:key==='qz'&&['guard','deliver'].includes(t.op)};
  const strip=stage.querySelector('[data-order-pin]')||document.createElement('button');
  strip.dataset.orderPin='1';strip.setAttribute('aria-label','查看当前事务');
  strip.style.cssText='position:absolute;left:4%;top:44%;width:205px;z-index:3;text-align:left;color:#fff0cd;background:linear-gradient(90deg,#1e1b13e8,#2921169c);border:0;border-left:3px solid #d4aa66;border-radius:1px;padding:6px 10px;font:700 17px/1.42 KaiTi,serif;cursor:pointer';
  strip.innerHTML='<span style="color:#edc479">'+esc(orders.def[key].name)+' · '+esc(orders.def[key].ranks[r.rank])+'</span><br>'+esc(t.who)+'　'+t.x+','+t.y+(carry?'<br><span style="color:#e3d9ad">携带　'+esc(carry)+'</span>':'');
  strip.onclick=()=>{if(!busy&&overlay.hidden&&!moving)book(key)};
  if(!strip.parentNode)stage.append(strip)
 }
 function paintOrder(point){
  if(!orderPin)return;
  const {t,freight}=orderPin;
  ctx.save();
  if(t.op!=='rest'&&revealed.has(t.y*meta.width+t.x)){
   const q=screen(project(t.x,t.y));
   ctx.lineWidth=2;ctx.strokeStyle='#ffda8e';ctx.fillStyle='#f4c47525';
   ctx.beginPath();ctx.moveTo(q.x-37,q.y);ctx.lineTo(q.x,q.y-18);ctx.lineTo(q.x+37,q.y);ctx.lineTo(q.x,q.y+18);ctx.closePath();ctx.fill();ctx.stroke();
  }
  if(freight){
   ctx.translate(point.x-28,point.y+1);ctx.scale(.53,.53);
   renderer.tile(ctx,3620,0,0,false)
  }
  ctx.restore()
 }
 let moonTrails;
 function orderButtons(button){
  if(key==='lingyue'){
   const t=orders.next(key,orderState(key));
   const tracker=stage.querySelector('.wy-quest');
   tracker.querySelector('b').textContent='◆ '+t.title;
   tracker.querySelector('span').textContent=t.op==='rest'?t.text:t.who+'（'+t.x+','+t.y+'）';
   tracker.onclick=()=>{
    if(moving||busy||!overlay.hidden||t.op==='rest')return;
    if(!here(key,t))return ride(key,t.x,t.y);
    const person=meta.npcs.find(n=>n.name===t.who&&n.x===pos.x&&n.y===pos.y);
    if(person)npc(person);else moonStep(t)
   };
   // 只调整已有问路列表的顺序，问路本身不接单、不结算。
   moonTrails??=meta.trails;
   meta.trails=[[t.who,t.x,t.y],...moonTrails.filter(a=>a[0]!==t.who||a[1]!==t.x||a[2]!==t.y)];
   if(here(key,t)&&t.op!=='rest'&&!meta.npcs.some(n=>n.name===t.who&&n.x===pos.x&&n.y===pos.y))
    button(t.op==='lotus'?'采莲藕':t.title,'wy-item',()=>moonStep(t));
   localButton(button);
   return
  }
  if(!meta.stops&&key!=='xyl_gate'&&(meta.interior||key.startsWith('xyl_')||key.startsWith('mmyj')||key==='jxz'))return;
  button('门派势力','wy-item',()=>book());
  if(meta.stops)button('每日任务','wy-item',()=>book(key,'daily'));
  if(!meta.stops)return;
  const t=orders.next(key,orderState(key));pinOrder(t);
  if(here(key,t)&&t.op!=='rest'){
   button(t.title,'wy-npc',()=>book(key));
   const action=stage.querySelector('.wy-actions').lastElementChild;
   if(t.title.length>4)action.style.fontSize=(t.title.length>=7?'13px':'15px')
  }
  if(orders.at(s,key,...orders.def[key].shop))button('兑换物资','wy-item',()=>book(key,'store'));
  if(key==='qz'&&orders.at(s,key,11,15))button('血衣楼','wy-item',()=>ride('xyl_gate',4,4));
  localButton(button)
 }
 function moonStep(t){
  const r=orderState(key);
  const act=choice=>execute(key,{seq:r.seq,op:t.op,choice},t);
  const opts=t.answers?t.answers.map((label,i)=>[label,()=>act(i)]):[[t.title,()=>act()]];
  say(t.who,t.text,[...opts,['离开',close]])
 }
 function moonContact(n){
  const r=orderState(key),t=orders.next(key,r),actions=[];
  const target=t.who===n.name&&here(key,t);
  let line=target?t.text:n.guide;
  if(n.id==31202){
   line='今日已办 '+r.today+' / '+orders.quota(key,r)+' 件，现有贡献 '+r.bank+'。';
   actions.push(['门派任务',()=>{
    if(!r.teacher||r.step&&!target||r.today>=orders.quota(key,r)&&!r.step)
     return say(n.name,!r.teacher?'先完成拜师礼。':r.step?t.text+'　'+t.who+'（'+t.x+','+t.y+'）':'今日的差事已结清。',[['告辞',close]]);
    if(!target)return execute(key,{seq:r.seq,op:'more',day:r.date},null);
    moonStep(t)
   }])
  }else if(target){
   if(t.answers)actions.push(...t.answers.map((a,i)=>[a,()=>execute(key,{seq:r.seq,op:t.op,choice:i},t)]));
   else actions.push([t.title,()=>execute(key,{seq:r.seq,op:t.op},t)])
  }
  if(n.id==31220&&r.rank){
   if(!r.paid)actions.push(['领取俸例',()=>execute(key,{seq:r.seq,op:'salary',day:r.date},null)]);
   actions.push(['兑换物资',()=>say(n.name,'现有贡献 '+r.bank+'。',[
    ...orders.def[key].goods.map(([,name,num,cost],goods)=>[name+'×'+num+'（'+cost+'）',()=>execute(key,{seq:r.seq,op:'buy',goods},null)]),
    ['返回',()=>moonContact(n)]
   ])])
  }
  if(!actions.length)return false;
  if(!n.guide)actions.push(['其他事务',()=>normalNpc(n)]);
  say(n.name,line||n.name,[...actions,['告辞',close]]);
  return true
 }
 function contact(n){
  if(!meta.stops)return false;
  if(key==='lingyue')return moonContact(n);
  const t=orders.next(key,orderState(key)),target=t.who===n.name&&here(key,t),shop=orders.def[key].shop[2]===n.name;
  const stall=services.shops.find(sh=>sh.map===key&&sh.x===pos.x&&sh.y===pos.y&&sh.npcName===n.name);
  const clerk=key==='lingyue'&&n.id==31202;
  const cargoDesk=key==='qz'&&n.id==40015;
  if(!target&&!shop&&!stall&&!clerk&&!cargoDesk)return false;
  const actions=[];
  if(target)actions.push([t.title,()=>book(key)]);
  if(clerk||shop||cargoDesk)actions.push(['每日任务',()=>book(key,'daily')]);
  if(shop)actions.push(['兑换物资',()=>book(key,'store')]);
  if(stall)actions.push(['买卖',()=>serviceUI.shop(stall)]);
  if(!n.guide)actions.push(['其他事务',()=>normalNpc(n)]);
  actions.push(['告辞',close]);say(n.name,target?t.text:n.guide||'看看今日库中的物资。',actions);return true
 }
 async function ride(k,x,y){
  if(moving||busy||loading||stopped)return toast('请先停步。');
  if(Escort.active(s.journey.escort)||s.journey.battle||s.journey.dialogue||s.journey.encounters?.pending)return toast('请先完成当前护镖、战斗或对话。');
  close();
  if(key===k){if(pos.x!==x||pos.y!==y)go({x,y});else panel();return}
  tracking=false;
  try{await changeMap(k,{x,y})}catch(e){toast('未能抵达：'+e.message)}
 }
 function book(k=orders.def[key]?key:'lingyue',tab='quest',feedback=''){
  if(stopped||busy||moving){if(moving)toast('停步后再查看。');return}
  const d=orders.def[k],r=orderState(k),t=orders.next(k,r),there=here(k,t),events=[];
  const b=(label,fn,mode='',disabled=false)=>'<button class="'+mode+'" data-action="'+(events.push(fn)-1)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
  const link=(x,y)=>ride(k,x,y);
  const nav=(x,y)=>key===k?b('前往'+x+','+y,()=>link(x,y),'primary'):b('乘车去'+d.map,()=>link(...d.home),'primary');
  const decline=orders.guard(s,k,t,orderEnv());
  let body='';
  if(k==='qz'&&(tab==='supplies'||tab==='helpers')){
   const supply=tab==='supplies';
   const rows=supply?Object.entries(orders.supplies).map(([id,n])=>[Number(id),n+' ×'+(s.bag[id]||0),!(s.bag[id]>0)]):orders.helpers(s).map(([name,c])=>[name,name+' '+c.cultivation.level+'级',false]);
   const options=rows.map(([choice,label,disabled])=>b(label,()=>execute(k,{op:supply?'supply':'dispatch',seq:r.seq,day:r.date,choice},null),'',disabled));
   body='<h2>'+(supply?'提供物资 · 每次一份':'委托伙伴 · 五分钟')+'</h2><div class="routes" style="max-height:154px;overflow:auto">'+(options.join('')||'没有符合条件的伙伴')+'</div><footer>'+b('返回每日',()=>book(k,'daily'))+'</footer>';
  }else if(tab==='daily'){
   const a=orders.daily(k,r,s),buttons=[];
   const jump=(label,x,y,op,choice)=>buttons.push(orders.at(s,k,x,y)?b(label,()=>execute(k,{seq:r.seq,op,choice,day:r.date},null),'primary'):nav(x,y));
   if(k==='qz'&&r.rank&&!r.step&&!r.dispatch&&orders.capacity(r)){
    if(orders.at(s,k,22,10)){
     buttons.push(b('提供物资',()=>book(k,'supplies'),'primary'),b('伙伴运镖',()=>book(k,'helpers'),'primary'))
    }else buttons.push(nav(22,10))
   }
   const active=t.length||t.op==='rest';
   if(k==='lingyue'&&r.rank&&!r.paid)jump('领俸例',17,16,'salary');
   if(k==='lingyue'&&r.teacher&&!active&&r.today<orders.quota(k,r))jump('继续领差',23,16,'more');
   buttons.push(b(active?t.title:'查看 · '+t.title,()=>book(k),'primary'));
   body='<h2>'+esc(a.title)+'</h2><div class="daily-info">'+esc(a.info)+'</div><footer>'+buttons.join('')+'</footer>';
  }else if(tab==='quest'){
   const action=choice=>execute(k,{seq:r.seq,op:t.op,choice},t);
   let controls='';
   if(t.op==='rest')controls=b('查看兑换',()=>book(k,'store'),'primary');
   else if(!there)controls=nav(t.x,t.y);
   else if(decline)controls=decline.includes('夜间')?b('歇到辰时',()=>{
     const res=commit(()=>WangyouVillageLife.sleep(s,4));panel();book(k,tab,res.message)
    },'primary'):'';
   else if(t.answers)controls=t.answers.map((a,i)=>b(a,()=>action(i),'primary')).join('');
   else controls=b(t.enemies?'开始战斗':t.title,()=>action(),'primary');
   const marks=t.length?'<em>'+t.index+' / '+t.length+'</em>':'';
   body='<h2>'+marks+esc(t.title)+'</h2><strong>'+esc(d.map+' · '+t.who+'（'+t.x+','+t.y+'）')+'</strong><p>'+esc(decline||t.text)+'</p><footer>'+controls+'</footer>';
  }else if(tab==='store'){
   const [x,y,who]=d.shop,local=orders.at(s,k,x,y);
   body='<h2>'+who+' · '+x+','+y+'</h2>'+d.goods.map(([id,name,n,cost,rank],i)=>{
    const why=r.bought.includes(id)?'已兑换':r.rank<rank?d.ranks[rank]:r.bank<cost?'不足':'';
    return '<div class="deal"><span>'+esc(name)+' ×'+n+'</span><small>'+cost+' '+d.unit+'</small>'+b(why||'兑换',()=>execute(k,{seq:r.seq,op:'buy',goods:i},null),'primary',!!why||!local)+'</div>'
   }).join('')+'<footer>'+(local?'每种物资每日限兑一次':nav(x,y))+'</footer>';
  }else if(tab==='log'){
   body='<h2>往来簿</h2><div class="journal">'+(r.record.map(e=>'<p><small>'+esc(e.day.slice(5))+'</small>　'+esc(e.text)+'</p>').join('')||'<p>尚无往来。</p>')+'</div>'
  }else{
   body='<h2>驿路 · '+d.map+'</h2><div class="routes">'+maps.maps[k].stops.map(([name,x,y])=>b(name,()=>link(x,y),'',key!==k)).join('')+'</div><footer>'+(key!==k?nav(...d.home):k==='qz'?b('血衣楼山门',()=>ride('xyl_gate',4,4),'primary'):b('回到入口',()=>link(...d.home),'primary'))+'</footer>'
  }
  const cargo=carried(k,r,t);
  const extra=r.teacher?' · '+r.teacher+'门下':'';
  close();overlay.hidden=false;overlay.dataset.page='talk';
  overlay.innerHTML='<style>/*STYLE*/</style><section class="guild" role="dialog" aria-label="门派势力" style="--ink:'+d.color+'"><header><span>江湖行记</span>'+Object.entries(orders.def).map(([id,x])=>b(x.name,()=>book(id,tab),id===k?'active':'')).join('')+b('收起',close)+'</header><div class="guild-body"><aside><i>'+d.badge+'</i><strong>'+d.ranks[r.rank]+'</strong><p>'+esc(d.map+extra)+'</p><hr><p>'+d.unit+'　'+r.bank+'</p><p>'+(k==='qz'?'好感':'累计')+'　'+r.total+'</p><p>今日　'+(k==='qz'?r.earned+' / '+r.cap:r.today+' / '+orders.quota(k,r))+'</p></aside><article><nav>'+[['quest','事务'],['daily','每日'],['store','兑换'],['log','记录'],['travel','驿路']].map(([id,n])=>b(n,()=>book(k,id),id===tab?'on':'')).join('')+'</nav>'+body+'</article></div><div class="notice" role="status">'+esc(feedback||'每日零点更新委托与库存　·　按北京时间计')+'</div></section>';
  overlay.querySelectorAll('[data-action]').forEach(el=>el.onclick=events[+el.dataset.action]);
  // 页面关闭或换页时旧定时器自行失效。计时以实际截止时间为准。
  const view=overlay.querySelector('.guild'),until=r.dispatch?.due||r.retryAt;
  if((tab==='daily'||tab==='quest')&&until>Date.now()){
   const tick=()=>{
    if(!view.isConnected||overlay.hidden||stopped)return;
    if(Date.now()>=until){book(k,tab);return}
    const label=view.querySelector(tab==='daily'?'.daily-info':'article p');
    if(label)label.textContent=label.textContent.replace(/\d+ 秒/,Math.ceil((until-Date.now())/1000)+' 秒');
    setTimeout(tick,1000)
   };
   setTimeout(tick,1000)
  }
 }
 async function execute(k,event,t){
  if(moving||busy||loading||stopped)return;
  const settle=won=>{
   if(stopped)return;
   const res=commit(()=>orders.apply(s,k,{...event,op:event.op==='arrest'&&won===false?'failed':event.op,victory:won},orderEnv()));
   close();panel();
   if(k==='lingyue'){
    const r=orderState(k),next=orders.next(k,r);
    if(res.ok&&event.op==='more')return moonStep(next);
    const options=[];
    if(next.op!=='rest'&&!here(k,next))options.push([next.who+'（'+next.x+','+next.y+'）',()=>ride(k,next.x,next.y)]);
    if(res.ok&&event.op==='pay'&&r.today<orders.quota(k,r))options.push(['门派任务',()=>execute(k,{seq:r.seq,op:'more',day:r.date},null)]);
    options.push(['返回',close]);
    const summary=res.ok&&event.op==='pay'
     ?res.message+'。今日已办 '+r.today+' / '+orders.quota(k,r)+' 件，现有贡献 '+r.bank+'。'
     :res.message+(res.ok&&t&&next.op!=='rest'?'　'+next.text:'');
    return say(t?.who||'库房执事',summary,options)
   }
   book(k,event.op==='buy'?'store':event.day?'daily':'quest',res.message)
  };
  if(!t?.enemies)return settle(false);
  if(!here(k,t)||orderState(k).seq!==event.seq)return k==='lingyue'?close():book(k);
  close();busy=true;
  try{await battle.start({kind:'jianghu',background:meta.config.battleground,roster:t.enemies.map((id,i)=>({id,stand:[4,1,6][i]})),source:{gongLi:{1:100},noenergy:true,booty:false},energy:false,subenergy:false,onResult:settle})}
  catch(e){close();if(k==='lingyue')return toast(e.message);book(k,'quest','战斗未开始，进度已保留。'+e.message)}
 }
 function localButton(button){
  const loc=key+':'+pos.x+','+pos.y;
  const room=indoor?.room(pos);
  if(room){
   button(room.action,'wy-item',room.action==='歇脚'?sleep:()=>say(room.name,room.description,[['合上',close]]));
   return
  }
  const door=map.buildings?.find(a=>a.outside===pos.y*meta.width+pos.x);
  if(door)button('入内','wy-item',()=>go(indoor.point(door.inside)));
  if(['yz:13,21','qz:16,14'].includes(loc)){
   const inn=map.buildings.find(a=>a.action==='歇脚');
   button('进入客栈','wy-item',()=>go(indoor.point(inn.inside)))
  }
  if(loc==='qz:25,10')button('海钓','wy-item',()=>fishing.open({map:key,...pos,nearWater:true}));
  if(loc==='lingyue:16,20')button('望月','wy-item',()=>say('望月亭',WangyouVillageLife.time(s).night?'竹影落在泉上，月亮随水波一明一暗。':'云隙透出一线天光，远处是山门的青瓦。',[['离开',close]]));
  if(loc==='yz:15,34')button('察看烽火','wy-item',()=>say('烽火台','风从北关吹来，余烬边压着一枚断裂的铜钉。',[['离开',close]]))
 }
}
