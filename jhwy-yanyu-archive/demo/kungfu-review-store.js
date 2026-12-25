(function(root){'use strict';
const key='wangyou-kungfu-review-v1';
function connect(S,storage,fixture){
 const save=S.save,load=S.load;
 const isolated={getItem:()=>storage.getItem(key),setItem:(_,value)=>storage.setItem(key,value)};
 S.load=()=>{const restored=load(isolated,{name:fixture.name});return restored.kungfuReviewVersion===1?restored:fixture;};
 S.save=s=>{s.kungfuReviewVersion=1;save(s,isolated);};
 return {reset:()=>storage.removeItem(key)};
}
const api={key,connect};if(typeof module!=='undefined')module.exports=api;else root.KungfuReviewStore=api;
})(typeof window!=='undefined'?window:globalThis);
