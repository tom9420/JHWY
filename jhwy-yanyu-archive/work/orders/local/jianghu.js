const X=(function blood(){
 const key='xyl',level=50,fees=[0,10000,20000];
 function create(d,lv,s){
 const roll=n=>1+Math.floor(Math.random()*n),guard=()=>40022+roll(2),wins=d.wins||0,bonus=Math.min(400,Math.max(0,lv-60)*80);
 const stages=[
 [1,12,11,40018,{1:40018,3:guard(),5:guard()}],
 [1,4,12,40019,{1:40019,2:guard(),4:guard(),7:guard()}],
 [1,4,4,40027,{1:guard(),3:guard(),5:40027,6:guard()}],
 [2,7,10,40020,{1:guard(),2:guard(),4:40020,6:guard()}],
 [2,12,4,40021,{1:guard(),2:guard(),4:40021,6:guard()}],
 [2,5,5,40028,{1:40032,2:40033,4:40028,6:40034,7:40035}],
 [3,6,7,40030,{1:40026,5:40030,6:40029}]
 ].map(([floor,x,y,id,team],i)=>{
 const b=[40027,40028,40030].indexOf(id),reward={items:{},equipment:[],gold:199+roll(201),yueli:300};
 let power=100;
 if(b>=0){
 power=[lv<60?105:100,lv<60?108:Math.max(100,165-lv),lv<63?110:Math.max(100,168-lv)][b];
 reward.gold=[999,1399,1799][b]+roll(b?401:301);reward.yueli=[3000,4500,6000][b];
 const give=(k,n=1)=>{if((d.received?.[k]||0)<n&&!s.journey.flags['get_'+k])reward.items[k]=1};
 if(b){let k=2911+b,hit=roll(100)-(d[k]||0)<50;d[k]=(d[k]||0)+(hit?-50:50);if(hit)give(k,10)}
 if(b===1&&roll(1000)<=50+wins*10)give(2750);
 if(b===2&&roll(1000)<=10+wins)give(7026);
 const special=[4014,5413,4216][b];
 if(roll(1000)<=90-b*20+wins+bonus&&!d.received?.[special]&&!s.journey.flags['get_'+special])reward.equipment.push({id:special,color:5});
 if(roll(100)<=50){const pool=[[4006,4806,5206,5606],[4206,4806,5006,5406],[4006,4206,4406,4606,4806,5006,5206,5406,5606]][b],n=roll(100);reward.equipment.push({id:pool[roll(pool.length)-1],color:n<=5?4:n<=20?3:n<=50?2:1})}
 }
 return {floor,x,y,id,team,power,reward}
 });
 return {stages,boxes:[]}
 }
 function win(D,s,id,i,grant){return D.settle(s,key,id,i,(r,d)=>{
 const g=structuredClone(r.stages[i].reward);d.received??={};
 for(const k of [...Object.keys(g.items),...g.equipment.map(e=>e.id)])d.received[k]=(d.received[k]||0)+1;
 if(r.stage===7){d.wins=(d.wins||0)+1;r.complete=true}grant(g);
 })}
 return {key,level,fees,create,win}
})(),XN={"32710":"郑文德","40018":"血衣杀手","40019":"血衣杀手","40020":"血衣头目","40021":"血衣卫","40023":"血衣杀手","40024":"血衣杀手","40025":"血衣头目","40026":"血衣卫","40027":"春十娘","40028":"施无道","40029":"血衣卫","40030":"斩玉书","40031":"秦舞阳","40032":"弟子","40033":"弟子","40034":"弟子","40035":"弟子"},XL=["什么人？敢闯血衣楼，把命留下！","血衣楼是你说来就来，说走就走的地方么！","哟，竟还是个帅气的小哥~","哪里来的野#103#，竟敢跟血衣楼作对！","想见楼主，先过了我们这一关再说吧！","福生无量天尊！","一帮废物，竟然让你闯了上来！"];
const M=(function moRules(){
 const key='mmyj',level=30,fees=[0,5000,10000];
 const sites=[[16,10,'尚同殿','机关蝙蝠',33001,1000],[8,2,'尚贤殿','机关巨猿',33002,1300],[10,13,'天志殿','机关孔雀',33003,1600],[3,6,'兼爱殿','机关莽牛',33004,1900],[4,3,'明鬼塔','墨家巨子',33000,4200]];
 function towerPower(lv){return lv<50?110:Math.max(100,108-(lv-50)*2)}
 function create(d,lv,s={},rng=Math.random){
  const rand=(a,b)=>a+Math.floor(rng()*(b-a+1)),wins=d.wins||0,flags=s.journey?.flags||{},bag=s.bag||{},made=flags.mmyj_kuilei_hecheng||0;
  const boxes=[],stages=[],events=[];
  for(const [i,[x,y,room,name,id,yueli]] of sites.entries()){
   const reward={items:{},equipment:[],gold:0},drop={items:{},equipment:[],yueli};
   const team=i<4?{4:id}:{1:33050,2:33051,4:id,6:33052,7:33053};
   for(const [eq,threshold]of [[[4417,60]],[[4017,60],[5212,80]],[[4219,60],[5417,30]],[],[[4622,60]]][i]){
    if(!d.unique?.[eq]&&!flags['get_'+eq]&&rand(1,1000)<=threshold+wins+Math.min(400,80*Math.max(0,lv-40)))drop.equipment.push({id:eq,color:5})
   }
   if(i<4){
    const part=[2425,2426,2428,2427][i];
    if(!made&&!bag[part]&&!flags['jgs_'+['head','hand','body','leg'][i]]&&rand(1,10000)<=[3500,4000,3000,2500][i])reward.items[part]=1;
    if(rand(1,10000)<=3000)reward.items[[3405,3415,3445,3425][i]]=1;
    reward.gold=rand(300+i*200,500+i*200);
   }else{
    if(!bag[2424]||made){
     const hit=rand(1,1000)+(d.core??flags.roll_2424??0)>=700;
     d.core=(d.core??flags.roll_2424??0)+(hit?-700:300);if(hit)reward.items[2424]=1
    }
    if((bag[2431]||0)<=23&&!bag[2727]&&!s.arts?.['机关术']&&!s.arts?.[308]?.level&&!flags.skill308)reward.items[2431]=1;
    if(!d.coat&&!flags.mmyj_shizhuang&&rand(1,1000)<=10+wins)reward.items[7013]=1;
    if(rand(1,100)<=30)reward.items[[2508,2518,2528,2538,3435][rand(0,4)]]=1;
    const roll=rand(1,1000);
    if(roll<=700)reward.gold=rand(1100,1300);
    else reward.equipment.push({id:4004+200*rand(0,8),color:roll<=850?1:roll<=955?2:roll<=985?3:4});
    reward.items[3023]=rand(2,5)
   }
   const power=[lv<40?105:100,lv<40?106:Math.max(100,104-(lv-40)*2),lv<40?107:lv>=44?100:145-lv,lv<43?110:Math.max(100,148-lv),towerPower(lv)][i];
   stages.push({x,y,room,name,id,team,power,drop});
   boxes.push({x:i===4?4:x,y:i===4?3:y,name:i===4?'塔顶宝箱':room+'宝箱',after:-1,reward})
  }
  for(const [i,[x,y,name]]of [[18,8,'破瓦罐'],[6,8,'破柜子'],[13,12,'破箱子']].entries()){
   const kind=rand(1,7);if(kind>4)continue;
   if(kind===1){
    const reward={gold:rand(200,500),items:{},equipment:[]};
    if(rand(1,100)===1)reward.items[rand(2000,2006)]=1;
    if(rand(1,10)===1)reward.items[3023]=rand(1,3);
    boxes.push({x,y,name,after:-1,reward})
   }else events.push({x,y,name:'守护傀儡'+['甲','乙','丙'][i],id:33006,power:100,team:{1:33007,2:33008,4:33006,5:33007,6:33008},drop:{items:{},equipment:[]}})
  }
  return {boxes,stages,events}
 }
 function win(s,id,i,apply){
  const d=s.journey.instances[key],r=d.run,a=i<5?r.stages[i]:r.events[i-5];
  if(r.closed||id!==r.id||!a||r.claims[i]||(i===4&&![0,1,2,3].every(j=>r.claims[j])))return {ok:false,message:'挑战已结束或机关未开启'};
  r.claims[i]=true;if(i<5)r.stage++;
  for(const g of a.drop.equipment)(d.unique??={})[g.id]=true;
  if(i===4)d.wins=(d.wins||0)+1;
  apply(structuredClone(a.drop));return {ok:true}
 }
 return {key,level,fees,create,win,towerPower}
})(),Mitems={...{"2259":{"name":"翡翠玉佩","type":23,"id":2259,"icon":2122,"desc":"这是一块上好的翡翠玉佩，玉佩四周是一些复杂的花纹，中间一个镂空的地方，刻着一个「周」字。"},"2601":{"import":1,"dz_num":3,"name":"洗髓丹","type":22,"desc":"洗髓丹是一种名贵的丹药，据说可洗髓伐脉，改变服用之人的资质和天赋，对于习武之人非常有用处。","dz_equip":1,"id":2601,"icon":2601},"2636":{"import":1,"dz_num":3,"sc_name":"item_2636","type":22,"order_name":"服用","name":"益神丹","desc":"益神丹失传已久，当今江湖几乎无人会炼制。服用后可永久提升内息1点。\n\n#a10000#（每位角色限服五粒）","dz_equip":1,"id":2636,"icon":2636},"2750":{"order_name":"研读","name":"四方阵谱","sc_name":"item_2750","type":31,"only":1,"desc":"这是一卷《四方阵》阵谱，是血衣楼施无道淫浸阵法多年所创。","id":2750,"icon":1004,"price":300},"2912":{"cy_item":1217,"name":"种玉诀残页","type":24,"id":2912,"icon":1028,"cy_req":10,"desc":"这是一张「种玉诀」的残页，上面记载着这门内功的修炼口诀，如能集齐10张便可装订成册，修炼这门内功。"},"2913":{"cy_item":1043,"name":"血衣剑法残页","type":24,"id":2913,"icon":1028,"cy_req":10,"desc":"这是一张「血衣剑法」的残页，上面记载着这门剑法的修炼口诀，如能集齐10张便可装订成册，修炼这个招式。"},"4006":{"import":1,"name":"千钧拳套","type":1,"desc":"千钧拳套因其能发挥出千钧之力而得名，内力深厚者甚至能用它做到开山破石的壮举。","atk":450,"icon":4006,"price":2340,"hit":564,"xx":"{weapon = 107}","id":4006,"dj":2,"lv":60},"4014":{"xx":"{weapon = 115}","name":"幽蝉手套","price":2280,"type":1,"origin_desc":"杀入血衣楼，击败泠月叛徒春十娘所获。","desc":"这幅手套薄如蝉翼，水火难侵，戴在手上后似若有若无。","atk":520,"id":4014,"icon":4014,"lv":60,"hit":600},"4206":{"import":1,"name":"松纹剑","type":3,"desc":"这是一把秀气的长剑，剑身布满了深入金属之中的各种图形纹理，花纹刃口暗藏锯齿，他种刀剑与其劈碰，鲜有不断。","origin_desc":"  ","atk":475,"icon":4206,"price":2460,"hit":470,"xx":"{weapon = 306}","id":4206,"dj":1,"lv":60},"4216":{"xx":"{weapon = 318}","name":"白鹿剑","price":2700,"type":3,"import":1,"desc":"此剑乃铸剑山庄所铸，剑柄由玄玉凿成，握之清凉，如臂驱使。剑刃双开，薄如蝉翼，刃如秋水，刃身雪白无比，如雪如玉。","origin_desc":"铸剑山庄所铸，本为魔教血衣护法斩厉天佩剑。","atk":560,"id":4216,"icon":4216,"lv":60,"hit":525},"4406":{"import":1,"name":"百炼刀","type":2,"desc":"“屈折孤生竹,销摧百炼钢。”这把刀由精钢炼制而来，刀刃锋利，硬度不俗，剑柄圆润，十分容易上手。","atk":520,"icon":4406,"price":2510,"hit":376,"xx":"{weapon = 206}","id":4406,"dj":3,"lv":60},"4606":{"import":1,"name":"盘花棍","type":4,"desc":"此棍乃是由一种罕见的玉竹所打制，通体翠绿，刚柔相济，合乎五行生克之变化。","atk":465,"icon":4606,"price":2510,"hit":450,"xx":"{weapon = 406}","id":4606,"dj":3,"lv":60},"4806":{"import":1,"name":"流云腰带","def":520,"type":5,"desc":"这根腰带由江南上好的绸料制成，摸上去手感非常顺滑，仿佛天边的流云一般。","icon":4806,"price":1460,"hp":880,"id":4806,"lv":60},"5006":{"parry":280,"type":6,"name":"红霓护腕","import":1,"icon":5006,"price":910,"hit":340,"desc":"这枚护手乃是红铜混合着精钢炼制，既有红铜的艳丽色彩，又有精钢的坚硬强度，集美观与实用于一身。","id":5006,"lv":60},"5206":{"import":1,"name":"琉璃甲","def":920,"type":7,"desc":"将钢片一片片以铁链锁住，然后在内衬部位填充丝绸等软物，不仅不会显得笨重，而且可以得到比一般铁甲更好的防护效果。","icon":5206,"price":1820,"id":5206,"lv":60},"5406":{"import":1,"name":"碧螺戒","type":8,"icon":5406,"price":1380,"desc":"这枚戒指上镶嵌着一颗形似田螺的碧绿宝石，戴上去之后让人心旷神怡。","speed":240,"hp":675,"id":5406,"lv":60},"5413":{"import":1,"name":"雷音戒","lv":60,"type":8,"desc":"这枚戒指是由精铁打造而成，上面嵌着一块蓝色的宝石，仔细一听似乎还有雷鸣之声传来。","origin_desc":"杀入血衣楼，击败太乙叛徒施无道所获。","speed":260,"hp":720,"id":5413,"icon":5413,"price":1560},"5606":{"import":1,"name":"青冥玉","def":315,"type":9,"dodge":280,"icon":5606,"price":1280,"desc":"这是一个由青冥玉雕琢而成的挂坠，晶莹剔透，润体强身。","id":5606,"lv":60},"7026":{"xx":"{cloth = 37, shoe = 37, pifeng = 2}","name":"白绸锦衣","origin_desc":"血衣楼主几率掉落","type":10,"id":7026,"icon":7026,"lv":1,"desc":"这是一套如雪一般的白绸所缝制而成的长衣，穿在身上显得出尘脱俗，气质非凡。"}},"2000":{"import":1,"name":"青金石","price_bg":20,"type":25,"id":2000,"icon":2000,"desc":"青金石质地硬如玄铁，通体呈紫蓝色，且坚硬无比。#a10000#打制武器、戒指、挂坠时赋予「攻击」效果"},"2001":{"import":1,"name":"黑玉晶","price_bg":30,"type":25,"id":2001,"icon":2001,"desc":"这是一种黑色的玉质晶石，尖锐无比，拿在手中稍不留神就会被划伤。#a10000#打制武器、戒指、挂坠时赋予「破防」效果"},"2002":{"import":1,"name":"七星岩","price_bg":25,"type":25,"id":2002,"icon":2002,"desc":"七星岩，其色如黑墨，上有点点蓝色星痕，似乎蕴含了奇特的力量。#a10000#打制武器、戒指、挂坠时赋予「命中」或「招架」效果"},"2003":{"import":1,"name":"风蕴珠","price_bg":30,"type":25,"id":2003,"icon":2003,"desc":"风蕴珠是一种奇怪的透明珠子，里面聚集着一团蓝色氤氲，握在手里有种轻若无物的感觉。#a10000#缝制腰带、内甲、护腕时赋予「速度」或「闪躲」效果"},"2004":{"import":1,"name":"月光石","price_bg":35,"type":25,"id":2004,"icon":2004,"desc":"月光石能散发一种淡蓝色的晕彩，如同朦胧的月光因而得名。放在掌心上，如有一种血脉相通的感觉。#a10000#缝制腰带、内甲、护腕时赋予「气血」或「回复」效果"},"2005":{"import":1,"name":"血晶","price_bg":40,"type":25,"id":2005,"icon":2005,"desc":"这种散发着妖异般血红色光芒的晶石，总有种让人毛骨悚然的感觉。#a10000#打制武器、戒指、挂坠时赋予「吸血」效果"},"2006":{"import":1,"name":"冰蚕丝","price_bg":20,"type":25,"id":2006,"icon":2006,"desc":"这是一种极其坚韧的无影丝线，连刀剑都很难将其砍断。#a10000#缝制腰带、内甲、护腕时赋予「防御」效果"},"2424":{"import":1,"name":"傀儡核心","only":1,"type":23,"id":2424,"icon":2424,"desc":"这是一颗能量四溢的宝石，不知道有什么作用。"},"2425":{"import":1,"name":"傀儡头部","only":1,"type":23,"id":2425,"icon":2425,"desc":"这是一个材质不明的物体，看上去有点像是一个头。"},"2426":{"import":1,"name":"傀儡手臂","only":1,"type":23,"id":2426,"icon":2426,"desc":"这是一个材质不明的物体，看上去有点像是一双手。"},"2427":{"import":1,"name":"傀儡双腿","only":1,"type":23,"id":2427,"icon":2427,"desc":"这是一个材质不明的物体，看上去有点像是一双腿。"},"2428":{"import":1,"name":"傀儡身躯","only":1,"type":23,"id":2428,"icon":2428,"desc":"这是一个材质不明的物体，看上去有点像是一副身躯。"},"2431":{"order_name":"装订","name":"墨经残页","sc_name":"item_2431","type":21,"id":2431,"icon":1028,"price":1,"desc":"这是一张墨经上的残页，其上记载着一些令人不甚明了的图画。如能集齐24张装订成册，就能研读上面的内容了。"},"2508":{"cost":3990,"dz_num":100,"type":26,"name":"狼牙拳套图样","dz_mat":3023,"desc":"这是一张武器的设计图样，上面记载着如何打造「狼牙拳套」的方法。","dz_equip":4005,"id":2508,"icon":2501,"price":10},"2518":{"cost":4200,"dz_num":100,"type":26,"name":"百锻剑图样","dz_mat":3023,"desc":"这是一张武器的设计图样，上面记载着如何打造「百锻剑」的方法。","dz_equip":4205,"id":2518,"icon":2511,"price":10},"2528":{"cost":4370,"dz_num":100,"type":26,"name":"钨钢刀图样","dz_mat":3023,"desc":"这是一张武器的设计图样，上面记载着如何打造「钨钢刀」的方法。","dz_equip":4405,"id":2528,"icon":2521,"price":10},"2538":{"cost":4120,"dz_num":100,"type":26,"name":"开山棍图样","dz_mat":3023,"desc":"这是一张武器的设计图样，上面记载着如何打造「开山棍」的方法。","dz_equip":4605,"id":2538,"icon":2531,"price":10},"2729":{"order_name":"翻阅","name":"墨传","sc_name":"book_MoJiaLiShi","type":31,"only":1,"desc":"这是一本介绍上古墨门的书籍，只是因年代已久，也不知其记载是真是假。","id":2729,"icon":1007,"price":100},"3023":{"price_bg":1,"name":"黑铁","type":56,"id":3023,"icon":3023,"price":20,"desc":"这是一块黑铁矿，呈黑褐色，外表坚硬，是用来打造武器、戒指、挂坠的基本材料。"},"3405":{"cost":2500,"dz_num":100,"type":26,"name":"四象腰带图样","dz_mat":3033,"desc":"这是一张腰带的设计图样，上面记载着如何制作「四象腰带」的方法。","dz_equip":4805,"id":3405,"icon":2551,"price":10},"3415":{"cost":1640,"dz_num":100,"type":26,"name":"游龙护手图样","dz_mat":3033,"desc":"这是一张护腕的设计图样，上面记载着如何制作「游龙护手」的方法。","dz_equip":5005,"id":3415,"icon":2571,"price":10},"3425":{"cost":3000,"dz_num":100,"type":26,"name":"黑铁甲图样","dz_mat":3033,"desc":"这是一张内甲的设计图样，上面记载着如何制作「黑铁甲」的方法。","dz_equip":5205,"id":3425,"icon":2541,"price":10},"3435":{"cost":2400,"dz_num":100,"type":26,"name":"两仪戒图样","dz_mat":3023,"desc":"这是一张戒指的设计图样，上面记载着如何打制「两仪戒」的方法。","dz_equip":5405,"id":3435,"icon":2581,"price":10},"3445":{"cost":2100,"dz_num":100,"type":26,"name":"两仪坠图样","dz_mat":3023,"desc":"这是一张挂坠的设计图样，上面记载着如何打制「两仪坠」的方法。","dz_equip":5605,"id":3445,"icon":2561,"price":10},"4004":{"name":"精钢拳套","type":1,"desc":"这是一副由上好精钢打造的拳套，虽然有些沉重，却可以很好地发挥出威力来。","atk":260,"icon":4004,"price":650,"hit":380,"xx":"{weapon = 105}","id":4004,"dj":2,"lv":40},"4017":{"xx":"{weapon = 118}","name":"巨猿臂铠","price":2340,"type":1,"import":1,"desc":"巨猿臂铠乃是机关巨猿周身最为坚固的部位，只要有这副臂铠挡在前方，其后的人便会感到安全。","origin_desc":"乘坐木牛流马闯入墨门遗迹中击败尚贤殿—机关巨猿所获。","atk":400,"id":4017,"icon":4017,"lv":50,"hit":520},"4204":{"name":"精钢剑","desc":"这是一把由精钢细工打制的长剑，比铁剑威力更甚，剑光锃亮，气势不俗。","type":3,"atk":280,"icon":4204,"price":680,"hit":315,"xx":"{weapon = 304}","id":4204,"dj":1,"lv":40},"4219":{"xx":"{weapon = 324}","name":"翎羽剑","price":1280,"type":3,"import":1,"desc":"机关孔雀的翎羽十分锋锐，其中还暗藏了毒针，往往敌人并非败在剑下，而是亡于不知何时才会激发出的毒针。","origin_desc":"乘坐木牛流马闯入墨门遗迹中击败天志殿—机关孔雀所获。","atk":410,"id":4219,"icon":4219,"lv":50,"hit":430},"4404":{"name":"柳叶刀","desc":"柳叶刀因刀的形状类似柳叶，故此得名。柳叶刀较一般的刀为轻亦较不坚硬，通常装备于军营之中。","type":2,"atk":300,"icon":4404,"price":700,"hit":250,"xx":"{weapon = 204}","id":4404,"dj":3,"lv":40},"4417":{"xx":"{weapon = 227}","name":"蝠翅斩","price":1310,"type":2,"import":1,"desc":"机关蝙蝠掉落的翅刃，其上开有血槽，能最大限度对敌人造成伤害，内部还有墨门独门机关，可吸收敌人血液转化为自身的动力。","origin_desc":"乘坐木牛流马闯入墨门遗迹中击败尚同殿—机关蝙蝠所获。","atk":460,"id":4417,"icon":4417,"lv":50,"hit":340},"4604":{"name":"镔铁棍","desc":"这是一根由镔铁制成的长棍，中间被涂上了红漆，花纹清晰可见，两端包着镔铁，打在敌人身上威力不俗。","type":4,"atk":270,"icon":4604,"price":700,"hit":300,"xx":"{weapon = 404}","id":4604,"dj":3,"lv":40},"4622":{"xx":"{weapon = 430}","name":"镇魔棍","price":1310,"type":4,"import":1,"desc":"什么？镇魔柱居然还能缩小成镇魔棍？打起人来还挺疼的。","origin_desc":"乘坐木牛流马闯入墨门遗迹中击败明鬼塔—墨家巨子所获。","atk":410,"id":4622,"icon":4622,"lv":50,"hit":415},"4804":{"def":280,"name":"侠士腰带","type":5,"desc":"行走江湖时为了表明自己的身份，不少人就会选择配上侠士腰带，来减少很多不必要的麻烦。","icon":4804,"price":420,"hp":480,"id":4804,"lv":40},"5004":{"parry":184,"type":6,"name":"轻灵护腕","desc":"这是一个轻巧灵便的护手，两端需由麻绳进行固定，因质地较轻，在战斗时也不会产生多少影响。","icon":5004,"price":270,"hit":225,"id":5004,"lv":40},"5204":{"def":520,"type":7,"name":"软甲","desc":"这是一件软甲，丝滑柔软，穿在身上没有繁重的束缚,便于施展手脚。","icon":5204,"price":540,"id":5204,"lv":40},"5212":{"import":1,"def":760,"name":"金刚甲","type":7,"price":1000,"desc":"机关巨猿身上拆卸下的一块甲胄，以墨门超前的锻造工艺制成，不仅坚硬无比，并且韧性极佳，对攻击在其上的武器都会施加一股反震之力回击对手。","origin_desc":"乘坐木牛流马闯入墨门遗迹中击败尚贤殿—机关巨猿所获。","id":5212,"icon":5212,"lv":50},"5404":{"name":"黑铁扳指","type":8,"desc":"这是一枚由黑铁打制而成的戒指，被打磨得非常细致光滑，黑色中透着一丝贵气。","icon":5404,"price":400,"speed":160,"hp":360,"id":5404,"lv":40},"5417":{"import":1,"name":"七色戒","lv":50,"type":8,"desc":"墨门某位工程师因为熬夜加班加点维修机关孔雀而不慎遗落在机关孔雀体内的戒指，每日会以彩虹赤橙黄绿青蓝紫七色为顺序而改变颜色，似乎是为了计时对应一周七日而设计。","speed":225,"hp":580,"origin_desc":"乘坐木牛流马闯入墨门遗迹中击败天志殿—机关孔雀所获。","id":5417,"icon":5417,"price":760},"5604":{"def":170,"type":9,"name":"黑铁坠","dodge":185,"desc":"这是一个用黑铁制成的挂坠，被打制成了黑鹰的模样，隐隐透着霸气。","icon":5604,"price":370,"id":5604,"lv":40},"7013":{"xx":"{cloth = 59, shoe = 59, pifeng = 1}","name":"凌云衫","origin_desc":"墨门副本掉落","type":10,"id":7013,"icon":7013,"lv":1,"desc":"这件轻盈华美的衣袍乃是用一种极其坚韧的丝线制成，穿上甚至能给敌人“飘飘有凌云之气，似游天地之闲意”之感。"}},MoText=["此处原是一片荒野，杂草丛生，谁晓得一场突如其来的暴雨，连下了七七四十九日。","却谁也没有料到，这荒野之下竟隐藏了一座上古遗迹，因这百年难遇的暴雨冲刷而重见天日。","经过多名学者考究，此处遗迹竟是早已覆灭了千年之久的墨门所在。","此消息不知为何不胫而走，引得江湖中人蜂拥而至，纷纷为夺传说中的墨门机关术秘籍与珍稀装备图谱而来。","然而进入墨门遗迹的江湖侠客们却无一得逞，甚至大多都将性命丢在了其中，唯有寥寥数人侥幸逃脱。","据他们所言，这遗迹之中，机关密布，还有四头巨大的机关兽与大量的机关傀儡击杀入侵墨门之人。","然而最令人不安的却是遗迹深处，传来阵阵令人毛骨悚然的嘶吼，不知是人，是兽，还是墨门冤屈而死的鬼魂......"];
'use strict';
function dungeonRules(){
 const day=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});
 function record(s,k){return s.journey.instances?.[k]||{}}
 function quote(s,c,date=day()){
  const d=record(s,c.key),used=d.date===date?d.used:0;
  return {used,fee:c.fees[used],active:d.run&&!d.run.closed};
 }
 function enter(s,c,index,date=day()){
  const q=quote(s,c,date);
  if(s.cultivation.level<c.level||q.used!==index||q.active||q.fee==null||s.gold<q.fee)return {ok:false,message:'等级、次数或银两不足，请重新查看'};
  const d=(s.journey.instances??={})[c.key]??={};
  const intro=!!c.intro&&!d.introDone;const run=c.create(d,s.cultivation.level,s);s.gold-=q.fee;
  Object.assign(d,{date,used:intro?index:index+1,run:{...run,intro,id:date+'-'+index+(intro?'-intro-'+(d.attempt=(d.attempt||0)+1):''),claims:{},stage:0}});
  return {ok:true};
 }
 function settle(s,k,id,stage,apply){
  const d=record(s,k),r=d.run;
  if(!r||r.closed||r.id!==id||r.stage!==stage||r.claims[stage])return {ok:false,message:'该场已结算'};
  r.claims[stage]=true;r.stage++;apply(r,d);return {ok:true};
 }
 function open(s,k,id,i,apply){
  const r=record(s,k).run,b=r?.boxes?.[i];
  if(!b||r.id!==id||r.closed||b.taken||r.stage<=(b.after??r.stages.findIndex(a=>a.name===['恶贼','宋浩','周深'][i])))return {ok:false,message:'宝箱未解锁或已领取'};
  b.taken=true;apply(structuredClone(b.reward));return {ok:true}
 }
 return {record,quote,enter,settle,open};
}
const Z=(function manor(){
 function create(d,level){
  const rand=n=>Math.floor(Math.random()*n),wins=d.wins||0;
  const stages=[],boxes=[];
  const guard=()=>33880+rand(2),hand=()=>33882+rand(2);
  function add(room,x,y,name,team,min,max,yueli,boss=0){
   const i=stages.length,reward={gold:min+rand(max-min+1),yueli,items:{}};
   stages.push({room,x,y,name,team,reward,boss});
   if(!boss)return;
   const spec=boss===33886?4621:boss===33887?4416:7231;
   const rare=!d.unique?.[spec]&&!(d.lastRare||[]).includes(spec)&&(spec===7231?rand(200)<30+wins:rand(1000)<150+wins+Math.min((level-30)*80,400));
   const t=rand(100),q=rand(100);
   const gear=t<10?4003+200*rand(4):t<50?4803+200*rand(5):0;
   const color=q<5?4:q<20?3:q<50?2:1;
   const equipment=gear?[{id:gear,color}]:[];
   if(rare&&spec!==7231)equipment.push({id:spec,color:5});
   if(rare&&spec===7231)reward.items[spec]=1;
   if(boss===33888){
    if(!d.roll||rand(100+d.roll)<20)reward.items[1049]=1;
    if(!rand(100))reward.items[2617+rand(4)]=1
   }
   boxes.push({room,x,y,after:i,name:name+'战利箱',reward:{...reward,equipment},rare:rare?spec:0})
  }
  add(1,15,14,'东院统领',{1:33884,3:guard(),5:hand()},125,175,500);
  add(1,10,8,'邹林彪',{1:guard(),3:hand(),5:33886,6:guard()},700,900,1500,33886);
  add(2,4,9,'内院统领',{2:33885,3:guard(),5:guard(),7:hand()},125,175,500);
  add(2,4,3,'邹林虎',{1:33889,3:33891,5:33887,6:33890},800,1000,2000,33887);
  add(3,9,7,'邹林龙',{1:33884+rand(2),2:guard(),3:hand(),5:33888,6:33884+rand(2)},900,1100,3000,33888);
  return {stages,boxes}
 }
 function claim(d,r,a,grant){
   if(a.rare){
    if(d.unique?.[a.rare])throw Error('该稀有物品已领取');
    (d.unique??={})[a.rare]=true;(r.received??=[]).push(a.rare)
   }
   if(grant.items[1049])d.roll=d.roll?d.roll+50:1
 }
 return {claim,key:'zjb',level:30,fees:[0,3000,7000],intro:true,create}
})(),Zitems={"1049":{"study_kf":20480,"name":"五行拳谱","type":32,"xw_req":30,"desc":"这是一本拳法秘籍，封面上写着「五行拳」几个字。","id":1049,"icon":"wg03"},"2617":{"import":1,"name":"大力丸","dz_num":3,"type":22,"cy_item":300,"bag":"str","desc":"大力丸是一种常见的资质丹，是江湖郎中会经常兜售的畅销丹药之一。服用后可提升5点#a10000#臂力资质#。","cy_req":5,"dz_equip":1,"id":2617,"icon":2617,"hw_desc":"大力丸是一種常見的資質丹，是江湖郎中會經常兜售的暢銷丹藥之一。服用後可提升5點#a10000#臂力資質#（每人限服300顆）。"},"2618":{"import":1,"name":"灵虚丹","dz_num":3,"type":22,"cy_item":300,"bag":"dex","desc":"灵虚散服用后身子会变得更加轻灵，犹如得道成仙一般。服用后可提升5点#a10000#身法资质#。","cy_req":5,"dz_equip":1,"id":2618,"icon":2618,"hw_desc":"靈虛散服用後身子會變得更加輕靈，猶如得道成仙一般。服用後可提升5點#a10000#身法資質#（每人限服300顆）。"},"2619":{"import":1,"name":"真龙丹","dz_num":3,"type":22,"cy_item":300,"bag":"con","desc":"服用真龙丹后体魄会变得强健，据说皇帝也是靠它才镇得住三宫六院的。服用后可提升5点#a10000#根骨资质#。","cy_req":5,"dz_equip":1,"id":2619,"icon":2619,"hw_desc":"服用真龍丹後體魄會變得強健，據說皇帝也是靠它才鎮得住三宮六院的。服用後可提升5點#a10000#根骨資質#（每人限服300顆）。"},"2620":{"import":1,"name":"明慧丹","dz_num":3,"type":22,"cy_item":300,"bag":"int","desc":"据说明慧丹在进京赶考的秀才中广为流传，说是可以变得更加聪明。服用后可提升5点#a10000#内息资质#。","cy_req":5,"dz_equip":1,"id":2620,"icon":2620,"hw_desc":"據說明慧丹在進京趕考的秀才中廣為流傳，說是可以變得更加聰明。服用後可提升5點#a10000#內息資質#（每人限服300顆）。"},"4003":{"name":"黑铁拳套","type":1,"desc":"这是五个环环相连的生铁指套，前端锋利如刃，既可暗藏掌中伤人，又可保护指关节。","atk":186,"icon":4003,"price":400,"hit":250,"xx":"{weapon = 104}","id":4003,"dj":1,"lv":30},"4203":{"name":"生铁剑","desc":"这是一把江湖上常见的生铁长剑，普通的铁匠铺子都能打造，拿在手中略有些分量。","type":3,"atk":200,"icon":4203,"price":420,"hit":210,"xx":"{weapon = 303}","id":4203,"dj":1,"lv":30},"4403":{"name":"朴刀","desc":"这是一把由精钢制成的短刀，介于大刀与单刀之间，适合双手使用，利用其刀身的重量劈杀敌人。","type":2,"atk":215,"icon":4403,"price":430,"hit":168,"xx":"{weapon = 203}","id":4403,"dj":3,"lv":30},"4416":{"xx":"{weapon = 228}","name":"鬼头刀","price":430,"type":2,"import":1,"desc":"与邹林虎作对的人，不是成了猛虎的盘中餐，就是成了此刀刀下亡魂。","origin_desc":"杀入邹家堡击败二当家邹林虎所获。","atk":255,"id":4416,"icon":4416,"lv":30,"hit":196},"4603":{"name":"齐眉棍","desc":"这根长棍以白蜡杆制成，轻重合宜，粗有盈把，棍竖直与人眉高度齐，故得此名。","type":4,"atk":195,"icon":4603,"price":430,"hit":200,"xx":"{weapon = 403}","id":4603,"dj":3,"lv":30},"4621":{"xx":"{weapon = 429}","name":"狼牙棒","price":430,"type":4,"import":1,"desc":"邹林彪专门请匠人在熟铜棍之上镶嵌倒钩铁刺，使之杀伤力大增，不过偶尔也会戳到自己的手。","origin_desc":"杀入邹家堡击败三当家邹林彪所获。","atk":230,"id":4621,"icon":4621,"lv":30,"hit":240},"4803":{"name":"镶铁皮带","def":202,"price":300,"type":5,"desc":"这是一根皮革腰带，上面嵌着不少铁片，在光线照射下时不时闪过一道反光。","hp":320,"id":4803,"icon":4803,"lv":30},"5003":{"parry":125,"type":6,"name":"精钢护环","desc":"这个护环由精钢打造，外圈坚硬无比，内圈衬着柔软的棉布，戴上去非常舒服。","icon":5003,"price":180,"hit":150,"id":5003,"lv":30},"5203":{"name":"护心甲","def":360,"price":360,"type":7,"desc":"这件内甲在胸口正中的位置有一块圆形的厚铁片，可以保护心口不受重创。","id":5203,"icon":5203,"lv":30},"5403":{"name":"珍珠戒","type":8,"desc":"这是由玄银打制而成的戒指，在墨绿的戒面上镶嵌着一颗光滑圆润的白珍珠，盈润亮泽引人心动。","icon":5403,"price":270,"speed":110,"hp":240,"id":5403,"lv":30},"5603":{"def":120,"type":9,"name":"珍珠坠","dodge":125,"desc":"这是一个挂坠，用红色的稠线穿着一颗巨大的珍珠。","icon":5603,"price":250,"id":5603,"lv":30},"7231":{"xx":"{veil = 20}","name":"眼罩","origin_desc":"邹林龙几率掉落","type":12,"id":7231,"icon":7231,"lv":1,"desc":"戴上眼罩，才是独眼男人的浪漫。"}},Zstory="我是曾经的林家堡少堡主，后来林家堡被屠戮，我被几个忠仆拼死护送出堡，现在我回到了衡山，决心为林家报仇雪恨！";
function fortress(){
 const points=[
 [3,17,'盗匪',[37006,0,-1,0,-1]],
 [8,14,'恶贼',[37007,-1,-1,0,-1]],
 [3,12,'哨塔机关'],[4,10,'吴进',[37002,-1,0,-1,0,-1]],
 [1,6,'小头目',[0,37008,-1,0,-1,0,-1]],
 [5,3,'宋浩',[37003,0,37005,0,0,-1,-1]],
 [9,2,'周深',[-1,37005,37005,0,37004,-1,-1]]
 ];
 const rand=n=>Math.floor(Math.random()*n);
 function create(d,level){
  const first=!d.bridge;
  const stages=points.filter((p,i)=>first||i!==1&&i!==2).map(([x,y,name,w])=>{
   if(!w)return {x,y,name};
   const team=Object.fromEntries(w.map((v,i)=>[i+1,v<0?37000+rand(2):v]).filter(a=>a[1]));
   const boss=[37002,37003,37004].find(i=>w.includes(i));
   const [a,b,yueli]=({37002:[450,600,1000],37003:[600,800,1500],37004:[900,1100,2000]})[boss]||[75,125,200];
   const reward={gold:a+rand(b-a+1),yueli,items:{}};
   if(w.includes(37007))reward.items[2131]=1;
   let gear,color;
   if(boss){
    const t=rand(100),q=rand(100);
    gear=t<10?4002+200*rand(4):t<50?4802+200*rand(5):0;
    color=q<5?4:q<20?3:q<50?2:1;
   }
   if(boss===37004){
    if(!d.roll||rand(100+Math.min(d.roll,100))<40){reward.items[1216]=1;d.roll=d.roll?Math.min(d.roll,100)+40:1}
    if(!rand(100))reward.items[2617+rand(4)]=1;
   }
   return {x,y,name,team,reward,boss,gear,color};
  });
  // Historical guide contents. Weights and ore cutoffs are preview estimates only.
  const ore=level>=60?3:level>=40?2:level>=30?1:0;
  const boxes=[
   {x:8,y:14,name:'药草箱',reward:{items:{3042:1+rand(3),[3043+rand(10)]:1}}},
   {x:5,y:3,name:'矿物箱',reward:{items:{[3022+ore]:1+rand(3),...(rand(2)?{[3027+ore]:1}:{})}}},
   {x:10,y:2,name:'铁皮宝箱',reward:{gold:200+rand(500),items:!rand(10)?{1216:1}:!rand(4)?{[2617+rand(4)]:1}:{}}}
  ];
  return {stages,boxes};
 }
 return {key:'jxz',level:20,fees:[0,1000,5000],create,points};
}
if(typeof module!=='undefined')module.exports={dungeonRules,fortress};

