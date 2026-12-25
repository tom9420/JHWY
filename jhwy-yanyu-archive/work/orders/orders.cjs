'use strict';
// 服务端测试与游戏内共用同一套规则。所有改动交给游戏的 commit 事务落盘。
module.exports=function orders(){
 const def={
  lingyue:{name:'泠月宫',map:'明月山',unit:'贡献',color:'#794362',ranks:['未入门','外门弟子','内门弟子','已出师'],home:[29,16],shop:[17,16,'库房执事'],goods:[[3043,'金银花',3,10,1],[3053,'何首乌',2,20,2],[2618,'灵虚丹',2,35,3]],badge:'月'},
  yz:{name:'六扇门',map:'幽州',unit:'功勋',color:'#943a24',ranks:['未投帖','无名小捕','铜牌捕快','银牌捕快','金牌捕快','神捕'],home:[17,13],shop:[23,15,'王飞虎'],goods:[[3012,'松木',5,10,1],[3024,'雪银',3,25,2],[2618,'灵虚丹',3,40,3]],badge:'捕'},
  qz:{name:'巨鲸帮',map:'泉州',unit:'功劳',color:'#236062',ranks:['萍水相逢','初识','友善','亲密'],home:[21,23],shop:[21,11,'傅九三'],goods:[[2115,'鱼饵',8,10,1],[3043,'金银花',5,20,2],[3024,'雪银',4,40,3]],badge:'鲸'}
 };
 const limit=3;
 const supplies={3012:'松木',3013:'桐木',3014:'翠竹',3022:'赤铜',3023:'黑铁',3024:'雪银'};
 const helpers=s=>Object.entries(s.companions||{}).filter(([name,c])=>c.cultivation?.level>=50&&!c.busy&&!c.away&&!c.injured);
 const capacity=r=>Math.max(0,(r.cap||1000)-(r.earned||0));
 function credit(r,n){
  const gain=Math.min(n,capacity(r));
  r.earned+=gain;r.total+=gain;r.bank+=gain;
  r.rank=r.total>=180?3:r.total>=60?2:1;
  return gain
 }

 const merits=[[],[15,15,25],[30,30,50],[45,45,75],[60,60,100],[75,75,125]];
 const advance=[0,150,1200,4500,7200];
 const failureWait=600000;

 // 试玩的已出师只完成一次出师，按内门档计算，不冒充掌门弟子。
 function quota(k,r){if(k==='qz')return r.today+Math.ceil(capacity(r)/500);if(k==='yz'&&r.master)return 1;if(k==='lingyue')return r.rank>=2?8:10;return 3}
 function reward(k,r){
  if(k==='qz')return Math.min(500,capacity(r));
  if(k==='yz')return r.award??merits[r.rank]?.[r.today]??0;
  if(k==='lingyue')return (r.rank>=2?125:100)+(r.today+1===quota(k,r)?(r.rank>=2?100:50):0);
  return 60}
 function daily(k,r,s){
  if(k==='qz')return {title:'聚义厅 · 陆飞（22,10）',info:!r.rank?'先在海江河处结识巨鲸帮，再到聚义厅。\n试玩省略洛阳运镖前置。':
   '今日功劳 '+r.earned+' / '+r.cap+'　余 '+capacity(r)+' 点'+
   '\n物资每份 10 点，运镖 500 点、3000 文。'+
   '\n'+(r.dispatch?r.dispatch.name+' 正在运镖，'+(r.dispatch.due>Date.now()?'约 '+Math.ceil((r.dispatch.due-Date.now())/1000)+' 秒后可交单。':'已可交单。'):r.step?'亲自押运中，先结清这趟镖。':'可委托 50 级以上伙伴，耗时五分钟。')+
   '\n功劳按剩余额度发放，路线沿用本地试玩。'};

  if(k==='yz'){
   const need=advance[r.rank];
   return {title:'六扇门 · 缉捕令',info:!r.rank?'先在白天向南宫玉递帖，验牌、校场考核后领腰牌。\n试玩从幽州开始，省略成都前置。':
    '今日 '+r.today+' / '+quota(k,r)+'　'+(r.master?'百级神捕，每日一案':'三案功勋 '+merits[r.rank].join(' / '))+
    '\n'+(need?'晋升'+def.yz.ranks[r.rank+1]+'还需 '+Math.max(0,need-(r.progress||0))+' 功勋。':'已是神捕。')+
    '\n'+(r.retryAt>Date.now()?'失手后暂缓受理，剩余 '+Math.ceil((r.retryAt-Date.now())/1000)+' 秒。':'交令当日扣次数，跨日保留接案奖励。')+'\n幽州本地案情与领案地点沿用试玩设计。'}
  }
  if(k==='lingyue')return {title:'清晖殿 · 赵月芙（23,16）',info:(!r.teacher?'先入门、择师并完成拜师礼。':('今日 '+r.today+' / '+quota(k,r)+'　每件 '+(r.rank>=2?125:100)+' 贡献，满额另奖 '+(r.rank>=2?100:50)+'。'))+'\n库房（17,16）　'+(!r.rank?'入门后可领俸例':r.paid?'今日俸例已领':'可领俸例 '+(r.rank>=2?100:50)+' 文')+'\n伙房帮厨、修灯座、清理石像、修书架。\n'+(r.rank===3?'试玩出师后沿用内门档。':'完成差事后回清晖殿交差。')};
  return {title:def[k].name,info:'完成入门后可在此查看今日任务。'}}

 const weapons={sword:[21410,'泠月剑法','剑宗'],palm:[21450,'飘雪穿云掌','掌宗']};
 function read(s,k,date){
  const old=s.journey.orders?.[k];
  const r={rank:0,bank:0,total:0,count:0,step:0,seq:0,record:[],...old};
  if(r.date!==date){r.today=0;r.bought=[];r.paid=false;r.earned=0;r.date=date}
  if(k==='qz'){
   r.cap=1000+50*(Number.isSafeInteger(s.vip)&&s.vip>0?s.vip:0);
   r.earned??=Math.min(r.cap,r.today*60)
  }
  if(k==='yz'){
   r.master=r.rank===5&&s.cultivation?.level>=100;
   r.progress??=r.rank===1?r.total:0;
   if(r.blockedDay!==date)r.blockedDay=null
  }
  return r
 }
 const task=(op,x,y,who,title,text,more={})=>({op,x,y,who,title,text,...more});
 const quiz=(answers,answer)=>({answers,answer});
 const duel=(...enemies)=>({enemies});
 function moon(r){
  if(r.step&&r.errandVersion!==2)return legacyErrand(r);
  if(r.step||r.more)return errands(r);
  if(!r.rank)return task('join',12,9,'齐无月','拜入泠月','外门只收女弟子。入门之后先到两苑择师，习剑、习掌只择一脉。');
  if(!r.school)return task('school',12,9,'齐无月','选择师承','剑宗师承周清澜，掌宗师承赵南菁。选定后本档沿该脉修习。',{answers:['剑宗','掌宗']});
  const sword=r.school==='sword',mentor=sword?[12,14,'周清澜']:[21,13,'赵南菁'],art=weapons[r.school];
  if(!r.teacher)return task('teacher',...mentor,'行拜师礼','我授你'+art[1]+'。先接一件门中差事，再用贡献换取指点。');
  if(r.rank===1&&r.count&&!r.learned)return task('learn',...mentor,'请教'+art[1],'耗费 30 贡献。学成后在武功页查看，可自行选择上阵。',{art:art[0],cost:30});
  if(r.rank===1&&r.learned)return task('promote',12,9,'齐无月','晋入内门','已学本门武学，累计贡献达到 60。凭师父的手书晋入内门。');
  if(r.rank===2&&!r.test)return task('trial',21,20,'云韶苑前庭','木人试阵','云韶苑立有两具木人。破阵后回师父处复命，失手可再试。',duel(30663,30664));
  if(r.rank===2)return task('graduate',...mentor,'辞师出师','木人阵已破。传你泠月心法，今后仍可回山接取师门差事。',{art:23210});
  return errands(r)
 }
 // 已接旧差事沿用原来的交付物，交完后再切换到清晖殿。
 function legacyErrand(r){
  const old=[
   [task('spring',4,21,'神水池','汲取清泉','取用洁净壶。',quiz(['洁净壶','药壶'],0)),task('offer',16,20,'望月亭','换水焚香','交付净水。')],
   [task('flower',24,8,'花田','挑选花材','采白花。',quiz(['紫花','白花','红花'],1)),task('cook',15,25,'伙房丫头','交付花材','交付白花。')],
   [task('oil',17,16,'库房执事','领取灯油','领桐油。'),task('light',29,16,'守山弟子','点亮石灯','交付灯油。')]
  ];
  return old[r.count%3][r.step-1]||task('pay',12,9,'齐无月','交付师门任务','结清旧版差事，下一次到清晖殿领差。')
 }
 function errands(r){
  const clerk=[23,16,'赵月芙'];
  const take=text=>task('take',...clerk,'领取师门任务',text);
  const jobs=[
   [take('伙房缺三根莲藕。到荷花池采齐，送给伙房丫头。'),
    task('lotus',14,7,'荷花池','采三根莲藕','沿池边采下三根莲藕，送往伙房。'),
    task('cook',15,25,'伙房丫头','交付莲藕','三根莲藕正好够今天做汤。')],
   [take('练武广场的灯座松动，先查清损坏处。'),
    task('inspect',25,17,'灯座','检查灯座','检查榫眼和灯座。'),
    task('repair',25,17,'灯座','修好灯座','底座完好，榫头松脱。',quiz(['换灯芯','重新固定榫头'],1))],
   [take('清理山门两尊石狮和云韶苑石中剑。'),
    task('dust',28,15,'北侧石狮','拂去积尘','扫净狮鬃的落叶。'),
    task('dust',28,17,'南侧石狮','清洗石狮','刷净石座的苔痕。'),
    task('polish',20,20,'石中剑','擦拭剑身','用软布擦净剑身。')],
   [take('伙房蔬菜架乱了，按菜、肉、鱼的顺序重新整理。'),
    task('sort',22,12,'蔬菜架','整理菜架','从上往下摆放食材。',quiz(['鱼肉菜','菜鱼肉','菜肉鱼'],2))],
   [take('玄素阁的书架需要四根木材。去库房领取，每根一文。'),
    task('timber',17,16,'库房执事','领四根木材','仅这次修缮需要支付 4 文。'),
    task('shelf',12,9,'玄素阁','修缮书架','试玩在阁前交付木材，修复丙架。')]
  ];
  return job(r,jobs,task('pay',...clerk,'交付师门任务','回报掌事，领取 '+reward('lingyue',r)+' 贡献。'))
 }
 function city(r){
  if(!r.rank&&!r.applied)return task('apply',22,13,'南宫玉','递交名帖','四十级起，白天受理。不得兼入拘魂阁。先核验一枚旧腰牌，再去校场过招。');
  if(!r.rank&&!r.clue)return task('clue',19,17,'司徒明月','核验腰牌','影门今晨发的是左缺角铜牌。桌上三枚腰牌，哪枚可以放行？',quiz(['右缺角铜牌','左缺角铜牌','左缺角木牌'],1));
  if(!r.rank&&!r.test)return task('trial',7,32,'士卒','校场考核','敲响战鼓，限以实战击破校场木人。落败可以重新应考。',duel(30663));
  if(!r.rank)return task('join',22,13,'南宫玉','领取捕快腰牌','考核已过，从今往后你在豹门领案。');
  if(!r.step&&!r.award&&r.rank<5&&r.progress>=advance[r.rank])return task('promote',22,13,'南宫玉','晋升'+def.yz.ranks[r.rank+1],'按累计功勋晋升，已兑换的功勋仍计入。');
  const jobs=[
   [task('take',23,17,'冷枫','领取缉捕令','一段酒铺丢了更牌。先问掌柜，再去影门比对足迹。'),
    task('witness',8,20,'少一段','询问目击者','那人左靴缺跟，拿走更牌往南跑，踩翻了我的酒坛。'),
    task('identify',19,17,'司徒明月','比对脚印','酒铺到南关有三串脚印。哪一串符合口供？',quiz(['右浅左深','两脚齐整','左跟缺印'],2)),
    task('arrest',15,34,'烽火台','夺回更牌','两名恶徒藏在烽火台下。拿回更牌，交冷枫销案。',duel(32421,32422))],
   [task('take',23,17,'冷枫','领取缉捕令','北台猎户报案，山道有人拦路。先问口供。'),
    task('witness',4,3,'鲁猎户','询问猎户','贼人衣上有庙里的香灰，我看他往潭柘寺去了。'),
    task('arrest',21,27,'潭柘寺','缉拿路匪','寺门外有人正拍打衣襟上的香灰。',duel(32423,32424))],
   [task('take',23,17,'冷枫','领取缉捕令','将军府的公文不见了。去正厅听李将军说说。'),
    task('witness',13,25,'李怀先','核对公文','应有三道朱印，最下一道盖在封口。'),
    task('identify',13,21,'店小二','查验封口','房客遗下一封公文，上有几道朱印才对？',quiz(['三道','两道'],0)),
    task('arrest',17,13,'北门','拦截窃贼','截住窃贼，不能让他们出了北门。',duel(30322,32421))]
  ];
  return job(r,jobs,task('pay',23,17,'冷枫','交令销案','卷宗归档，领取 '+reward('yz',r)+' 功勋、120 阅历及 300 文。'))
 }
 function harbor(r){
  if(r.dispatch)return task('receipt',22,10,'陆飞','领取回执',r.dispatch.name+' 已受托押镖。时限结束后回聚义厅领取报酬。');

  if(!r.rank)return task('join',20,10,'海江河','结识巨鲸帮','合作押镖无需加入门派。找陆飞接单，按镖单验货、护送、交货，再回堂结算。');
  const jobs=[
   [task('take',22,10,'陆飞','接下镖单','第一单送往北溪村。先在舶司核验蓝印鱼篓，再去南堤装船。'),
    task('seal',19,18,'市舶使','查验货印','蓝印是北溪的鱼篓，朱印是永宁的药材，白印是郑家的布。',quiz(['朱印药材','蓝印鱼篓','白印绸布'],1)),
    task('load',21,23,'脚夫','领取鱼篓','鱼篓已经封好。护住货物，北行时留意垂钓亭附近的黑衣人。'),
    task('guard',25,10,'垂钓亭','保护镖货','黑衣人拦住栈道，要抢船上的鱼篓。',duel(30322,32422)),
    task('deliver',18,3,'冯老四','交付鱼篓','封条完好，这是回执，劳你带回聚义厅。')],
   [task('take',22,10,'陆飞','接下镖单','第二单是白印绸布。送到郑家，别让雨水浸湿。'),
    task('load',21,23,'脚夫','领取绸布','要下雨了，绸布放哪儿？',quiz(['垫高盖篷','放在舱底'],0)),
    task('deliver',11,15,'郑文德','交付绸布','货物无损，替我向陆飞道谢。')],
   [task('take',22,10,'陆飞','接下镖单','朱印药材送往永宁寨。出发前去舶司取箱。'),
    task('load',19,18,'市舶使','领取药箱','药材急用，沿戴云山道走，路上小心。'),
    task('guard',12,25,'戴云山','护住药箱','山口有人埋伏。',duel(32421,32423,32424)),
    task('deliver',9,27,'守卫','交付药箱','药箱收到了，寨主在回执上盖了印。')]
  ];
  return job(r,jobs,task('pay',22,10,'陆飞','交回镖单','凭回执领取 '+reward('qz',r)+' 功劳、120 阅历及 3000 文。'))
 }
 function job(r,jobs,end){
  const list=jobs[r.count%jobs.length],t=list[r.step]||end;
  return {...t,index:r.step+1,length:list.length+1}
 }
  function next(k,r){
   const t=({lingyue:moon,yz:city,qz:harbor})[k](r);
   if(!r.step&&t.op==='take'&&r.today>=quota(k,r))return {...t,op:'rest',title:'今日已结清',text:'北京时间零点恢复。'};
   return t
  }
 const bad=message=>({ok:false,message});
 const at=(s,k,x,y)=>s.journey.map===k&&s.journey.position.x===x&&s.journey.position.y===y;
 function guard(s,k,t,env){
  if(t.op==='rest')return t.text;
  if(k==='qz'&&t.op==='receipt'){
   const r=read(s,k,env.date),left=r.dispatch.due-(env.now??Date.now());
   if(left>0)return '尚需 '+Math.ceil(left/1000)+' 秒，稍后重新查看。';
   if(!capacity(r))return '功劳已满，明日再交单。'
  }
  if(k==='yz'&&t.op==='take'){
   const r=read(s,k,env.date);
   if(r.blockedDay===env.date)return '今日失手，明日再来。';
   const seconds=Math.ceil((r.retryAt-(env.now??Date.now()))/1000);
   if(seconds>0)return '暂缓受理，还需 '+seconds+' 秒。原案和功勋保留。'
  }
  if(k==='lingyue'&&t.op==='join'){
   if((s.profile?.sex??s.sex)!==1)return '泠月宫只收女弟子。';
   if(s.sect||s.journey.sect)return '你已有师门，不能重复拜入。'
  }
  if(k==='yz'&&(t.op==='apply'||t.op==='join')){
   if(!(s.cultivation?.level>=40))return '等级不足四十，暂不能投帖。';
   if([s.faction,s.journey.faction,s.journey.flags?.faction].includes('拘魂阁')||s.journey.orders?.juhun?.rank)return '已有拘魂阁身份，不能兼任捕快。';
   if(env.night)return '衙门夜间不受理投帖与授牌，歇到辰时再来。'
  }
  if(t.cost>read(s,k,env.date).bank)return '门中贡献不足。';
 }
 function apply(s,k,event,env){
  if(!Object.hasOwn(def,k))return bad('未知势力');
  const d=def[k],r=read(s,k,env.date),t=next(k,r);
  if(event.seq!==r.seq)return bad('这项事务已更新，请重新查看。');
  let msg=t.title;
  if(event.day&&event.day!==r.date)return bad('已跨日，请重新查看。');
  if(k==='qz'&&['supply','dispatch'].includes(event.op)){
   if(!at(s,k,22,10)||!r.rank||r.step||r.dispatch||!capacity(r))return bad('请先到陆飞处核对剩余额度和运镖状态。');
   if(event.op==='supply'){
    const id=event.choice;
    if(!Number.isInteger(id)||!supplies[id]||!(s.bag[id]>=1))return bad('物资不足。');
    s.bag[id]--;msg='交付'+supplies[id]+' ×1，功劳 +'+credit(r,10)
   }else{
    if(!helpers(s).some(([name])=>name===event.choice))return bad('请选一位空闲的五十级伙伴。');
    r.dispatch={name:event.choice,due:(env.now??Date.now())+300000};
    msg=event.choice+' 已接镖，五分钟后回堂交单。'
   }
  }else if(k==='yz'&&event.op==='failed'){
   if(t.op!=='arrest'||!at(s,k,t.x,t.y))return bad('并非缉捕现场。');
   r.step=0;
   if(r.master)r.blockedDay=env.date;else r.retryAt=(env.now??Date.now())+failureWait;
   msg=r.master?'今日失手，明日再来':'缉捕失手，十分钟后原案重接。'
  }else if(k==='lingyue'&&event.op==='salary'){
   if(!r.rank||r.paid||!at(s,k,17,16))return bad('请核对身份、库房位置和今日领取记录。');
   const cash=r.rank>=2?100:50;r.paid=true;s.gold+=cash;msg='今日俸例 +'+cash+' 文';
  }else if(k==='lingyue'&&event.op==='more'){
   if(!r.teacher||r.step||r.today>=quota(k,r)||!at(s,k,23,16))return bad('当前不能另领。');
   r.more=true;msg='已登记，请向赵月芙领差。';
  }else if(event.op==='buy'){
   if(!at(s,k,...d.shop))return bad('请到兑换处。');
   if(!Number.isInteger(event.goods)||!d.goods[event.goods])return bad('没有这件货物。');
   const [id,name,n,cost,rank]=d.goods[event.goods];
   if(r.rank<rank)return bad('需要'+d.ranks[rank]);
   if(r.bought.includes(id))return bad('今日已经兑换过了。');
   if(r.bank<cost)return bad(d.unit+'不足');
   r.bank-=cost;r.bought=[...r.bought,id];s.bag[id]=(s.bag[id]||0)+n;
   msg='兑换'+name+' ×'+n+'，'+d.unit+' −'+cost;
  }else{
   if(!at(s,k,t.x,t.y)||event.op!==t.op)return bad('不在当前任务地点。');
   const error=guard(s,k,t,env);if(error)return bad(error);
   if(t.answers){
    if(!Number.isInteger(event.choice)||!t.answers[event.choice])return bad('请选择。');
    if(t.answer!==undefined&&t.answer!==event.choice)return bad('与线索不符，再仔细想想。');
   }
   if(t.enemies&&event.victory!==true)return bad('未能取胜，可原地重试。');
   if(t.art){
    const learn=env.teach(s,t.art);if(!learn.ok)return learn;
    msg=learn.message;
   }
   switch(t.op){
    case 'join':r.rank=1;msg='成为'+d.name+' · '+d.ranks[1];break;
    case 'school':r.school=event.choice===0?'sword':'palm';msg='已择'+weapons[r.school][2];break;
    case 'teacher':r.teacher=t.who;msg='拜入'+t.who+'门下';break;
    case 'trial':case 'apply':case 'clue':r[t.op==='trial'?'test':t.op==='apply'?'applied':'clue']=true;break;
    case 'learn':r.learned=t.art;r.bank-=t.cost;msg+=' 贡献 −'+t.cost;break;
    case 'graduate':r.today=0;r.rank=3;msg='出师 · '+msg;break;
    case 'promote':if(k==='yz')r.progress-=advance[r.rank];if(k==='lingyue')r.today=0;r.rank++;msg='晋升 · '+d.ranks[r.rank];break;
    case 'timber':if(s.gold<4)return bad('需要 4 文。');s.gold-=4;r.step++;break;
    case 'receipt':{
     const gain=credit(r,500);delete r.dispatch;r.today++;r.count++;s.gold+=3000;
     msg='伙伴交单，功劳 +'+gain+' · 铜钱 +3000';break
    }
    case 'pay':{
     r.more=false;
     if(r.today>=quota(k,r)||!r.step)return bad('今日已结清。');
     const amount=reward(k,r);
     if(k==='yz'){r.progress+=amount;delete r.award;delete r.retryAt}
     r.count++;r.today++;r.step=0;r.total+=amount;r.bank+=amount;r.earned=(r.earned||0)+amount;
     const gold={lingyue:0,yz:300,qz:3000}[k];s.gold+=gold;s.yueli+=120;
     msg=d.unit+' +'+amount+' · 阅历 +120'+(gold?' · 铜钱 +'+gold:'');
     if(k==='qz'){r.rank=r.total>=180?3:2;msg+=' · 好感 '+r.total}
     break;
    }
    case 'take':if(k==='lingyue')r.errandVersion=2;if(k==='yz')r.award=reward(k,r);r.step++;break;
    default:r.step++;
   }
  }
  r.seq++;r.record=[{day:r.date,text:msg},...r.record].slice(0,10);
  (s.journey.orders??={})[k]=r;
  return {ok:true,message:msg}
 }
 return {supplies,helpers,capacity,quota,reward,daily,def,read,next,apply,at,guard,limit,weapons}
}
