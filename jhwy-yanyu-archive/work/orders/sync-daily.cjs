'use strict';
// 只替换门派脚本与明月山元数据，保留已有离线资源和独立进度。
const fs=require('fs');process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8');
const file='local/jianghu.js',js=read(file);
const start=js.indexOf('const orders=(function orders('),end=js.indexOf(' const wildData=',start);
if(start<0||end<0||end-start>60000)throw Error('离线脚本边界变化');
const hooks=read('hooks.cjs'),client=hooks.slice(hooks.indexOf('function client(){')+18,hooks.lastIndexOf('}'));
const code='const orders=('+require('./orders.cjs').toString()+')();\n'+client.replace('/*STYLE*/',()=>read('orders.css').trim().replaceAll('\n',' '))+'\n';
const result=require('./moon-view.cjs')(js.slice(0,start)+code+js.slice(end));
new (require('vm').Script)(result);
fs.writeFileSync(file,result);
global.window={};require('./local/cache.js');
const cache=window.localCache,meta='assets/jianghu/maps.json',map='assets/jianghu/lingyue/map.json';
const maps=JSON.parse(Buffer.from(cache[meta][1],'base64')),v=maps.maps.lingyue;
if(fs.existsSync('staff.cjs')){
 const m=JSON.parse(Buffer.from(cache[map][1],'base64'));
 require('./staff.cjs')(v,m);
 for(const [k,x] of [[meta,maps],[map,m]])cache[k][1]=Buffer.from(JSON.stringify(x)).toString('base64');
 const old=read('local/cache.js'),a=old.indexOf('{'),b=old.lastIndexOf('}');
 fs.writeFileSync('local/cache.js',old.slice(0,a)+JSON.stringify(cache)+old.slice(b+1))
}
