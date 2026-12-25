const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
// 每个矩形限定在已有图集内。保持原图像素，把不等宽部件对齐到脚点。
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
 const p=await b.newPage();
 const groups={
 moon:[256,192,[['lingyue2',0,0,250,185],['lingyue2',0,264,354,248,234],['lingyue2',380,139,132,115],['lingyue2',383,20,65,90]]],
 incense:[128,128,[['lingyue2',256,0,64,123],['lingyue2',385,20,62,87],['lingyue2',322,197,59,58],['lingyue2',262,155,58,99],['lingyue2',134,186,60,76],['flower',0,0,64,64],['flower',128,0,64,64],['flower',64,66,64,70]]],
 towers:[128,256,[['yz5',257,0,126,255],['yz5',384,0,128,255],['yz5',12,39,211,216,128],['yz3',398,0,110,139]]],
 flags:[128,128,[['yz5',129,918,64,103],['yz5',257,915,62,104],['yz5',323,957,60,67],['yz5',704,899,60,64],['yz5',449,898,62,64],['yz5',515,898,54,65],['yz5',573,898,61,65],['yz5',889,966,64,58]]],
 sails:[320,320,[['qz_01',24,0,289,256],['qz_06',22,0,286,317],['qz_05',14,15,177,211],['qz_05',195,37,190,195]]],
 temples:[256,192,[['qz_02',6,0,232,188],['qz_02',6,193,192,174],['qz_02',226,192,157,174],['qz_07',388,0,119,192]]],
 wharf:[128,128,[['qz_01',316,0,69,63],['qz_01',329,72,51,55],['qz_01',446,256,64,71],['qz_01',384,256,63,65],['qz_01',389,333,51,47],['qz_06',256,417,125,95],['qz_06',393,421,116,91],['qz_07',6,192,120,64]]],
 pagoda:[128,256,[['qz_01',384,0,128,256],['qz_07',384,0,128,192]]],
 // ATLAS
 };
 for(const [name,[w,h,parts]]of Object.entries(groups)){
 const urls=Object.fromEntries([...new Set(parts.map(x=>x[0]))].map(n=>[n,'data:image/png;base64,'+fs.readFileSync(__dirname+'/art/map_'+n+'.png').toString('base64')]));
 const data=await p.evaluate(async({w,h,parts,urls})=>{
 const c=document.createElement('canvas');c.width=w*4;c.height=h*Math.ceil(parts.length/4);const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';
 for(const [k,[n,x,y,a,d,u=a]]of parts.entries()){
 const i=new Image();i.src=urls[n];await i.decode();const v=Math.round(d*u/a);
 if(u>w||v>h||x+a>i.width||y+d>i.height)throw Error([n,x,y,u,v]);
 ctx.drawImage(i,x,y,a,d,k%4*w+Math.floor((w-u)/2),(1+(k>>2))*h-v,u,v)}
 return c.toDataURL().split(',')[1]},{w,h,parts,urls});
 fs.writeFileSync(__dirname+'/art/'+name+'.png',Buffer.from(data,'base64'))
 }
}finally{await b.close()}})()
