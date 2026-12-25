(function(root){'use strict';
root.SharedPuppetView={create({state,items,overlay,commit,close,refresh,toast,nodes,now=Date.now}){
 const s=()=>typeof state==='function'?state():state,P=root.SharedGatherPuppet,esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let inFlight=false;
 function point(n){
  const placement=P.preview(s(),n,{now:now()}).placement;
  if(!placement){toast('请在当前资源点打开包裹，使用采集傀儡。');return;}
  close();overlay.hidden=false;overlay.dataset.page='puppets';
  const name=items[placement.item]?.name||P.items[placement.item]?.name||'采集傀儡';
  overlay.innerHTML='<section class="wv-dialog puppet-original-chat" role="dialog" aria-modal="true" aria-label="'+esc(name)+'"><div class="wv-dialog-paper"><h2>'+esc(name)+'</h2><p>这是一个傀儡机关人，目前正在辛勤的采集资源。</p></div><div class="puppet-original-options"><button data-premove>收回傀儡</button></div></section>';
  overlay.onclick=e=>{if(e.target===overlay)close();};
  const button=overlay.querySelector('[data-premove]');
  button.onclick=()=>{
   if(inFlight)return;inFlight=true;button.disabled=true;
   try{const r=commit(()=>P.remove(s(),n,{now:now(),itemDefs:items}));toast(r.message||(r.ok?'已收回傀儡。':'操作未完成。'));refresh();if(r.ok)close();}
   finally{inFlight=false;button.disabled=false;}
  };
 }
 function deployed(){
  close();overlay.hidden=false;overlay.dataset.page='puppets';
  overlay.innerHTML='<section class="wv-dialog puppet-original-chat puppet-original-narration" role="dialog" aria-modal="true" aria-label="放置傀儡"><div class="wv-dialog-paper"><p>你开始在该资源点上启动了一个傀儡</p></div></section>';
  let ended=false,timer,frame=0,cycles=0;
  const paper=overlay.querySelector('.wv-dialog-paper'),text=paper.querySelector('p'),line='你开始在该资源点上启动了一个傀儡';
  const cancel=()=>{ended=true;clearInterval(timer);};
  const finish=()=>{if(ended)return;cancel();close();toast('傀儡人已经开始工作了');};
  overlay.onclick=e=>{if(e.target===overlay){cancel();close();}};
  // Original chat suffix ...2: two 0..5-dot cycles at 0.3 seconds per update.
  timer=setInterval(()=>{if(overlay.hidden||!paper.isConnected){cancel();return;}if(frame>5){frame=0;if(++cycles===2){finish();return;}}text.textContent=line+' .'.repeat(frame++);},300);
 }
 function manage(){toast('请前往资源点查看傀儡，或在大地图收取资源。');}
 return {point,deployed,manage,gift:()=>{const r=commit(()=>P.gift(s(),{itemDefs:items}));toast(r.message);refresh();return r;}};
}};
})(window);
