(()=>{'use strict';const $=s=>document.querySelector(s),fields=CreationData.fields;let sex=0,look=Array(10).fill(1),timer=null,tick=0;
function stop(){clearInterval(timer);timer=null;$('#play').textContent='播放连续切换';}
function render(){
 $('#portrait').innerHTML=creationFigure(sex,look,'showcase')+'<span class="caption">'+(sex?'女侠':'少侠')+'</span>';
 $('#controls').innerHTML=fields.map(([name,max],i)=>`<div class="row"><label>${name}</label><div><button aria-label="上一个${name}" data-field="${i}" data-dir="-1" ${max===1||sex&&i===3?'disabled':''}>‹</button><output>${look[i]}</output><button aria-label="下一个${name}" data-field="${i}" data-dir="1" ${max===1||sex&&i===3?'disabled':''}>›</button></div></div>`).join('');
 $('#state').textContent=`${sex?'女':'男'} · 发型 ${look[0]} / 刘海 ${look[1]} / 脸型 ${look[5]} / 眼睛 ${look[6]}${timer?' · 连续切换 '+tick:''}`;
}
$('#portrait').addEventListener('character-ready',e=>{const c=e.target,ctx=$('#zoom').getContext('2d');ctx.clearRect(0,0,320,320);ctx.drawImage(c,185,40,190,190,0,0,320,320);});
$('#controls').onclick=e=>{const b=e.target.closest('[data-field]');if(!b)return;stop();const i=+b.dataset.field;look[i]=(look[i]-1+ +b.dataset.dir+fields[i][1])%fields[i][1]+1;render();};
$('#male').onclick=()=>{stop();sex=0;render();};$('#female').onclick=()=>{stop();sex=1;look[3]=1;render();};$('#reset').onclick=()=>{stop();sex=0;look=Array(10).fill(1);render();};
$('#play').onclick=()=>{if(timer){stop();return;}tick=0;$('#play').textContent='暂停切换';timer=setInterval(()=>{tick++;if(tick%22===0){sex=1-sex;look=Array(10).fill(1);}const i=[0,1,5,6,7,8,2][(tick-1)%7];look[i]=look[i]%fields[i][1]+1;render();},1100);};
$('#thumbs').innerHTML=Array.from({length:6},(_,i)=>{const l=Array(10).fill(1);l[0]=i+1;l[1]=i+1;l[5]=i+1;l[6]=i+1;return `<div class="sample"><span>${i<3?'男':'女'} · 组合 ${i+1}</span>${creationFigure(i<3?0:1,l,'sample'+i)}</div>`;}).join('');render();
})();
