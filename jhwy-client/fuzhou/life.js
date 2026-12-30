// Indoor menus keep the outdoor map and a fixed door as their origin.
function townLife({$,M,seen,save,visit,go,position,halt,dirty,raw}){
 const s=Object.assign({coin:120,hp:100,skill:0,day:1,night:false,bag:{米糕:1},log:[],flags:{},track:{},taken:{}},raw||{});
 let room=null,focus=null,timer=null,ticket=0;
 const bag=s.bag, memo=s.flags, stages=s.track;
 const rooms={
 '福州镖局':['陆镖师','签押桌','练功桩'],'南街布庄':['布庄掌柜','布架','织娘'],'春来茶楼':['茶博士','茶桌','楼上雅座'],'沈宅':['沈管家','内院石缸'],'回春堂':['药师','药柜','药碾'],'鞍铺':['鞍匠','退货架'],'南货店':['货郎','货箱'],
 '水碓房':['碓工','木轮','齿轴'],'稻香居':['里正','米缸'],'村塾':['阿穗','书案'],'竹隐寺':['知客僧','功德箱','经架'],'杉木场':['木匠','锯台','杉木堆'],'守林屋':['樵夫','柴垛'],'茶寮':['采茶女','茶炉','茶筐'],'焙茶院':['焙茶师','烘笼'],'榕下驿':['驿卒','驿簿'],'南街脚店':['店小二','客房','灶台'],'双柳渡':['船公','船期牌','船牌'],'船行':['阿蘅','账簿'],'渔舍':['老渔翁','渔网','篾篓']};
 const talkers={'沈管家':'院里的缸平日养莲。水干了，倒能看见缸底的铜钱。','鞍匠':'退下的马具都放在东架。铜扣记号得问镖局。','货郎':'带把镐出城，省得见了矿脉空手回来。','焙茶师':'炭火宁弱勿旺，茶叶才不焦。'};
 const stock={'布庄掌柜':{青布:16,麻线:6},'茶博士':{山茶:9,米糕:5},'卖鱼郎':{鲜鱼:11},'铁匠':{铁镐:28,柴刀:24},'药师':{金疮药:18,赤芍:7},'糕点师傅':{米糕:5,桂花糕:8},'店小二':{米糕:5,山茶:9},'货郎':{铁镐:28,柴刀:24,火折子:4},'鞍匠':{麻线:6,青布:16},'焙茶师':{山茶:9},'木匠':{柴刀:24}};
 const foods={米糕:10,桂花糕:16,山茶:12,金疮药:35};
 const resources={'赤芍':['采药','赤芍'],'野山参':['采药','野山参'],'石缝白花':['采药','白花'],'苎麻':['采集','苎麻'],'春茶':['采茶','茶芽'],'赤铜矿':['采矿','赤铜','铁镐'],'杉木堆':['伐木','杉木','柴刀'],'街心井':['打水','井水'],'村井':['打水','井水']};
 const finds={'内院石缸':'铜钱','退货架':'铜扣','米缸':'米糕','旧茶篓':'茶封','书案':'残页','茶桌':'短笺','药柜':'赤芍','船牌':'旧船牌','竹间奇石':'拓片','残碑':'莲纹拓片','码头木箱':'麻线','木轮':'木屑','齿轴':'旧木销','芦花滩':'断桨','风鸣洞':'石纹拓片','搁浅渔舟':'破网','洞旁木箱':'火折子','河岸木箱':'鲜鱼','茶山木箱':'山茶','果摊':'家书','封口陶罐':'山茶','铁砧':'赤铜','站牌':'路引','古井':'井水','茶炉':'山茶','草料车':'麻线','小茶摊':'米糕'};
 const prices={苎麻:4,赤铜:11,杉木:9,白花:4,竹叶:1,赤芍:3,野山参:15,茶芽:5,井水:1,鲜鱼:5,米糕:2,麻线:3,山茶:4,青布:8,火折子:2};
 // target, action, required item, consumed or issued, response
 const quests=[
 ['水路回单',25,['陆镖师','接下水路单','','水路单','去东桥外的渡口，把单子亲手交给船公。'],['船公','给予水路单','水路单','验讫回单','号码对得上。这是我按过指印的回单，交还镖局吧。'],['陆镖师','交回凭据','验讫回单','','水路的账清了。这是给你的脚钱。']],
 ['水碓停转',35,['里正','打听水碓','','','烦你进水碓房，搜一搜齿轴，带旧销去找木匠。'],['木匠','给予旧木销','旧木销','新木销','照着旧销削了一根新的，送给碓工试试。'],['碓工','装上木销','新木销','','木轮转起来了！今年这批米能按时磨完。']],
 ['山寺风声',28,['知客僧','询问风声','','','请去风鸣洞搜索石壁，拓下石纹。'],['知客僧','给予拓片','石纹拓片','','果然是祖师的莲印。山风从刻痕穿过，才会像笛声。']],
 ['雨前茶',22,['采茶女','接下采茶活','','','采一把春茶来，别折老叶。'],['采茶女','交付茶芽','茶芽','新茶','这一包刚焙好，请送给榕下驿的驿卒。'],['驿卒','给予新茶','新茶','','守夜正怕犯困，谢过姑娘，也谢过你。']],
 ['失网',19,['老渔翁','打听失网','','','去搁浅渔舟搜索船尾，见到我的网就捎回来吧。'],['老渔翁','归还渔网','破网','','认得这绳结。补两针还能使。']]];
 const guides={'旧木销':'水碓房','石纹拓片':'风鸣洞','茶芽':'春茶','破网':'搁浅渔舟'};
 const target=q=>{let a=q[2+(stages[q[0]]||0)];return a&&(!bag[a[2]]&&guides[a[2]]||a[0])};
 const isNpc=n=>!!talkers[n]||M.byName.get(n)?.t===2;
 const add=(n,d=1)=>{if(!n)return;bag[n]=(bag[n]||0)+d;if(!bag[n])delete bag[n]};
 function sync(note){
  if(note){s.log.unshift('第'+s.day+'日 · '+note);s.log.length=Math.min(s.log.length,30)}
  const q=quests.find(q=>stages[q[0]]&&target(q))||quests.find(target);
  $('track').textContent=q?q[0]+'　·　'+target(q):'委托已结清';
  $('hp').textContent='体力 '+s.hp+'/100';$('cash').textContent=s.coin+' 文';$('level').textContent='历练 '+s.skill;
  $('time').textContent='第'+s.day+'日　'+(s.night?'戌时':'辰时');save(s);dirty()
 }
 function close(){ticket++;clearTimeout(timer);$('talk').hidden=true}
 function button(root,label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(b.isConnected)fn()};root.append(b);return b}
 function portrait(el,n){
  const person=M.byName.get(n);
  if(person?.t===2)el.style.setProperty('--icon','var(--portrait'+person.i+')');
  else el.style.removeProperty('--icon')
 }
 function panel(n,text,arr=[],label='关闭',fn=close){
  close();portrait($('talk'),n);$('talk').dataset.kind=isNpc(n)?'人':rooms[n]?'屋':'物';$('menu').hidden=true;$('title').textContent=n;$('body').textContent=text;$('talk').hidden=false;
  const out=$('options');out.replaceChildren();
  for(const [name,action] of arr)button(out,name,action);
  button(out,label,fn);$('talk').scrollTop=0
 }
 function later(n,verb,fn){
  const origin=position().join(),at=room;
  panel(n,'正在'+verb+'……',[],'取消');const id=ticket;
  timer=setTimeout(()=>{if(id===ticket&&room===at&&origin===position().join())fn()},3000)
 }
 function search(n,open=false){
  let k='搜过'+n;
  if(memo[k])return panel(n,open?'箱子已经空了。':'这里已经仔细搜过了。');
  later(n,open?'开箱':'搜索',()=>{
   const item=finds[n]||({'药碾':'赤芍','经架':'残页','货箱':'麻线','井水':'井水','篾篓':'鲜鱼','木料':'杉木','米缸':'米糕','锯台':'杉木','灶台':'米糕','柜台':'铜钱','船期牌':'旧船票','鱼摊':'鲜鱼','旧书摊':'残页','茶筐':'茶芽','晒网架':'麻线','晒布架':'苎麻','赤芍':'草籽'})[n];memo[k]=true;
   const coin=open?12:item==='铜钱'?6:0;s.coin+=coin;
   if(item&&item!=='铜钱')add(item);
   const result=[item&&item!=='铜钱'?item+' × 1':'',coin?coin+' 文':''].filter(Boolean).join('、');
   sync(result?n+'取得 '+result:'搜索了'+n);panel(n,result?'获得 '+result:'没发现可带走的东西。')
  })
 }
 function gather(n){
  const [verb,item,tool]=resources[n];
  if(tool&&!bag[tool])return panel(n,'需要'+tool+'，可在铁匠或南货店处买到。');
  if(s.taken[n]===s.day)return panel(n,'今日已取过，明日再来。');
  if(s.hp<5)return panel(n,'体力不足，吃些干粮或去脚店歇息吧。');
  later(n,verb,()=>{s.hp-=5;s.taken[n]=s.day;add(item);sync(verb+'获得 '+item);panel(n,'获得 '+item+' × 1，体力 −5。')})
 }
 function trade(n,sell=false){
  const rows=Object.entries(sell?prices:stock[n]).filter(([item])=>!sell||bag[item]);
  panel(n,(sell?'出售':'购买')+'　身上有 '+s.coin+' 文。'+(!rows.length?' 暂无可售物品。':''),[
  ...rows.map(([item,p])=>[item+' '+p+'文'+(sell?' ×'+bag[item]:''),()=>{
   if(!sell&&s.coin<p)return panel(n,'铜钱不足。',[],'返回',()=>trade(n));
   if(sell&&!bag[item])return;
   s.coin+=sell?p:-p;add(item,sell?-1:1);sync((sell?'卖出':'买入')+item);trade(n,sell)
  }]),[sell?'购买':'出售',()=>trade(n,!sell)]],'返回',()=>person(n))
 }
 function act(q){
  const k=q[0],step=stages[k]||0,[n,verb,need,give,msg]=q[2+step];
  if(need&&!bag[need])return panel(n,'还缺'+need+'。'+(guides[need]?'去'+guides[need]+'看看。':''));
  add(need,-1);add(give);stages[k]=step+1;const done=!target(q);
  if(done){s.coin+=q[1];s.skill+=10}
  sync(k+' · '+verb);panel(n,msg+(give?'\n获得 '+give:'')+(done?'\n委托完成，获得 '+q[1]+' 文，历练 +10。':''))
 }
 function sleep(){
  if(s.coin<8)return panel('客房','住宿需八文钱。');
  s.coin-=8;if(s.night)s.day++;s.night=!s.night;s.hp=100;sync('脚店歇息');refresh();panel('客房',s.night?'更鼓响了，街灯亮起来了。':'天已大亮，城外的草药又能采了。')
 }
 const nightRoom={'布庄掌柜':'南街布庄','阿穗':'村塾','碓工':'水碓房','知客僧':'竹隐寺','船公':'双柳渡','药师':'回春堂','镖师':'福州镖局','陆镖师':'福州镖局','茶博士':'春来茶楼','木匠':'杉木场','老渔翁':'渔舍','采茶女':'茶寮','驿卒':'榕下驿','阿蘅':'船行','里正':'稻香居','樵夫':'守林屋','店小二':'南街脚店'};
 function redirect(n){return s.night&&nightRoom[n]||n}
 function person(n){
  const info=M.byName.get(n)?.desc||talkers[n],rows=[];
  rows.push(['打听',()=>panel(n,'想问些什么？',[
   ['附近去处',()=>panel(n,info,[],'返回',()=>person(n))],
   ...quests.filter(q=>q.slice(2).some(a=>a[0]===n)).map(q=>[q[0],()=>panel(n,!target(q)?'这事已经办妥，多谢。':stages[q[0]]?q[1+stages[q[0]]][4]:info,[],'返回',()=>person(n))]),
   ['投宿',()=>panel(n,'往南过牌楼，榕下驿旁的脚店收宿客，八文一晚。',[],'返回',()=>person(n))]
  ],'返回',()=>person(n))]);
  if(stock[n])rows.push(['买卖',()=>trade(n)]);
  if(n==='店小二')rows.push(['住宿 · 8文',sleep]);
  for(const q of quests){const a=q[2+(stages[q[0]]||0)];if(a?.[0]===n)rows.push([a[1],()=>act(q)])}
  panel(n,info,rows,'告辞')
 }
 function inspect(n,desc){
  if(isNpc(n))return person(n);
  const rows=[];
  if(resources[n])rows.push([resources[n][0],()=>gather(n)]);
  if(n==='客房')rows.push(['歇息 · 8文',sleep]);
  if(n==='练功桩')rows.push(['练拳',()=>{if(s.hp<10)return panel(n,'体力不足。');s.hp-=10;s.skill+=2;sync('练拳');panel(n,'练了十趟直拳，体力 −10，历练 +2。')}]);
  if(n==='茶炉'||n==='药碾')rows.push([n==='茶炉'?'煮茶':'制药',()=>{const a=n==='茶炉'?'茶芽':'赤芍',b=n==='茶炉'?'山茶':'金疮药';if(!bag[a]||!bag.井水)return panel(n,'还需 '+a+'、井水各一份。');add(a,-1);add('井水',-1);add(b);sync('制得'+b);panel(n,'获得 '+b)}]);
  const chest=n.endsWith('木箱');
  rows.push([chest?'开箱':'搜索',()=>search(n,chest)]);
  panel(n,desc||({'齿轴':'齿轮偏了半寸，轴底压着东西。','木轮':'轮齿间塞着水草。','茶炉':'炉上的砂壶还热着。','药碾':'石槽边有捣碎的药草。','退货架':'皮鞍的搭扣下垂着两根蓝线。','灶台':'炉膛里压着一层热灰。','客房':'窗外就是驿道。'}[n]||'在'+(room?.name||M.zone(...position()))+'，你俯身细看'+n+'。'),rows)
 }
 function enter(o){focus=o;seen.add(o.name);sync();if(rooms[o.name]){room=o;close();refresh()}else{refresh();inspect(o.name,o.desc)}}
 function leave(){
  close();const door=room;room=focus=null;refresh();
  if(door){const [x,y]=position();const out=M.dirs.map(([a,b])=>[x+a,y+b]).find(p=>M.open.has(M.key(...p)));if(out)go(out)}
 }
 function refresh(){
  const root=$('here');root.replaceChildren();
  function row(icon,name,fn,hot=false){const b=button(root,name,fn),el=document.createElement('span');portrait(el,name);el.dataset.kind=icon;el.textContent=icon;b.prepend(el);if(hot)b.className='hot'}
  if(room){const n=room.name;row('屋',n,()=>inspect(n,room.desc),true);
   for(const item of rooms[n])row(isNpc(item)?'人':'物',item,()=>{seen.add(item);sync();inspect(item,M.byName.get(item)?.desc)});
   row('出','走出房屋',leave);return
  }
  const [x,y]=position(),dist=o=>Math.hypot(x-o.to[0],y-o.to[1]);
  const here=M.stops.filter(o=>redirect(o.name)===o.name&&(dist(o)<=3.2||o===focus)).sort((a,b)=>dist(a)-dist(b));
  const ground=M.tiles.find(t=>t.x===x&&t.y===y),kind=({stone:'石板路',soil:'土路',deck:'桥面',grass:'草地'})[ground?.type]||'路面';
  for(const o of here)row(o.t===0?'屋':o.t===2?'人':'物',o.name,()=>dist(o)===0?enter(o):visit(o.name),dist(o)===0);
  row('地',kind,()=>inspect(kind+'（'+(x+32)+','+(y+32)+'）','脚下是'+kind+'，四周可仔细搜寻。'))
 }
 function stopped(){close();room=focus=null;refresh()}
 function arrive(o){focus=o;if(o)enter(o);else refresh()}
 function bagUI(){const items=Object.keys(bag);panel('包裹',items.length?'点物品查看或使用。':'包裹空空如也。',items.map(n=>[n+' ×'+bag[n],()=>panel(n,foods[n]?'食用可恢复 '+foods[n]+' 点体力。':prices[n]?'商铺收购价 '+prices[n]+' 文。':'随身携带，办事时可用。',foods[n]?[['使用',()=>{if(s.hp>=100)return panel(n,'体力已满。',[],'返回',bagUI);add(n,-1);s.hp=Math.min(100,s.hp+foods[n]);sync('使用'+n);bagUI()}]]:[],'返回',bagUI)]))}
 function tasks(){panel('任务','选一件事查看进展。',quests.map(q=>[(target(q)?stages[q[0]]?'在办':'可接':'已结')+' · '+q[0],()=>{
  const n=target(q);panel(q[0],!n?'此事已了。':(stages[q[0]]?q[1+stages[q[0]]][4]:'找'+n+'打听。'),n?[['前往'+n,()=>visit(n)]]:[],'返回',tasks)
 }]))}
 $('bag').onclick=bagUI;$('tasks').onclick=tasks;
 $('profile').onclick=()=>panel('行旅','体力 '+s.hp+'/100　历练 '+s.skill+'\n铜钱 '+s.coin+' 文　办完委托 '+quests.filter(q=>!target(q)).length+' 件');
 $('journal').onclick=()=>panel('经历',s.log.slice(0,10).join('\n')||'尚无记事。');
 return {s,redirect,arrive,enter,refresh,close,stopped,sync,tasks,target,quests,leave,indoor:()=>!!room}
}
