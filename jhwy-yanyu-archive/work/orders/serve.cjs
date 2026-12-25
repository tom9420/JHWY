'use strict';
const {spawn}=require('node:child_process'),path=require('node:path'),os=require('node:os');
const quiet=process.argv.includes('--quiet');process.argv.length=2;
const url='http://127.0.0.1:42717/review';
process.chdir(path.resolve(__dirname,'../..'));
async function ready(){
 try{
  const res=await fetch(url,{signal:AbortSignal.timeout(1600)});
  return res.ok&&(await res.text()).includes('三地踏勘')
 }catch{return false}
}
async function show(){
 console.log(url);
 if(!quiet&&os.platform()==='win32')spawn('explorer.exe',[url],{windowsHide:true,stdio:'ignore'}).unref()
}
(async()=>{
 if(await ready())return show();
 require('../run-source-check.cjs');
 for(let n=0;n<100;n++){
  await new Promise(resolve=>setTimeout(resolve,500));
  if(await ready())return show()
 }
 console.error('预览未就绪，请检查项目依赖与本地端口。');process.exit(1)
})()
