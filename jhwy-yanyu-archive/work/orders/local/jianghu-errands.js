const JianghuErrands=(()=>{
const jobs={
 "repute_treasure_nyz": {
  "title": "崔三的藏宝图",
  "source": "59868642",
  "points": 10,
  "steps": [
   {
    "map": "nyz",
    "x": 12,
    "y": 25,
    "title": "搜索旧营地"
   },
   {
    "map": "nyz",
    "x": 20,
    "y": 15,
    "title": "向王猎户打听"
   },
   {
    "map": "nyz",
    "x": 39,
    "y": 5,
    "title": "搜寻山寨残图"
   },
   {
    "map": "nyz",
    "x": 36,
    "y": 13,
    "title": "拼合残图"
   },
   {
    "map": "nyz_hole_1",
    "x": 3,
    "y": 11,
    "title": "查看石缝"
   },
   {
    "map": "nyz_hole_2",
    "x": 5,
    "y": 5,
    "title": "挖掘两石之间的宝箱"
   }
  ],
  "layout": "project-authored",
  "gold": 2000,
  "items": {
   "2607": 5,
   "2626": 2,
   "2724": 1
  },
  "randomCount": 20
 },
 "repute_treasure_ly": {
  "title": "洛阳宝藏",
  "source": "5583aa96",
  "points": 15,
  "steps": [
   {
    "map": "ly",
    "x": 1,
    "y": 38,
    "title": "拓印锦屏山刻字"
   },
   {
    "map": "ly",
    "x": 20,
    "y": 16,
    "title": "拓印石碑"
   },
   {
    "map": "ly",
    "x": 7,
    "y": 16,
    "title": "拓印石壁"
   },
   {
    "map": "ly_qyt_1",
    "x": 4,
    "y": 6,
    "title": "查看塔内石刻"
   },
   {
    "map": "ly_qyt_2",
    "x": 9,
    "y": 5,
    "title": "拓印残文"
   },
   {
    "map": "ly_qyt_3",
    "x": 8,
    "y": 7,
    "title": "拼合五张拓片"
   },
   {
    "map": "ly",
    "x": 13,
    "y": 15,
    "title": "搜寻藏书"
   },
   {
    "map": "ly",
    "x": 9,
    "y": 24,
    "title": "解读藏头诗"
   },
   {
    "map": "ly",
    "x": 4,
    "y": 33,
    "title": "掘开宝藏"
   }
  ],
  "layout": "project-authored",
  "gold": 5000,
  "items": {
   "2601": 3,
   "2608": 3,
   "2626": 3
  },
  "randomCount": 30
 },
 "repute_treasure_taz": {
  "title": "东皇藏舆图",
  "source": "014f1a90",
  "points": 10,
  "steps": [
   {
    "map": "taz",
    "x": 24,
    "y": 33,
    "title": "寻访残图 · 1"
   },
   {
    "map": "taz",
    "x": 30,
    "y": 34,
    "title": "寻访残图 · 2"
   },
   {
    "map": "taz",
    "x": 10,
    "y": 15,
    "title": "寻访残图 · 3"
   },
   {
    "map": "taz",
    "x": 6,
    "y": 8,
    "title": "寻访残图 · 4"
   },
   {
    "map": "taz",
    "x": 20,
    "y": 4,
    "title": "寻访残图 · 5"
   },
   {
    "map": "taz",
    "x": 33,
    "y": 10,
    "title": "寻访残图 · 6"
   },
   {
    "map": "taz_hole2",
    "x": 5,
    "y": 9,
    "title": "查验泰岳真形图"
   },
   {
    "map": "taz_hole2_2",
    "x": 3,
    "y": 2,
    "title": "辨识阳遁八门"
   },
   {
    "map": "taz_hole2_3",
    "x": 8,
    "y": 11,
    "title": "寻访暗道"
   },
   {
    "map": "taz_hole2_4",
    "x": 11,
    "y": 9,
    "title": "开启石匣"
   }
  ],
  "layout": "project-authored",
  "gold": 10000,
  "items": {
   "2601": 50,
   "2628": 5,
   "2636": 1,
   "2649": 1
  },
  "randomCount": 10
 },
 "repute_treasure_hz": {
  "title": "富义仓失窃",
  "source": "7900331b",
  "points": 10,
  "steps": [
   {
    "map": "hz",
    "x": 26,
    "y": 18,
    "title": "询问钱管事"
   },
   {
    "map": "hz_room_1",
    "x": 5,
    "y": 6,
    "title": "夜查仓库"
   },
   {
    "map": "hz_room_1",
    "x": 9,
    "y": 8,
    "title": "检查散落的稻谷"
   },
   {
    "map": "hz",
    "x": 25,
    "y": 6,
    "title": "追查车辙"
   },
   {
    "map": "hz",
    "x": 29,
    "y": 30,
    "title": "探听赈粮下落"
   },
   {
    "map": "hz",
    "x": 35,
    "y": 7,
    "title": "追击黑衣人",
    "fight": true,
    "waves": {
     "1": {
      "1": 0,
      "2": 0,
      "3": 0,
      "4": 32607,
      "5": 0,
      "6": 0,
      "7": 0
     }
    },
    "battleSource": "4d1bd796"
   },
   {
    "map": "hss",
    "x": 5,
    "y": 4,
    "title": "突破寨门",
    "fight": true,
    "waves": {
     "1": {
      "1": 32606,
      "2": 32607,
      "3": 32606
     },
     "2": {
      "1": 32606,
      "2": 32607
     }
    },
    "battleSource": "5ee29d8c"
   },
   {
    "map": "hss",
    "x": 2,
    "y": 4,
    "title": "闯入大殿",
    "fight": true,
    "waves": {
     "1": {
      "1": 32606,
      "2": 32607,
      "3": 32606,
      "4": 32607
     },
     "2": {
      "1": 32606,
      "2": 32607,
      "3": 32607
     }
    },
    "battleSource": "5ee29d8c"
   },
   {
    "map": "hss",
    "x": 2,
    "y": 3,
    "title": "查明失粮去向"
   },
   {
    "map": "hz",
    "x": 26,
    "y": 18,
    "title": "回报调查结果"
   },
   {
    "map": "hz",
    "x": 8,
    "y": 22,
    "title": "查找藏宝图标记"
   },
   {
    "map": "hz",
    "x": 5,
    "y": 19,
    "title": "开启宝箱"
   }
  ],
  "layout": "project-authored",
  "gold": 10000,
  "items": {
   "2601": 50,
   "2628": 5,
   "2635": 1,
   "5415": 1
  },
  "randomCount": 10
 },
 "branch_jade": {
  "title": "家传玉佩",
  "source": "345c1644",
  "points": 6,
  "steps": [
   {
    "map": "taz",
    "x": 24,
    "y": 33,
    "title": "向店小二打听"
   },
   {
    "map": "taz",
    "x": 6,
    "y": 8,
    "title": "给小猴喂水果",
    "fruit": true
   },
   {
    "map": "taz",
    "x": 8,
    "y": 6,
    "title": "给小猴喂水果",
    "fruit": true
   },
   {
    "map": "taz",
    "x": 7,
    "y": 4,
    "title": "给小猴喂水果",
    "fruit": true,
    "give": 2411
   },
   {
    "map": "taz",
    "x": 24,
    "y": 33,
    "title": "归还玉佩",
    "take": 2411
   }
  ],
  "layout": "project-authored",
  "items": {
   "3208": 3
  }
 },
 "taz_zhangqi": {
  "title": "瘴气入体",
  "source": "7fb2f351",
  "points": 10,
  "steps": [
   {
    "map": "taz",
    "x": 30,
    "y": 34,
    "title": "探望林有雄"
   },
   {
    "map": "gs",
    "x": 21,
    "y": 16,
    "title": "向华十三问诊"
   },
   {
    "map": "taz_jyz",
    "x": 5,
    "y": 11,
    "title": "子时采摘冥罗花",
    "midnight": true,
    "give": 2412
   },
   {
    "map": "taz",
    "x": 30,
    "y": 34,
    "title": "交付避瘴丹",
    "take": 2413
   }
  ],
  "layout": "project-authored",
  "gold": 1000,
  "yueli": 2000,
  "items": {
   "2601": 2
  }
 },
 "ly_Jiugui": {
  "title": "木十二宝剑",
  "source": "30a200b4",
  "points": 10,
  "steps": [
   {
    "map": "ly_hotel1",
    "x": 5,
    "y": 7,
    "title": "夜访酒客",
    "night": true
   },
   {
    "map": "ly",
    "x": 24,
    "y": 5,
    "title": "查看剑穗",
    "fight": 30473,
    "give": 2157
   },
   {
    "map": "ly",
    "x": 17,
    "y": 11,
    "title": "向木十二解释"
   },
   {
    "map": "ly",
    "x": 29,
    "y": 27,
    "title": "质问木十三",
    "fight": 30475
   },
   {
    "map": "ly",
    "x": 29,
    "y": 27,
    "title": "搜回生铁剑",
    "give": 4203
   },
   {
    "map": "ly",
    "x": 17,
    "y": 11,
    "title": "归还宝剑",
    "take": 4203,
    "also": 2157
   }
  ],
  "layout": "project-authored",
  "gold": 500,
  "yueli": 2000
 },
 "search_30502": {
  "title": "西门吹雪",
  "source": "1749d2b2",
  "points": 5,
  "steps": [
   {
    "map": "ly",
    "x": 31,
    "y": 34,
    "title": "给西门吹雪喂骨头",
    "take": 3081
   },
   {
    "map": "ly",
    "x": 29,
    "y": 29,
    "title": "给西门吹雪喂骨头",
    "take": 3081
   },
   {
    "map": "ly",
    "x": 28,
    "y": 24,
    "title": "给西门吹雪喂骨头",
    "take": 3081
   },
   {
    "map": "ly",
    "x": 26,
    "y": 18,
    "title": "给西门吹雪喂骨头",
    "take": 3081
   },
   {
    "map": "ly",
    "x": 31,
    "y": 12,
    "title": "给西门吹雪喂骨头",
    "take": 3081
   },
   {
    "map": "ly",
    "x": 24,
    "y": 5,
    "title": "给西门吹雪喂骨头",
    "take": 3081
   },
   {
    "map": "ly",
    "x": 24,
    "y": 5,
    "title": "挖掘小坑"
   }
  ],
  "layout": "project-authored",
  "items": {
   "2400": 1
  },
  "randomCount": 8
 }
};
const err=message=>({ok:false,message});
function progress(s,id){
 const j=s.journey,q=jobs[id],i=j.errands?.[id]||0;
 if(!q||!Object.hasOwn(jobs,id)||j.claimed[id]||id==='ly_Jiugui'&&j.flags[id]>=100||id==='taz_zhangqi'&&j.flags[id]===100||id==='search_30502'&&j.flags[id]>=2||id.startsWith('repute_treasure_')&&j.flags[id]||id==='branch_jade'&&j.flags[id])return null;
 return q.steps[i]?{id,q,i,t:q.steps[i]}:null;
}
function nearby(s){
 const j=s.journey;
 return Object.keys(jobs).map(id=>progress(s,id)).filter(o=>o&&o.t.map===j.map&&o.t.x===j.position.x&&o.t.y===j.position.y);
}
function check(s,id,i,fruit){
 const o=nearby(s).find(x=>x.id===id&&x.i===i);
 if(!o)return err('任务进度已经变化');
 const {t}=o;
 if(t.fruit&&![3928,3931,3932,3933].includes(fruit))return err('需要准备水果');
 for(const a of [t.take,t.also,t.fruit&&fruit].filter(Boolean))if(!(s.bag[a]>=1))return err('包裹里缺少交付物品');
 if(t.night&&!WangyouVillageLife.time(s).night)return err('入夜后再来');
 if(t.midnight&&WangyouVillageLife.time(s).index!==0)return err('冥罗花只在子时开放');
 return {ok:true,...o};
}
function settle(s,id,i,fruit,won=false){
 const o=check(s,id,i,fruit);if(!o.ok)return o;
 const {t,q}=o;
 if(t.fight&&!won)return err('需要先赢得战斗');
 const d=structuredClone(s),j=d.journey,last=i+1===q.steps.length;
 const items=last?{...q.items}:{};
 for(const a of [t.take,t.also,t.fruit&&fruit].filter(Boolean))items[a]=(items[a]||0)-1;
 if(t.give)items[t.give]=(items[t.give]||0)+1;
 if(last&&q.randomCount)items[2617+Math.floor(Math.random()*4)]=q.randomCount;
 const reward={items,gold:last?q.gold||0:0,yueli:last?q.yueli||0:0};
 JianghuState.apply(d,reward);
 const updated=d.journey;updated.errands||={};
 if(last){
  updated.claimed[id]=true;delete updated.errands[id];
  updated.flags[id]=id==='search_30502'?2:['ly_Jiugui','taz_zhangqi'].includes(id)?100:1;
  if(id.startsWith('repute_treasure_')){updated.flags.find_Treasure=(updated.flags.find_Treasure||0)+1;updated.flags['TreasureCreat_'+id.slice(16)]=1;}
  d.repute=Number(d.repute||0)+q.points;
 }else updated.errands[id]=i+1;
 Object.assign(s,d);return {ok:true,last,reward,message:last?'声望 +'+q.points+'　累计 '+d.repute+' / 100':'下一步 · '+q.steps[i+1].title};
}
for(const id of ['taz_zhangqi','repute_treasure_taz'])for(const step of jobs[id].steps)if(step.map==='taz'&&step.x===30&&step.y===34)Object.assign(step,{x:29,y:35});
const doors={"43":{"x":1,"y":0},"63":{"x":21,"y":0},"102":{"x":17,"y":1},"107":{"x":23,"y":1},"381":{"x":2,"y":8},"463":{"x":0,"y":10},"549":{"x":2,"y":13},"574":{"x":29,"y":13},"614":{"x":26,"y":13},"696":{"x":23,"y":16},"700":{"x":29,"y":16},"969":{"x":3,"y":22},"1240":{"x":22,"y":28},"1245":{"x":27,"y":28},"1246":{"x":28,"y":28},"1247":{"x":29,"y":28},"1284":{"x":24,"y":29},"1291":{"x":31,"y":29},"1296":{"x":36,"y":29},"1340":{"x":38,"y":30},"1390":{"x":4,"y":32},"1410":{"x":24,"y":32},"1423":{"x":38,"y":33},"1451":{"x":22,"y":34},"1499":{"x":29,"y":34},"1501":{"x":31,"y":34},"1507":{"x":37,"y":36},"1560":{"x":6,"y":36},"1574":{"x":19,"y":37},"1598":{"x":2,"y":37},"1657":{"x":19,"y":38},"1659":{"x":21,"y":40},"1662":{"x":24,"y":38},"1685":{"x":5,"y":39},"1686":{"x":6,"y":41},"1687":{"x":7,"y":41}};for(const job of Object.values(jobs))for(const step of job.steps)if(step.map==='taz')Object.assign(step,doors[step.y*42+step.x]);return {jobs,progress,nearby,check,settle};
})();

Object.assign(JianghuErrands.jobs.repute_treasure_hz.steps[0],{"x":37,"y":7});