const D=dungeonRules(),F=fortress(),raidItems={"1216":{"name":"浑天气功","study_kf":22160,"type":32,"xw_req":18,"desc":"这是一本内功秘籍，里面记载着「浑天气功」的修炼口诀。","id":1216,"icon":"ng03","price":200},"2131":{"only":1,"name":"摇柄","type":23,"id":2131,"icon":2131,"desc":"这是一把铁制的摇柄，摇柄的一头呈六角形，似乎是用在什么机关上的。"},"2617":{"import":1,"name":"大力丸","dz_num":3,"type":22,"cy_item":300,"bag":"str","desc":"大力丸是一种常见的资质丹，是江湖郎中会经常兜售的畅销丹药之一。服用后可提升5点#a10000#臂力资质#。","cy_req":5,"dz_equip":1,"id":2617,"icon":2617,"hw_desc":"大力丸是一種常見的資質丹，是江湖郎中會經常兜售的暢銷丹藥之一。服用後可提升5點#a10000#臂力資質#（每人限服300顆）。"},"2618":{"import":1,"name":"灵虚丹","dz_num":3,"type":22,"cy_item":300,"bag":"dex","desc":"灵虚散服用后身子会变得更加轻灵，犹如得道成仙一般。服用后可提升5点#a10000#身法资质#。","cy_req":5,"dz_equip":1,"id":2618,"icon":2618,"hw_desc":"靈虛散服用後身子會變得更加輕靈，猶如得道成仙一般。服用後可提升5點#a10000#身法資質#（每人限服300顆）。"},"2619":{"import":1,"name":"真龙丹","dz_num":3,"type":22,"cy_item":300,"bag":"con","desc":"服用真龙丹后体魄会变得强健，据说皇帝也是靠它才镇得住三宫六院的。服用后可提升5点#a10000#根骨资质#。","cy_req":5,"dz_equip":1,"id":2619,"icon":2619,"hw_desc":"服用真龍丹後體魄會變得強健，據說皇帝也是靠它才鎮得住三宮六院的。服用後可提升5點#a10000#根骨資質#（每人限服300顆）。"},"2620":{"import":1,"name":"明慧丹","dz_num":3,"type":22,"cy_item":300,"bag":"int","desc":"据说明慧丹在进京赶考的秀才中广为流传，说是可以变得更加聪明。服用后可提升5点#a10000#内息资质#。","cy_req":5,"dz_equip":1,"id":2620,"icon":2620,"hw_desc":"據說明慧丹在進京趕考的秀才中廣為流傳，說是可以變得更加聰明。服用後可提升5點#a10000#內息資質#（每人限服300顆）。"},"3022":{"price_bg":1,"name":"赤铜","type":56,"id":3022,"icon":3022,"price":10,"desc":"这是一块赤铜矿，呈赤红色，熔点不高，是用来打造武器、戒指、挂坠的基本材料。"},"3023":{"price_bg":1,"name":"黑铁","type":56,"id":3023,"icon":3023,"price":20,"desc":"这是一块黑铁矿，呈黑褐色，外表坚硬，是用来打造武器、戒指、挂坠的基本材料。"},"3024":{"import":1,"name":"雪银","price_bg":3,"type":56,"id":3024,"icon":3024,"price":30,"desc":"这是一块雪银矿，通体雪白，韧性十足，是用来打造武器、戒指、挂坠的基本材料。"},"3025":{"import":1,"name":"紫金","price_bg":17,"type":56,"id":3025,"icon":3025,"price":50,"desc":"这是一块紫金矿，透体泛紫，是非常稀有的一种矿石，是用来打造武器、戒指、挂坠的基本材料。"},"3026":{"import":1,"name":"昆吾石","type":56,"id":3026,"icon":3026,"price":100,"desc":"这是一块昆吾石，据说产自传说中十洲三岛中的流洲，是用来打造武器、戒指的基本材料。"},"3027":{"import":1,"name":"白炼石","type":56,"id":3027,"icon":3027,"price":10,"desc":"这是一块白色的淬炼石，是从白色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。"},"3028":{"import":1,"name":"绿炼石","price_bg":5,"type":56,"id":3028,"icon":3028,"price":40,"desc":"这是一块绿色的淬炼石，是从绿色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。"},"3029":{"import":1,"name":"蓝炼石","type":56,"id":3029,"icon":3029,"price":80,"desc":"这是一块蓝色的淬炼石，是从蓝色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。"},"3030":{"import":1,"name":"紫炼石","type":56,"id":3030,"icon":3030,"price":210,"desc":"这是一块紫色的淬炼石，是从紫色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。"},"3042":{"name":"甘草","type":55,"id":3042,"icon":3042,"price":5,"desc":"江湖上最常见的草药。性温和、无毒，可以用于调和某些药材的烈性，加入到很多药方当中。"},"3043":{"price_bg":1,"name":"金银花","type":55,"id":3043,"icon":3043,"price":12,"desc":"金银花初开为白色，后转为黄色，因此得名金银花。金银花甘寒清热而不伤胃，芳香透达又可祛邪，被誉为清热解毒的良药。"},"3044":{"price_bg":1,"name":"当归","type":55,"id":3044,"icon":3044,"price":18,"desc":"当归是最常用的中药之一。当归味甘而重，故专能补血，其气轻而辛，故又能行血，为血中之要药。因此，当归经常被用来炼制补血、恢复内伤的药品。"},"3045":{"name":"茯苓","type":55,"id":3045,"icon":3045,"price":15,"desc":"茯苓味甘、淡、性平，具有通脉舒络、宁心安神之功用。常被用来炼制回气，恢复内伤的药品。"},"3046":{"price_bg":2,"name":"杜仲","type":55,"id":3046,"icon":3046,"price":25,"desc":"杜仲是中原地区特有的药材，曾有传说“昔有杜仲，服此得道，因此名之”。具有益精气，坚筋骨之效。久服可轻身耐老。"},"3047":{"price_bg":2,"name":"黄精","type":55,"id":3047,"icon":3047,"price":16,"desc":"黄精味甘、性平、具有补气，润肺生津之效，可作久服滋补之品。"},"3048":{"price_bg":3,"name":"白芍","type":55,"id":3048,"icon":3048,"price":64,"desc":"白芍又称为白花芍药，性凉、味苦、微寒，具有补气、止痛，通络之效。可用作炼制减缓疼痛、疏通经脉、恢复伤势的药物。"},"3049":{"price_bg":2,"name":"地黄","type":55,"id":3049,"icon":3049,"price":20,"desc":"地黄因其地下块根为黄白色而得名。地黄性凉，味甘苦，具有滋阴补肾、养血补血、凉血的功效。"},"3050":{"price_bg":2,"name":"枸杞","type":55,"id":3050,"icon":3050,"price":30,"desc":"枸杞，其棘如枸之刺，茎如杞之条，故兼名之。枸杞具有滋阴补肾、强筋健骨之效，久服之可延年益寿。"},"3051":{"import":1,"name":"人参","price_bg":18,"type":55,"id":3051,"icon":3051,"price":200,"desc":"人参是百草之王。其味甘微寒，主补五脏，安精神，定魂魄，止惊悸，除邪气，明目，开心益智。久服，轻身延年。"},"3052":{"import":1,"name":"灵芝","price_bg":14,"type":55,"id":3052,"icon":3052,"price":200,"desc":"灵芝具有补气安神、止咳平喘、延年益寿的功效。用于眩晕不眠、心悸气短、神经衰弱、虚劳咳喘。"},"4002":{"name":"青铜拳套","type":1,"desc":"这副拳套由青铜材料打制而成，戴在手上非常舒服。","atk":120,"icon":4002,"price":260,"hit":160,"xx":"{weapon = 103}","id":4002,"dj":1,"lv":20},"4202":{"name":"青铜剑","desc":"用青铜铸成的一把长剑,剑刃厚长,但拿在手上重量较轻，非常称手。","type":3,"atk":125,"icon":4202,"price":270,"hit":135,"xx":"{weapon = 302}","id":4202,"dj":1,"lv":20},"4402":{"name":"青铜大刀","desc":"这是一把由青铜制成的厚重大刀，刀脊厚实，刀刃锋利，靠近刀柄处还有一个半圆形的豁口。","type":2,"atk":140,"icon":4402,"price":280,"hit":108,"xx":"{weapon = 202}","id":4402,"dj":3,"lv":20},"4602":{"name":"熟铜棍","desc":"这是一根熟铜打造的长棍，棍子长约2丈，重约20斤。","type":4,"atk":120,"icon":4602,"price":280,"hit":125,"xx":"{weapon = 402}","id":4602,"dj":3,"lv":20},"4802":{"name":"狼皮腰带","def":126,"price":200,"type":5,"desc":"这是一根用狼皮制成的护腰，颜色看上去有些暗沉，但十分坚固。","hp":200,"id":4802,"icon":4802,"lv":20},"5002":{"parry":80,"type":6,"name":"红铜护手","desc":"这是一个由红铜打制的护手，内衬处钉上了兽皮，表面光滑锃亮，能招架住一定的伤害。","icon":5002,"price":120,"hit":96,"id":5002,"lv":20},"5202":{"name":"皮背心","def":230,"price":240,"type":7,"desc":"这件背心是用兽皮所缝制而成的，非常贴身，有少许的防护功用。","id":5202,"icon":5202,"lv":20},"5402":{"name":"黄玉戒","type":8,"desc":"这是一枚镶着黄玉的铁指环，做工略有些粗糙，能戴在手上做装饰用。","icon":5402,"price":180,"speed":70,"hp":150,"id":5402,"lv":20},"5602":{"def":76,"type":9,"name":"玉晶坠","dodge":80,"desc":"这是一个挂坠，用坚韧的丝线穿着一块翠绿的玉晶。","icon":5602,"price":170,"id":5602,"lv":20}};
function paintStation(ctx,screen,project,wagon){
 const q=screen(project(33,30)),p=screen(project(31,29));
 ctx.save();ctx.translate(q.x,q.y);ctx.scale(-1,1);ctx.drawImage(wagon,-60,-64,120,94);ctx.restore();
 ctx.save();ctx.translate(p.x+48,p.y-29);
 ctx.fillStyle='#362417';ctx.fillRect(-3,-17,6,65);ctx.fillStyle='#842f1d';ctx.fillRect(-12,-19,24,47);ctx.strokeStyle='#d6ae6c';ctx.strokeRect(-12,-19,24,47);ctx.font='bold 18px KaiTi,serif';ctx.textAlign='center';ctx.fillStyle='#ffe3ac';ctx.fillText('驿',0,1);ctx.fillText('站',0,22);ctx.restore()
}

