(function(root){'use strict';
const talents=[
 {name:'行侠仗义',choice:'行侠仗义',desc:'重义轻利，愿为知己两肋插刀。上场伙伴攻击提升3%，挂机收益提升10%。'},
 {name:'跋山涉水',choice:'江湖秘宝',desc:'踏遍山川，寻访散落江湖的秘宝。气血提升8%，12%几率免疫负面状态；地图行走速度提升10%，视野增加1格。'},
 {name:'妙手空空',choice:'维持生计',desc:'市井间练就一双巧手。命中提升6%，5%几率破除对手闪躲；战斗额外获取铜钱。'},
 {name:'闻鸡起舞',choice:'绝世武功',desc:'寒暑不辍，闻鸡而起。激发套路主属性提升6%，野外战斗阅历提升10%，丹田容量增加100点。'},
 {name:'酷爱兵器',choice:'神兵利器',desc:'遍识天下兵刃，深谙铸炼之道。兵器威力提升5%，破甲提升6%，锻造与淬炼银两消耗降低10%。'}
];
const groups={A:[0,3,4],B:[1,2,4],C:[0,1,2],D:[0,1,3]};
const family=[
 {name:'武林世家',base:[13,11,8,8],story:'你出生于一个没落的武林世家。父辈虽已远离江湖，旧日的刀剑与故事，却始终留在你的记忆里。',growth:[['闭门习武',[3,0,0,0],'A','自幼跟随父亲练习家传武艺，晨起练拳，入夜习剑。父亲闲谈时说起的江湖往事，让你对山外的天地心生向往。'],['私塾念书',[0,1,0,2],'B','父亲将你送入私塾。你在书卷中读过山河与侠客，课余仍不忘舒展筋骨，盼着有朝一日亲眼看看书外的江湖。'],['自由成长',[1,1,1,0],'C','你不爱拘束，常在山野间奔走，与乡里孩童嬉戏。自由自在的日子磨炼了体魄，也养成了你洒脱的性情。']]},
 {name:'官宦人家',base:[11,8,12,9],story:'你出生于一个清廉的官宦人家。耳濡目染之间，逐渐懂得人情世故，也学会了察言观色。',growth:[['武馆习武',[2,0,1,0],'D','家人送你到附近武馆习武。师傅时常谈起江湖见闻，日复一日的拳脚功夫，让你有了独自远行的底气。'],['私塾念书',[0,1,0,2],'B','家中延请先生教你读书。你熟读经史，亦喜欢听旅人说起外面的故事，渐渐对江湖生出好奇。'],['自由成长',[1,1,1,0],'C','家人并未过多约束你的性情。你走街串巷，结识各色人物，练就一副结实筋骨，也熟悉了市井百态。']]},
 {name:'书香门第',base:[8,7,12,13],story:'你出生于书香门第。家中藏书满架，长辈温文知礼，你自幼聪颖，最爱在书页间寻觅广阔天地。',growth:[['武馆习武',[2,0,1,0],'D','除了读书，家人还送你到武馆强健体魄。拳脚与书卷相伴，你渐渐明白，江湖的道理也要亲身求证。'],['闭门念书',[0,0,0,3],'A','你终日与书为伴，在诗文经史中沉潜。书中那些行侠仗义的故事，使你愈发向往真实的江湖。'],['帮衬农活',[0,1,2,0],'A','你常在课余下田帮忙。农事虽辛苦，却使你体魄坚韧，也让你懂得寻常人家的生活不易。']]},
 {name:'百姓家庭',base:[10,10,10,10],story:'你出生于一个普通的百姓家庭。日子虽不富裕，一家人却相互扶持；你自幼勤勉，早早懂得生活的艰辛。',growth:[['武馆习武',[2,0,1,0],'D','父母省下钱粮，送你去武馆学艺。你珍惜这份心意，练功从不懈怠，盼望凭一身本领闯出天地。'],['私塾念书',[0,1,0,2],'B','家人节衣缩食供你念书。你勤读不倦，却也常听同窗谈起江湖，心中埋下远游的念头。'],['帮衬农活',[0,1,2,0],'A','你从小跟着家人耕种劳作。风雨磨炼了你的筋骨，远方偶尔经过的侠客，则让你对江湖充满向往。']]}
];
const aspirations=['你愿仗剑扶危，替不平之人讨一个公道。','你听闻江湖秘宝的传说，决意踏遍山河，探寻其中的奥秘。','你决定凭自己的本领谋生，先在纷繁江湖中寻一处立足之地。','你醉心武学，愿访遍名师，求得一身绝世功夫。','你向往传说中的神兵，决意寻访名匠与天下兵器。'];
const fields=[['发型',11],['刘海',11],['眉毛',8],['胡须',9],['肤色',1],['脸型',10],['眼睛',10],['鼻子',9],['嘴巴',8],['特征',5]];
function blank(){return {step:0,sex:0,tab:0,looks:[Array(10).fill(1),Array(10).fill(1)],family:-1,growth:-1,talent:-1,name:''};}
function options(s){return family[s.family]?.growth[s.growth]?groups[family[s.family].growth[s.growth][2]]:[];}
function attributes(s){const f=family[s.family];return f?f.base.map((v,i)=>v+(f.growth[s.growth]?.[1][i]||0)):[0,0,0,0];}
function validName(s){return /^[\u3400-\u9fff]{1,4}$/u.test(s);}
function restore(raw){const s=blank();if(!raw||typeof raw!=='object')return s;s.sex=raw.sex===1?1:0;s.tab=raw.tab===1?1:0;for(let g=0;g<2;g++)for(let i=0;i<10;i++){const n=raw.looks?.[g]?.[i];if(Number.isInteger(n)&&n>=1&&n<=fields[i][1])s.looks[g][i]=n;}s.looks[1][3]=1;s.family=Number.isInteger(raw.family)&&family[raw.family]?raw.family:-1;s.growth=s.family>=0&&Number.isInteger(raw.growth)&&raw.growth>=0&&raw.growth<3?raw.growth:-1;s.talent=options(s).includes(raw.talent)?raw.talent:-1;s.name=typeof raw.name==='string'?raw.name.slice(0,4):'';s.step=Math.min(Number.isInteger(raw.step)?Math.max(0,raw.step):0,s.family<0?1:s.growth<0?2:s.talent<0?3:4);return s;}
function select(s,kind,value){if(kind==='family'&&s.family!==value){s.family=value;s.growth=-1;s.talent=-1;}if(kind==='growth'&&s.growth!==value){s.growth=value;s.talent=-1;}if(kind==='talent'&&options(s).includes(value))s.talent=value;return s;}
function complete(s){return s.family>=0&&s.growth>=0&&options(s).includes(s.talent)&&validName(s.name);}
const api={talents,family,groups,fields,aspirations,blank,options,attributes,restore,select,complete,validName};if(typeof module!=='undefined')module.exports=api;root.CreationData=api;
})(typeof window!=='undefined'?window:globalThis);
