const {spawnSync}=require('node:child_process');
for(const f of ['review.test','edge','amenities']){
 console.log('检查',f);
 const child=spawnSync(process.execPath,[__dirname+'/'+f+'.cjs'],{stdio:'inherit',windowsHide:true});
 if(child.status!==0)process.exitCode=1
}
