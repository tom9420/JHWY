const A=require('node:assert/strict'),S=require('../demo/wangyou-story-state'),C=require('../demo/wangyou-village-scenes');
const load=s=>S.load({getItem:()=>JSON.stringify(s)},{});
let s={...S.fresh(),step:19,scene:'cave',position:{x:9,y:22},gold:290,bag:{treasure:1}};
A(S.act(s,'leave').ok);A.equal(s.step,20);A.deepEqual(s.position,{x:7,y:16});A(C.begin(s,'ambush',s.position).ok,'exit starts dialogue');
for(let i=0;i<C.framesFor(s,'ambush').length-1;i++)A(C.next(s,s.position).ok);A(S.act(s,'sceneFinish').ok);A.equal(s.ambushDialogueDone,true);s=load(s);A.equal(s.ambushDialogueDone,true);A(S.act(s,'ambushwin').ok);const done=JSON.stringify(s);A.equal(S.act(s,'ambushwin').ok,false);A.equal(JSON.stringify(s),done);
for(const step of [20,21,22,29]){const old={...S.fresh(),step,scene:'village',position:{x:5,y:22},gold:290,bag:{treasure:1},claimed:{test:true},...(step===20?{villageScene:{id:'ambush',index:1}}:{})};const copy=JSON.stringify(old),next=load(old);A.equal(JSON.stringify(old),copy);A.deepEqual(next.position,step===20?{x:7,y:16}:old.position);for(const k of ['step','gold','bag','claimed','villageScene'])A.deepEqual(next[k],old[k]);}
console.log('PASS cave exit dialogue, battle-ready reload, old pending migration, completed progress and rewards unchanged');
