(function(root){const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const skillAttack={fist:56,sword:64,blade:70,staff:60};
function damage(a,d,{skill=false,weapon='sword',parry=0,roll=100,rate=1,innerDamage=0}={}){
 const attack=Math.max(0,a.atk+(skill?skillAttack[weapon]+3*a.str:0));
 const absorb=parry>0?(a.str+d.con===0?.375:Math.max(.15,.75*d.con/(a.str+d.con))):0;
 const effective=attack*(1-absorb),defence=Math.max(0,d.def)*(1-clamp(a.penetration||0,0,1));
 const reduction=clamp(d.reduction||0,0,.5);
 let value=effective===0?0:effective*effective/(effective+defence)*(roll/100)*(1-reduction)*rate;
 if(parry<0)value*=1+(a.parryDamage||0);
 if(reduction<.7&&d.gangqi>0)value=Math.max(value-d.gangqi,value/(1-reduction)*.3);
 value+=Math.max(0,innerDamage)*(1-clamp(d.innerReduction||0,0,1));return Math.floor(Math.max(1,value));
}
function resolve(a,d,options={},random=Math.random){
 const hit=clamp((1.05+.0025*a.level)*(a.hit%100000)/((a.hit%100000)+d.dodge/(6-.04*d.level)),0,1);
 let outcome='hit',parry=0;
 if(random()>hit){if(random()>=clamp(a.hit/1000000+(a.breakDodge||0),0,1))return {damage:0,outcome:'dodge',parry:0};outcome='break-dodge';}
 const chance=clamp(d.parry*(.5+.0035*d.level)/(d.parry+(a.speed%100000)/(.8-.0044*a.level)),0,1);
 if(random()<chance){parry=random()<clamp(a.speed/1000000+(a.breakParry||0),0,1)?-1:1;outcome=parry>0?'parry':'break-parry';}
 return {damage:damage(a,d,{...options,parry,roll:98+Math.floor(random()*5)}),outcome,parry};
}
root.BattleLabDamage={damage,resolve};})(globalThis);