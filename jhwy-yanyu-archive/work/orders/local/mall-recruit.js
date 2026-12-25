(function(){
const rows=Object.values(MallPeople),byName=Object.fromEntries(rows.map(r=>[r.name,r]));
const ready=Promise.all([window.localImport('./wangyou-formation.js'),window.localImport('./jianghu-npc.js')]).then(()=>{
 for(const n of rows){
  const f=n.features;
  WangyouFormation.companions[n.name]??={sex:n.sex,clothes:f.cloth,look:[f.hairParts[0]||1,n.sex?f.hairBeforeRegion:f.hairBefore,f.brow,f.beardUp,1,f.face,f.eye,f.nose,f.mouth,f.tezheng],create:()=>JianghuNPC.create(n.name,{...n,stationary:true,weapon:null})};
 }
});
function recruit(s,id){
 const n=MallPeople[id],r=n?.raw;
 if(!n||!(s.bag[id]>0)||s.companions?.[n.name]||s.partner===n.name)return {ok:false,message:'凭证已使用或伙伴已入队'};
 const p={name:n.name,roleId:r.id,equipment:{},weapon:n.weapon,training:0,skillLevel:0};
 const c=WangyouCharacter.ensure(p);
 c.growGangqi=r.gangq_grow;c.growNeijin=r.neij_grow;c.role=r.id;c.sex=r.sex;c.level=r.lv||1;c.base=[r.str,r.dex,r.con,r.int];c.bornTalentId=r.talent;
 c.martialPotential=[r.xw_fist,r.xw_sword,r.xw_blade,r.xw_stick,r.xw_qg,r.xw_ng];
 if(r.zz)c.aptitude=[1,2,3,4].map(i=>r.zz[i]??200);
 c.growthCoefficients={GrowHp:r.hp_grow,GrowAttack:r.atk_grow,GrowDefence:r.def_grow,GrowHit:r.hit_grow,GrowParry:r.parry_grow,GrowSpeed:r.speed_grow,GrowDodge:r.dodge_grow,StrAtk:r.str_atk,ConHp:r.con_hp,ConRen:r.con_renxing,DexSpeed:r.dex_speed,DexDodge:r.dex_dodge,IntMpFirst:r.int_mpf};
 c.permanent={hp:r.hp,atk:r.atk,def:r.def,hit:r.hit,speed:r.speed,dodge:r.dodge,parry:r.parry};
 c.kungfu={};
 for(const [type,book] of Object.entries({taolu:r.tl,nei:r.ng,qing:r.qg})){
  const ID=book?.[1],Chong=Math.min(10,Math.max(1,Math.floor(book?.[2]/4)||1));
  c.kungfu[type]=ID?[{ID,Chong,Level:Math.min(3,Math.ceil(Chong/4)),MaxChong:10,Active:true,Zhaos:[]}]:[];
 }
 WangyouKungfu.ensure(p);
 p.skillLevel=c.kungfu.taolu[0]?.Chong||0;
 (s.companions??={})[n.name]=p;
 s.formationRoster=[...new Set([s.partner,...s.formationRoster||[],n.name].filter(Boolean))];
 if(!--s.bag[id])delete s.bag[id];
 return {ok:true,message:n.name+'已加入队伍，可在布阵中上阵'};
}
function install(api,s){
 const portrait=api.partnerPortrait,talent=api.partnerTalent,bio=api.partnerBiography;
 api.partners??=s=>[...new Set([s.partner,...s.formationRoster||[]].filter(Boolean))];
 api.partnerPortrait=(name,cls)=>portrait?.(name,cls)||(byName[name]&&s.companions?.[name]?.roleId?'<img class="'+cls+'" alt="'+name+'" src="'+byName[name].icon+'">':null);
 api.partnerTalent=name=>{
  const t=talent?.(name)||byName[name]?.talent;
  return t&&{...t,desc:t.desc.replace(/\{(effect\d+)\}/g,(_,k)=>t[k]?.[2]&&typeof t[k][2]==='string'?'基于属性的':t[k]?.[1]??'')};
 };
 api.partnerBiography=name=>bio?.(name)||byName[name]?.raw.story;
}
window.MallRecruit={install,recruit,byName,ready};
})();
