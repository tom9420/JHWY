const A=require('node:assert/strict'),C=require('../demo/battle-lab/catalog.json'),D=require('../demo/battle-lab/buffs.json'),E=require('../demo/battle-lab/passive-events.js');
const all=C.books.flatMap(b=>b.moves),byId=id=>all.find(m=>m.id===id);let count=0;
const events={1:'hurtEnd',4:'hurt',5:'round',9:'parry',10:'dodge',17:'start',20:'attackParried',21:'attackDodged',23:'kill',33:'hurt',60:'hurt',109:'aura'};
for(const b of C.books)for(const m of b.moves){const s=m.source;if(s.type!==23||!s.buff)continue;
 const k=s.req2?.[1],v=s.req2?.[2],n=s.req2?.[3],owner={hp:40,maxHp:100,side:'ally',buffs:{},equipment:[],moves:b.moves.map(m=>m.id),activeCategory:'taolu'},target={hp:80,maxHp:100,side:'enemy',buffs:{}},ctx={actors:[],other:target,attacked:true,hurtcount:1,round:1,buffDefinitions:D,triggerCategory:'taolu',isparry:true,iscrit:true};ctx.actors=[owner,target];
 let trigger={id:21911,normal:true,source:{type:1,range:200}};
 if(s.req1){const r=typeof s.req1[1]==='object'?s.req1[1]:s.req1;if(r[1]===1)trigger=byId(r[2])||{id:r[2],source:{type:1,range:200}};}
 if(s.zs_beidong){const id=typeof s.zs_beidong==='object'?Object.values(s.zs_beidong)[0]:s.zs_beidong;trigger=id<100?{id:20001,source:{type:id,range:200}}:byId(id)||{id,source:{type:1,range:200}};}
 if([14,41,60,64].includes(k))trigger={...trigger,normal:false,source:{...trigger.source,type:1}};
 if(k===15||k===57)trigger={...trigger,normal:true};
 if(k===26)ctx.triggerClass=v;if(k===31)trigger=byId(v)||{id:v,source:{type:1}};
 if(k===1||k===105)owner.hp=owner.maxHp*v-1;
 if(k===33){owner.hp=v==='<'?20:90;target.hp=50;}
 if(k===57){owner.hp=80;target.hp=50;}
 if([12,45,49,75].includes(k))owner.buffs[v]=k===45||k===49?n:1;
 if(k===58)owner.equipment=[v];if(k===60){ctx.attackerNeiProp=v;if(n)owner.buffs[n]=1;}
 if(k===70)ctx.hurtcount=v;if(k===110)owner.buffs={941:1,4040:1};
 const event=events[k]||'attack';
 for(let layer=1;layer<=10;layer++){owner.layer=layer;const selected=E.select([m],event,owner,trigger,ctx);A.equal(selected.length,layer>=m.layer?1:0,`${b.name}/${m.name}(${m.id}) at ${layer}, ${event}`);count++;}
}
console.log('PASS every buff-bearing passive at all ten levels:',count);