function coachStation({s,maps,key,say:dialog,close,changeMap,Escort}){
 const say=(name,text,actions)=>{
 dialog(name,text,actions);
 const line=document.querySelector('.wy-stage .wv-dialog .wv-line');
 if(line)line.style.cssText='animation:none;opacity:1;visibility:visible;color:#473220;font-size:21px;margin:12px 4px;line-height:1.45';
 };
 const regions={ly:'luoyang',nyz:'nanyang',lxz:'luoxia',gs:'gusu',swz:'shuangwang',hz:'hangzhou',shaolin:'songshan',taz:'taian'};
 const queue=[key],cost=new Map([[key,0]]);
 for(const k of queue)for(const {target:t} of maps[k].exits){
  if(!regions[t]||!maps[t]?.config?.csdz||cost.has(t))continue;
  cost.set(t,cost.get(k)+50);queue.push(t);
 }
 const visited=t=>!!s.worldMap?.visited?.[regions[t]];
 const rides=queue.slice(1).map(t=>({t,name:maps[t].name,fee:cost.get(t)}));
 const menu=(page=0)=>{
 const entries=rides.slice(page*3,page*3+3).map(r=>[r.name+' · '+(visited(r.t)?r.fee+'文':'未到访'),()=>choose(r,page)]);
 if(page>0)entries.push(['上一页',()=>menu(page-1)]);
 if((page+1)*3<rides.length)entries.push(['下一页',()=>menu(page+1)]);
 say('马夫','客官，要去哪里？身上有'+s.gold+'文。',[...entries,['不坐了',close]]);
 };
 function choose(r,page){
 const back=['返回',()=>menu(page)];
 if(!visited(r.t))return say('马夫','客官还未到访过'+r.name+'。',[back]);
 if(Escort.active(s.journey.escort))return say('马夫','押镖途中不能乘车。',[back]);
 let used=false;
 const take=async()=>{
 if(used)return;used=true;
 if(s.gold<r.fee)return say('马夫','车钱不足，还差'+(r.fee-s.gold)+'文。',[back]);
 const stop=maps[r.t].config.csdz;
 const dest={x:stop[1],y:stop[2]};
 
 await changeMap(r.t,dest,r.fee);
 };
 say('马夫','从'+maps[key].name+'到'+r.name+'，车钱'+r.fee+'文。',[['确认乘车',take],back]);
 }
 menu()
}

function roofPortraits(access,project,screen){
 const cache=new WeakMap();
 function seats(room,count){
  let plans=cache.get(room);
  if(!plans)cache.set(room,plans=new Map());
  if(plans.has(count))return plans.get(count);
  const [dx,dy,z]=room.offset,[cx,cy,width,height]=room.roof;
  const w=width*z,h=height*z;
  let size=0,cols=1;
  for(let n=1;n<=count;n++){
   const fit=Math.min(w/n,h/Math.ceil(count/n));
   if(fit>size){size=fit;cols=n}
  }
  size=Math.min(size,41);
  const rows=Math.ceil(count/cols),out=[];
  for(let j=0;j<count;j++){
   const row=Math.floor(j/cols),items=Math.min(cols,count-row*cols);
   out.push({x:dx+cx*z+(j%cols-(items-1)/2)*size,y:32+dy+cy*z+(row-(rows-1)/2)*size,size:size*.92});
  }
  plans.set(count,out);
  return out
 }
 function layout(pos,visible){
  const groups=new Map(),icons=new Map();
  const add=(r,who)=>{if(!groups.has(r))groups.set(r,[]);groups.get(r).push(who)};
  const room=access.room(pos);if(room)add(room,null);
  for(const n of visible){const r=access.room(n);if(r)add(r,n)}
  for(const [r,people] of groups){
   const tile=access.point(r.inside),anchor=screen(project(tile.x,tile.y)),slots=seats(r,people.length);
   people.forEach((n,i)=>{const s=slots[i];icons.set(n,{x:anchor.x+s.x,y:anchor.y+s.y,d:Math.min(n?26:38,s.size)})})
  }
  return icons
 }
 return {layout,seats};
}
if(typeof module!=='undefined')module.exports=roofPortraits;

function buildingAccess(map,geometry){
 const w=map.width,rooms=new Map(map.buildings.map(r=>[r.inside,r]));
 const id=p=>p.y*w+p.x, point=i=>({x:i%w,y:Math.floor(i/w)});
 const room=p=>rooms.get(id(p));
 const doors=new Set(map.buildings.map(r=>r.outside));
 const exterior=map.layers.find(l=>l.name==='move').data.slice();
 for(const r of rooms.values())exterior[r.inside]=0;
 function path(grid,start,end){
  if(!geometry.isWalkable(grid,end))return null;
  if(id(start)===id(end))return [];
  if(map.district){for(let i=0;i<grid.length;i++)exterior[i]=rooms.has(i)?0:grid[i]};const a=room(start),b=room(end);
  const from=a?point(a.outside):start,to=b?point(b.outside):end;
  const route=geometry.pathfind(exterior,from,to);
  return route&&[...(a?[from]:[]),...route,...(b?[{x:end.x,y:end.y}]:[])];
 }
 function pick(x,y,ground){
  if(geometry.isWalkable(exterior,ground)&&doors.has(id(ground))){
   const q=geometry.project(ground.x,ground.y);
   if(Math.abs(x-q.x)+2*Math.abs(y-q.y)<32)return ground;
  }
  let result=ground,best=1;
  for(const r of rooms.values()){
   const p=point(r.inside),q=geometry.project(p.x,p.y),[dx,dy,z]=r.offset;
   const score=((x-q.x-dx)/(r.radius*z))**2+((y-q.y-32-dy+r.height*z)/(r.height*z*.83))**2;
   if(score<best){best=score;result=p}
  }
  return result
 }
 return {path,room,pick,door:p=>doors.has(id(p)),point};
}
if(typeof module!=='undefined')module.exports=buildingAccess;

function toneTai(images,map){
 const prep=(source,filter,opacity=1)=>{
  const out=document.createElement('canvas');out.width=source.width;out.height=source.height;
  const c=out.getContext('2d');c.filter=filter;c.globalAlpha=opacity;c.drawImage(source,0,0);return out
 };
 for(const set of map.sets){
  const id=set.name;
  if(id.startsWith('chapter-'))continue;
  let img=images[id];
  if(id.startsWith('courtyard')){
    const a=document.createElement('canvas');a.width=set.w;a.height=set.h;
    const half=img.width/2,ctx=a.getContext('2d');ctx.imageSmoothingQuality='high';
    ctx.drawImage(img,id.endsWith('1')?half:0,0,half,img.height,0,0,set.w,set.h);img=a
  }
  if(!img)continue;
  let filter='saturate(.72) sepia(.16) brightness(1.05) contrast(.95)';
  if(id==='map03')filter='saturate(.69) hue-rotate(8deg) brightness(.96) contrast(.98)';
  if(id.startsWith('tai')||id==='crossing')filter='saturate(.86) sepia(.09) contrast(1.13) brightness(.94)';
  if(id.includes('ground'))filter='saturate(.48) brightness(1.17)';
  const toned=prep(img,filter);images[id]=toned;
  if(id.startsWith('tai')){
   const c=toned.getContext('2d');c.globalCompositeOperation='destination-over';c.filter='brightness(.16)';c.globalAlpha=.6;
   for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])c.drawImage(img,x,y)
  }
 }
}

