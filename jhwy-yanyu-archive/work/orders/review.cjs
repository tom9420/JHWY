const fs=require('fs');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});try{
 const p=await b.newPage({viewport:{width:1200,height:150}});
 for(const k of process.argv.slice(2)){
 const images=fs.readdirSync(__dirname).filter(n=>new RegExp('^'+k+'.*jpg$').test(n));
 await p.setContent('<style>body{margin:0;background:#1a201d;display:grid;grid-template-columns:repeat(3,400px);color:#ffeaab;font-size:12px}img{width:398px;display:block}figure{margin:0}</style>'+images.map(n=>'<figure>'+n+'<img src="data:image/jpeg;base64,'+fs.readFileSync(__dirname+'/'+n).toString('base64')+'"></figure>').join(''));
 await p.screenshot({path:__dirname+'/sheet-'+k+'.jpg',fullPage:true,quality:92})
 }
 }finally{await b.close()}
})()
