(async()=>{
const k='yanyu-created-character-v1',J=JianghuState;
let role=JSON.parse(localStorage.getItem(k)||'null');
if(!role){
 role=CreationData.restore(JSON.parse(decodeURIComponent(location.hash.slice(1)||'%7B%7D')));
 role.name=role.name||'少侠';role.attributes=CreationData.attributes(role);
 localStorage.setItem(k,JSON.stringify(role));
}
history.replaceState(null,'',location.pathname);
const maps=(await fetch('assets/jianghu/maps.json').then(r=>r.json())).maps;
if(!localStorage.getItem(J.KEY)){
 const village=WangyouStoryState.fresh(role);village.step=29;village.sex=role.sex;village.weapon='sword';
 WangyouCharacter.ensure(village,role);
 Object.assign(village.cultivation,{level:40,exp:0,expMax:16510,free:117});
 village.worldMap={visited:Object.fromEntries('wangyou nanyang luoyang luoxia taian gusu shuangwang hangzhou hengshan songshan'.split(' ').map(id=>[id,true]))};
 localStorage.setItem(WangyouStoryState.KEY,JSON.stringify(village));
}
const picker=document.createElement('select');picker.style='position:fixed;bottom:0;left:0;z-index:9999;background:#382717;color:#f2dfae;border:1px solid #ac8753;font:14px serif;width:96px;height:26px';
picker.add(new Option('自由探索',''));picker.add(new Option('忘忧村','wyc'));
const rows=Object.values(maps);
for(const row of rows)picker.add(new Option(row.name+(rows.filter(r=>r.name===row.name).length>1?' · '+row.key:''),row.key));
picker.onchange=async()=>{
 const key=picker.value;picker.value='';if(!key)return;
 const a=window.JianghuActive;
 if(a?.state.journey.battle||a?.state.journey.encounters?.pending)return;
 if(!a){if(key!=='wyc'){sessionStorage.setItem('travel40',key);location.href='jianghu.html'}return;}
 const gate=rows.flatMap(r=>r.exits).find(e=>e.target===key&&Number.isInteger(e.targetX))||{targetX:2,targetY:4};
 await a.changeMap(key,{x:gate.targetX,y:gate.targetY});
};
document.body.append(picker);
const js=document.createElement('script');js.src='jianghu.js';document.body.append(js);
const next=sessionStorage.getItem('travel40');if(next){const timer=setInterval(()=>{if(window.JianghuActive){clearInterval(timer);sessionStorage.removeItem('travel40');picker.value=next;picker.onchange()}},250)}
})().catch(e=>{document.body.textContent=e.message;console.error(e)});
