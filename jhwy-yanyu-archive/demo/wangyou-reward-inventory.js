(function(root){'use strict';
function register(s,items){s.rewardItemDefinitions??={};for(const [id,it] of Object.entries(s.rewardItemDefinitions))if(!items[id])items[id]=it;}
function itemId(s,name,items){const existing=Object.keys(items).find(id=>items[id].name===name);if(existing)return existing;const id='achievement:'+name;s.rewardItemDefinitions??={};const it={name,category:/丹|丸/.test(name)?'丹药':/石|泥|布|碎片/.test(name)?'材料':'杂项',rewardItem:true,desc:'成就奖励物品：'+name+'。'};s.rewardItemDefinitions[id]=it;items[id]=it;return id;}
function migrate(s,items){register(s,items);let changed=false;s.bag??={};for(const [name,n] of Object.entries(s.journalRewardItems||{})){if(!Number.isSafeInteger(n)||n<=0)continue;const id=itemId(s,name,items);s.bag[id]=(s.bag[id]||0)+n;delete s.journalRewardItems[name];changed=true;}return changed;}
const api={register,itemId,migrate};if(typeof module!=='undefined')module.exports=api;else root.WangyouRewardInventory=api;
})(globalThis);
