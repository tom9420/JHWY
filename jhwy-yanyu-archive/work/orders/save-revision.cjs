const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'../..'),dest=path.resolve(__dirname,'revisions');
const git=(...args)=>execFileSync('git',['-c','core.autocrlf=false','-c','user.name=Codex','-c','user.email=codex@localhost',...args],{cwd:dest,encoding:'utf8'});
function save(msg,list){
 for(const f of list){
  const rel=f.startsWith('/')?f.slice(1):'work/orders/'+f;
  const full=path.join(dest,rel);
  fs.mkdirSync(path.dirname(full),{recursive:true});
  fs.copyFileSync(path.join(root,rel),full)
 }
 git('add','--all');if(!git('status','--porcelain'))return;
 git('commit','--quiet','-m',msg);console.log(git('log','-1','--oneline').trim())
}
const art=names=>names.split(' ').map(n=>'art/'+n+'.png');
const shots=(k,names)=>names.split(' ').map(n=>k+'-'+n+'.jpg');
if(process.argv[2]==='maps'){
 save('地图共用画笔、通行校验与本地渲染工具',['brush.cjs','town.cjs','original.json','points.json','render.cjs','pack.cjs',...art('map_wall01 map_flower')]);
 save('明月山 · 花径与双层宫苑，保留七名人物、采集和姑苏出口',['lingyue.cjs',...art('map_lingyue1 map_lingyue2 map_lingyue3 moon incense'),...shots('before','web full gate court'),...shots('lingyue','web full gate court lotus terrace spring orchard')]);
 save('幽州 · 四门边城、六扇门衙院、南校场与幽州台',['yz.cjs',...art('map_yz1 map_yz2 map_yz3 map_yz4 map_yz5 towers flags'),...shots('yz','web full north hall street tower field ridge')]);
 save('泉州 · 独立主城、巨鲸帮、海港、天湖和永宁寨',['qz.cjs',...art('map_sea map_qz_01 map_qz_02 map_qz_03 map_qz_04 map_qz_05 map_qz_06 map_qz_07 sails temples wharf pagoda'),...shots('qz','web full harbor fleet guild temple falls fort')]);
}
if(process.argv[2]==='client'){
 save('门派与势力事务、武学、战斗、兑换、室内及本地试玩入口',['/work/mountain-host.cjs','/work/run-source-check.cjs','services.cjs','orders.cjs','orders.css','hooks.cjs','rooms.cjs','install.cjs','serve.cjs','Play.cmd','review.html','lingyue.html','yz.html','qz.html']);
}
if(process.argv[2]==='tests'){
 save('三地走查、界面回归及规则测试',['rules.test.cjs','review.test.cjs','session.cjs','survey.cjs','flow.cjs','amenities.cjs','edge.cjs','suite.cjs']);
}
if(process.argv[2]==='notes'){
 save('三地验收路线、实测证据和设计差异',['/地图记录/明月山-lingyue.md','/地图记录/幽州-yz.md','/地图记录/泉州-qz.md','验收说明.md','final-rules.log','final-flow.log','checkpoints.log','three.log','flow-three-all.json',...['lingyue','yz','qz'].flatMap(k=>shots('three-'+k,'done shop log')),'flow-all.json','lingyue-fight-9.jpg','yz-fight-2.jpg','yz-fight-7.jpg','qz-fight-4.jpg',...['lingyue','yz','qz'].flatMap(k=>shots(k,'start choice done shop log'))]);
}

