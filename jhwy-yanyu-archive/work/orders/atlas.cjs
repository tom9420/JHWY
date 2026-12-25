const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{const p=await b.newPage({viewport:{width:1100,height:800}});
let files=fs.readdirSync(__dirname+'/art').filter(n=>/yz|qz|lingyue[345]|sea|flower/.test(n));
await p.setContent('<style>body{margin:0;background:#798f88;display:grid;grid-template-columns:repeat(5,220px)}figure{margin:0}img{width:218px;display:block}</style>'+files.map(n=>'<figure>'+n+'<img src="data:image/png;base64,'+fs.readFileSync(__dirname+'/art/'+n).toString('base64')+'"></figure>').join(''));await p.screenshot({path:__dirname+'/sheets.jpg',fullPage:true,quality:94})
}finally{await b.close()}})()
