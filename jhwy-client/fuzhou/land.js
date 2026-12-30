function fuzhou(){
const key=(x,y)=>x+','+y, P=(x,y)=>[(x-y)*52,(x+y)*26],open=new Set(),tiles=[],objects=[],byName=new Map(),stops=[];
const areas=[
 ['福州南街',0,0],['水碓村',-20,0],['竹隐寺',-20,-18],['风鸣洞',-26,-24],['杉木场',0,-19],
 ['双柳渡',23,0],['芦花滩',22,18],['榕下驿',0,18],['青螺茶山',-20,18],['建宁山道',-10,-18],['东桥',16,0],['木桥',16,18]];
const river=(x,y)=>x>=14&&x<=18||x===13&&Math.sin(y*.62)>.55||x===19&&Math.sin(y*.74)<-.35;
const creek=(x,y)=>x<-15&&y===-5&&x!==-20&&x!==-21;
const zone=(x,y)=>areas.reduce((a,b)=>Math.hypot(a[1]-x,a[2]-y)<=Math.hypot(b[1]-x,b[2]-y)?a:b)[0];
const near=(x,y,a,b,r)=>Math.hypot(x-a,y-b)<r;
const noise=(x,y)=>{let n=Math.sin(x*421.3+y*652.7)*4357.31;return n-Math.floor(n)};
function add(t,i,x,y,w,name='',desc='',radius=0){
 const o={t,i,x,y,w,name,desc,radius,base:P(x,y)};
 objects.push(o);
 if(name){if(byName.has(name))throw Error(name);byName.set(name,o);stops.push(o)}
 if(t!==2)for(let a=-radius;a<=radius;a++)for(let b=-radius;b<=radius;b++)open.delete(key(x+a,y+b));
 else open.delete(key(x,y));
 return o
}
const house=(i,x,y,w,n,d,r=1)=>add(0,i,x,y,w,n,d,r);
const prop=(i,x,y,w,n,d,r=0)=>add(1,i,x,y,w,n,d,r);
const npc=(i,x,y,n,d)=>add(2,i,x,y,79,n,d);
const roads=new Set();
for(let x=-51;x<=49;x++)for(let y=-47;y<=44;y++){
 const a=Math.abs(x),b=Math.abs(y),r=noise(x,y);
 const town=a<=10&&b<=10;
 const trail=(Math.abs(x+20)<=1&&y>=-24&&y<=19)||(a<=1&&y>=-24&&y<=23)||
 (b<=1&&x>=-26&&x<=27)||(Math.abs(y-18)<=1&&x>=-23&&x<=26)||
 (Math.abs(y+18)<=1&&x>=-21&&x<=0)||(Math.abs(x-23)<=1&&y>=0&&y<=19)||
 (Math.abs(y+24)<=1&&x>=-26&&x<=-20);
 const city=town&&(a<=1||b<=1||a===7||b===7);
 const water=river(x,y)||creek(x,y);
 let type=water?'water':city?'stone':trail?'soil':'grass';
 if(water&&trail&&x>=12&&x<=20)type='deck';
 if(x>=17&&x<=21&&y>=3&&y<=4)type='deck';
 const accessible=type!=='water'&&(town||trail||areas.some(([n,u,v],j)=>near(x,y,u,v,[11,7,6,3,7,7,6,7,7,3,0,0][j]))||type==='deck');
 if(accessible)open.add(key(x,y));
 if(type==='stone'||type==='soil'||type==='deck')roads.add(key(x,y));
 tiles.push({x,y,type,r,accessible,base:P(x,y)});
}
// City, with two crossing streets and an outer lane.
house(0,-5,-5,504,'福州镖局','门前石狮脚下压着一张货单，落款是双柳渡。',2);
house(1,-9,2,326,'南街布庄','柜上堆着蓝布，柜脚还有半枚木梭。');
house(2,9,-3,350,'春来茶楼','窗下摆着两只青花盏。过桥的客商常在这里歇脚。');
house(8,3,-9,330,'沈宅','白墙里竹影摇动，虚掩的小门通向东桥。');
house(8,3,9,350,'回春堂','檐下挂着晒干的陈皮，药师正在门前收货。');
house(5,-11,-8,265,'鞍铺','木架上的行囊系着一根断开的蓝绳。');
house(1,10,7,295,'南货店','沿门口的石板路向南，出城便是榕下驿。');
prop(8,2,-5,149,'果摊','竹篓最底下压着一封待送的家书。');
prop(9,-2,5,132,'小茶摊','一壶粗茶，两只瓷碗。碗底留着山茶的清香。');
prop(10,-5,3,87,'货箱','封条完整，箱角烙着双柳渡的船记。');
prop(11,6,4,95,'街心井','辘轳吱呀一声，井水映出半幅镖旗。');
npc(8,-2,-2,'陆镖师','这封水路单，请送到双柳渡。先向东过石桥，问船公。');
npc(10,-5,2,'布庄掌柜','蓝布是村里送来的。过了西口，循水车声就能找到。');
npc(9,2,-3,'小禾','我捎来的桂花，想给茶山的阿姊尝尝。');
npc(11,2,4,'药师','山脚有白花，别往崖边挤。');
npc(15,6,-2,'行脚客','沿东边官道走，水面上有两道桥。');
npc(14,-1,4,'茶博士','老榕树下通驿道，往西一转就是茶园。');
// West.
house(4,-23,-3,352,'水碓房','木轮半圈一顿，轮轴上缠着一团芦絮。');
house(3,-24,4,323,'稻香居','竹匾里晾着新米，灶上还温着一壶酒。');
house(3,-17,4,288,'村塾','窗纸上写着一首咏水的小诗。');
prop(11,-18,-3,110,'村井','井沿刻着去山寺的小径。');
npc(14,-21,2,'里正','水碓转不动了。你可曾看见磨坊边的木销？');
npc(15,-23,-1,'碓工','木销磨短了。杉木场有现成的木料。');
npc(9,-18,2,'阿穗','要上山就顺着村北的竹子走，别踩坏田埂。');
prop(15,-20,-8,85,'山路牌','山径向上，过石灯到竹隐寺。');
prop(14,-22,-13,72,'石灯','青苔下刻着一枚小小的莲印。');
house(6,-23,-20,337,'竹隐寺','竹叶擦过檐角，阶下传来空洞的回声。');
npc(13,-19,-18,'知客僧','风声来自洞口。石壁上若有叶痕，劳你拓下。');
prop(6,-27,-25,274,'风鸣洞','石门尚未开启。风从一道狭缝里吹出来，露出叶形石纹。',1);
prop(7,-24,-22,82,'石缝白花','摘下一朵小白花，花瓣上沾着露水。');
prop(15,-12,-19,85,'建宁道碑','山口往北通建宁。此行止于福州境内。');
npc(15,-8,-17,'樵夫','翻过这道山脊，杉木场的木堆就看得见了。');
house(5,-3,-22,355,'杉木场','锯床下堆满新削的杉木销。');
house(3,4,-19,260,'守林屋','门外晒着松脂，檐下挂着一把旧斧。');
npc(10,-2,-19,'木匠','这枚木销正合水碓用，送去村里吧。');
prop(10,2,-16,113,'松木箱','两根圆木用草绳扎紧，木屑还是湿的。');
// South.
house(2,-23,15,313,'茶寮','山泉煮得正沸，竹筛上摊着当天的茶。');
house(3,-16,20,298,'焙茶院','松烟从院中飘出，墙边堆着晒茶的竹篓。');
npc(11,-21,16,'采茶女','替我看看田边的嫩梢，雨后正好采一芽两叶。');
prop(7,-17,16,91,'春茶','拈起一芽两叶，叶背有一层茸毛。');
prop(10,-13,20,90,'旧茶篓','篓底的封泥印着榕树。');
house(6,-3,15,273,'榕下驿','亭柱贴着渡口开船的时辰。');
house(2,4,21,343,'南街脚店','窗台上压着一张客人写给船户的短笺。');
npc(8,2,16,'驿卒','过南边木桥，沿芦苇滩就能走到河湾。');
npc(10,-2,19,'店小二','给镖局送信的脚夫一早就上了山。');
prop(15,0,23,93,'南驿道','驿道尽头是福州南界。');
prop(0,-5,19,261,'百年榕','垂须间挂着一只旅人遗落的香囊。');
// River bank.
house(7,23,-4,369,'双柳渡','栈桥尽头停着一只乌篷船。潮落后才能开船。');
house(8,27,3,293,'船行','木牌上刻着船号，旧墨未干。');
house(7,26,10,279,'渔舍','主人在芦滩晒网，门口留着一只竹笼。');
npc(12,21,1,'船公','货单上的记号和船头一样。请把船牌交回镖局。');
npc(9,24,2,'阿蘅','我爹在南滩补网，顺着柳树走就能见到他。');
prop(12,17,6,211,'乌篷船','船舱里摞着一排干粮和两件蓑衣。');
prop(10,21,5,107,'船牌','船牌背后是镖局的回执。');
npc(12,21,16,'老渔翁','竹篓被冲到了下游，找找那丛最高的芦苇。');
prop(13,20,20,145,'芦花滩','草丛里有半截断桨，缠着渔网的细线。');
prop(12,17,21,208,'搁浅渔舟','渔网挂在船尾，轻轻一拉便松了。');
prop(15,26,18,83,'东岭道','过了岭就是外县，路碑在此划界。');
prop(15,11,2,74,'东桥','桥面通双柳渡，桥下水急。');
prop(15,11,20,74,'木桥','过桥直行到芦花滩。');
// Street furniture, dock and village objects share the same collision grid.
const detail=(i,x,y,w,n,d)=>add(4,i,x,y,w,n,d);
detail(12,-10,-4,166,'旧书摊','压在书下的路引画着西山的石灯。');
detail(11,6,-6,151,'小车','车辙朝着木场。两袋茶末装得满满的。');
detail(6,5,2,73,'封口陶罐','坛口封着两层油纸，浮着一阵淡淡的桂花香。');
detail(10,-24,1,117,'晒布架','细密的蓝线是南街布庄惯用的针脚。');
detail(7,-17,-2,105,'草垛','草茎间夹着一截折断的木销。');
detail(14,-23,17,86,'茶筐','茶底压着一张驿站留下的收条。');
detail(13,-17,-22,205,'山塔','石塔背面刻着寺里旧年的水位。');
detail(15,-3,-11,127,'山神龛','香灰里还留着几个脚印。');
detail(11,4,15,154,'客车','车夫歇脚去了，车辕上晾着两件蓑衣。');
detail(6,24,-2,76,'鱼篓旁的酒坛','船工用细绳在罐颈系了个双结。');
detail(8,20,3,82,'渡灯','夜归的船只循灯靠岸。');
detail(10,26,15,138,'晒网架','一张新网挂在杆子上，旧网却不见了。');
for(const [x,y] of [[-5,-2],[-2,-5],[8,-2],[1,8],[-8,4],[-1,13],[12,-2],[19,-2]])detail(8,x,y,87);
for(const [x,y] of [[-26,3],[-25,3],[-18,6],[-17,6],[-24,19],[-23,19],[-22,19],[2,-22],[3,-22],[4,-22]])detail(4,x,y,93);
for(const [x,y] of [[-19,-4],[-19,-3],[-16,14],[-16,15],[25,5],[25,6],[25,7],[6,19],[6,20]])detail(5,x,y,93);
for(const [i,x,y,w] of [[0,-4,9,245],[1,-6,6,189],[4,5,-8,147],[2,10,-7,199],[0,-10,-5,178],[1,6,6,155],[7,-2,-6,68],[4,-17,-4,167],[2,-25,1,190],[3,-18,-20,194],[1,-23,-16,193],[0,-18,22,199],[2,21,-4,192],[2,20,8,185],[2,20,13,163],[4,5,16,170],[3,5,-15,175],[3,-3,-15,159]])prop(i,x,y,w);
const occupied=objects.slice();
for(const t of tiles){
 const {x,y,r,base:[u,v],type}=t;
 if(type!=='grass'||Math.abs(x)>43||Math.abs(y)>40)continue;
 const mountain=y<-10&&x<9,bank=x>=11&&x<=22;
 const field=x<-15&&y>11&&y<23;
 if(!t.accessible&&r<(mountain?.24:.20)||t.accessible&&!roads.has(key(x,y))&&r<.047){
 if(field||occupied.some(o=>Math.abs(u-o.base[0])<o.w*.48+40&&Math.abs(v-o.base[1])<o.w*.28+30))continue;
 const i=field?7:mountain?(r<.14?5:r<.22?3:4):bank?(r<.08?13:2):r<.04?7:r<.07?4:r<.11?0:3;
 const w=i===7?63:i===5?175+r*350:i===13?89:113+r*320;
 prop(i,x,y,w)
 }}
const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
function bfs(start){
 const q=[start],parents=new Map([[key(...start),null]]);
 for(let j=0;j<q.length;j++)for(const [dx,dy] of dirs){
  const p=q[j],n=[p[0]+dx,p[1]+dy],k=key(...n);
  if(open.has(k)&&!parents.has(k)){parents.set(k,p);q.push(n)}
 }
 return parents
}
const connected=bfs([0,0]);
for(const k of open)if(!connected.has(k))open.delete(k);
const cells=[...open].map(k=>k.split(',').map(Number)),reserved=new Set();
for(const o of stops){
 let best=Infinity;
 for(const p of cells){
  if(reserved.has(key(...p)))continue;
  const [u,v]=P(...p),cost=(objects.some(n=>n.t===2&&Math.abs(n.base[0]-u)<39&&Math.abs(n.base[1]-v)<65)?150:0)+Math.hypot(u-o.base[0],(v-o.base[1]-20)*1.6)+(v<o.base[1]-5?135:0);
  if(cost<best){o.to=p;best=cost}
 }
 reserved.add(key(...o.to));
}
function path(start,end){
 if(!open.has(key(...end)))return null;
 const parents=bfs(start),steps=[];
 for(let p=end;parents.get(key(...p));p=parents.get(key(...p)))steps.push(p);
 return steps.reverse()
}
return {P,key,open,path,objects,stops,tiles,zone,byName,dirs,cells}
}
