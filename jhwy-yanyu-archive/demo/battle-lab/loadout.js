/* Pinned RoleData 201/202/318, EquipData 42/87, BattleRole 175/234/305.
 * Only battle-local selections; no map, inventory or save reads. */
(function(root){'use strict';
const weaponType={fist:1,blade:2,sword:3,staff:4};
function entries(data,selection,weapon){
 const result=[],seen=new Set(),groups=new Set();
 for(const raw of (selection.secrets||[]).slice(0,4)){
  const s=data.secrets[raw.id];if(!s||seen.has(s.id))continue;
  if(s.charlimit&&Number(selection.roleId??101)!==s.charlimit)continue;
  if(s.only&&groups.has(s.only))continue;seen.add(s.id);if(s.only)groups.add(s.only);
  if(s.sk_wugong&&s.sk_wugong!==weaponType[weapon])continue;
  const level=Math.min(300,Math.max(0,Math.floor(Number(raw.level)||0)));
  for(let i=1;i<=3;i++){
   const row=s.mp_sk!=null&&s.mp_sk!==Number(selection.school)&&s['pan_effect_sk'+i]?s['pan_effect_sk'+i]:s['effect_sk'+i];
   if(!row||typeof row!=='object')continue;const steps=Math.floor(level/row[2]);
   if(steps>0)result.push({id:s.id,level,name:s.name_sk,key:row[1],value:steps*row[3],extra:row[4],steps,args:row});
  }
 }return result;
}
function equipment(data,selection,actor){const slots=new Set();return (selection.equipment||[]).map(e=>({...e,cfg:data.equipment[e.id]})).filter(e=>{if(!e.cfg||e.cfg.type<5&&e.cfg.type!==weaponType[actor.weapon])return false;const slot=e.cfg.type<5?0:e.cfg.type;if(slots.has(slot))return false;slots.add(slot);return true;});}
function affix(e,key,actor){let n=0;for(const list of ['EnMans','EnExts','EnSpecials'])for(const p of e[list]||[])if(p.Key===key)n+=Number(p.Value)||0;
 if(!e.LimitZS||actor.moves?.includes(e.LimitZS))for(const p of e.EnStroys||[])if(p.Buff===key)n+=Number(p.Type)||0;return n;
}
function sum(a,key){return (a.loadoutEffects||[]).filter(e=>e.key===key).reduce((n,e)=>n+e.value,0);}
function gear(a,key){return (a.loadoutEquipment||[]).reduce((n,e)=>n+affix(e,key,a),0);}
function total(a,key){return sum(a,key)+gear(a,key);}
function buffCounts(a,defs={}){let shown=0,beneficial=0;for(const [id,count]of Object.entries(a.buffs||{})){const b=defs[id];if(!b||count<=0)continue;if(![300,400].includes(b.class))shown++;if(b.debuff!==1)beneficial++;}return {shown,beneficial};}
// AI 181 adds lianji to an existing candidate; AI 180 adds zhuiji to an ally assist.
// Neither bonus creates a move absent from the original book.
function chanceBonus(a,kind){return total(a,kind==='assist'?'zj_add':'lj_add');}
function resistance(a,b){return total(a,'kang_'+b.class);}
function splash(a,source,index){return index>0&&source.dmg_transfer?.[1]===1?Math.min(1.5,source.dmg_transfer[2]+total(a,'atk_extend')):1;}
function reflect(a,damage,defs,source={}){if(source.no_dmg_ref!=null)return 0;const count=Object.keys(a.buffs||{}).filter(id=>[1,2,3,4,5,8,9].includes(defs[id]?.class)).length;const rate=Math.min(100,Math.max(0,total(a,'dmg_ref')+sum(a,'debuff_dmgref')*count));return Math.ceil(Math.max(0,damage)*rate);}
function doubleAttack(a,move,rng=Math.random){return a.hp>0&&a.weapon==='fist'&&!!move.normal&&!move.doubleHit&&rng()<total(a,'double_hit');}
// AI 179: normal attacks and the three listed transformed-normal moves only.
function dispel(a,target,move,defs,rng=Math.random,add=()=>{}){if(!move.normal&&![21857,21858,21859].includes(move.id))return [];const removed=[];for(const e of a.loadoutEffects||[]){if(!/^jinghua_\d+$/.test(e.key)||rng()>=e.value)continue;for(const id of Object.keys(target.buffs||{})){const b=defs[id];if(!b||b.class!==+e.key.slice(8)||e.extra>0&&b.buff_atk>e.extra)continue;for(const key of ['buffs','shields','buffRemaining','buffExpiry','buffScales'])if(target[key])delete target[key][id];removed.push(+id);if(b.jinghua_next)add(b.jinghua_next);}}return removed;}
function rollCombo(a,id,probability,rng=Math.random){const base=Math.min(1,Math.max(0,probability+chanceBonus(a,'combo')));if(base>=1)return true;a.comboCredit||={};const chance=Math.round((base+(a.comboCredit[id]||0))*10000)/10000,hit=rng()<chance;a.comboCredit[id]=chance-(hit?1:0);return hit;}
function attackBonus(a,{counter=false,range=200,targets=1}={}){let n=counter?total(a,'fjatk_add'):0;if([201,203,204,205,207,216,219].includes(range))n+=targets===1?total(a,'aoefocus'):total(a,'aoeatk')*(targets-1);return n;}
function recovery(a,{baseHpBack=a.baseHpBack||0,baseQiBack=a.baseQiBack??2}={}){let hp=baseHpBack;for(const e of a.loadoutEffects||[])if(e.key==='hp_back')hp+=e.args[3]>1?e.value:baseHpBack*e.value;hp+=gear(a,'hp_back');return {hp:Math.max(0,Math.floor(hp)),qi:Math.max(0,Math.floor(baseQiBack+total(a,'mp_back')+.0001))};}
function bind(data,selection,actor){actor.loadoutEffects=entries(data,selection,actor.weapon);actor.loadoutEquipment=equipment(data,selection,actor);actor.equipment=actor.loadoutEquipment.map(e=>e.id);actor.equipmentCritCount={};actor.lifeCritCredit=0;actor.secretHealRound=-1;actor.comboCredit={};actor.hurtCount=0;
 actor.critProbabilityMore=sum(actor,'xx_prob');actor.critDamageMore=sum(actor,'xx')+sum(actor,'xx_crit');actor.antiCritDamage=sum(actor,'anti_xx_up');
 for(const e of actor.loadoutEquipment){actor.critProbabilityMore+=affix(e,'xx_prob',actor);actor.critDamageMore+=affix(e,'xx_crit',actor);}
 for(const key of ['str','dex','con','int'])actor[key]+=sum(actor,key);
 const old=actor.maxHp+Math.floor((actor.innerHp||0)*(1+sum(actor,'nei_prop_'+actor.neiProp)));actor.maxHp=Math.floor((old+actor.loadoutEquipment.reduce((n,e)=>n+(e.cfg.hp||0)+affix(e,'hp',actor)+affix(e,'hp_add',actor),0))*(1+sum(actor,'hp')));actor.hp=actor.maxHp;actor.secretRoundEvents=new Set();
 actor.baseHpBack=Math.max(0,Number(selection.baseHpBack)||0);actor.baseQiBack=Math.max(0,Number(selection.baseQiBack??2)||0);actor.qi=Math.min(200,Math.max(0,Math.floor(Number(selection.initialQi??actor.qi??200)+total(actor,'mp_f'))));
 actor.leastHpChance=total(actor,'hit_leasthp');
}
function stats(actor,base,shield,defs={}){const out={...base};
 for(const e of actor.loadoutEquipment||[]){for(const key of ['atk','hit','def','speed','parry','dodge'])out[key]=(out[key]||0)+(e.cfg[key]||0)+affix(e,key,actor)+affix(e,key+'_add',actor);for(const [key,field]of [['po_dodge','breakDodge'],['po_parry','breakParry'],['def_ign','penetration'],['dmg_off','reduction'],['renxing','tenacity'],['gangqi','gangqi']])out[field]=(out[field]||0)+affix(e,key,actor);}
 const weaponAttack=(actor.loadoutEquipment||[]).filter(e=>e.cfg.type<5).reduce((n,e)=>n+(Number(e.cfg.atk)||0)+affix(e,'atk',actor)+affix(e,'atk_add',actor),0);out.atk+=Math.floor(weaponAttack*(sum(actor,'weapon')+sum(actor,'weapon_'+{fist:'unarmed',sword:'sword',blade:'blade',staff:'stick'}[actor.weapon])));
 for(const key of ['atk','def','hit','speed','parry','dodge'])out[key]=(out[key]||0)+(actor[key]||0)*sum(actor,key);
 if(shield>0)out.atk+=actor.atk*sum(actor,'atkwithdun');
 out.breakDodge=(out.breakDodge||0)+sum(actor,'po_dodge');out.breakParry=(out.breakParry||0)+sum(actor,'po_parry');out.penetration=(out.penetration||0)+sum(actor,'def_ign');out.reduction=(out.reduction||0)+sum(actor,'dmg_off');
 out.tenacity=(out.tenacity||0)*(1+sum(actor,'renxing'));out.gangqi=((out.gangqi||0)+sum(actor,'gangqi'))*(1+sum(actor,'gangqiper'));
 if(Object.keys(actor.buffs||{}).some(id=>[1,2,3].some(i=>['yun','crazy','wang','kongzhi'].includes(defs[id]?.['buff_type_'+i]))))out.gangqi+=(base.gangqi||0)*sum(actor,'gangqiper_yun');
 const counts=buffCounts(actor,defs);for(const e of actor.loadoutEffects||[]){if(e.key==='atkfullhp'&&actor.hp>=actor.maxHp||e.key==='atklessbf'&&counts.shown<=(e.extra||0))out.atk+=actor.atk*e.value;if(e.key==='dmgmorebf'&&counts.shown>=(e.extra||0))out.reduction=(out.reduction||0)+e.value;if(e.key==='dmgoffacbf')out.reduction=(out.reduction||0)+Math.min(e.extra??Infinity,e.value*counts.beneficial);}
 out.reduction=(out.reduction||0)+(actor.hurtCount||0)*total(actor,'dmg_off_count');
 out.tenacity*=1+100*Math.max(0,1-actor.hp/actor.maxHp)*sum(actor,'losthp_ren');
 out.cure=(out.cure||0)+total(actor,'cure');out.innerReduction=(out.innerReduction||0)+Math.min(1,(actor.hurtCount||0)*sum(actor,'njdmgoffcount'));
 for(const e of actor.loadoutEffects||[])if(e.key==='spd2gangqi')out.gangqi=(out.gangqi||0)+Math.min(e.args[5],Math.floor(actor.speed/e.extra)*e.value);
 return out;
}
function critical(actor,target,normal,rng=Math.random){let rate=0;const ids=[];
 for(const e of actor.loadoutEffects||[]){if(e.key==='pugongcrit'&&normal){const chance=e.value+(actor.lifeCritCredit||0),success=rng()<chance;actor.lifeCritCredit=chance-(success?1:0);if(success){rate+=e.extra-1;ids.push(e.id);}}
  if(e.key==='hpmyless_xx'){const delta=Math.floor(target.hp/target.maxHp*100)-Math.floor(actor.hp/actor.maxHp*100);if(delta>0)rate+=Math.floor(delta/e.extra)*e.value;}
 }return {rate,ids};
}
function opening(actor,add,actors=[actor]){for(const e of actor.loadoutEffects||[])if(e.key==='buff'||e.key==='allbuff')for(const recipient of e.key==='allbuff'?actors.filter(a=>a.side===actor.side&&a.hp>0):[actor])add(recipient,e.args[3]);}
function beginRound(actor,round,add){actor.secretRoundEvents||=new Set();for(const e of actor.loadoutEffects||[]){if(e.key!=='buff_round'||e.args[4]>0&&round!==e.args[4]||actor.secretRoundEvents.has(e.id+':'+round))continue;actor.secretRoundEvents.add(e.id+':'+round);const count=e.args[5]==='losthp'?e.steps*Math.floor(Math.max(0,1-actor.hp/actor.maxHp)/e.args[6]):e.steps;for(let i=0;i<count;i++)add(actor,e.args[3]);}}
function equipCritical(actor,critical,move,defs,add,rng=Math.random){if(move.normal||!critical.triggered)return;
 // getIsCrit returns the last successful source id; not every rolled source.
 const critId=critical.ids.at(-1);if(!critId)return;
 for(const e of actor.loadoutEquipment||[]){const row=e.cfg.crit_add;if(!row||row[2]!==1||row[5]&&row[5]!==critId||row[7]!=null&&(actor.equipmentCritCount[e.id]||0)>=row[7]||defs[row[1]]?.buff_dx!==1)continue;
  if(rng()<row[3]){actor.equipmentCritCount[e.id]=(actor.equipmentCritCount[e.id]||0)+1;add(actor,row[1]);}
 }
}
function afterAttack(actor,target,outcome,critical,add,rng=Math.random,context={}){
 const prefix={fist:'unarmed',blade:'blade',sword:'sword',staff:'stick'}[actor.weapon],defs=context.defs||{};
 for(const e of [...(actor.loadoutEffects||[])].sort((a,b)=>Number(b.key.includes('_f_'))-Number(a.key.includes('_f_')))){const m=e.key.match(/^(unarmed|sword|blade|stick|attack|normatk)_addbuff_(?:f_)?(\d+)$/);if(!m||![prefix,'attack','normatk'].includes(m[1])||m[1]==='normatk'&&!context.normal)continue;const cfg=defs[m[2]];if(!cfg)continue;const recipient=cfg.buff_dx===1?actor:target;if(recipient===actor&&context.firstTarget===false||recipient===target&&outcome==='dodge')continue;if(rng()<e.value)add(recipient,+m[2]);}
 for(const e of actor.loadoutEffects||[])if(e.key==='xx_buff'&&critical.triggered&&outcome!=='dodge'&&rng()<e.value)add(target,e.extra);
 // Chemical-blood healing belongs to the attacker whose attack was blocked.
 if(['dodge','parry'].includes(outcome))for(const e of actor.loadoutEffects||[]){const m=e.key.match(/^missparry_addbuff_(\d+)$/);if(m&&rng()<e.value)add(actor,+m[1]);}
}
function heal(actor,value,cure=actor.cureReceived||0){if(actor.hp<=0||actor.noHeal||actor.lockHp)return 0;const n=Math.max(0,Math.min(actor.maxHp-actor.hp,Math.floor(value*Math.max(0,1+cure))));actor.hp+=n;return n;}
function afterDefence(actor,outcome,round,cure=actor.cureReceived||0){if(actor.hp<=0||actor.secretHealRound===round||!['dodge','parry'].includes(outcome))return 0;const ratio=sum(actor,'missparryhp1');if(!ratio)return 0;actor.secretHealRound=round;return heal(actor,Math.floor(actor.maxHp*ratio),cure);}
// AI 206 uses the damage remaining after shields, before overkill clipping.
function drain(actor,damage,cure=actor.cureReceived||0){return heal(actor,Math.ceil(Math.max(0,damage)*Math.max(0,total(actor,'blood'))),cure);}
const api={entries,equipment,affix,sum,gear,total,buffCounts,chanceBonus,resistance,splash,reflect,doubleAttack,dispel,rollCombo,attackBonus,recovery,bind,stats,critical,opening,beginRound,equipCritical,afterAttack,afterDefence,heal,drain};if(typeof module!=='undefined')module.exports=api;else root.BattleLabLoadout=api;
})(globalThis);
