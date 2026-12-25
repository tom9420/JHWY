/* Target geometry from client 1.125.73676, JHAI getRangeRolesBase (proto 261).
 * The small, bounded interpreter runs data instructions only. Unsupported client
 * dependencies throw; they must never silently turn a single-target skill into AOE.
 */
(function(root){'use strict';
const truth=v=>v!==false&&v!=null;
const get=(o,k)=>Array.isArray(o)&&Number.isInteger(+k)?o[+k-1]:o?.[k];
const put=(o,k,v)=>{if(Array.isArray(o)&&Number.isInteger(+k))o[+k-1]=v;else o[k]=v;};
function execute(program,registers,globals,upvalues={}){
 const r=registers;let pc=program.entry,steps=0,top=0;
 while(pc<program.exit){
  if(++steps>100000)throw Error('原始选敌指令超出执行上限');
  const at=pc,[op,a,b,c,v]=program.code[pc++],d=b*256+c;
  const test=x=>{if(!x)pc++;};
  switch(op){
   case 'MOV':r[a]=r[d];break;
   case 'KSHORT':case 'KNUM':r[a]=v;break;
   case 'KPRI':r[a]=[null,false,true][d];break;
   case 'KSTR':r[a]=v;break;
   case 'KNIL':for(let i=a;i<=d;i++)r[i]=null;break;
   case 'TNEW':r[a]=[];break;
   case 'FNEW':if(at!==1353)throw Error('未接入原始选敌闭包 '+at);r[a]=(x,y)=>x.getStand()<y.getStand();break;
   case 'TGETS':r[a]=get(r[b],v);break;
   case 'TGETB':r[a]=get(r[b],c);break;
   case 'TGETV':r[a]=get(r[b],r[c]);break;
   case 'TSETB':put(r[b],c,r[a]);break;
   case 'TSETV':put(r[b],r[c],r[a]);break;
   case 'GGET':r[a]=globals[v];if(r[a]===undefined)throw Error('未接入原始全局 '+v);break;
   case 'UGET':r[a]=upvalues[d];if(r[a]===undefined)throw Error('未接入原始依赖 '+d);break;
   case 'LEN':r[a]=r[d].length;break;
   case 'NOT':r[a]=!truth(r[d]);break;
   case 'ADDVN':r[a]=r[b]+v;break;case 'SUBVN':r[a]=r[b]-v;break;
   case 'MULVN':r[a]=r[b]*v;break;case 'DIVVN':r[a]=r[b]/v;break;
   case 'ADDVV':r[a]=r[b]+r[c];break;case 'SUBVV':r[a]=r[b]-r[c];break;case 'DIVVV':r[a]=r[b]/r[c];break;
   case 'ISEQN':test(r[a]===v);break;case 'ISNEN':test(r[a]!==v);break;
   case 'ISEQV':test(r[a]===r[d]);break;case 'ISNEV':test(r[a]!==r[d]);break;
   case 'ISEQP':test(r[a]==[null,false,true][d]);break;case 'ISNEP':test(r[a]!=[null,false,true][d]);break;
   case 'ISNES':test(r[a]!==v);break;case 'ISEQS':test(r[a]===v);break;
   case 'ISGE':test(r[a]>=r[d]);break;case 'ISGT':test(r[a]>r[d]);break;
   case 'ISLE':test(r[a]<=r[d]);break;case 'ISLT':test(r[a]<r[d]);break;
   case 'IST':test(truth(r[d]));break;case 'ISF':test(!truth(r[d]));break;
   case 'ISTC':if(truth(r[d]))r[a]=r[d];else pc++;break;
   case 'JMP':case 'UCLO':pc=v;break;
   case 'CALL':case 'CALLM':{
    const fn=r[a];if(typeof fn!=='function')throw Error(`未接入原始选敌调用 @${at}`);
    const args=r.slice(a+2,op==='CALLM'?top:a+1+c),out=fn(...args),values=out?.multi??[out];
    const count=b?b-1:values.length;for(let i=0;i<count;i++)r[a+i]=values[i];top=a+count;break;
   }
   case 'ITERC':{
    const out=r[a-3](r[a-2],r[a-1]);r[a]=out?.multi?.[0];r[a+1]=out?.multi?.[1];break;
   }
   case 'ITERL':if(r[a]!=null){r[a-1]=r[a];pc=v;}break;
   case 'FORI':r[a+3]=r[a];if(r[a+2]>=0?r[a]>r[a+1]:r[a]<r[a+1])pc=v;break;
   case 'FORL':r[a]+=r[a+2];r[a+3]=r[a];if(r[a+2]>=0?r[a]<=r[a+1]:r[a]>=r[a+1])pc=v;break;
   default:throw Error(`尚未接入选敌指令 ${op} @${at}`);
  }
 }
 return r[9];
}
function model(actor){
 return {actor,getLeft:()=>actor.side==='ally',getStand:()=>actor.stand,getLookStand:()=>actor.stand,
 getFocusStand:()=>actor.focusStand||0,getIsDie:()=>actor.hp<=0,getBattleHp:()=>actor.hp,getBattleHpMax:()=>actor.maxHp,
 getBattleMp:()=>actor.qi,getBattleID:()=>actor.id,getLockHp:()=>false,limitCure:()=>!!actor.noHeal,
 limitCureBit:()=>!!actor.noHeal,getSex:()=>actor.sex,getYin:()=>!!actor.hidden,
 getBaseCon:()=>actor.con,getBaseDex:()=>actor.dex,getBattleAttack:()=>actor.atk,
 getCommonBuff:(_,id)=>actor.buffs?.[id]?{getChong:()=>actor.buffs[id]}:null,
 getBuffChong:(_,id)=>actor.buffs?.[id]||0,getIsLeader:()=>!!actor.leader};
}
function targets(program,move,caster,actors,preferred,rng=Math.random){
 const all=actors.filter(a=>!a.removed&&!a.hidden).map(model),self=all.find(m=>m.actor===caster);
 if(!self)throw Error('施法者不在战场');
 const side=preferred?preferred.side==='ally':caster.side!=='ally',stand=preferred?.stand??4;
 const randomFrom=(left,exclude)=>{const a=all.filter(m=>m.getLeft()===left&&!m.getIsDie()&&m.getStand()!==exclude);return a.length?a[Math.floor(rng()*a.length)]:null;};
 const manager={getRandomAtted:(_,left,exclude)=>randomFrom(left,exclude),getRandomAttedLimitCure:(_,left,exclude)=>randomFrom(left,exclude),
 getRandomAttedWithBuff:(_,left,exclude,id)=>{const a=all.filter(m=>m.getLeft()===left&&!m.getIsDie()&&m.getStand()!==exclude&&m.getCommonBuff(null,id));return a.length?a[Math.floor(rng()*a.length)]:null;},
 getFrontAtted:(_,left,s)=>all.find(m=>m.getLeft()===left&&!m.getIsDie()&&m.getStand()===s)||randomFrom(left),
 limitCureBitWhiteNames:()=>false,getLeaderModel:(_,left)=>all.find(m=>m.getLeft()===left&&m.getIsLeader())};
 const globals={ipairs:a=>({multi:[(arr,i)=>i<arr.length?{multi:[i+1,arr[i]]}:{multi:[]},a,0]}),
 table:{insert:(a,v)=>{if(v!=null)a.push(v);},remove:(a,i)=>a.splice(i-1,1)[0],sort:(a,less)=>a.sort((x,y)=>less(x,y)?-1:less(y,x)?1:0)},
 math:{floor:Math.floor,abs:Math.abs,fmod:(a,b)=>a%b,random:n=>n>0?1+Math.floor(rng()*n):null},tonumber:Number};
 let leastStand=0;const chance=(caster.leastHpChance||0)+(move.source?.hit_leasthp||0);
 if(chance>0&&!caster.focusStand&&side!==(caster.side==='ally')&&rng()<chance){const candidate=all.filter(m=>m.getLeft()===side&&!m.getIsDie()&&!m.actor.noChoose).reduce((a,b)=>!a||b.getBattleHp()<a.getBattleHp()?b:a,null);leastStand=candidate?.getStand()||0;}
 const r=[];Object.assign(r,{0:manager,1:self,2:side,3:stand,4:move.source?.range??100,5:false,6:move.id,7:manager.getFrontAtted(null,side,stand),8:all,9:[],11:leastStand});
 const result=execute(program,r,globals).map(m=>m.actor);
 // Client places the focused target first after collecting the range.
 return result.sort((a,b)=>(b===preferred)-(a===preferred));
}
const api={targets,execute};if(typeof module!=='undefined')module.exports=api;else root.BattleLabTargeting=api;
})(typeof window!=='undefined'?window:globalThis);