/* Three chapter maps. Persistent progress is isolated from yanyu-wangyou-story-v1. */
(async function(){'use strict';
await window.localImport('./wangyou-world-map.js');
const host=document.querySelector('#village'),J=JianghuState,UI='assets/wangyou/ui/',W=1138,H=640,VIEW={x:26,y:48,w:936,h:530},FOCUS={x:496,y:315};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=async url=>{const r=await fetch(url);if(!r.ok)throw Error('资源未载入：'+url);return r.json();};
let profile;try{profile=JSON.parse(localStorage.getItem('yanyu-created-character-v1'));}catch{}profile||=CreationData.blank();
const mode='copy',storage=mode==='copy'?{getItem:k=>sessionStorage.getItem('copy:'+k),setItem:(k,v)=>sessionStorage.setItem('copy:'+k,v)}:mode==='east'?{getItem:k=>sessionStorage.getItem('east:'+k),setItem:(k,v)=>sessionStorage.setItem('east:'+k,v)}:mode==='escort'?{getItem:k=>sessionStorage.getItem('escort:'+k),setItem:(k,v)=>sessionStorage.setItem('escort:'+k,v)}:mode?sessionStorage:localStorage;
if(mode==='copy'&&!storage.getItem(J.KEY)){
 const saved=localStorage.getItem(J.KEY);
 if(saved)storage.setItem(J.KEY,saved);
}
if(mode==='east'&&!storage.getItem(J.KEY)){
 const copy=JSON.parse(localStorage.getItem(J.KEY)||'null');
 if(copy?.journey){
  if(!copy.journey.claimed?.['1401010'])Object.assign(copy.journey,{map:'ly',position:{x:38,y:22},node:'1401010',done:false,activeNode:null,battle:null,dialogue:null});
  storage.setItem(J.KEY,JSON.stringify(copy));
 }
}
if(mode==='escort'&&!storage.getItem(J.KEY)){
 const copy=JSON.parse(localStorage.getItem(J.KEY)||'null');
 if(copy?.journey){copy.cultivation.level=Math.max(20,copy.cultivation.level);copy.journey.map='ly';copy.journey.position={x:33,y:13};storage.setItem(J.KEY,JSON.stringify(copy))}
}
const [data,maps,combat,interactions,itemData,services,levels,objectAssets,wildData]=await Promise.all([json('jianghu-story-data.json'),json('assets/jianghu/maps.json'),json('jianghu-combat-data.json'),json('assets/jianghu/interactions.json'),json('assets/jianghu/items.json'),json('assets/jianghu/services.json'),json('assets/jianghu/levels.json'),json('assets/jianghu/objects/metadata.json'),json('assets/jianghu/wild-encounters.json')]);
const alchemyData=await json('assets/jianghu/alchemy/recipes.json');Object.assign(itemData.items||itemData,await json('assets/jianghu/alchemy/extra-items.json'));
const lifeItems=await SharedLifeCraft.load();
for(const n of maps.maps.nyz.npcs)if(String(n.id)==='30230')n.name=n.name.replace(/^(day|night)\|/,'');
data.experience=levels;
let s,view=null,tracking=false,loading=false;
const sourceStep=()=>Number((J.current(s,data)?.stage||s.journey.node||'0').split('_')[0]);
function exitReason(e){if(['ly','lxz'].includes(e.map||s.journey.map)&&e.target!=='wyc'&&!maps.maps[e.target])return '此方向尚未开放。';const r=e.requirements||{};if(r.mainStepNotIn&&sourceStep()>=r.mainStepNotIn[0]&&sourceStep()<=r.mainStepNotIn[1])return '此处暂时无法进入。';if(J.unmet(s,r))return '尚未找到返回的路径。';if(e.target==='nyz_hole_1'&&e.x===28&&!s.journey.flags.chapter_cave_open&&s.journey.flags.nyz_1201160!==2)return '石门紧闭，需要先找到机括。';const gate=services.gates?.find(g=>g.map===e.map&&g.x===e.x&&g.y===e.y&&g.blockedWhen?.mainStepIn);if(gate&&sourceStep()>=gate.blockedWhen.mainStepIn[0]&&sourceStep()<=gate.blockedWhen.mainStepIn[1])return gate.message;return null;}
function mapExits(key){return [...maps.maps[key].exits.map(e=>({...e,map:key})),...services.scriptExits.filter(e=>e.map===key&&e.action!=='search')];}
function entry(message){host.innerHTML=`<section class="jh-entry"><h1>南阳渡 · 江湖续章</h1><p>${esc(message)}</p><a href="wangyou.html">返回忘忧村</a><p>南阳渡、洛阳、落霞镇使用独立章节存档，原忘忧村存档保留。</p></section>`;}
Escort.destinations(maps.maps);try{const pending=JSON.parse(storage.getItem(J.KEY)||'null')?.journey?.battle;s=J.load(storage,data);
const old=s?.journey?.escort;if(Escort.active(old)&&!old.dest)Object.assign(old,{phase:'road',tier:1,initial:s.arts?.驾驭术||0,dest:30160,steps:0,last:{...s.journey.position,map:s.journey.map}});if(s&&pending)s.journey.retryBattle=pending;}catch(e){entry(e.message);return;}
if(!s){const base=WangyouStoryState.load(mode?sessionStorage:localStorage,profile);if(base.step<29){entry('请先完成忘忧村，打开贺庄主交付的粗布包裹，再从村西出发。');return;}s=J.create(base,data);s.sex=profile.sex||0;s.journey.map='nyz';s.journey.position={x:54,y:19};for(const [old,id]of Object.entries({...data.initialItemAliases,pine:3012,shovel:3709,village_resource_3011:3011})){if(s.bag[old]){s.bag[id]=(s.bag[id]||0)+s.bag[old];delete s.bag[old];}}J.save(s,storage);}
let lastCommitted=structuredClone(s);
const S=WangyouStoryState;for(const [id,it]of Object.entries({...data.items,...(itemData.items||itemData)})){const fallback={4404:4400,4604:4600,4216:4200}[it.icon];const entry={...it,...(fallback?{iconPath:'assets/wangyou/items/'+fallback+'.png',slot:'weapon'}:{}),originalId:+id,rewardItem:true,category:(it.slot||fallback)?'装备':it.study_kf?'秘籍':(+id>=3011&&+id<3100)?'材料':(+id>=3200&&+id<3300)?'酒食':(+id>=2600&&+id<2800)?'丹药':(['装备','材料','酒食','丹药','秘籍','杂项'].includes(it.category)?it.category:'杂项'),chapterIcon:it.icon};s.rewardItemDefinitions[id]=entry;S.items[id]=entry;}
Object.assign(S.items,s.rewardItemDefinitions||{});SharedLifeCraft.register(s,S.items,lifeItems);wildData.items=S.items;
const puppetAliases={...(data.importItems||{}),...(data.initialItemAliases||{}),copper:3022,pine:3012,stone:3021};
const puppetNodes=[...Object.entries(WangyouVillageServices.nodes).map(([id,n])=>({...n,id:+id,map:'wyc',storage:'village',capacity:n.max,drops:n.drops.map(([item,weight])=>({item:Number(puppetAliases[item]||String(item).replace(/^village_resource_/,'')),weight}))})),...services.gathering.filter(n=>n.map==='nyz')];
const partyBridge=await JianghuParty.install(combat,S);partyBridge.normalize(s);await JianghuJournal.install(data,maps,plain);
function persist(){try{const latest=JSON.parse(storage.getItem(J.KEY)||'null'),revision=s.journey.revision||0;if(latest&&(latest.journey?.revision||0)!==revision)throw Error('另一页面已有更新，请刷新读取最新进度。');Object.assign(S.items,s.rewardItemDefinitions||{});partyBridge.normalize(s);WangyouWorldMap.ensure(s);s.journey.revision=revision+1;J.save(s,storage);lastCommitted=structuredClone(s);}catch(e){Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,structuredClone(lastCommitted));throw e;}}
function commit(fn){const before=structuredClone(s);try{const result=fn(s);if(result?.ok===false){Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,before);return result;}persist();return result||{ok:true};}catch(e){Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,before);return {ok:false,message:'保存失败，本次操作未结算：'+e.message};}}
function countdown(n){
 const sec=Math.ceil(Math.max(0,n.waitMs-(Date.now()-(s.journey.waits[n.id]??Date.now())))/1000);
 return sec?Math.floor(sec/60)+'分'+String(sec%60).padStart(2,'0')+'秒':'已完成';
}
function plain(text){if(String(text).includes('#wait')&&J.current(s,data)?.waitMs)text=text.replaceAll('#wait',countdown(J.current(s,data)));return WangyouVillageScenes.plainText(String(text||'').replace(/#Name#/g,s.name).replaceAll("#sta_GetPStr('qifuren_name')#",s.cultivation?.sex===2?'黄毛丫头':'毛头小子').replace(/#sta_GetP\('([^']+)'\)#/g,(_,k)=>String(s.journey.flags[k]||0)).replace(/#(\d{4,6})#/g,(m,k)=>S.items[k]?String(s.bag[k]||0):m),s);}
async function changeMap(key,position,fare=0){if(loading)return false;if(key==='wyc'){persist();location.href='wangyou.html'+(mode?'?playtest=1':'');return true;}if(!maps.maps[key]){view?.toast('暂未开放该地区。');return false;}loading=true;let loaded=false;const prior=fare?structuredClone(s):null;try{const r=commit(()=>{if(fare){if(s.gold<fare||s.journey.position.x!==maps.maps[s.journey.map].config.csdz?.[1]||s.journey.position.y!==maps.maps[s.journey.map].config.csdz?.[2])return {ok:false,message:'无法乘车'};s.gold-=fare;tracking=false;}s.journey.lastTransition={map:s.journey.map,position:{...s.journey.position},target:key};s.journey.map=key;s.journey.position={...position};if(Escort.active(s.journey.escort)){s.journey.escort.last={...position,map:key};delete s.journey.escort.tail;}s.journey.dialogue=null;s.journey.battle=null;});if(!r.ok){view?.toast(r.message);return false;}view?.destroy();view=await mount(key);loaded=true;}catch(e){if(!prior)throw e;const rev=s.journey.revision;Object.assign(s,prior);s.journey.revision=rev;persist();view=await mount(s.journey.map);view.toast('马车未能出发，车费已退还');return false}finally{loading=false;}if(loaded){await view.pump(false);if(tracking)await track();}return loaded;}
function effectiveTarget(){let n=J.current(s,data);if(n?.auto&&n.kind!=='battle'&&s.journey.lastManual)return data.nodes.find(x=>x.id===s.journey.lastManual)||n;return n;}
async function track(){const pending=J.current(s,data);if(pending?.branch==='画卷'){document.querySelector('[data-nav=bag]')?.click();return;}if(pending?.auto&&(pending.kind!=='battle'||!pending.map||!Number.isInteger(pending.x))){view?.continueTask();return;}const n=effectiveTarget();if(!n){view?.toast('本轮主线已完成。');return;}tracking=true;if(n.map===s.journey.map||!n.map){if(n.x!=null)view.go({x:n.x,y:n.y});else view.continueTask();return;}
 const q=[{map:s.journey.map,route:[]}],seen=new Set([s.journey.map]);while(q.length){const at=q.shift();if(at.map===n.map){const first=at.route[0];if(first){const p=s.journey.position;if(first.x===p.x&&first.y===p.y)await changeMap(first.target,{x:first.targetX,y:first.targetY});else view.go({x:first.x,y:first.y})};return;}for(const e of mapExits(at.map)){if(maps.maps[e.target]&&!seen.has(e.target)&&!exitReason(e)){seen.add(e.target);q.push({map:e.target,route:[...at.route,e]});}}}view.toast('请从洞口或任务入口前往'+(maps.maps[n.map]?.name||n.map));}
const nyzWild=wildData;
 /*moonFaces*/const moonFaces={"31200":"about:blank#archived-image","31201":"about:blank#archived-image","31202":"about:blank#archived-image","31204":"about:blank#archived-image","31206":"about:blank#archived-image","31207":"about:blank#archived-image","31208":"about:blank#archived-image","31220":"about:blank#archived-image"};/*endMoonFaces*/
async function mount(key){
if(mode==="copy"&&s.ordersPreview)profile={...profile,sex:1};const orders=(function orders(){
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
})();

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
  overlay.innerHTML='<style>.guild{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);box-sizing:border-box;width:810px;height:478px;background:radial-gradient(ellipse at center,#fff6dc,#ebdbb7 85%,#c7ad80);border:5px solid #46301e;box-shadow:0 0 0 2px #b49860,0 12px 32px #100b05aa,inset 0 0 18px #85573270;color:#362914;font:bold 22px/1.4 KaiTi,STKaiti,serif;text-shadow:none;text-align:left} .guild *{box-sizing:border-box;font-family:inherit;text-shadow:none} .guild button{background:none;border:0;box-shadow:none;border-radius:0;color:inherit;height:43px;min-width:0;min-height:0;font:bold 21px/1.2 KaiTi,STKaiti,serif;cursor:pointer;padding:0 15px;margin:0} .guild button:hover{background-color:#cba15d52}.guild button:disabled{opacity:.52;cursor:default} .guild header{height:68px;background:linear-gradient(#483322,#241911);display:flex;align-items:center;justify-content:space-around;color:#f3dfb9;padding:0 14px} .guild header span{letter-spacing:4px;font-size:26px;color:#e1c083} .guild header button.active{background:#e9d6aa;color:#402813;box-shadow:0 0 0 1px #d4ae6e,inset 0 0 0 3px #755533} .guild header button:last-child{font-size:18px;border-left:1px solid #ac9367} .guild-body{height:350px;display:flex;margin:10px 12px 0} .guild aside{width:225px;text-align:center;border-right:1px solid #b29b70;padding:14px 12px} .guild aside i{display:block;margin:auto auto 13px;font:54px/77px KaiTi,serif;transform:rotate(-7deg);border:3px double var(--ink);color:var(--ink);width:80px;height:80px;border-radius:50%} .guild aside p,.guild .journal p{font-size:19px;line-height:1.5;margin:5px 0;padding:0} .guild aside hr{margin:14px 15px;border:0;border-top:1px solid #b29b70} .guild article{width:540px;position:relative;padding:0 23px} .guild article nav{display:flex;justify-content:space-between;border-bottom:1px solid #c4ad80;margin-bottom:13px} .guild article nav button.on{border-bottom:4px solid var(--ink);color:var(--ink)} .guild h2{font-size:27px;margin:0 0 7px;text-align:left;color:var(--ink);background:none} .guild h2 em{font:18px/40px Georgia,serif;float:right} .guild strong{color:#62472a;font-size:21px} .guild article p{margin:11px 0;font-size:21px;line-height:1.64;font-weight:500} .guild footer{position:absolute;bottom:9px;left:18px;right:18px;text-align:right;font-size:17px;color:#755c3c} .guild button.primary{color:#fff5dd;background:var(--ink);border:3px double #ecdaa8;padding:0 20px;min-width:118px;margin-left:6px} .guild button.primary:hover{filter:brightness(1.15)} .guild .deal{display:flex;justify-content:space-between;align-items:center;height:56px;border-bottom:1px dashed #c9ad81} .guild .deal span{width:165px}.guild small{font:18px/1.3 KaiTi,serif;color:#815e3b} .guild .routes{display:grid;grid-template-columns:repeat(3,1fr);gap:5px} .guild .routes button{border:1px solid #b8a277;height:40px} .guild .journal{max-height:230px;overflow:auto} .guild .notice{margin:0 14px;padding:5px;text-align:center;color:var(--ink);font-size:18px;border-top:1px solid #b29b70}  .guild .daily-info{white-space:pre-line;overflow:auto;max-height:172px;font-size:20px;line-height:1.56;color:#54391e} .guild article nav button{padding:0 10px} .guild footer button.primary{padding:0 10px;min-width:82px;font-size:18px}</style><section class="guild" role="dialog" aria-label="门派势力" style="--ink:'+d.color+'"><header><span>江湖行记</span>'+Object.entries(orders.def).map(([id,x])=>b(x.name,()=>book(id,tab),id===k?'active':'')).join('')+b('收起',close)+'</header><div class="guild-body"><aside><i>'+d.badge+'</i><strong>'+d.ranks[r.rank]+'</strong><p>'+esc(d.map+extra)+'</p><hr><p>'+d.unit+'　'+r.bank+'</p><p>'+(k==='qz'?'好感':'累计')+'　'+r.total+'</p><p>今日　'+(k==='qz'?r.earned+' / '+r.cap:r.today+' / '+orders.quota(k,r))+'</p></aside><article><nav>'+[['quest','事务'],['daily','每日'],['store','兑换'],['log','记录'],['travel','驿路']].map(([id,n])=>b(n,()=>book(k,id),id===tab?'on':'')).join('')+'</nav>'+body+'</article></div><div class="notice" role="status">'+esc(feedback||'每日零点更新委托与库存　·　按北京时间计')+'</div></section>';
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

 const wildData=key==='hua'?{...{"map":"hua","trigger":{"placements":[{"x":12,"y":33,"npc":30760},{"x":10,"y":33,"npc":30760},{"x":8,"y":32,"npc":30760},{"x":7,"y":30,"npc":30760},{"x":8,"y":28,"npc":30760},{"x":10,"y":27,"npc":30760},{"x":11,"y":29,"npc":30760},{"x":13,"y":30,"npc":30760},{"x":14,"y":32,"npc":30760},{"x":15,"y":34,"npc":30760}]},"background":17,"respawn":{"seconds":20},"npcs":{"30760":{"drop":[{"1":3031,"2":1}]},"30761":{"drop":{"1":{"1":3031,"2":1},"2":{"1":3011,"2":1},"3":{"1":3012,"2":1}}},"30762":{"drop":{"1":{"1":3031,"2":1},"2":{"1":3021,"2":1},"3":{"1":3043,"2":1}}},"30763":{"drop":{"1":{"1":3042,"2":1},"2":{"1":3043,"2":1},"3":{"1":3044,"2":1}}},"30764":{"drop":{"1":{"1":3027,"2":15},"2":{"1":3028,"2":5},"3":{"1":3029,"2":1},"4":{"1":2613,"2":2}}}}},items:nyzWild.items}:nyzWild;
 const meta=maps.maps[key],exits=mapExits(key),root='assets/jianghu/'+key+'/',map=await json(root+'map.json'),g=JianghuMapCore.geometry(meta.width,meta.height),grid=[...map.layers.find(l=>l.name==='move').data];(function limitWater(){
 if(key==='taiyi'&&!s.cultivation.kungfu.qing.some(v=>v.ID===24110&&v.Active)){
  const lake=map.layers.find(l=>l.name==='land1').data;
  grid.forEach((_,i)=>{if(lake[i]===518)grid[i]=0});
 }
})();if(key==='gs'){const riverCells=[1833,1835,1792,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885];const syncRiver=()=>{const active=s.journey.flags.east_boat&&!s.journey.claimed['1402090'];for(const i of riverCells)grid[i]=active?1:map.layers.find(l=>l.name==='move').data[i]};syncRiver();const originalGo=go;go=function(dest){syncRiver();return originalGo(dest)}}
 for(const n of data.nodes){const landing=n.rewards?.position;if(landing?.map===key&&(s.journey.completed[n.id]||(s.journey.position.x===landing.x&&s.journey.position.y===landing.y)))grid[landing.y*meta.width+landing.x]=1;}
 const coachImage=(key==='taz'||map.district?.stop)?new Image():null;if(coachImage)coachImage.src='assets/jianghu/pic_mache.png';const indoor=map.buildings?buildingAccess(map,g):null;const portraits=indoor?roofPortraits(indoor,g.project,screen):null;let pos={...s.journey.position};
 if(meta.stops&&!g.isWalkable(grid,pos)){
   const [x,y]=orders.def[key].home;
   pos={x,y};const moved=commit(()=>{s.journey.position={x,y}});
   if(!moved.ok)throw Error(moved.message);
 }if((key==='taz'||map.district)&&!g.isWalkable(grid,pos)){const safe=(map.tai||map.district).returnTo[pos.y*meta.width+pos.x];if(safe)pos={...safe}}if(!g.isWalkable(grid,pos))throw Error('存档落点不在可行走区域：'+key+' '+pos.x+','+pos.y);
 const objectGids={};let objectIndex=0;for(const [name,a]of Object.entries(objectAssets)){const first=90000+objectIndex++;objectGids[name]=first;map.sets.push({first,name:'chapter-'+name,w:a.width,h:a.height,iw:a.width,ih:a.height,image:'../../'+a.path.replace('assets/jianghu/',''),tiles:{}});}
 const images={};await Promise.all(map.sets.map(async t=>{const i=new Image();i.src=t.name.startsWith('chapter-')?objectAssets[t.name.slice(8)].path:(t.name==='lxzArtwork'?t.image:(t.name==='songArt'?t.image:root+t.image));await i.decode();if(t.name.match(/^tai[0-3]$/)){let n=+t.name.slice(-1),a=document.createElement('canvas');a.width=t.w;a.height=t.h;let ctx=a.getContext('2d');ctx.imageSmoothingQuality='high';let [x,y,w,h]=[[0,0,628,601],[645,0,606,590],[0,602,627,651],[628,590,626,664]][n];ctx.drawImage(i,x,y,w,h,0,0,t.w,t.h);images[t.name]=a}else images[t.name]=i;}));if(key==='taz')toneTai(images,map);const actor=await WangyouActor.create(profile),exitArt=await SharedExits.create(map);
 let stopped=false,frame=0,last=0,moving=false,route=[],from={...pos},visual={...pos},progress=0,destination=null,camera=g.project(pos.x,pos.y),ui=null,battle=null,serviceUI=null,daily=null,cooking=null,fishing=null,mall=null,puppets=null,busy=false,activeWild=null;
 const cave=meta.interior??!['nyz','ly','lxz'].includes(key),mapName=meta.name,project=g.project;
 const asset=(n,cls='',style='')=>`<img draggable="false" class="${cls}" src="${UI+n}.png" style="${style}" alt="">`;
 host.classList.add('wy-host');
 host.innerHTML=`<div class="wy-stage" aria-label="忘忧村探索"><canvas class="wy-map" width="1138" height="640" aria-label="点击地图行走"></canvas><div class="wy-frame"><div class="wy-top"></div><div class="wy-left"></div><div class="wy-right"></div>${asset('ui_main_upleft','wy-corner ul')}${asset('ui_main_upright','wy-corner ur')}<div class="wy-bottom"></div>${asset('ui_main_downleft','wy-corner dl')}${asset('ui_main_downright','wy-corner dr')}</div><header class="wy-currencies"><span>${asset('sign_energy1')}<b>180/180</b><button class="wy-add" aria-label="体力补充">${asset('btn_add01')}</button></span><span>${asset('sign_money')}<b>100文</b></span><span>${asset('sign_gold')}<b>0两</b><button class="wy-add" aria-label="元宝补充">${asset('btn_add01')}</button></span><button class="wy-exit">返回创建</button></header><button class="wy-quest"><b>◆ 初出茅庐</b><span>前往正厅拜访<span class="wy-green">贺庄主</span></span></button><aside class="wy-sidebar"><div class="wy-tools"><button data-tool="活动">活动</button><button data-tool="菜单">菜单</button><button data-tool="商城">商城</button><button data-tool="社群">社群</button></div><div class="wy-coordinate"></div><div class="wy-clock">寅　卯　辰<span>▼</span></div><div class="wy-actions"></div></aside><nav class="wy-nav">${[['char','角色'],['bag','包裹'],['kongfu','武功'],['formation','布阵'],['skill','技艺'],['event','记事'],['map','地图']].map(([n,t])=>`<button data-nav="${n}">${asset('btn_main_'+n)}<span>${t}</span></button>`).join('')}</nav><button class="wy-save">${asset('btn_main_save_1')}<span class="sr-only">保存位置</span></button><div class="wy-toast" role="status"></div><div class="wy-modal" hidden></div><div class="wy-player" aria-hidden="true"><div class="wy-portrait">${window.creationFigure?window.creationFigure(profile.sex||0,profile.looks?.[profile.sex||0]||[1,1,1,1,1,1,1,1,1,1],'map-head'):''}</div></div></div>`;
 const stage=host.querySelector('.wy-stage'),canvas=stage.querySelector('.wy-map'),ctx=canvas.getContext('2d'),player=stage.querySelector('.wy-player'),modal=stage.querySelector('.wy-modal');stage.setAttribute('aria-label',mapName+'探索');
 const overlay=document.createElement('section');overlay.className='ws-overlay jh-overlay';overlay.hidden=true;stage.append(overlay);
 const resize=()=>stage.style.transform=`translate(-50%,-50%) scale(${Math.min(host.clientWidth/W,host.clientHeight/H)})`;const observer=new ResizeObserver(resize);observer.observe(host);resize();
 function toast(text){const el=stage.querySelector('.wy-toast');el.textContent=text;el.classList.toggle('visible',!!text);clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('visible'),2600);}
 function close(){cooking?.dispose();fishing?.dispose();daily?.cancel();serviceUI?.cancel();battle?.stop();overlay.hidden=true;overlay.replaceChildren();busy=false;}
 function dismiss(){const pending=s.journey.encounters?.pending;if(pending)commit(()=>JianghuEncounters.result(s,wildData,pending.id,false,{},Date.now(),'retreat'));activeWild=null;if(s.journey.battle)commit(()=>{if(!current()?.lossItem)return J.battleResult(s,data,false);s.journey.retryBattle=s.journey.battle;s.journey.battle=null;s.journey.dialogue=null;return {ok:true};});close();panel();}
 function shell(name,body,kind='task'){close();overlay.hidden=false;overlay.dataset.page='talk';overlay.innerHTML=`<section class="wv-dialog wv-dialog-${kind}" role="dialog" aria-label="${esc(name)}"><div class="wv-dialog-paper"><h2>${esc(name)}</h2>${body}</div><button data-close>暂离对话</button></section>`;overlay.querySelector('[data-close]').onclick=dismiss;}
 overlay.onclick=e=>{if(e.target===overlay){e.stopPropagation();dismiss();}};
 function say(name,text,actions=[]){shell(name,`<p class="wv-line">${esc(plain(text))}</p><div class="ws-choices">${actions.map(([label],i)=>`<button data-choice="${i}">${esc(label)}</button>`).join('')}</div>`,'npc');if(key==='lingyue')moonPortrait(name);overlay.querySelectorAll('[data-choice]').forEach(b=>b.onclick=actions[+b.dataset.choice][1]);}
 const chaseRoute=[[32,15],[33,21],[33,28]];
 const chaseIndex=()=>s.journey.dialogue?.node==='1501070'?2:Math.max(0,Math.min(2,Number(s.journey.flags?.hzChase)||0));
 const current=()=>{
  const n=J.current(s,data);
  if(n&&['1501070','1502020','1502030'].includes(n.id)){
   const [x,y]=chaseRoute[n.id==='1501070'?chaseIndex():2];
   const hint=n.id==='1502030'&&!s.bag?.[2110]?'去洛阳书肆（17,28）买文房四宝，交给刘庸（'+x+','+y+'）':'刘庸（'+x+','+y+'）';
   Object.assign(n,{x,y,hint});
  }
  return n;
 };
 // Draw only revealed landmarks. Keep the collision grid and actors independent.
 const scenery={
  hz_bank:[[2,1,'map_shop1',0,72,72,72,0,0],[3,1,'map_shop1',0,72,72,72,0,0],[1,4,'map_shop1',144,0,72,72,0,0],[1,5,'map_shop1',0,72,72,72,0,0],[8,1,'map_shop1',72,0,72,72,0,0]],
  hz:[[27,22,'map_shop1',72,72,72,72,0,-10],[32,21,'map_shop1',144,72,72,72,0,-10],[26,14,'map_shop1',72,144,72,72,0,-10],[35,10,'map_hz1',256,192,256,192,0,-22],[33,10,'map_hz1',0,192,210,180,-12,-8],[23,13,'map_hz1',0,0,256,184,0,-16],[29,13,'map_hz1',256,0,256,184,0,-12],[13,13,'map_hz1',384,384,128,128,0,-8],[24,21,'map_hz1',256,0,256,184,0,-20],[26,30,'map_hz1',0,0,256,184,0,-15]],
  swz:[[4,4,'pic_canoe_b',0,0,104,69,82,28],[21,1,'map_swz',0,0,248,180,0,-13],[21,4,'map_swz',256,0,128,122,0,0]],
  taz:[],
  gs:[
      [35,43,'pic_canoe_b',0,0,104,69,0,0,true],[38,43,'pic_boat1_b',0,0,192,256,135,36,true]]
 }[key]||[];
 const sceneryImages=new Map();
 for(const [,,file] of scenery)if(!sceneryImages.has(file)){
  const img=new Image();img.src='assets/jianghu/'+file+'.png';sceneryImages.set(file,img);
 }
 function drawScenery(ctx){
  for(const [x,y,file,u,v,w,h,dx,dy,ship] of scenery){
   if(ship&&!['1402061','1402070','1402080'].includes(String(current()?.stage)))continue;
   const img=sceneryImages.get(file);
   if(!img.naturalWidth||!revealed.has(y*meta.width+x))continue;
   const pos=screen(project(x,y));
   ctx.drawImage(img,u,v,w,h,Math.round(pos.x+dx-w/2),Math.round(pos.y+dy-h+12),w,h);
  }
 }
 let nightShift=WangyouVillageLife.time(s).night;
 const staffed=sh=>!meta.npcs.some(n=>n.shift&&n.x===sh.x&&n.y===sh.y&&(n.name||'').split('|').pop()===sh.npcName&&!npcVisible(n));
 const npcVisible=n=>{
 if(n.pursuit!=null){
  const step=sourceStep();
  return step===1501070?n.pursuit===chaseIndex():[1502020,1502030].includes(step)&&n.pursuit===2&&!s.journey.claimed['1502030'];
 }
 if(n.shift)return (n.shift==='night')===nightShift;
 if(n.id==31000){
  const returned=!!s.journey.claimed['1401052']||sourceStep()>=1401060;
  if(key==='taz')return returned;
  if(key==='taz_hole_1')return !returned;
 }
  if(key==='nyz_hole2_1'&&n.id==30235)return !(s.journey.packs?.[wolfKey(n)]?.until>Date.now());
  if(n.sl){
   const step=sourceStep(),done=s.journey.claimed;
   switch(Number(n.id)){
    case 32420:return step>=1502070&&step<=1503040;
    case 32421:return step===1502080||step===1502090;
    case 32430:return step>=1503060&&step<=1503070;
    case 32431:return !done['1504010_chief'];
    case 32437:return !done['1504010_guard'];
    default:return true;
   }
  }
  if(n.raw.visible==='0')return false;
  if(n.bankInterior&&String(n.id)==='32410')return !!s.journey.claimed['1502030'];if(String(n.id)!=='32410')return true;
  const stage=sourceStep();
  return key==='hz' ? stage>=1501070&&stage<=1502030 : key==='hz_bank'&&!!s.journey.claimed['1502030'];
 };
 const convoyStage=()=>key==='nyz'?Number(current()?.stage):0;
 let convoy=null,convoyLoading=false;
 async function loadConvoy(){
  if(convoyLoading)return;convoyLoading=true;
  const wagon=new Image();wagon.src='assets/jianghu/pic_mache.png';
  const actorFor=(id,n)=>JianghuNPC.create('caravan-'+id,{features:n.features,sex:n.sex,assetRoot:n.assetRoot});
  try{
   const [driver,leader,guard]=await Promise.all([actorFor(30211,{features:{"face": 11, "veil": 1, "beads": 1, "hat": 1, "beardUp": 2, "beardDown": 2, "brow": 3, "eye": 2, "nose": 4, "mouth": 1, "weapon": 100, "hairBefore": 2, "hair": 14, "cloth": 201, "shoe": 11, "pifeng": 26, "tezheng": 1, "b": 87, "s": 110, "c": 107, "hand": 1, "zhuang": 1, "hairParts": [4, 20], "hairBeforeRegion": 2},sex:0,assetRoot:'assets/jianghu/portraits/man/'}),actorFor(30159,combat.npcs[30159]),actorFor(30212,combat.npcs[30212]),wagon.decode()]);
   convoy={wagon,driver,leader,guard};
  }catch(e){console.error('南阳马车场景',e);}
 }
 function drawConvoy(ctx,dt){
  const phase=convoyStage();if(phase<1201011||phase>1201013||!revealed.has(5*meta.width+20))return;
  if(!convoy){loadConvoy();return;}
  const p=screen(project(20,5));
  const draw=(person,x,y,dir)=>{person.update(dt,false,dir);ctx.drawImage(person.canvas,p.x+x-27,p.y+y-55,54,63);};
  ctx.drawImage(convoy.wagon,p.x-101,p.y-109,91,74);
  draw(convoy.driver,-42,-14,1);
  if(phase<1201013){draw(convoy.leader,44,14,-1);draw(convoy.guard,80,36,-1);draw(convoy.guard,-13,36,-1);}
 }
 const actorName=n=>({30159:"毒龙帮众",30211:"车夫"})[n?.actor]||Object.values(maps.maps).flatMap(m=>m.npcs).find(x=>String(x.id)===String(n?.actor))?.name||(typeof n?.actor==='string'&&!/^\d+$/.test(n.actor)?n.actor:null)||n?.title||'查看';
 function update(){const n=current();stage.querySelector('.wy-quest b').textContent='◆ '+(n?.chapter||n?.title||'江湖主线');stage.querySelector('.wy-quest>span').textContent=plain((n?.east?maps.maps[n.map].name+' · ':'')+(n?.hint||n?.objective||n?.title||(s.journey.done?'本轮主线已完成':'继续江湖历程')));if(key==='jxz'){const r=runNow(),a=r?.stages[r.stage];stage.querySelector('.wy-quest b').textContent='◆ 聚仙寨剿匪';stage.querySelector('.wy-quest>span').textContent=a?(a.team?'击败':'操作')+a.name+'（'+a.x+','+a.y+'）':'清点宝箱，返回洛阳';}stage.querySelector('.wy-currencies>span:nth-child(2) b').textContent=s.gold+'文';stage.querySelector('.wy-currencies>span:nth-child(3) b').textContent=(s.yuanbao||0)+'两';stage.dataset.chapterNode=s.journey.node||'complete';}
 const revealed=new Set(s.journey.explored[key]||[]);function reveal(){if(key==='taz'||key==='hz_bank')for(let i=0;i<meta.width*meta.height;i++)revealed.add(i);for(let y=Math.max(0,pos.y-5);y<Math.min(meta.height,pos.y+6);y++)for(let x=Math.max(0,pos.x-5);x<Math.min(meta.width,pos.x+6);x++)if(Math.hypot(x-pos.x,y-pos.y)<4.5)revealed.add(y*meta.width+x);s.journey.explored[key]=[...revealed];}
 for(const fog of Object.values(s.journey.searchFog||{})){if(fog.map===key)for(let y=0;y<meta.height;y++)for(let x=0;x<meta.width;x++)if(Math.hypot(x-fog.x,y-fog.y)<=fog.dis)revealed.add(y*meta.width+x);}
 function objectRevision(){const overrides={...(s.journey.mapObjectOverrides?.[key]||{})};if(key==='nyz'&&(s.journey.flags.chapter_cave_open||s.journey.flags.nyz_1201160===2)){overrides[2025]={pic:'pic_hole02.png'};overrides[2034]={pic:'pic_hole02.png'};}for(const layer of map.layers)for(const o of layer.objects||[]){const change=overrides[o.name];if(change&&objectGids[change.pic])o.gid=String((Number(o.gid)&0xe0000000)>>>0|objectGids[change.pic]);}return JSON.stringify(overrides);}
 const moonItems=new Set(key==='lingyue'?map.layers.filter(l=>l.name==='item').flatMap(l=>l.objects||[]):[]);reveal();objectRevision();const renderer=g.createRenderer({data:map,images,revealed:key==='lingyue'?{has:()=>true,get size(){return revealed.size}}:revealed,showObject:o=>o.visible!=='0'&&(key!=='lingyue'||!moonItems.has(o)||revealed.has(g.objectCell(o)))});renderer.refresh();
 function location(){
  if(meta.stops){
   const building=indoor?.room(pos);if(building)return building;
   const label=meta.stops.find(([,x,y])=>x===pos.x&&y===pos.y)?.[0];
   const service=services.gathering.find(o=>o.map===key&&o.x===pos.x&&o.y===pos.y);
   if(service)return {name:service.name==='桦树'?'红桦林':service.name==='雪银矿'?'戴云山':'山径',description:service.description};
   if(label)return {name:label,description:Object.values(meta.locations).find(l=>l.name===label)?.desc||label};
  }if(map.district){const i=pos.y*meta.width+pos.x,l=meta.locations[map.locationCells[i]],name=map.district.labels[i]||l?.name||(map.layers.find(a=>a.name==='road').data[i]?'石板路':'草地');return {name,description:name===l?.name?l.desc:''}}if(key==='taz'){const k=pos.y*meta.width+pos.x;const place=meta.locations[map.locationCells[k]];if(place)return {name:place.name,description:place.desc};const name=map.tai.labels[k]||'平地';return {name,description:''}}const info=meta.locations[map.locationCells?.[pos.y*meta.width+pos.x]]||Object.values(meta.locations).find(l=>l.zb?.[1]===pos.x&&l.zb?.[2]===pos.y)||meta.locations[meta.regions?.[pos.y*meta.width+pos.x]];if(info)return {name:info.name,description:info.desc};for(const name of ['head','road','land5','land4','land3','land2','land1']){const l=map.layers.find(l=>l.name===name);if(!l?.data)continue;const gid=l.data[pos.y*meta.width+pos.x]&0x1fffffff;if(!gid)continue;const t=map.sets.findLast(t=>t.first<=gid),p=t?.tiles?.[gid-t.first];if(p?.name)return {name:p.name,description:p.ms||p.name};}return {name:'平地',description:''};}
 function nodeHere(n=current()){return n&&(n.auto?tracking&&n.kind==='battle'&&n.map===key&&n.x===pos.x&&n.y===pos.y:J.at(s,n));}
 const metaWolfDrops={"30235": {"1": {"1": 3081, "2": 30}, "2": {"1": 3086, "2": 5}}, "30236": {"1": {"1": 3081, "2": 30}, "2": {"1": 3086, "2": 50}}};
 function wolfKey(n){return key+':'+n.x+','+n.y;}
 async function challengePack(n){
  if(busy||key!=='nyz_hole2_1'||n.x!==pos.x||n.y!==pos.y)return;
  const id=wolfKey(n),level=s.cultivation.level;
  const r=commit(()=>{
   const j=s.journey;j.packs||={};const old=j.packs[id];
   if(old?.until>Date.now())return {ok:false,message:'狼群尚未回来'};
   if(old?.active)return {ok:true,pack:old};
   const charge=WangyouVillageLife.spend(s,6);if(!charge.ok)return charge;
   const ids=[30235,30235],roll=Math.random();
   if(level>=14||roll<.5)ids.push(30235);
   if(level>=17&&roll<.5)ids.push(roll<.1?30236:30235);
   const pack={active:true,serial:(old?.serial||0)+1,ids,power:100+Math.max(0,level-14)};
   j.packs[id]=pack;return {ok:true,pack};
  });
  if(!r.ok){toast(r.message);return;}
  const {serial,ids,power}=r.pack;
  close();busy=true;
  await battle.start({kind:'jianghu',background:meta.config.battleground,roster:ids.map((id,i)=>({id,stand:i+1})),source:{gongLi:{1:power}},onResult:(won,loot)=>{
   const outcome=commit(()=>{
    const pack=s.journey.packs[id];
    if(!pack.active||pack.serial!==serial)return {ok:false,message:'这场战斗已结算'};
    pack.active=false;
    if(!won)return {ok:true,message:'整顿后再战'};
    pack.until=Date.now()+300000;
    const reward=MallAccount.bonus(s,loot);reward.items={...reward.items};
    for(const enemy of ids)for(const row of Object.values(metaWolfDrops[enemy])){
      if(Math.random()*100<row[2])reward.items[row[1]]=(reward.items[row[1]]||0)+1;
    }
    J.apply(s,reward);
    return {ok:true,message:'战斗胜利　骨头 ×'+(reward.items[3081]||0)};
   });close();panel();toast(outcome.message);
  }});
 }
 function errandMenu(page=0){
  const queue=Object.keys(JianghuErrands.jobs).map(id=>JianghuErrands.progress(s,id)).filter(Boolean);
  if(!s.journey.claimed.nyz_QiGai){
   const t={map:'nyz',x:28,y:20,title:'询问困境'};
   if(s.journey.flags.nyz_QiGai)Object.assign(t,s.bag[3802]?{title:'送汤'}:{x:30,y:19,title:'找厨娘炖汤'});
   queue.push({id:'nyz_QiGai',i:0,q:{title:'鲫鱼冬瓜汤',points:5,steps:[t]},t});
  }
  if(!s.journey.claimed.give2155_30479&&!s.journey.flags.give2155_30479){
   const t=s.bag[2155]?{map:'ly',x:10,y:23,title:'归还匕首'}:{map:'ly',x:12,y:27,title:'在烟波楼边钓鱼'};
   queue.push({id:'give2155_30479',i:0,q:{title:'遗失的匕首',points:5,steps:[t]},t});
  }
  const ops=queue.slice(page*3,page*3+3).map(({q,t,i,id})=>[q.title,()=>{
   const place=maps.maps[t.map]?.name||t.map;
   const at=JianghuErrands.nearby(s).find(x=>x.id===id);
   const buttons=[['返回',()=>errandMenu(page)]];
   if(at)buttons.unshift([t.title,()=>openErrand(at)]);
   else if(key===t.map)buttons.unshift(['前往',()=>{close();go({x:t.x,y:t.y});}]);
   const note=t.fruit?'（杭州水果商人）':t.take===3081?'（南阳矿洞野狼掉落）':t.take===2413?'（冥罗花一株、当归三株）':t.midnight?'（子时）':'';
   say(q.title+'　'+(i+1)+' / '+q.steps.length,t.title+note+' · '+place+'（'+t.x+','+t.y+'）　声望 +'+q.points,buttons);
  }]);
  if(queue.length>3)ops.push(['翻页',()=>errandMenu((page+1)%Math.ceil(queue.length/3))]);
  say('江湖声望　'+(s.repute||0)+' / 100',queue.length?'选择一项委托，查看下一处地点。':'这些委托均已完成。',ops);
 }
 function openErrand({q,t,id,i}){
  const finish=(fruit,won,loot)=>{
   const result=commit(()=>{
    const paid=JianghuErrands.settle(s,id,i,fruit,won);
    if(paid.ok&&won&&loot)J.apply(s,MallAccount.bonus(s,loot));return paid;
   });close();panel();
   if(!result.ok){toast(result.message);return;}
   const goods=Object.entries(result.reward.items).filter(([,n])=>n>0).map(([a,n])=>(S.items[a]?.name||'物品')+' ×'+n);
   if(result.reward.gold)goods.push(result.reward.gold+' 文');
   if(result.reward.yueli)goods.push('阅历 +'+result.reward.yueli);
   say(q.title,[result.message,...goods].join('　'),[['确定',()=>close()]]);
  };
  const run=async fruit=>{
   const checked=JianghuErrands.check(s,id,i,fruit);
   if(!checked.ok){toast(checked.message);return;}
   if(!t.fight){finish(fruit,false);return;}
   const cost=commit(()=>WangyouVillageLife.spend(s,6));
   if(!cost.ok){toast('体力不足');return;}
   close();busy=true;
   try{
    await battle.start({kind:'jianghu',background:meta.config.battleground,errandWaves:t.waves,source:{npc:t.waves||{1:{4:t.fight}}},onResult:(won,loot)=>{
     if(won)finish(fruit,true,loot);else{close();panel();toast('整顿后再战');}
    }});
   }catch(e){close();panel();toast(e.message);}
  };
  const choices=t.fruit?[3928,3931,3932,3933].filter(a=>s.bag[a]>0).map(a=>[S.items[a]?.name||'水果',()=>run(a)]):[[t.fight?'迎战':t.title,()=>run(null)]];
  say(q.title+'　'+(i+1)+' / '+q.steps.length,t.fruit?'小猴伸出手，等着你拿出水果。':t.take?'需要 '+(S.items[t.take]?.name||'任务物品')+' ×1':t.title,[...choices,['离开',()=>close()]]);
 }
 
 function trailMenu(page=0){
  const rows=meta.trails,actions=rows.slice(page,page+3).map(([label,x,y])=>[(maps.maps[label]?.name||label)+'（'+x+','+y+'）',()=>{
   close();if(pos.x===x&&pos.y===y){panel();return}go({x,y})
  }]);
  if(page+3<rows.length)actions.push(['下一页',()=>trailMenu(page+3)]);
  if(page)actions.push(['上一页',()=>trailMenu(page-3)]);
  actions.push(['返回',close]);say(meta.name+' · 问路','选定去处后沿路前往。',actions)
 }

function panel(){if(stopped)return;nightShift=WangyouVillageLife.time(s).night;renderer.refresh(objectRevision());update();stage.querySelector('.wy-coordinate').textContent=mapName+'（'+pos.x+','+pos.y+'）';const list=stage.querySelector('.wy-actions');list.replaceChildren();const button=(name,cls,fn)=>{const b=document.createElement('button');b.className=cls;b.textContent=name;b.onclick=fn;list.append(b);};raidPanel(button);zpanel(button);moPanel(button);xPanel(button);orderButtons(button);if(meta.trails)button('问路','wy-item',()=>trailMenu());if(key.startsWith("xyl_"))return;if(key.startsWith('mmyj'))return;
  for(const job of JianghuErrands.nearby(s))button(job.t.title,'wy-item',()=>openErrand(job));
  if(Escort.active(s.journey.escort))button(['ambush','fight'].includes(s.journey.escort.phase)?'护镖':'镖车','wy-item',escortMenu);for(const a of meta.amenities||[])if(!((key==='taz'||map.district)&&a.name==='客房')&&a.x===pos.x&&a.y===pos.y)button(a.name,'wy-item',()=>{if(a.name==='客房')sleep();else if(a.name==='丹炉')daily.showBrewing();else inspect(a.name,'',a.name)});if(key==='swz'&&pos.x===11&&pos.y===18)button('乘船回渡口','wy-item',ferry);const currentRoom=indoor?.room(pos);if(currentRoom)button('走出房屋','wy-item',()=>go(indoor.point(currentRoom.outside)));const info=location();button(info.name,'wy-place',(key==='taz'||map.district||meta.regions)&&info.name.endsWith('客房')?sleep:()=>inspect(info.name,info.description,'ground'));
  const things=map.layers.filter(l=>l.name==='item').flatMap(l=>l.objects||[]).filter(o=>g.objectCell(o)===pos.y*meta.width+pos.x&&o.visible!=='0');
  for(const o of things){const name=(o.type||'').split('_')[0];if(!/[\u4e00-\u9fff]/.test(name))continue;button(name,'wy-item',()=>inspect(name,'',String(o.name)));}
  for(const sh of services.shops.filter(sh=>sh.map===key&&staffed(sh)&&!g.isWalkable(grid,sh)&&Math.abs(sh.x-pos.x)+Math.abs(sh.y-pos.y)===1)){
   button(sh.npcName,'wy-npc',()=>say(sh.npcName,sh.name,[['买卖',()=>serviceUI.shop(sh)]]));
  }
  
  if(key==='ly'&&pos.x===12&&pos.y===27)button('烟波楼池畔','wy-item',()=>{
   if(!(s.arts?.['垂钓']||s.arts?.['钓鱼'])){toast('请先向南阳渡鱼叟请教垂钓');return;}
   fishing.open({map:key,...pos,nearWater:true});
  });
  if(key==='gs'&&pos.x===34&&pos.y===2)button('古铜钟','wy-item',()=>{
   if(s.journey.claimed.taz_repairBell||s.journey.flags.taz_repairBell===100){say('古铜钟','钟声越过寺墙，渐渐远去。',[['离开',()=>close()]]);return;}
   say('古铜钟','悬钟的绳索断了几根。扶正铜钟需要臂力 80，麻绳 '+(s.bag[3713]||0)+'/5。',[['修理铜钟',()=>{
    const result=commit(()=>J.repairBell(s));if(!result.ok){toast(result.message);return;}
    panel();say('定远禅师','多谢施主。声望 +6，阅历 +2000。当前声望 '+s.repute+' / 100',[['离开',()=>close()]]);
   }],['离开',()=>close()]]);
  });
  const seen=new Set();for(const n of meta.npcs.filter(n=>((n.x===pos.x&&n.y===pos.y)||(key==='ly'&&!services.shops.some(sh=>sh.map===key&&sh.x===n.x&&sh.y===n.y)&&!g.isWalkable(grid,n)&&Math.abs(n.x-pos.x)+Math.abs(n.y-pos.y)===1))&&npcVisible(n)&&(!(String(n.id)==='30231'||(key==='hua'&&+n.id===30760))||JianghuEncounters.at(s,wildData,key,n)))){if(seen.has(n.name))continue;seen.add(n.name);button((n.name||n.config?.name||'').split('|').pop(),'wy-npc',()=>npc(n));}
  const n=current();if(nodeHere(n)){const name=actorName(n);if(!seen.has(name))button(name,'wy-npc',continueTask);}
  for(const sh of serviceUI?.at(key,pos).shops||[])if(staffed(sh))button(meta.stops?'买卖':sh.name,'wy-item',()=>serviceUI.shop(sh));for(const n of serviceUI?.at(key,pos).gathering||[])button(n.name,'wy-item',()=>serviceUI.gather(n));for(const n of serviceUI?.at(key,pos).crafting||[])button('劈柴','wy-item',()=>serviceUI.craft(n));
  if(n?.auto)button('继续对话','wy-item',continueTask);
  const exit=exits.find(e=>e.x===pos.x&&e.y===pos.y&&!exitReason(e));if(exit)button('前往'+(maps.maps[exit.target]?.name||({wyc:'忘忧村'}[exit.target])||exit.target),'wy-item',()=>changeMap(exit.target,{x:exit.targetX,y:exit.targetY}));
 }
 function escortMenu(){
  const e=s.journey.escort,r=Escort.target(e);
  function note(result){close();panel();toast(result.message)}
  if(!Escort.active(e)){
   if(Escort.level(s)<20)return say('万青山','护镖路远，等你到二十级再来吧。',[['告辞',close]]);
   if(e?.completed===Escort.day()||e?.phase==='done'&&e.day===Escort.day())return say('万青山','今日的镖已经送达，明日再来。',[['告辞',close]]);
   return say('万青山','已送达 '+(e?.count||0)+' 趟。运镖满五次可接中级镖，十五次可接高级镖。',Escort.tiers.map(([name,need],t)=>[name,()=>{
    if((e?.count||0)<need)return toast('需累计完成'+need+'趟');
    if(!Escort.routes[t].some(r=>r.map))return toast('这一级镖的目的地尚未开放');
    const result=commit(()=>Escort.accept(s,t));if(!result.ok)return note(result);
    panel();say('万青山','请将镖车送往'+Escort.target(s.journey.escort).name+'，一路多加小心。',[['出发',close]]);
   }]));
  }
  if(e.phase==='fight')return say('劫匪','镖车还在包围中！',[['继续战斗',escortBattle]]);
  if(e.phase==='ambush'){
   const pick=c=>{const a=commit(()=>Escort.resolve(s,c));if(a.fight)escortBattle();else note(a)};
   return say('劫匪','此山由我开，此树由我栽！留下镖车！',[['战斗',()=>pick('fight')],...(s.gold>=300*e.tier?[['收买',()=>pick('pay')]]:[]),['逃离',()=>pick('run')]]);
  }
  if(!r)return toast('未找到收镖人');
  if(key===r.map&&pos.x===r.x&&pos.y===r.y)return say(r.name.split(' · ')[1],'镖单和货物都对得上，请收好镖银。',[['交镖',()=>note(commit(()=>Escort.finish(s,key,pos)))],['稍后',close]]);
  let dest=key===r.map?r:null;
  const queue=[{at:key}],seen=new Set([key]);
  while(!dest&&queue.length){
   const v=queue.shift();
   for(const edge of mapExits(v.at)){
    if(!maps.maps[edge.target]||seen.has(edge.target)||exitReason(edge))continue;
    const first=v.first||edge;
    if(edge.target===r.map){dest=first;break}
    seen.add(edge.target);queue.push({at:edge.target,first});
   }
  }
  say('镖车',r.name+'（'+r.x+','+r.y+'） · 驾驭术 '+(s.arts?.驾驭术||0)+' 级',[...(dest?[['前往',()=>{close();if(dest.target&&dest.x===pos.x&&dest.y===pos.y){changeMap(dest.target,{x:dest.targetX,y:dest.targetY});return;}if(!go({x:dest.x,y:dest.y}))toast('请沿道路前往')}]]:[]),['返回',close]]);
 }
 async function escortBattle(){
  const e=s.journey.escort;if(e?.phase!=='fight'||busy)return;
  close();busy=true;
  await battle.start({kind:'jianghu',background:meta.config.battleground,roster:e.enemies,source:{gongLi:{1:e.power},noenergy:true,booty:false},onResult:won=>{
   const result=commit(()=>{
    if(s.journey.escort!==e||e.phase!=='fight')return {ok:false,message:'镖单已更新'};
    e.phase=won?'road':'lost';return {ok:true,message:won?'劫匪已退，继续护镖':'护镖失败，镖车遗失'};
   });close();panel();toast(result.message);
  }});
 }

 function reputationActions(n){
  const complete=(id,value)=>{
   const result=commit(()=>J.turnIn(s,id,n,value));
   if(!result.ok){toast(result.message);return;}
   if(result.more){quiz();return;}
   panel();say(n.name,'声望 +'+result.points+'　当前声望 '+s.repute+' / 100',[['告辞',()=>close()]]);
  };
  const quiz=()=>{
   const i=s.journey.errands?.xuewen_30474||0;
   const clues=['画时圆，写时方，冬时短，夏时长。','二形一体，四支八头。四八一八，飞泉仰流。','古月照水水长流，水伴古月度春秋。留得水光昭古月，碧波深处好泛舟。'];
   shell('交流学问 · '+(i+1)+'/3','<p class="wv-line">'+clues[i]+'</p><form class="ws-choices"><input aria-label="谜底" maxlength="1" required autocomplete="off" style="font:inherit;width:4em;text-align:center;background:#fff5dc;border:1px solid #845a32"><button type="submit">作答</button></form>','npc');
   const input=overlay.querySelector('input');input.focus();
   overlay.querySelector('form').onsubmit=e=>{e.preventDefault();complete('xuewen_30474',input.value)};
  };
  if(key==='ly'){
   const pending=id=>!s.journey.claimed[id]&&!s.journey.flags[id];
   if(+n.id===30474&&pending('xuewen_30474'))return [['交流学问',quiz]];
   if(+n.id===30447&&pending('30447_shedu'))return [2623,2632].filter(i=>s.bag[i]>0).map(i=>['给予'+(S.items[i]?.name||'解毒药'),()=>complete('30447_shedu',i)]);
   if(+n.id===30479&&pending('give2155_30479')&&s.bag[2155]>0)return [['归还匕首',()=>complete('give2155_30479',2155)]];
  }
  if(key==='nyz'&&n.name==='厨娘'&&s.journey.flags.nyz_QiGai&&!s.journey.claimed.nyz_QiGai&&!s.bag[3802])return [['鲫鱼冬瓜汤',()=>say('厨娘','备好鲫鱼一尾、冬瓜两个和葱蒜一份，我来替你炖汤。',[['交付食材',()=>{
    const result=commit(()=>{
     if(s.journey.claimed.nyz_QiGai||s.bag[3802]||!s.journey.flags.nyz_QiGai)return {ok:false,message:'这碗汤已经做好了'};
     if(!(s.bag[3075]>=1&&s.bag[3907]>=2&&s.bag[3924]>=1))return {ok:false,message:'还没备齐食材'};
     return J.apply(s,{items:{3075:-1,3907:-2,3924:-1,3802:1}});
    });close();panel();toast(result.ok?'获得鲫鱼冬瓜汤 ×1':result.message);
   }],['离开',()=>close()]])]];
  if(key!=='nyz'||Number(n.id)!==30245||s.journey.claimed.nyz_QiGai)return [];
  const soup=()=>say('小乞丐','我想喝一碗热乎乎的鲫鱼冬瓜汤。',[['给予鲫鱼冬瓜汤',()=>{
   if(!J.giveSoup(s)){toast('需要鲫鱼冬瓜汤一碗');return;}
   persist();panel();say('小乞丐','谢谢你！这本书送给你。声望 +5，阅历 +1000。',[['收下',()=>close()]]);
  }],['稍后再来',()=>close()]]);
  return [[s.journey.flags.nyz_QiGai?'送汤':'询问困境',()=>{if(!s.journey.flags.nyz_QiGai){s.journey.flags.nyz_QiGai=1;persist();}soup();}]];
 }
 function ferry(){
 const upstream=pos.x===4&&pos.y===5;
 if(key!=='swz'||moving||(!upstream&&!(pos.x===11&&pos.y===18)))return;
 if(Escort.active(s.journey.escort))return toast('押镖途中无法乘船');
 const dest=upstream?{x:11,y:18}:{x:4,y:5};
 let used=false;
 say('船夫',upstream?'正要顺水去镇上的栈桥，捎你一程？':'船要回上游渡口了，客官可要同行？',[[upstream?'去临江栈桥':'回上游渡口',async()=>{
 if(used||moving||stopped||s.journey.map!=='swz'||(upstream?(pos.x!==4||pos.y!==5):(pos.x!==11||pos.y!==18)))return;
 used=true;close();await changeMap('swz',dest)
 }],['离开',close]]);
}

 function runNow(){return D.record(s,'jxz').run}
 function raidMenu(){
  const q=D.quote(s,F);
  if(q.active)return enterRaid(q);
  say('洛阳府尹','聚仙寨剿匪令 · 二十级可接。地形按地点重建，宝箱掉率暂定。今日已挑战 '+q.used+' 次。',[
   ...(!q.used?[['挑战聚仙寨',()=>enterRaid(q)]]:q.fee?[['重置副本',()=>say('重置聚仙寨','本次需花费 '+q.fee/1000+' 两银子。',[['确认重置',()=>enterRaid(q)],['取消',close]])]]:[]),['告辞',close]])
 }
 async function enterRaid(q){
  close();const res=q.active?{ok:true}:commit(()=>D.enter(s,F,q.used));
  if(!res.ok)return toast(res.message);
  await changeMap('jxz',{x:3,y:20})
 }
 
 function zd(){return D.record(s,'zjb')}
 function zmenu(){
  const d=zd(),q=D.quote(s,Z),intro=!d.introDone;
  async function enter(){
   close();if(loading)return;
   const res=q.active?{ok:true}:commit(()=>D.enter(s,Z,q.used));
   if(!res.ok)return toast(res.message);
   await changeMap('zjb_1',{x:17,y:14})
  }
  const actions=q.active?[['继续剿匪',enter]]:q.fee==null?[]:q.fee?[['重置副本',()=>say('邹家堡','花费 '+q.fee/1000+' 两银子重置？',[['确认重置',enter],['取消',close]])]]:[[intro?'接下委托':'挑战邹家堡',enter]];
  say('林毅',intro?'林家堡被邹氏三兄弟夺去，我伤重难行。少侠可愿替林家讨回公道？首次不计日常次数。':'今日挑战 '+q.used+' 次，已通关 '+(d.wins||0)+' 次。',[...actions,['试玩差异',()=>say('邹家堡','地形按地点和出入口重建。战利箱代领首领掉落，没有独立奖池。首领四维缺项沿用战斗模块默认值。',[['返回',zmenu]])],['打听',()=>say('林毅',Zstory,[['返回',zmenu]])],['离开',close]])
 }
 function ztarget(){
  const r=zd().run;if(!r||r.closed)return null;
  const b=r.boxes.find(v=>!v.taken&&v.after<r.stage);
  return b||r.stages[r.stage]||{room:3,x:7,y:7,name:'回报林毅',end:true}
 }
 
 function md(){return D.record(s,M.key)}
 function moMenu(){
  const d=md(),q=D.quote(s,M),flags=s.journey.flags;
  async function enter(){
   close();if(loading)return;
   if(!q.active){const res=commit(()=>D.enter(s,M,q.used));if(!res.ok)return toast(res.message)}
   await changeMap('mmyj',{x:21,y:10})
  }
  function story(i){
   const text=MoText[i];if(!text)return moMenu();
   say('老木匠',text,[[i===MoText.length-1?'返回':'继续',()=>story(i+1)],['告辞',close]])
  }
  const options=q.active?[['继续挑战',enter]]:q.fee==null?[]:q.fee?[['重置遗迹',()=>say('木牛载客','重置需 '+q.fee/1000+' 两。',[['确认重置',enter],['取消',moMenu]])]]:[['乘木牛出发',enter]];
  say('老木匠','墨门遗迹 · 推荐四十级。今日已挑战 '+q.used+' 次。四殿机关尽破，明鬼塔门方开。',[...options,['打听遗迹',()=>story(0)],...(!flags.mmyj_MoZhuan?[['打听墨门',()=>say('老木匠','这本《墨传》赠予你。',[['收下墨传',()=>{
   close();const res=commit(()=>{if(s.journey.flags.mmyj_MoZhuan)return {ok:false};J.apply(s,{items:{2729:1},flags:{mmyj_MoZhuan:1}})});panel();toast(res.ok?'获得《墨传》':'已领取')
  }],['返回',moMenu]])]]:[]),['离开',close]])
 }
 function moGrant(grant,uid,d){
  const names=[];for(const [id,n]of Object.entries(grant.items))names.push(Mitems[id].name+'×'+n);
  if(grant.gold)names.push(grant.gold+'文');if(grant.yueli)names.push(grant.yueli+'阅历');
  for(const g of grant.equipment){
   const item=JianghuEncounters.rollEquipment(Mitems[g.id],g.color===5?1:g.color,Math.random),id='mo:'+uid+':'+g.id;
   item.color=g.color;(s.rewardItemDefinitions??={})[id]=item;grant.items[id]=1;names.push(item.name)
  }
  if(grant.items[7013])d.coat=true;
  delete grant.equipment;J.apply(s,grant);return names.join('、')||'守护傀儡已停止运转'
 }
 async function moFight(a,i){
  const id=md().run.id;close();busy=true;
  const bg=i===4?36:35;
  try{await battle.start({kind:'jianghu',background:bg,source:{npc:{1:a.team},gongLi:{1:i===4?M.towerPower(s.cultivation.level):a.power},location:bg},energy:false,subenergy:false,onResult:async won=>{
   close();if(!won){await changeMap('mmyj',{x:20,y:9});return}
   let loot;const res=commit(()=>M.win(s,id,i,g=>{loot=moGrant(g,id+':fight:'+i,md())}));
   panel();if(!res.ok)return toast(res.message);
   say(a.name+' · 战胜',loot,[['继续',close]])
  }})}catch(e){close();toast(e.message);console.error(e)}
 }
 
 const xr=()=>D.record(s,X.key).run;
 function xPanel(button){
 if(!key.startsWith('xyl_'))return;
 const r=xr(),q=D.quote(s,X),here=(x,y)=>pos.x===x&&pos.y===y;
 const add=(title,x,y,act)=>button(title,'wy-npc',()=>{if(!busy&&!moving&&!loading)here(x,y)?act():go({x,y})});
 const jump=(f,x,y)=>{close();return changeMap('xyl_'+f,{x,y})};
 const quest=(name,subtitle,fn)=>{const el=stage.querySelector('.wy-quest');el.querySelector('b').textContent='◆ '+name;el.querySelector('span').textContent=subtitle;el.onclick=fn};
 if(key==='xyl_gate'){
 quest('泉州 · 血衣楼','向郑文德打听血衣楼',()=>go({x:4,y:4}));
 add('郑文德',4,4,()=>{
 const fee=q.active?0:q.fee;
 const act=()=>{if(loading)return;close();if(!q.active){const ok=commit(()=>D.enter(s,X,q.used));if(!ok.ok)return toast(ok.message)}else if(!xr()||xr().closed)return panel();jump(1,16,8)};
 say('郑文德','血衣楼 · 推荐六十级。今日已进楼 '+q.used+' 次。'+(fee==null?'今日次数已用尽。':fee?'重置需 '+fee/1000+' 两。':''),[...(fee==null?[]:[[q.active?'继续挑战':fee?'确认重置':'进入血衣楼',act]]),['离开',close]])
 });return}
 const back=()=>jump('gate',4,4);
 if(!r||r.closed){button('返回泉州','wy-npc',back);return}
 const i=r.stage,a=r.stages[i],floor=key.slice(4);
 async function fight(hidden=false){
 close();busy=true;const bg=hidden?39:a.floor===3?42:41;const unit=hidden?{id:40031,team:{4:40031},power:Math.min(110,Math.max(100,248-2*s.cultivation.level))}:a;
 try{await battle.start({kind:'jianghu',background:bg,source:{npc:{1:unit.team},gongLi:{1:unit.power},location:bg},energy:false,subenergy:false,onResult:async (won,_,rounds)=>{
 close();if(!won){panel();say('战败','可调整阵容后再战。',[['返回',close]]);return}
 let loot;const res=commit(()=>{
 const d=D.record(s,X.key),current=d.run;
 if(hidden){
 if(!current?.hidden||current.id!==r.id||current.closed||s.journey.flags.tongji_13810)return {ok:false};
 current.hidden=false;loot=moGrant({items:{2601:10,2636:1},equipment:[],gold:5000,yueli:20000},'qin',d);s.journey.flags.tongji_13810=1;return {ok:true}
 }
 return X.win(D,s,r.id,i,g=>{
 
 current.rounds=(current.rounds||0)+rounds;
 if(i===6){d.best=Math.min(d.best||Infinity,current.rounds);current.hidden=d.best<=12&&!s.journey.flags.tongji_13810;}loot=moGrant(g,'xyl-'+r.id+'-'+i,d);if(current.hidden)loot+=' · 屋顶上似有一阵响动'
 })
 });
 panel();if(!res.ok)return toast(res.message);
 say(hidden?'战胜 · 秦舞阳':i===6?'血衣楼 · 通关':'战胜 · '+XN[a.id],loot,[['继续',close]])
 }})}catch(e){close();panel();toast(e.message);console.error(e)}
 }
 let dest;
 if(floor==='out'){
 if(r.hidden)add('秦舞阳',5,5,()=>say('秦舞阳','老夫与你还有一笔账要算。',[['迎战',()=>fight(true)],['离开',close]]));
 dest=[11,9];add('搜索阁楼',11,9,()=>jump('mishi',4,5));add('返回楼顶',8,7,()=>jump(3,5,8))
 }else if(floor==='mishi'){
 dest=[4,4];if(!s.journey.flags.find_xyl_gl)add('白骨',4,4,()=>say('白骨','蒲团旁的白骨手里似乎握着东西。',[['搜寻',()=>{
 close();let res=commit(()=>{if(s.journey.flags.find_xyl_gl)return {ok:false};J.apply(s,{items:{2259:1,2601:12},flags:{find_xyl_gl:1}});return {ok:true}});panel();if(res.ok)say('搜寻所得','翡翠玉佩 ×1　洗髓丹 ×12',[['收好',close]])
 }],['返回',close]]));add('返回屋顶',4,5,()=>jump('out',11,9))
 }else{
 if(a&&+floor===a.floor){dest=[a.x,a.y];add(XN[a.id],...dest,()=>say(XN[a.id],XL[i],[['迎战',()=>fight(false)],['暂退',close]]))}
 if(floor==='1'&&i>=3){dest=[4,4];add('上二楼',4,4,()=>jump(2,11,12))}
 if(floor==='2'&&i>=6){dest=[5,5];add('上三楼',5,5,()=>jump(3,12,7))}
 if(floor==='3'){add('下二楼',12,7,()=>jump(2,5,5));if(r.complete){dest=[5,8];add('打开窗户',5,8,()=>jump('out',8,7))}}
 if(floor==='2')add('下一楼',11,12,()=>jump(1,4,4))
 }
 quest('血衣楼 · '+i+'/7',r.complete?'已通关，可探索或离楼':XN[a.id]+' · '+a.floor+'层',()=>{if(dest)go({x:dest[0],y:dest[1]})});
 button('暂回泉州','wy-npc',back);
 button('结束挑战','wy-npc',()=>say('离开血衣楼','结束后本轮进度将关闭。',[['确认离开',()=>{close();const res=commit(()=>{if(xr()?.id!==r.id||xr().closed)return {ok:false};xr().closed=true;return {ok:true}});if(res.ok)back()}],['取消',close]]))
 }
 function xDraw(){
 if(!key.startsWith('xyl_'))return;
 const r=xr(),f=key.slice(4);
 const pt=(x,y)=>screen(project(x,y));
 function diamond(x,y,a,b,color){
 ctx.beginPath();for(const [u,v] of [[-a,-b],[a,-b],[a,b],[-a,b]]){let p=pt(x+u,y+v);ctx.lineTo(p.x,p.y)}
 ctx.closePath();ctx.fillStyle=color;ctx.fill();
 }
 const mat=({1:[4,4],2:[5,5],3:[6.5,7]})[f];
 if(mat){
 ctx.save();
 const [x,y]=mat;
 for(const [pad,c]of [[0,'#392118'],[.045,'#bf8746'],[.07,'#6c2120'],[.18,'#ba8749'],[.20,'#712427']])diamond(x,y,1.32-pad,1.4-pad,c);
 diamond(x,y,.51,.51,'#bc8646');diamond(x,y,.45,.45,'#631b1f');
 for(const [u,v]of [[-1,-1],[1,-1],[-1,1],[1,1]]){
 const p=pt(x+u*1.25,y+v*1.26);
 ctx.fillStyle='#361e15';ctx.fillRect(p.x-3,p.y-26,6,26);
 ctx.fillStyle='#713125';ctx.fillRect(p.x-7,p.y-39,14,16);
 ctx.fillStyle='#ffa446';ctx.fillRect(p.x-5,p.y-38,10,12);
 ctx.fillStyle='#ffe09b';ctx.fillRect(p.x-2,p.y-36,4,9);
 ctx.fillStyle='#32221d';ctx.fillRect(p.x-9,p.y-42,18,4)
 }
 ctx.restore()
 }
 function tag(x,y,t){const p=screen(project(x,y));if(p.x<55||p.y<62)return;ctx.save();ctx.font='bold 15px serif';ctx.textAlign='center';ctx.fillStyle='#201411e8';ctx.fillRect(p.x-46,p.y-72,92,24);ctx.fillStyle='#ffdfa0';ctx.fillText(t,p.x,p.y-54);ctx.restore();if(wildMarker.naturalWidth)ctx.drawImage(wildMarker,p.x-13,p.y-43,26,26)}
 if(f==='gate'){
 const im=window.xylTower??=Object.assign(new Image(),{src:'assets/jianghu/map_xyl1.png'});
 const p=screen(project(4,4));if(im.naturalWidth)ctx.drawImage(im,0,0,370,512,p.x+38,p.y-184,150,208);
 return tag(4,4,'郑文德')}
 if(!r)return;
 r.stages.forEach((a,i)=>{if(a.floor===+f&&i>=r.stage)tag(a.x,a.y,XN[a.id])});
 if(f==='1'&&r.stage>=3)tag(4,4,'上二楼');
 if(f==='2'&&r.stage>=6)tag(5,5,'上三楼');
 if(f==='3')tag(5,8,'窗户');
 if(f==='out'&&r.hidden)tag(5,5,'秦舞阳');if(f==='out')tag(11,9,'阁楼');
 if(f==='mishi'&&!s.journey.flags.find_xyl_gl)tag(4,4,'白骨')
 }

function moPanel(button){
  for(const [key,item] of Object.entries(s.rewardItemDefinitions||{})){
   if(!key.startsWith('mo:')||item.color!==5)continue;
   const base=Mitems[item.originalId];if(!base)continue;
   for(const stat of ['atk','def','hp','hit','speed','dodge','parry'])if(base[stat]&&!Number.isFinite(item[stat]))item[stat]=base[stat]
  }
  if(key==='taz'&&pos.x===7&&pos.y===40)button('老木匠','wy-npc',moMenu);
  if(!key.startsWith('mmyj'))return;
  const d=md(),r=d.run;
  const back=()=>changeMap('taz',{x:7,y:40});
  if(!r||r.closed){button('返回泰安','wy-npc',back);return}
  const field=key==='mmyj',top=key==='mmyj_mgt_2',open=[0,1,2,3].every(i=>r.claims[i]),here=v=>v.x===pos.x&&v.y===pos.y;
  const chest=(b,i)=>say(b.name,'箱盖的铜扣已经松开。',[['打开',()=>{
   close();let loot;const res=commit(()=>{if(i<5&&!md().run.claims[i])return {ok:false,message:'机关尚未解除'};
    return D.open(s,M.key,r.id,i,g=>{loot=moGrant(g,r.id+':box:'+i,md())})});
   panel();if(res.ok)say(b.name,loot,[['收好',close]]);else toast(res.message)
  }],['离开',close]]);
  const options=[];
  const add=(a,name,action)=>options.push({...a,name,action});
  const challenge=(a,i)=>say(a.name,i===4?'四根镇魔柱守着巨子。击破镇魔柱可发动镇魔之力。':'机关开始转动。',[['迎战',()=>moFight(a,i)],['暂退',close]]);
  if(field){
   r.stages.slice(0,4).forEach((a,i)=>{
    if(!r.claims[i])add(a,a.room,()=>challenge(a,i));
    else if(!r.boxes[i].taken)add(a,r.boxes[i].name,()=>chest(r.boxes[i],i))
   });
   add({x:11,y:7},'明鬼塔',()=>say('塔门',open?'四道机关已经解除。':'塔门纹丝不动，尚有 '+(4-r.stage)+' 处机关未解。',open?[['进门',()=>{close();changeMap('mmyj_mgt_1',{x:4,y:5})}],['离开',close]]:[['离开',close]]));
   r.events.forEach((a,j)=>{if(!r.claims[5+j])add(a,a.name,()=>challenge(a,5+j))});
   r.boxes.forEach((b,i)=>{if(i>=5&&!b.taken)add(b,b.name,()=>chest(b,i))})
  }else if(!top){
   if(!r.claims[4])add(r.stages[4],'墨家巨子',()=>challenge(r.stages[4],4));
   else add({x:6,y:2},'登上塔顶',()=>changeMap('mmyj_mgt_2',{x:4,y:5}));
   add({x:4,y:6},'返回四殿',()=>changeMap('mmyj',{x:11,y:7}))
  }else{
   if(!r.boxes[4].taken)add(r.boxes[4],'塔顶宝箱',()=>chest(r.boxes[4],4));
   add({x:4,y:6},'下楼',()=>changeMap('mmyj_mgt_1',{x:4,y:5}))
  }
  const choose=v=>{if(!busy&&!moving&&!loading)here(v)?v.action():go({x:v.x,y:v.y})};
  const target=options[0];
  stage.querySelector('.wy-quest b').textContent='◆ 墨门遗迹 · '+Math.min(r.stage,4)+'/4';
  stage.querySelector('.wy-quest>span').textContent=top&&r.boxes[4].taken?'已通关，返回泰安':target.name+'（'+target.x+','+target.y+'）';
  stage.querySelector('.wy-quest').onclick=()=>choose(target);
  for(const v of options.filter(here))button(v.name,'wy-npc',()=>choose(v));
  if(!here(target))button(target.name,'wy-npc',()=>choose(target));
  if(field)button('遗迹寻路','wy-npc',()=>say('遗迹寻路','选择目的地。',[...options.map(v=>[v.name,()=>{close();choose(v)}]),['返回',close]]));
  if(!r.claims[4])button('暂回泰安','wy-npc',()=>{if(!busy&&!moving&&!loading)back()});
  button('离开遗迹','wy-npc',()=>say('木牛',r.boxes.some(b=>!b.taken)?'尚有未取宝箱。离开后本次挑战结束。':'返回泰安镇？',[['确认离开',()=>{
   close();const result=commit(()=>{if(md().run.id!==r.id||md().run.closed)return {ok:false};md().run.closed=true});if(result.ok)back()
  }],['留下',close]]))
 }
 function moDraw(){
  if(!key.startsWith('mmyj'))return;
  const r=md().run;if(!r)return;
  const imgs=window.moImages??=['map_mmyj_1','map_mmyj_2','map_mmyj_3','map_mmyj_4','map_mmyj_5','pic_sign_treasure','pic_sign_treasure_open'].map(f=>{const im=new Image();im.src='assets/jianghu/'+f+'.png';return im});
  const draw=(x,y,i,sx,sy,w,h,scale=1,dy=0,dx=0)=>{const p=screen(project(x,y));if(imgs[i].naturalWidth)ctx.drawImage(imgs[i],sx,sy,w,h,p.x-w*scale/2+dx,p.y-h*scale+dy,w*scale,h*scale)};
  const box=(a,i)=>draw(a.x,a.y,r.boxes[i].taken?6:5,0,0,64,64,.62,4,31);
  const mark=a=>{const p=screen(project(a.x,a.y));ctx.drawImage(wildMarker,p.x-41,p.y-21,26,26)};
  if(key==='mmyj'){
   for(const [x,y]of [[4,4],[6,11],[14,4],[18,11],[3,8],[12,13],[8,9]])draw(x,y,0,248,0,132,104,.99,17);
   for(const [x,y]of [[4,5],[14,5],[15,5],[11,5],[17,9],[7,11],[2,8]])draw(x,y,1,186,391,144,62,1,19);
   draw(11,7,4,25,5,360,370,.86,-17);
   r.stages.slice(0,4).forEach((a,i)=>{const q=i%3;draw(a.x,a.y,1,0,[0,254,407][q],[244,150,152][q],[187,152,104][q],1,-24);if(!r.claims[i])mark(a);else box(a,i)});
   r.events.forEach((a,i)=>{if(!r.claims[5+i])mark(a)});r.boxes.forEach((a,i)=>{if(i>=5&&!a.taken)box(a,i)})
  }else{
   draw(4,4,3,0,266,188,93,1.6,64);
   for(const [x,y]of [[2,2],[6,2],[2,5],[6,5]])draw(x,y,3,150,390,29,104,1.25,10);
   if(key==='mmyj_mgt_2')box(r.boxes[4],4);else if(!r.claims[4])mark(r.stages[4]);else draw(6,2,3,26,388,95,106)
  }
 }

function zpanel(button){
  if(key==='hss'&&pos.x===3&&pos.y===2)button('林毅','wy-npc',zmenu);
  if(!key.startsWith('zjb_'))return;
  const r=zd().run,a=ztarget(),room=+key.slice(-1);
  if(!a){button('返回衡山','wy-npc',()=>changeMap('hss',{x:3,y:2}));return}
  const here=room===a.room,tip=here?a:{x:room===1?8:4,y:room===1?5:1,name:room===1?'进入虎堂':'进入正厅'};
  const action=async()=>{
   if(moving||busy||loading)return;
   if(pos.x!==tip.x||pos.y!==tip.y)return go(tip);
   if(!here)return changeMap('zjb_'+(room+1),room===1?{x:4,y:11}:{x:2,y:7});
   if(a.end)return say('林毅','三名堡主皆已伏诛。多谢少侠！',[['返回衡山',()=>leave(true)]]);
   if(a.team)return say(a.name,a.boss===33887?'三胖、二狗、大白，拦住他们！':'前路已被拦住。',[['迎战',()=>zfight(a,r.id,r.stage)],['暂退',close]]);
   say(a.name,'收取本场首领掉落。〔试玩〕战利箱代领，不另发宝箱奖励。',[['打开',()=>{
    close();const names=[];
    const res=commit(()=>D.open(s,'zjb',r.id,r.boxes.indexOf(a),grant=>{
     for(const k of Object.keys(grant.items))names.push(Zitems[k].name);
     for(const item of grant.equipment){
      const id='zjb:'+r.id+':'+a.after+':'+item.id;
      const eq=JianghuEncounters.rollEquipment(Zitems[item.id],item.color,Math.random);
      (s.rewardItemDefinitions??={})[id]=eq;grant.items[id]=1;names.push(eq.name)
     }
     Z.claim(zd(),r,a,grant);
     delete grant.equipment;J.apply(s,grant)
    }));
    panel();if(!res.ok)return toast(res.message);
    say(a.name,[a.reward.gold+' 文',a.reward.yueli+' 阅历',...names].join('、'),[['收好',close]])
   }],['稍后',close]])
  };
  async function leave(done){
   close();const result=commit(()=>{
    const d=zd();if(!d.run||d.run.id!==r.id||d.run.closed||done!==!!ztarget()?.end)return {ok:false};
    d.run.closed=true;d.lastRare=d.run.received||[];
    if(done){d.introDone=true;d.wins=(d.wins||0)+1}
   });if(result.ok)await changeMap('hss',{x:3,y:2})
  }
  stage.querySelector('.wy-quest b').textContent='◆ 邹家堡';
  stage.querySelector('.wy-quest>span').textContent=tip.name+'（'+tip.x+','+tip.y+'）';
  stage.querySelector('.wy-quest').onclick=action;
  button(tip.name,'wy-npc',action);
  if(!a.end)button('离开副本','wy-npc',()=>say('离堡','本次挑战将结束，未领战利品会遗失。',[['确认离开',()=>leave(false)],['留下',close]]))
 }
 async function zfight(a,id,i){
  close();busy=true;
  try{await battle.start({kind:'jianghu',background:47,source:{npc:{1:a.team},gongLi:{1:100},location:47},energy:false,subenergy:false,onResult:async won=>{
   close();if(!won){await changeMap('zjb_1',{x:15,y:14});return}
   const res=commit(()=>D.settle(s,'zjb',id,i,()=>{if(!a.boss)J.apply(s,a.reward)}));
   panel();if(!res.ok)return toast(res.message);
   say(a.name+' · 战胜',a.boss?'战利品已封入箱中。':a.reward.gold+' 文、'+a.reward.yueli+' 阅历',[['继续',close]])
  }})}catch(e){close();toast(e.message);console.error(e)}
 }
 function zdraw(){
  if(!key.startsWith('zjb_'))return;
  const imgs=window.zpics??=[1,2].map(i=>{const im=new Image();im.src='/assets/jianghu/map_zjb'+i+'.png';return im});
  const draw=(i,x,y,sx,sy,w,h,dx,dy)=>{const p=screen(project(x,y));if(imgs[i].naturalWidth)ctx.drawImage(imgs[i],sx,sy,w,h,p.x+dx,p.y+dy,w,h)};
  const n=+key.slice(-1);
  for(const [x,y,side] of meta.walls){
   const p=screen(project(x,y));if(!imgs[1].naturalWidth)break;
   ctx.save();ctx.translate(p.x,p.y);if(!side)ctx.scale(-1,1);ctx.drawImage(imgs[1],128,128,88,96,-65,-91,77,96);ctx.restore()
  }
  const pillar=(x,y)=>draw(1,x,y,413,130,66,91,-34,-76);
  const wine=(x,y)=>draw(1,x,y,281,20,76,89,-38,-73);
  if(n===1){wine(7,5);pillar(16,12);draw(0,7,8,8,218,184,142,-95,-109);draw(0,11,6,403,395,80,110,-45,-88);draw(1,8,5,256,407,119,102,-63,-82)}
  if(n===2){pillar(2,10);pillar(6,8);draw(0,6,2,398,392,86,120,-42,-96);draw(0,4,3,0,0,382,194,-191,-97);draw(0,2,4,398,392,86,120,-42,-96);draw(1,4,1,256,407,119,102,-63,-82)}
  if(n===3){draw(0,8,7,0,0,382,194,-191,-97);pillar(5,9);pillar(11,5);draw(0,5,4,398,392,86,120,-42,-96);draw(0,10,8,398,392,86,120,-42,-96);draw(0,10,5,196,231,176,133,-88,-108)}
  const a=ztarget();if(!a)return;
  const p=screen(a.room===n?project(a.x,a.y):n===1?project(8,5):project(4,1));
  ctx.drawImage(a.team&&a.room===n?wildMarker:marker,p.x-37,p.y-22,25,25)
 }

function raidPanel(button){
  if(key==='ly'&&pos.x===22&&pos.y===17)button('剿匪令','wy-npc',raidMenu);
  if(key!=='jxz')return;
  grid[13*meta.width+4]=Number(!!D.record(s,key).bridge);
  const r=runNow(),a=r?.stages[r.stage];
  if(a)button(a.name,'wy-npc',()=>{if(pos.x!==a.x||pos.y!==a.y)return go(a);
   if(!a.team)return say('哨塔机关','将铜制摇柄插入圆盘，转动机关放下吊桥。',[['放下吊桥',async()=>{
    close();busy=true;const pending=r.stage;
    try{for(let frame=1;frame<=3;frame++){window.jxzFrame=frame;await new Promise(resolve=>setTimeout(resolve,500));if(stopped)return}}
    finally{busy=false;window.jxzFrame=0}
    const res=commit(()=>D.settle(s,'jxz',r.id,pending,(run,d)=>{d.bridge=true;J.apply(s,{items:{2131:-1}})}));panel();toast(res.ok?'吊桥已放下':res.message)
   }],['离开',close]]);
   say(a.name,'前路被寨匪挡住。',[['迎战',()=>raidFight(a,r.id,r.stage)],['暂退',close]])
  });
  for(const [i,b] of (r?.boxes||[]).entries()){
 if(b.taken||r.stage<=r.stages.findIndex(z=>z.name===['恶贼','宋浩','周深'][i]))continue;
 button(b.name,'wy-npc',()=>{
 if(pos.x!==b.x||pos.y!==b.y)return go(b);
 say(b.name,'箱扣已经松开。〔试玩差异〕掉落数量、概率和矿物等级分档暂按旧版试玩规则。',[['打开',()=>{
 close();const result=commit(()=>D.open(s,'jxz',r.id,i,grant=>J.apply(s,grant)));
 panel();if(!result.ok)return toast(result.message);
 const loot=Object.entries(b.reward.items).map(([k,n])=>raidItems[k].name+' × '+n);if(b.reward.gold)loot.push(b.reward.gold+' 文');
 say(b.name,loot.join('、'),[['收好',close]])
 }],['暂不打开',close]])
 })
 }
 button(a?'离开副本':'回洛阳','wy-npc',()=>say('车马官',a?'寨中尚有贼人，离开将结束本次挑战。':'三名匪首已伏诛，回洛阳复命。',[['确认离开',async()=>{
   close();const res=commit(()=>{const run=runNow();if(!run||run.closed)return {ok:false};run.closed=true;if(!a)D.record(s,'jxz').wins=(D.record(s,'jxz').wins||0)+1;delete s.bag[2131]});
   if(res.ok)await changeMap('ly',{x:22,y:22})
  }],['留下',close]]))
 }
 async function raidFight(a,id,index){
  close();busy=true;
  try{await battle.start({kind:'jianghu',background:17,source:{npc:{1:a.team},gongLi:{1:100},location:17},energy:false,subenergy:false,onResult:async(won,loot)=>{
   close();if(!won){panel();return toast('暂退整备，可再次挑战')}
   const grant=structuredClone(a.reward),names=[];
   const res=commit(()=>D.settle(s,'jxz',id,index,()=>{
    if(a.gear){
     const item=JianghuEncounters.rollEquipment(raidItems[a.gear],a.color,Math.random),uid='jxz:'+id+':'+index;
     (s.rewardItemDefinitions??={})[uid]=item;grant.items[uid]=1;names.push(item.name)
    }
    for(const k of Object.keys(grant.items))if(raidItems[k])names.push(raidItems[k].name);
    J.apply(s,grant)
   }));
   panel();if(!res.ok)return toast(res.message);
   say(a.name+' · 战胜','获得 '+grant.gold+' 文、'+grant.yueli+' 阅历'+(names.length?'、'+names.join('、'):''),[['收好',close]])
  }})}catch(e){close();toast(e.message);console.error(e)}
 }
 function raidDraw(){
  if(key!=='jxz')return;
  const r=runNow();if(!r)return;
  const a=r.stages[r.stage];
  const pics=window.raidPics??=['map','bridge01','bridge02','bridge03','bridge04','bridge04up'].map(key=>{const im=new Image();im.src='/'+key+'_jxz.png';return im});
 if(pics[0].naturalWidth)for(const [x,y,sx,sy,w,h] of [[9,2,0,385,248,190],[5,3,0,0,230,185],[1,4,0,0,230,185],[8,14,0,0,230,185],[3,12,256,181,192,202]]){
 const p=screen(project(x,y));ctx.drawImage(pics[0],sx,sy,w,h,p.x-w*.42,p.y-h*.84-12,w*.84,h*.84)
 }
 const bridge=pics[D.record(s,'jxz').bridge?4:(window.jxzFrame||1)],v=screen(project(4,13));
 if(bridge.naturalWidth)ctx.drawImage(bridge,v.x-96,v.y-89,192,148);
 for(const b of r.boxes||[])if(!b.taken){const p=screen(project(b.x,b.y));ctx.drawImage(marker,p.x+10,p.y-10,20,20)}
 if(!D.record(s,'jxz').bridge){
   const p=screen(project(4,13));ctx.drawImage(marker,p.x-12,p.y-12,24,24)
  }
  if(a){const p=screen(project(a.x,a.y));ctx.drawImage(a.team?wildMarker:marker,p.x-36,p.y-20,24,24)}
 }

function npc(n){if(contact(n))return;if(n.guide)return say(n.name,n.guide,[['问路',()=>trailMenu()],['告辞',close]]);if(key==="ly"&&+n.id===30410)return say(n.name,"府衙张贴了新的告示。",[["剿匪令",raidMenu],["其他事务",()=>normalNpc(n)]]);return normalNpc(n)}function normalNpc(n){if(key==='swz'&&n.id==='30934')return ferry();if(n.id==='taz-coach'||(n.name==='马夫'&&maps.maps[key].config.csdz))return coachStation({s,maps:maps.maps,key,say,close,changeMap,Escort});if(n.id==30235&&key==='nyz_hole2_1'){challengePack(n);return;}if(n.id==s.journey.escort?.dest&&s.journey.escort?.phase==='road'){escortMenu();return;}if((String(n.id)==='30231'||(key==='hua'&&+n.id===30760))){const spawn=JianghuEncounters.at(s,wildData,key,pos);if(spawn)fightWild(spawn);return;}if(nodeHere()&&(!current().actor||current().actor===n.name||String(current().actor)===String(n.id)||String(current().npcId)===n.id)){continueTask();return;}const shops=serviceUI.at(key,pos).shops.filter(x=>x.id===String(n.id)||x.npcName===n.name);const lines=(n.config?.say||'').split('$').filter(Boolean);let i=0;const render=()=>say(n.name.split('|').pop(),(lines[i]||'').replace(/#[0-9a-f]{6}#/ig,'').replaceAll('#',''),[...reputationActions(n),...(n.id==30320?[['押镖',escortMenu]]:n.id==s.journey.escort?.dest&&s.journey.escort?.phase==='road'?[['交镖',escortMenu]]:[]),...shops.map(sh=>['买卖',()=>serviceUI.shop(sh)]),...lifeActions(n).map(a=>[a.label,()=>{const r=a.run();if(r?.ok&&overlay.dataset.page==='talk')close();}]),...(i<lines.length-1?[['继续',()=>{i++;render();}]]:[]),...(/客栈|店小二/.test(n.name)||location().name.includes('客栈')?[['休息',sleep]]:[])]);render();}
 function sleep(){say('客房','选择休息到的时辰。',WangyouVillageLife.names.map((name,i)=>[name+'时',()=>{const r=commit(()=>WangyouVillageLife.sleep(s,i));toast(r.message||'休息完毕');if(r.ok){close();panel();}}]));}
 function lifeActions(target){return [...daily.interactions(key,pos,target?.id||target),...(cooking?.interactions(key,pos,target)||[]),...(fishing?.interactions(key,pos,{...target,nearWater:target.id==='ground'&&SharedLifeCraft.nearWater(map,pos,meta.width)})||[])];}
 function inspect(name,description,target){const actions=[...lifeActions({id:target,name}).map(a=>[a.label,a.run]),['搜索',()=>search(target,name)]];const n=current();if(nodeHere(n)&&(n.kind==='search'||n.kind==='interact'||n.kind==='container'))actions.unshift([n.action||'查看',continueTask]);const box=(interactions.containers||[]).find(o=>o.map===key&&o.x===pos.x&&o.y===pos.y&&(String(o.id)===target||o.name===name));if(box)actions.unshift(['打开',()=>container(box)]);say(name,description,actions);}
 function search(target,name){const n=current();if(nodeHere(n)&&n.kind==='search'){continueTask();return;}
 const r=commit(()=>{const pay=WangyouVillageLife.spend(s,1);if(!pay.ok)return pay;const options={map:key,x:pos.x,y:pos.y,target,mainStep:sourceStep(),clockOld:WangyouVillageLife.time(s).index,clockHour:(WangyouVillageLife.time(s).index*2+23)%24};const source=JianghuSearch.find(s,interactions,options);if(!source)return {ok:true,message:'并未发现什么。'};const result=JianghuSearch.apply(s,source,options);if(result.ok){s.journey.mapObjectOverrides||={};for(const effect of result.effects.tmx){s.journey.mapObjectOverrides[effect.map]||={};s.journey.mapObjectOverrides[effect.map][effect.id]=effect;}for(const fog of result.effects.fog){if(fog.map===key)for(let y=0;y<meta.height;y++)for(let x=0;x<meta.width;x++)if(Math.hypot(x-fog.x,y-fog.y)<=fog.dis)revealed.add(y*meta.width+x);}}return result;});say(name,r.message);panel();}

 function container(box){const id=box.map+':'+box.id;if(s.journey.containers[id]){say(box.name,'里面已经空了。');return;}const reward=box.rewards||{},rows=[...(reward.gold?[{id:3001,name:'铜钱',count:reward.gold,icon:UI+'sign_money.png'}]:[]),...Object.entries(reward.items||{}).map(([id,count])=>({id,name:S.items[id]?.name||id,count,icon:S.items[id]?.iconPath||'assets/wangyou/items/'+(S.items[id]?.icon||id)+'.png'}))];close();overlay.hidden=false;overlay.dataset.page='depot';overlay.innerHTML=`<section class="wv-depot" role="dialog" aria-label="${esc(box.name)}"><h3>${esc(box.name)}</h3><div class="wv-depot-slots">${Array.from({length:Math.max(6,rows.length)},(_,i)=>rows[i]?`<button data-loot="${i}" aria-label="${esc(rows[i].name)} ×${rows[i].count}"><img src="${esc(rows[i].icon)}" alt="${esc(rows[i].name)}"><span>× ${rows[i].count}</span></button>`:'<div class="wv-depot-empty"></div>').join('')}</div><div class="wv-depot-tip" hidden></div><button class="wv-depot-all" data-take>${rows.length?'全部取出':'返回地图'}</button></section>`;overlay.querySelectorAll('[data-loot]').forEach(b=>b.onclick=()=>{const row=rows[+b.dataset.loot],tip=overlay.querySelector('.wv-depot-tip');tip.hidden=false;tip.textContent=row.name+' ×'+row.count+'　'+(S.items[row.id]?.desc||'');});overlay.querySelector('[data-take]').onclick=()=>{if(!rows.length){close();return;}const r=commit(()=>{if(s.journey.containers[id])return {ok:false,message:'已经取出'};J.apply(s,reward);s.journey.containers[id]=true;return {ok:true};});toast(r.ok?'物品已收入包裹':r.message);close();panel();};}

 function complete(choice){
 if(current()?.oathTerm&&!overlay.querySelector('[data-vow]')?.value.includes(current().oathTerm)){
  toast('誓词有误，请核对本句');return;
 }
 if(current()?.id==='1603030_water'&&!s.cultivation.kungfu.qing.some(v=>v.ID===24110&&v.Active)){
 toast('请先学会并装备水上漂 · 姑苏天霜武馆（18,20）');return;
 }const r=commit(()=>{
 const wait=current()?.id==='1402060',result=J.complete(s,data,choice);
 if(result.ok&&wait){const life=WangyouVillageLife,t=life.time(s),clock=life.ensure(s);clock.ticks=t.ticks+((9-t.index+12)%12)*life.PERIOD;clock.epoch=Date.now()}
 return result;
});if(!r.ok){toast(r.message);return;}close();panel();pump(true);}
 async function continueTask(){const n=current();if(!n)return;
 if(n.id==='1501070'&&chaseIndex()<2&&nodeHere(n)){
  const next=chaseIndex()+1;
  const result=commit(()=>{s.journey.flags.hzChase=next;return {ok:true}});
  if(!result.ok)return toast(result.message);
  close();panel();toast('追上刘庸 · '+current().hint);return;
 }
  if(n.stage==='1503030'&&J.unmet(s,n.requirements)){
   toast('请去洛阳福寿店（29,28）购买棺材、蜡烛和寿衣，再回来交给小薇。');return;
  }
 if(n.id==='1502030'&&!s.bag[2110]){say('刘庸','还缺一套文房四宝。洛阳书肆（17,28）有售。',[]);return;}if(n.kind==='condition'||n.kind==='effect'){await pump(true);return;}const r=commit(()=>{const reason=J.unmet(s,n.requirements);if(reason)return {ok:false,message:reason};if(n.kind==='search'&&s.journey.dialogue?.node!==n.id){const spent=WangyouVillageLife.spend(s,n.energyCost??1);if(!spent.ok)return spent;}const result=J.begin(s,data,n.id);if(result.ok&&!n.auto)s.journey.lastManual=n.id;return result;});if(!r.ok){toast(r.message);return;}if(n.kind==='travel'&&!n.lines?.length&&!n.choices?.length){complete();return;}renderTask();}
 function renderTask(){const n=current();if(!n)return;const line=n.lines?.[s.journey.dialogue?.index||0],last=(s.journey.dialogue?.index||0)>=Math.max(0,(n.lines||[]).length-1);const choices=last?(n.choices||[]):[];shell(line?.speaker||actorName(n),`${Number.isInteger(line?.speakerId)&&line.speakerId>0&&line.speakerId!==101?`<img class="jh-portrait" src="assets/jianghu/portraits/${line.speakerId}.png" alt="${esc(line.speaker)}">`:line?.speakerId===101?'<canvas class="jh-portrait" data-hero-portrait width="96" height="112"></canvas>':''}<p class="wv-line">${esc(plain(line?.text||n.hint||n.title))}</p><div class="ws-choices">${!last?'<button data-next>继续</button>':n.kind==='battle'?'<button data-battle>迎战</button>':choices.length?choices.map((c,i)=>`<button data-branch="${esc(c.id??i)}">${esc(c.label.replace(/木料\s*(\d+)/g,(_,id)=>S.items[id]?.name||id))}</button>`).join(''):`<button data-finish>${n.action||'继续'}</button>`}</div>`);
 if(n.oathTerm){
  const input=document.createElement('input');
  input.placeholder='输入誓词中的关键词';input.maxLength=40;
  input.setAttribute('aria-label','誓词');input.dataset.vow='1';
  input.style.cssText='display:block;width:90%;font:inherit;color:#382417;background:#fffae5;border:1px solid #89714e;margin-top:4px';
  overlay.querySelector('.wv-line').append(input);
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)overlay.querySelector('[data-finish]')?.click()});
 }
 if(n.id==='1603030_view'){
  const img=document.createElement('img');
  img.src='/picture/scroll.png';img.alt='仗剑踏歌图';
  img.style.cssText='position:absolute;top:4%;left:50%;transform:translateX(-50%);height:47%;pointer-events:none';
  const box=overlay.querySelector('.wv-dialog');
  box.style.top='53%';box.style.bottom='auto';overlay.append(img);
 }
 const finishButton=overlay.querySelector('[data-finish]');
 if(finishButton&&n.waitMs&&Date.now()-(s.journey.waits[n.id]??Date.now())<n.waitMs){finishButton.disabled=true;finishButton.textContent=countdown(n);}
 const heroPortrait=overlay.querySelector('[data-hero-portrait]');if(heroPortrait)heroPortrait.getContext('2d').drawImage(actor.canvas,0,0,96,112);overlay.querySelector('.wv-dialog').classList.toggle('jh-narration',!line?.speakerId);overlay.querySelector('[data-next]')?.addEventListener('click',()=>{const r=commit(()=>J.nextLine(s,data));if(r.ok)renderTask();else toast(r.message);});overlay.querySelector('[data-finish]')?.addEventListener('click',()=>complete());overlay.querySelectorAll('[data-branch]').forEach(b=>b.onclick=()=>complete(b.dataset.branch));overlay.querySelector('[data-battle]')?.addEventListener('click',fight);}
 async function pump(openDialogue=false){for(let i=0;i<200;i++){const n=current();if(!n||(!n.auto&&n.kind!=='complete')){panel();return;}if(n.kind==='condition'){const target=(n.branches||[]).find(b=>!J.unmet(s,b.requirements))?.next??n.fallback;const r=commit(()=>{if(!target)return {ok:false,message:'剧情条件没有匹配分支'};s.journey.node=target;s.journey.dialogue=null;J.current(s,data);});if(!r.ok){toast(r.message);return;}continue;}if(n.kind==='effect'||n.kind==='travel'||n.kind==='complete'){const r=commit(()=>{const begun=J.begin(s,data,n.id);return begun.ok?J.complete(s,data):begun;});if(!r.ok){toast(r.message);return;}const transfer=n.rewards?.position||n.travel;if(transfer&&maps.maps[transfer.map]){await changeMap(transfer.map,{x:transfer.x,y:transfer.y});return;}continue;}if(openDialogue)await continueTask();panel();return;}throw Error('剧情自动分支循环');}
 async function fight(){const n=current();const r=commit(()=>{const started=J.startBattle(s,data);if(!started.ok)return started;const retry=s.journey.retryBattle;if(retry?.node===n.id){s.journey.battle.energyEligible=retry.energyEligible!==false;delete s.journey.retryBattle;}else{const eligible=!n.battle?.original?.noenergy&&WangyouVillageLife.energy(s).value>=6;s.journey.battle.energyEligible=eligible;if(eligible)WangyouVillageLife.spend(s,6);}return started;});if(!r.ok){toast(r.message);return;}const energyEligible=s.journey.battle.energyEligible;busy=true;const spec={...n.battle,roster:n.enemies||n.battle?.enemies,source:n.battle?.original,background:meta.config.battleground,onResult:(won,loot)=>{const result=commit(()=>{const paid=Object.hasOwn(s.journey.claimed,n.id)&&!n.repeatableRewards;const ended=J.battleResult(s,data,won);if(ended.ok&&won&&!paid&&loot){const earned=MallAccount.bonus(s,loot);if(!energyEligible){delete earned.exp;delete earned.yueli;delete earned.gold;earned.partyExp={};}J.apply(s,earned);}return ended;});close();toast(result.ok?(won?'战斗胜利':'整顿后可再次挑战'):result.message);panel();if(result.ok)pump(true);}};await battle.start(spec);}
 async function fightWild(spawn){const r=commit(()=>JianghuEncounters.begin(s,wildData,spawn.id));if(!r.ok){toast(r.message);return;}activeWild=r.attemptId;busy=true;await battle.start({...r.battle,onResult:async(won,loot)=>{const result=commit(()=>JianghuEncounters.result(s,wildData,r.attemptId,won,MallAccount.bonus(s,loot)));activeWild=null;close();if(result.revived&&result.position){await changeMap(result.position.map,{x:result.position.x,y:result.position.y});view.toast('你在南阳客栈醒来。');}else{toast(result.ok?(won?'战斗胜利':'战斗结束'):result.message);panel();}}});}
 const bind=(id,fn)=>overlay.querySelector(`[data-ws="${id}"]`)?.addEventListener('click',fn),btn=(label,id)=>`<button data-ws="${id}">${esc(label)}</button>`;
 function battleOpen(title,content,kind){close();overlay.hidden=false;overlay.dataset.page=kind;overlay.innerHTML=`<div class="ws-sheet ws-${kind}"><header><h2>${esc(title)}</h2><button data-ws="close">返回地图</button></header><div class="ws-content">${content}</div></div>`;bind('close',dismiss);busy=true;}
 puppets=SharedPuppetView.create({state:s,items:S.items,overlay,close,commit,refresh:panel,toast,nodes:puppetNodes});
 mall=SharedMall.create({state:()=>s,items:S.items,overlay,close,commit,refresh:panel,toast,onGift:()=>puppets.gift()});
 serviceUI=JianghuServices.create({state:s,data:services,overlay,close,commit,refresh:panel,toast,esc,items:S.items,unmet:J.unmet,onPuppet:n=>puppets.point(n)});
 cooking=SharedCooking.create({state:s,commit,items:S.items,overlay,close,refresh:panel,toast});
 fishing=SharedFishing.create({state:s,commit,items:S.items,overlay,close,refresh:panel,toast,location:()=>({map:key,...pos,nearWater:SharedLifeCraft.nearWater(map,pos,meta.width)})});
 daily=JianghuDaily.create({state:s,commit,items:S.items,alchemyData,overlay,close,refresh:panel,toast,getInnerType:()=>{const skill=WangyouKungfu.ensure(s).nei.find(k=>k.Active);return Number(WangyouKungfuCatalog[skill?.ID]?.prop)||0;},spendEnergy:n=>WangyouVillageLife.spend(s,n)});
 battle=JianghuBattle.create({state:s,api:{profile,toast},overlay,open:battleOpen,close:dismiss,say,bind,esc,btn});
 function journal(){close();ui.nav('event');}

 ui=WangyouStory.create({state:s,commit,puppetNodes,partners:partyBridge.partners,partnerPortrait:partyBridge.portrait,partnerTalent:partyBridge.talent,partnerBiography:partyBridge.biography,save:persist,onUpdate:update,profile,stage,position:()=>pos,moving:()=>moving,go,toast,refresh:panel,inspectObject:()=>{},changeScene:()=>{}});
 function go(end){if(key==="jxz"&&!D.record(s,key).bridge&&(end.y<12||end.y===12&&end.x>=4||end.y===13&&end.x>=4))return toast("先到哨塔放下吊桥");if(busy)return false;if(['ambush','fight'].includes(s.journey.escort?.phase)){escortMenu();return false;}if(s.journey.encounters?.pending){const pending=s.journey.encounters.pending;commit(()=>JianghuEncounters.result(s,wildData,pending.id,false,{},Date.now(),'retreat'));}if(key==='nyz_dilao'&&end.y<3&&!s.journey.flags.chapter_dungeon_open){toast('牢门尚未打开。');return false;}if(key==='gs'&&end.x===24&&end.y===7)end={x:22,y:7};if(!g.isWalkable(grid,end))return false;if((key==='swz'||key==='gs'||key==='hz')&&moving){
 const hit=route.findIndex(p=>p.x===end.x&&p.y===end.y);
 if(hit!==-1){route.length=hit+1;destination={...end};return true}
}
let path=(indoor?indoor.path:g.pathfind)(grid,moving?route[0]:pos,end)||(function(start,end){
 if(key!=='gs'||!s.journey.flags.east_boat||s.journey.claimed['1402090'])return null;
 const points=[[37,43],[36,43],[35,43],[34,43],[33,43],[32,43],[31,43],[30,43],[29,43],[29,42],[29,41]].map(([x,y])=>({x,y}));
 const same=(a,b)=>a.x===b.x&&a.y===b.y;
 const port=pos=>points.findIndex(t=>same(t,pos));
 let i=port(start),j=port(end);
 if(i<0&&j<0)return null;
 const walk=(a,b)=>same(a,b)?[]:(indoor?indoor.path:g.pathfind)(grid,a,b);
 const shore=(p)=>[0,points.length-1].map(n=>({n,path:walk(p,points[n])})).filter(x=>x.path).sort((a,b)=>a.path.length-b.path.length)[0];
 const pre=i<0?shore(start):{path:[],n:i},post=j<0?shore(end):{path:[],n:j};
 if(!pre||!post)return null;
 const tail=walk(points[post.n],end);if(!tail)return null;
 const out=pre.path.slice();
 for(let k=pre.n;k!==post.n;){k+=Math.sign(post.n-pre.n);out.push(points[k]);}
 return out.concat(tail);
})(moving?route[0]:pos,end);if(!path){toast('此处道路无法到达。');return false;}if(moving&&route.length){const back=(indoor?indoor.path:g.pathfind)(grid,from,end);let reverse=back&&progress+back.length<1-progress+path.length;
if((key==='swz'||key==='gs'||key==='hz')&&reverse&&path.length&&!indoor.room(from)&&!indoor.room(route[0])&&
 (end.x-from.x)*(route[0].x-from.x)+(end.y-from.y)*(route[0].y-from.y)>=0){
 // Prefer the existing heading when two shortest paths from the next tile tie.
 const altGrid=grid.slice();altGrid[from.y*meta.width+from.x]=0;
 const alt=path[0].x===from.x&&path[0].y===from.y?indoor.path(altGrid,route[0],end):path;
 if(alt&&alt.length===path.length){path=alt;reverse=false}
}
if(reverse){const prev={...from};from={...route[0]};route=[prev,...back];progress=1-progress;}else route=[route[0],...path];}else{from={...pos};route=path;progress=0;moving=!!route.length;}destination={...end};close();if(!moving){if(tracking&&nodeHere()){tracking=false;continueTask();}else arrive(false);}return true;}
 async function arrive(moved){s.journey.position={...pos};if(moved){const msg=Escort.step(s,key,pos);if(msg)toast(msg);}persist();panel();if(!moved)return;if(['ambush','fight'].includes(s.journey.escort?.phase)){route=[];moving=false;tracking=false;escortMenu();return;}const n=current();if(nodeHere(n)&&(n.autoTrigger||n.kind==='battle'||n.id==='1201160_guard')){route=[];moving=false;tracking=false;await continueTask();return;}const spawn=JianghuEncounters.at(s,wildData,key,pos);if(spawn&&!(key==="hua"&&current()?.id?.startsWith("1603030_mob"))){route=[];moving=false;tracking=false;await fightWild(spawn);return;}if(key==='taz'&&pos.x===26&&pos.y===13&&(!tracking||route.length||n?.map!=='taz_hole_1')){if(tracking&&nodeHere(n)){tracking=false;continueTask()}return;}if((key==='swz'||key==='gs'||key==='hz')&&route.length&&exits.some(e=>e.x===pos.x&&e.y===pos.y))return;if(route.length&&exits.some(e=>e.x===pos.x&&e.y===pos.y&&(e.objectId?.startsWith('sl_')||maps.maps[e.target]?.interior===true)))return;const exit=exits.find(e=>e.x===pos.x&&e.y===pos.y&&!exitReason(e));if(exit){route=[];moving=false;if(exit.target==='nyz_hole_2'){const flags={'2,11':101,'22,8':102,'1,3':103};commit(()=>{s.journey.flags.treasure_nyz=flags[pos.x+','+pos.y]||s.journey.flags.treasure_nyz;});}await changeMap(exit.target,{x:exit.targetX,y:exit.targetY});return;}if(!exit){const locked=exits.find(e=>e.x===pos.x&&e.y===pos.y);if(locked){route=[];moving=false;toast(exitReason(locked));}}if(tracking&&nodeHere(n)){tracking=false;continueTask();}}
 function screen(p){return {x:FOCUS.x+p.x-camera.x,y:FOCUS.y+p.y-camera.y};}
 canvas.onclick=e=>{if(!overlay.hidden||ui.isOpen())return;tracking=false;const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;if(x<VIEW.x||x>VIEW.x+VIEW.w||y<VIEW.y||y>VIEW.y+VIEW.h)return;const a=x-FOCUS.x+camera.x-g.origin,b=y-FOCUS.y+camera.y-32;const ground={x:Math.round(b/64+a/128),y:Math.round(b/64-a/128)};go(indoor?indoor.pick(a+g.origin,b+32,ground):ground);};
 if(s.journey.claimed['1502060_reply']){
  const rep=document.createElement('button');rep.className='wy-item';rep.dataset.errandBook='1';rep.textContent='声望委托';
  rep.style.cssText='position:absolute;left:4%;top:36%;width:104px;height:36px;z-index:3;color:#ffe0a2;background:#352516de;border:1px solid #967349;border-radius:5px;font-size:19px';
  rep.onclick=()=>{if(!busy&&overlay.hidden&&!moving)errandMenu()};stage.append(rep);
 }
 stage.querySelector('.wy-quest').onclick=()=>{if(!overlay.hidden)dismiss();if(key==="jxz"){const r=runNow(),a=r?.stages[r.stage];if(a)go(a);return}track();};if(mode==='copy'){
 const save=stage.querySelector('.wy-save');
 const download=save.cloneNode(false);
 download.classList.remove('wy-save');
 download.textContent='导出副本';
 download.setAttribute('aria-label','导出副本');
 download.style.cssText='position:absolute;top:5%;left:44%;z-index:10;background:#432d21;color:#f6e1b9;border:1px solid #ac895d;font-size:12px;';
 download.onclick=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify({journey:storage.getItem(J.KEY),profile:JSON.stringify(profile)})],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='jianghu-copy.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
 };
 save.after(download);
 const toggle=document.createElement('button');
 toggle.dataset.copyEnergy='';toggle.style.cssText=download.style.cssText+'left:52%;white-space:nowrap;';
 const renderToggle=()=>{const on=WangyouVillageLife.unlimited();toggle.textContent='无限体力 '+(on?'开':'关');toggle.setAttribute('aria-pressed',String(on));};
 toggle.onclick=()=>{sessionStorage.setItem('copy:unlimitedEnergy',WangyouVillageLife.unlimited()?'0':'1');renderToggle();};
 renderToggle();download.after(toggle);
}
stage.querySelector('.wy-save').onclick=()=>{try{persist();toast('章节进度已保存');}catch{toast('保存失败，请保持页面打开');}};stage.querySelector('.wy-exit').textContent='返回忘忧';stage.querySelector('.wy-exit').onclick=()=>{persist();location.href='wangyou.html'+(mode?'?playtest=1':'');};
 stage.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{if(s.journey.battle||activeWild){toast('请先结束或退出战斗。');return;}if(b.dataset.nav==='event'){journal();return;}close();ui.nav(b.dataset.nav);});stage.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{if(s.journey.battle||activeWild){toast('请先结束或退出战斗。');return;}if(b.dataset.tool==='商城'){close();mall.open();return;}if(b.dataset.tool==='菜单')say('江湖行程','当前进度自动保存。原忘忧村存档保持独立。',[['保存进度',()=>{persist();toast('已保存');close();}],['查看记事',journal]]);else toast('本轮推进主线与地图。');});function buyEnergy(){
 if(WangyouVillageLife.unlimited()){view?.toast('请先关闭无限体力');return;}
 if(busy||!overlay.hidden)return;
 const price=100,amount=120,day=()=>Math.floor((Date.now()+10800000)/86400000);
 const today=day(),limit=Math.max(1,MallAccount.level(s)?.tlLimit||0);
 const count=()=>s.mall?.energyBuy?.day===today?s.mall.energyBuy.count:0;
 const prior=count();
 if(prior>=limit){toast('今日购买次数已用完');return;}
 let submitted=false;
 say('补充体力','花费 100 元宝购买 120 点体力？　今日可购 '+(limit-prior)+' 次，持有 '+s.yuanbao+' 元宝。',[['确认购买',()=>{
  if(submitted)return;submitted=true;
  const result=commit(()=>{
   if(today!==day()||count()!==prior)return {ok:false,message:'购买状态已变化，请重新打开'};
   if(!(s.yuanbao>=price))return {ok:false,message:'元宝不足'};
   const e=WangyouVillageLife.energy(s);s.stamina=e.value+amount;s.staminaUpdatedAt=e.updatedAt;s.yuanbao-=price;
   s.mall??={};s.mall.energyBuy={day:today,count:prior+1};return {ok:true};
  });
  close();panel();toast(result.ok?'获得 120 点体力':result.message);
 }],['取消',close]]);
}
stage.querySelector('[aria-label="体力补充"]').onclick=buyEnergy;
stage.querySelector('[aria-label="元宝补充"]').onclick=()=>stage.querySelector('[data-tool="商城"]')?.click();

 const keys=e=>{if(!overlay.hidden||ui.isOpen()||moving)return;const d={ArrowUp:[-1,0],w:[-1,0],ArrowDown:[1,0],s:[1,0],ArrowLeft:[0,1],a:[0,1],ArrowRight:[0,-1],d:[0,-1]}[e.key];if(d){e.preventDefault();go({x:pos.x+d[0],y:pos.y+d[1]});}};addEventListener('keydown',keys);
 const resourceMarkers={};for(const n of services.gathering.filter(n=>n.map===key)){const im=new Image();im.src='assets/jianghu/ui/ui_sign_map_'+String(n.raw.sign).padStart(2,'0')+'.png';await im.decode();resourceMarkers[n.id]=im;}const marker=new Image(),wildMarker=new Image();marker.src=UI+'ui_sign_map_01.png';wildMarker.src='assets/jianghu/ui/ui_sign_map_04.png';await Promise.all([marker.decode(),wildMarker.decode()]);const cover=document.createElement('canvas');cover.width=96;cover.height=112;const cc=cover.getContext('2d',{willReadFrequently:true});let occluded=false,coverage=0;
 let clockCheck=0;function draw(now){if(stopped)return;if(!overlay.hidden&&overlay.dataset.page==='battle'){last=now;frame=requestAnimationFrame(draw);return;}if(now-clockCheck>500){clockCheck=now;const n=current(),remaining=n?.waitMs?Math.max(0,n.waitMs-(Date.now()-(s.journey.waits[n.id]||Date.now()))):0;const waiting=overlay.querySelector('[data-finish]');if(n?.waitMs&&n.hint?.includes('#wait')){
 const hint=plain(n.hint);stage.querySelector('.wy-quest>span').textContent=hint;
 if(waiting&&!n.lines?.length){const line=overlay.querySelector('.wv-line');if(line)line.textContent=hint;}
}if(n?.waitMs&&waiting){waiting.disabled=remaining>0;waiting.textContent=remaining?'等待 '+Math.ceil(remaining/1000)+' 秒':'继续';}if(n?.timeoutMs&&J.timeout){const r=commit(()=>J.timeout(s,data));if(r.ok&&s.journey.node!==n.id){close();pump(true);}}}const dt=Math.min((now-last)/1000||0,.05);last=now;const time=WangyouVillageLife.time(s),energy=WangyouVillageLife.energy(s);if(nightShift!==time.night){nightShift=time.night;panel()}stage.querySelector('.wy-clock').textContent=WangyouVillageLife.names[(time.index+11)%12]+'　'+time.name+'　'+WangyouVillageLife.names[(time.index+1)%12];stage.querySelector('.wy-currencies>span:first-child b').textContent=WangyouVillageLife.unlimited()?'∞':energy.value+'/'+energy.max;
 if(moving){progress+=dt*4.5;if(progress>=1){const previousTile=pos;pos=route.shift();from={...pos};progress-=1;reveal();if(!route.length){moving=false;progress=0;}arrive((key!=="swz"&&key!=="gs"&&key!=="hz")||previousTile.x!==pos.x||previousTile.y!==pos.y).catch(e=>toast(e.message));if(stopped)return;}const next=route[0]||pos;visual={x:from.x+(next.x-from.x)*progress,y:from.y+(next.y-from.y)*progress};}else visual={...pos};const focus=project(visual.x,visual.y);camera.x+=(focus.x-camera.x)*(1-Math.exp(-dt*9));camera.y+=(focus.y-camera.y)*(1-Math.exp(-dt*9));ctx.fillStyle='#080909';ctx.fillRect(0,0,W,H);ctx.save();ctx.beginPath();ctx.rect(VIEW.x,VIEW.y,VIEW.w,VIEW.h);ctx.clip();ctx.drawImage(renderer.scene,FOCUS.x-camera.x,FOCUS.y-camera.y);
 exitArt.draw(ctx,now,project,screen,p=>revealed.has(p.y*meta.width+p.x));const layers=renderer.split(focus,visual);renderer.drawObjects(ctx,layers.back,screen);const delta=route[0]?(route[0].x-from.x)-(route[0].y-from.y):0;actor.update(dt,moving,delta);cc.clearRect(0,0,96,112);for(const o of layers.front.filter(o=>o.x+o.t.w>focus.x-48&&o.x-o.t.w<focus.x+48&&o.y>focus.y-98&&o.y-o.t.h<focus.y+14)){cc.save();const [dx,dy,z]=o.adjust||[0,0,1];cc.translate(o.x-focus.x+48+dx,o.y-focus.y+98+dy);cc.scale(z,z);renderer.tile(cc,o.g,0,0,o.layer);cc.restore()}const a=actor.silhouette,b=cc.getImageData(0,0,96,112).data;let total=0,covered=0,upper=0,upperCovered=0;for(let i=3;i<a.length;i+=4)if(a[i]>80){total++;if(b[i]>100)covered++;if(Math.floor(i/4/96)<=actor.upperEnd){upper++;if(b[i]>100)upperCovered++;}}coverage=covered/Math.max(1,total);occluded=coverage>(occluded?.12:.24)&&upperCovered/Math.max(1,upper)>(occluded?.25:.45);if(indoor){if(indoor.room(pos))occluded=true;else if(indoor.door(pos))occluded=false}const point=screen(focus);
if(key==='gs'&&s.journey.flags.east_boat&&!s.journey.claimed['1402090']&&[1833,1835,1792,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885].includes(pos.y*43+pos.x)){
 ctx.drawImage(images.map01,512,640,128,128,point.x-64,point.y-94,128,128);
}
zdraw();raidDraw();moDraw();xDraw();paintOrder(point);const cart=()=>Escort.draw(ctx,s.journey.escort,key,pos,moving?progress:0,screen,project);if(scenery.length)drawScenery(ctx);if(!occluded)cart();if(key==="nyz")drawConvoy(ctx,dt);if(!occluded)ctx.drawImage(actor.canvas,point.x-48,point.y-98);if(meta.stops&&occluded&&!indoor?.room(pos)){
   for(const item of layers.front){
    const center=item.x+(item.layer?(item.t.w-128)/2:0);
    const near=Math.abs(center-focus.x)<item.t.w/2+14&&item.y>focus.y-68&&item.y-item.t.h<focus.y+10;
    ctx.save();if(near)ctx.globalAlpha=.32;renderer.drawObjects(ctx,[item],screen);ctx.restore()
   }
  }else renderer.drawObjects(ctx,layers.front,screen);if(occluded){cart();if(meta.stops&&!indoor?.room(pos)){ctx.save();ctx.shadowColor='#f6d392';ctx.shadowBlur=6;ctx.drawImage(actor.canvas,point.x-48,point.y-98);ctx.restore();}}if(coachImage?.naturalWidth&&(key!=='swz'||(revealed.has(23*meta.width+11)&&revealed.has(24*meta.width+10))))paintStation(ctx,screen,map.district?((x,y)=>project(...(x===33?map.district.cart:map.district.stop))):project,coachImage);const shown=meta.npcs.filter(n=>npcVisible(n)&&(!(String(n.id)==='30231'||(key==='hua'&&+n.id===30760))||JianghuEncounters.at(s,wildData,key,n))&&revealed.has(n.y*meta.width+n.x));
 const slots=portraits?.layout(pos,shown),hero=slots?.get(null);
 for(const n of shown){if(key==='lingyue'&&n.x===pos.x&&n.y===pos.y&&!moving)continue;const p=slots?.get(n)||screen(project(n.x,n.y)),d=p.d||26;ctx.drawImage((String(n.id)==='30231'||(key==='hua'&&+n.id===30760))?wildMarker:marker,p.x-d/2,p.y-d/2,d,d);}for(const n of services.gathering.filter(n=>n.map===key)){if(!revealed.has(n.y*meta.width+n.x))continue;const p=screen(project(n.x,n.y));SharedGatherPuppet.drawMarker(ctx,resourceMarkers[n.id],p,s,key,n.id,serviceUI.remaining(n),now);}if(!cave&&time.night){ctx.fillStyle='#06133166';ctx.fillRect(VIEW.x,VIEW.y,VIEW.w,VIEW.h);}ctx.restore();player.hidden=!occluded||!!meta.stops&&!indoor?.room(pos);player.style.left=(hero?hero.x:point.x)+'px';player.style.top=(hero?hero.y:point.y-12)+'px';
 if(portraits)player.style.transform=hero?'translate(-50%,-50%) scale('+hero.d/38+')':'';stage.dataset.actorMode=occluded?'icon':'character';stage.dataset.mapPosition=pos.x+','+pos.y;frame=requestAnimationFrame(draw);}
 function destroy(){stopped=true;close();ui.destroy();cancelAnimationFrame(frame);observer.disconnect();removeEventListener('keydown',keys);clearTimeout(toast.timer);}

 if(current()?.branch){
 const b=document.createElement('button');b.textContent='三派碎图';
 b.style.cssText='position:absolute;left:5%;bottom:18%;z-index:5;width:7em;height:2em;color:#ffe8b0;background:#382417;border:1px solid #a98551';
 b.onclick=()=>{
  if(moving||busy||s.journey.battle||s.journey.dialogue||!overlay.hidden)return;
  const tasks=['天刀','太乙','泠月'].map(branch=>data.nodes.find(n=>n.branch===branch&&!s.journey.claimed[n.id])).filter(Boolean);
  if(!tasks.length)return toast('三派碎图已集齐');
  say('剑柄之谜',tasks.map(n=>n.hint).join('  '),tasks.map(n=>[n.branch,()=>{
   tracking=false;
   const r=commit(()=>{s.journey.node=n.id;s.journey.activeNode=null;return {ok:true}});
   close();panel();if(!r.ok)toast(r.message);
  }]));
 };
 stage.append(b);
 }
 panel();frame=requestAnimationFrame(draw);return {pump,go,toast,close,continueTask,destroy,track,journal,get state(){return {map:key,position:{...pos},moving,coverage,occluded,sceneRebuilds:renderer.rebuilds}},get data(){return map}};
}
try{view=await mount(s.journey.map);await view.pump(false);window.JianghuActive={get state(){return structuredClone(s)},get view(){return view},track,changeMap,continueTask:()=>view.continueTask()};}catch(e){entry('章节未能载入：'+e.message);console.error(e);}
})().catch(e=>{document.querySelector('#village').textContent='章节加载失败：'+e.message;console.error(e);});
