(function(root){'use strict';
const C=typeof module!=='undefined'&&module.exports?require('./shared-fishing-config.js'):root.SharedFishingConfig;
const base='assets/jianghu/fishing/';
const normalize=m=>String(m||'').replace(/^map_/,'').replace(/^wangyou$/,'wyc');
const skill=s=>Math.max(0,Number(s.arts?.['垂钓']??s.arts?.['钓鱼']??0));
const learned=s=>skill(s)>0;
const fail=message=>({ok:false,message});
function poolAt(p){const a=C.reedArea;return normalize(p.map)===a.map&&p.x>=a.x1&&p.x<=a.x2&&p.y>=a.y1&&p.y<=a.y2?C.reedPool:C.defaultPool;}
function create(o){
 const {state:s,commit,items={},overlay,close=()=>{},refresh=()=>{},toast=()=>{},now=Date.now,rng=Math.random}=o;
 let mounted=false,raf=0,loadSerial=0,resources=null,box=null,lastStatus='';
 const location=()=>o.location?o.location():{map:s.journey?.map||'wyc',...(s.journey?.pos||s.pos||{})};
 const get=()=>s.lifeCraft?.fishing||{phase:'idle',uses:0};
 const random=()=>Math.max(0,Math.min(.999999999,Number(rng())||0));
 const integer=(a,b)=>a+Math.floor(random()*(b-a+1));
 const transact=fn=>commit(()=>fn(s));
 function permitted(p=location()){if(p.map==="ly"&&p.x===12&&p.y===27)return true;return ['wyc','nyz','taz','gs','swz'].includes(normalize(p.map))&&(p.nearWater===true||p.fishing===true||p.sc_name==='general_diaoyu');}
 function gate(p=location()){
  if(!permitted(p))return fail('请到水边垂钓。');
  if((s.bag?.[C.rod]||0)<1)return fail('身上连根鱼竿都没有');
  if((s.bag?.[C.bait]||0)<1)return fail('没有鱼饵了');
  return {ok:true};
 }
 function actions(p=location()){return learned(s)&&permitted(p)?[{id:'fishing',label:'钓鱼',name:'钓鱼',enabled:true,reason:gate(p).message||'',run:()=>open(p)}]:[];}
 function interactions(map,pos,target={}){const p={map,...pos,...target};const result=actions(p);if(normalize(map)==='nyz'&&String(target.npcId??target.id).replace(/^npc:/,'')==='30230'&&!learned(s))result.push({id:'learn-fishing',label:'请教垂钓 · 300文',name:'请教垂钓',run:()=>{const r=learn(target);toast(r.message);refresh();return r;}});return result;}
 function schedule(level){const result=[];let elapsed=0;const add=name=>{const a=C.animations.find(x=>x.name===name);const duration=(a.end-a.start+1)*1000/C.fps;result.push({name,start:elapsed,end:elapsed+duration});elapsed+=duration;};
  add('start');const count=integer(2,3);for(let i=0;i<count;i++)add('normal');const roll=integer(1,10),shakes=roll<=7?1:roll<=9?2:3;for(let i=0;i<shakes;i++){if(i)add('normal');add('shake_1');}add('down');const bite=elapsed;const hold=level<=1?5*8:[2,4,5][integer(0,2)];for(let i=0;i<hold;i++)add('down_keep');const deadline=elapsed;add('up');return {timeline:result,bite,deadline,end:elapsed};
 }
 const resultClip=kind=>C.animations.find(a=>a.name===(kind==='slipped'?'tuogou':kind==='timeout'?'up':'diao'));
 const reeling=()=>Number(get().reelUntil||0)>now();
 function cast(p=location()){
  if(reeling())return fail('正在收竿，请稍候。');
  if(['waiting','bite','landed'].includes(get().phase))return fail('请先处理上一竿。');const check=gate(p);if(!check.ok)return check;
  const level=skill(s),timing=schedule(level),pool=poolAt(p),sum=Object.values(pool).reduce((a,b)=>a+b,0);let n=random()*sum,id=Number(Object.keys(pool)[0]);for(const [k,v] of Object.entries(pool)){n-=v;if(n<0){id=+k;break;}}
  const slipRoll=integer(1,100),wearRoll=random(),insightRoll=random(),insightAmountRoll=random(),started=now();
  return transact(()=>{const g=gate(p);if(!g.ok)return g;if(['waiting','bite','landed'].includes(get().phase))return fail('请先处理上一竿。');const old=get();s.bag[C.bait]--;s.lifeCraft??={};s.lifeCraft.fishing={phase:'waiting',uses:Number(old.uses)||0,lucky:Number(old.lucky)||0,casts:(Number(old.casts)||0)+1,started,location:{map:normalize(p.map),x:p.x,y:p.y},...timing,id,level,slipRoll,wearRoll,insightRoll,insightAmountRoll};return {ok:true,message:'鱼线入水，静候浮子沉下。'};});
 }
 function finish(f,kind){
  let caught=0,xp=0,insight=0,broken=false;
  if(kind==='caught'){
   const cost=Number(C.fish[f.id]?.cost)||0;const slip=f.level<=1?0:cost*100/(100+f.level);
   if(f.slipRoll<=slip)kind='slipped';else caught=f.id;
  }
  if(caught&&f.location?.map==='ly'&&f.location.x===12&&f.location.y===27&&!s.journey?.flags?.give2155_30479&&!s.journey?.claimed?.give2155_30479&&!s.bag[2155])caught=2155;
  if(caught&&!(s.bag[caught]>0)&&Object.values(s.bag).filter(n=>n>0).length>=(s.bagCapacity||200)){f.phase='landed';f.finished=now();f.reelUntil=now()+(resultClip('caught').end-resultClip('caught').start+1)*1000/C.fps;f.result={kind:'pending',item:caught,message:'包裹已满，鱼获暂留鱼篓，整理后再领取。'};return {ok:true,pending:true,message:f.result.message};}
  if(caught){s.bag[caught]=(s.bag[caught]||0)+1;let level=skill(s);if(level>0&&level<300){xp=50+(Number(o.bonusSkillLevel?.(350)??s.arts?.['文皇经'])||0)*.4+(o.hasPet?.(124)?50:0);s.craftProgress??={};const progress=s.craftProgress['垂钓']||s.craftProgress['钓鱼']||{};let total=(Number(progress.xp)||0)+xp;while(level<300){const required=.003*Math.pow(level,2.5)+50;if(total<required)break;total-=required;level++;}s.arts['垂钓']=level;s.craftProgress['垂钓']={...progress,xp:level>=300?0:total};}}
  // Original timeout/exit do not invoke the fishing response block.
  if(!['timeout','left'].includes(kind)){
   const breakWeight=Math.max(0,f.uses-10);broken=f.wearRoll*(10+breakWeight)>=10;if(broken){s.bag[C.rod]=Math.max(0,(s.bag[C.rod]||0)-1);f.uses=0;}else f.uses++;
   const luckyWeight=Math.max(0,f.lucky-50);if(f.insightRoll*(150+luckyWeight)>=150){const level=Number(s.cultivation?.level??s.level)||1,a=1000+level*10,b=level*40;insight=Math.floor(Math.min(a,b)+f.insightAmountRoll*(Math.abs(a-b)+1));if(o.addInsight)o.addInsight(s,insight);else s.yueli=(Number(s.yueli)||0)+insight;f.lucky=0;}else f.lucky++;
  }
  const name=items[caught]?.name||C.fish[caught]?.name||'';
  const message=({caught:'钓得'+name+' ×1'+(xp?'，垂钓心得 +'+xp:''),slipped:'鱼儿脱钩了。',early:'并没有鱼儿上钩',timeout:'鱼饵被鱼吃掉了',left:'已收起鱼竿。'})[kind]+(broken?' 你的鱼竿断了。':'')+(insight?' 获得阅历 '+insight+'。':'');
  const wasLanded=f.phase==='landed';f.phase='result';f.result={kind,item:caught,xp,insight,broken,message};if(!wasLanded){f.finished=now();const clip=resultClip(kind);f.reelUntil=kind==='left'?now():now()+(clip.end-clip.start+1)*1000/C.fps;}return {ok:true,finished:true,...f.result};
 }
 function tick(){const f=get();if(!['waiting','bite'].includes(f.phase))return {ok:true,phase:f.phase};const elapsed=now()-f.started;if(elapsed>=f.deadline)return transact(()=>{const current=get();return ['waiting','bite'].includes(current.phase)&&now()-current.started>=current.deadline?finish(current,'timeout'):{ok:true};});if(elapsed>=f.bite&&f.phase==='waiting')return transact(()=>{get().phase='bite';return {ok:true,phase:'bite',message:'鱼儿上钩了，快拉杆！'};});return {ok:true,phase:f.phase};}
 function claim(){return transact(()=>get().phase==='landed'?finish(get(),'caught'):fail('没有待领取的鱼获。'));}
 function pull(){const f=get();if(!['waiting','bite'].includes(f.phase))return fail('请先抛竿。');const elapsed=now()-f.started;if(elapsed>=f.deadline)return tick();if(elapsed<f.bite&&f.level<=1)return fail('鱼儿还没上钩，先别拉杆');return transact(()=>{const current=get();if(!['waiting','bite'].includes(current.phase))return fail('这一竿已经结束。');const age=now()-current.started;return finish(current,age>=current.deadline?'timeout':age>=current.bite?'caught':'early');});}
 function leave(){const result=['waiting','bite'].includes(get().phase)?transact(()=>finish(get(),'left')):{ok:true};if(result.ok){dispose();close();refresh();}return result;}
 function learn(target={}){const p=location(),spots=[{x:18,y:32},{x:24,y:16}];if(normalize(p.map)!=='nyz'||!spots.some(t=>Math.abs(p.x-t.x)+Math.abs(p.y-t.y)<=1))return fail('请向南阳渡鱼叟请教。');return transact(()=>{if(learned(s))return fail('你已经学会垂钓了。');if((s.gold||0)<300)return fail('需交纳300文。');s.gold-=300;s.arts??={};s.arts['垂钓']=1;return {ok:true,message:'习得垂钓。'};});}
 function dispose(){mounted=false;loadSerial++;if(raf&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(raf);raf=0;box=null;}
 function animation(){const f=get();if(!['waiting','bite'].includes(f.phase)){if(f.finished!=null&&reeling()){const clip=resultClip(f.result?.kind);return {name:clip.name,frame:Math.min(clip.end,clip.start+(now()-f.finished)*C.fps/1000)};}return {name:'normal',frame:45};}const elapsed=now()-f.started;const segment=f.timeline.find(a=>elapsed>=a.start&&elapsed<a.end)||f.timeline.at(-1),a=C.animations.find(a=>a.name===segment.name);return {name:segment.name,frame:a.start+(elapsed-segment.start)*C.fps/1000};}
 async function open(p=location()){
  const active=['waiting','bite','landed'].includes(get().phase);const check=active?{ok:true}:gate(p);if(!check.ok){toast(check.message);return check;}if(!overlay)return {ok:true};close();dispose();mounted=true;const serial=loadSerial;overlay.hidden=false;overlay.dataset.page='fishing';overlay.classList.add('open');overlay.innerHTML='<div class="shared-fishing-loading">正在展开鱼竿…</div>';
  try{resources=await loadAssets();if(!mounted||serial!==loadSerial)return {ok:false};mount(p);return {ok:true};}catch(e){if(serial===loadSerial){mounted=false;overlay.innerHTML='<div class="shared-fishing-loading">钓鱼画面载入失败。<button data-fish-close>返回</button></div>';overlay.querySelector('button').onclick=()=>{dispose();close();};toast('钓鱼画面载入失败，请重试。');}return fail(e.message);}
 }
 function mount(p){overlay.innerHTML=`<section class="shared-fishing" role="dialog" aria-modal="true" aria-label="钓鱼"><img class="fish-scroll" src="${base}common_login__bg_09.png" alt=""><img class="fish-heading" src="${base}common__bg_bt05.png" alt=""><h2>钓鱼</h2><p class="fish-instructions">　钓鱼需消耗鱼饵，鱼竿会随使用次数增多而变得容易折断。<br>　当浮子「沉入」水面时，说明鱼儿已经上钩，需要及时拉钩了。</p><img class="fish-divider" src="${base}common__ui_line23.png" alt=""><span class="fish-skill">◆钓鱼技艺</span><b class="fish-level" data-fish-level></b><canvas width="465" height="345" aria-label="水面与浮子"></canvas><p class="fish-status" role="status" data-fish-status></p><span class="fish-bait">鱼饵数量：</span><b class="fish-bait-count" data-fish-bait></b><button data-fish-act>开始钓鱼</button><button data-fish-leave>离 开</button></section>`;box=overlay.querySelector('section');const act=box.querySelector('[data-fish-act]');act.onclick=()=>{const r=get().phase==='landed'?claim():['waiting','bite'].includes(get().phase)?pull():cast(p);if(!r.ok)toast(r.message);else{refresh();lastStatus=r.message||r.result?.message||'';}};box.querySelector('[data-fish-leave]').onclick=leave;const ctx=box.querySelector('canvas').getContext('2d');
  function frame(){if(!mounted||!box?.isConnected)return;const fit=Math.min(1,(overlay.clientWidth-20)/890,(overlay.clientHeight-20)/400);box.style.setProperty('--fish-scale',Math.max(.2,fit));const r=tick();if(r.message)lastStatus=r.message;if(r.finished)refresh();const f=get(),active=['waiting','bite'].includes(f.phase);box.dataset.phase=f.phase;box.querySelector('[data-fish-level]').textContent=skill(s);box.querySelector('[data-fish-bait]').textContent=s.bag?.[C.bait]||0;box.querySelector('[data-fish-status]').textContent=f.result?.message||(f.phase==='bite'?'鱼儿上钩了，快拉杆！':lastStatus||'静心垂钓，等候鱼儿上钩。');act.disabled=reeling();act.setAttribute('aria-busy',String(reeling()));act.textContent=f.phase==='landed'?'领取鱼获':active?'拉 杆':f.phase==='result'?'继续钓鱼':'开始钓鱼';draw(ctx,resources,animation().frame,f);raf=requestAnimationFrame(frame);}frame();
 }
 return {actions,interactions,gate,open,cast,pull,claim,tick,leave,dispose,learn,status:get,poolAt,animation};
}
let assetPromise;
function loadAssets(){return assetPromise||(assetPromise=Promise.all(['layouts.json','manifest.json'].map(n=>fetch(base+n).then(r=>{if(!r.ok)throw Error('资源未载入');return r.json();}))).then(async([layouts,manifest])=>{const images={};await Promise.all(Object.entries(manifest).map(async([key,v])=>{const im=new Image();im.src=base+v.file;await im.decode();images[key]=im;}));const bg=new Image();bg.src=base+'pic__bg_fish2.jpg';await bg.decode();images.background=bg;return {layouts,images};}).catch(e=>{assetPromise=null;throw e;}));}
const pair=(s,f=[0,0])=>s?String(s).match(/-?\d+(?:\.\d+)?/g)?.map(Number)||f:f;
function sample(t,frame){let a=t.frames[0],b=a;for(const f of t.frames){if(+f.setFrameIndex<=frame)a=f;else{b=f;break;}b=f;}const q=a.setTween==='false'||+b.setFrameIndex<=+a.setFrameIndex?0:Math.max(0,Math.min(1,(frame-a.setFrameIndex)/(b.setFrameIndex-a.setFrameIndex))),r={...a};for(const k of Object.keys(a))if(k!=='setFrameIndex'&&Number.isFinite(+a[k])&&Number.isFinite(+b[k]))r[k]=+a[k]+(+b[k]-a[k])*q;return r;}
function draw(ctx,res,frame,state){ctx.clearRect(0,0,465,345);ctx.drawImage(res.images.background,12.5,20.4991,440,280);ctx.save();ctx.beginPath();ctx.rect(17.597,25.8917,428,270);ctx.clip();ctx.translate(449.5962,301.8936);const layout=res.layouts.fish_bamboo;
 function node(n){const p={...n.props};for(const t of layout.timelines.filter(t=>t.node===n.name&&t.frames.length)){const f=sample(t,frame);if(t.type==='PositionTimeline')p.setPosition=f.setX+','+f.setY;else if(t.type==='RotationSkewTimeline'){p.setRotationSkewX=f.setSkewX;p.setRotationSkewY=f.setSkewY;}else if(t.type==='ScaleTimeline'){p.setScaleX=f.setScaleX;p.setScaleY=f.setScaleY;}else if(t.type==='AlphaTimeline')p.setOpacity=f.setAlpha;else if(t.type==='FileDataTimeline')p.texture=(f.setTextureName||'').replace(/^"|"$/g,'');else if(t.type==='VisibleTimeline')p.setVisible=f.setValue;else Object.assign(p,f);}
  if(p.setVisible==='false'||+p.setOpacity===0)return;const [x,y]=pair(p.setPosition),[ax,ay]=pair(p.setAnchorPoint,[.5,.5]),rx=Number(p.setRotationSkewX||0)*Math.PI/180,ry=Number(p.setRotationSkewY||0)*Math.PI/180,sx=Number(p.setScaleX??1),sy=Number(p.setScaleY??1);ctx.save();ctx.translate(x,-y);ctx.transform(Math.cos(ry)*sx,Math.sin(ry)*sx,-Math.sin(rx)*sy,Math.cos(rx)*sy,0,0);ctx.globalAlpha*=Number(p.setOpacity??255)/255;let texture=p.texture;if(n.name==='fish'){const fishId=state.result?.item||(state.result?.kind==='slipped'?state.id:0);if(!fishId){ctx.restore();return;}texture='icon/'+fishId+'.png';}const im=res.images[texture];if(im){const [w,h]=p.size||[im.width,im.height];ctx.drawImage(im,-ax*w,-(1-ay)*h,w,h);}const childSize=p.size||(im?[im.width,im.height]:[0,0]);ctx.translate(-ax*childSize[0],ay*childSize[1]);for(const c of layout.nodes.filter(c=>c.parent===n.name))node(c);ctx.restore();}
 for(const n of layout.nodes.filter(n=>n.parent==='Node'))node(n);ctx.restore();const border=res.images['common/ui_line29.png'];if(border){const sx=[0,109,155,border.width],sy=[0,105,150,border.height],dx=[0,109,465-(border.width-155),465],dy=[0,105,345-(border.height-150),345];for(let y=0;y<3;y++)for(let x=0;x<3;x++)ctx.drawImage(border,sx[x],sy[y],sx[x+1]-sx[x],sy[y+1]-sy[y],dx[x],dy[y],dx[x+1]-dx[x],dy[y+1]-dy[y]);}}
const api={create,poolAt,config:C};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SharedFishing=api;
})(globalThis);
