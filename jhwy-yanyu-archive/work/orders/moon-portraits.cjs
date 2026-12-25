const {chromium}=require(process.env.PLAYWRIGHT_PATH||'D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
const fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const p=await b.newPage({offline:true});p.on('console',m=>{if(m.type()==='warning')console.log(m.text().slice(0,3000))});
await p.goto(require('url').pathToFileURL(__dirname+'/Play-lingyue.html').href);
await p.waitForFunction(()=>window.JianghuActive?.view);
await p.addScriptTag({content:fs.readFileSync(__dirname+'/local/jianghu-npc.js','utf8')});
const [images,sheet]=await p.evaluate(async ([assets,configs])=>{
 Object.assign(localCache,assets); localCache['assets/jianghu/woman/combat-animations.json']=['application/json',btoa('{}')];
 const stabilize=WangyouCombatSkin.stabilize;
 WangyouCombatSkin.stabilize=(rig,state)=>{stabilize(rig,state);for(const slot of rig.slots)if(/mianju|miansha|zhuangrong|toushi/.test(slot.data.name))slot.setAttachment(null)};
 const grid=document.createElement('canvas');grid.width=800;grid.height=460;let g=grid.getContext('2d'),index=0,images={};
 for(const [id,c] of Object.entries(configs)){
  const actor=await JianghuNPC.create(id,c);actor.update(0,false,1);
  const a=actor.canvas,px=a.getContext('2d').getImageData(0,0,a.width,a.height).data;
  let top=a.height,bottom=0,left=a.width,right=0;
  for(let y=0;y<a.height;y++)for(let x=0;x<a.width;x++)if(px[(y*a.width+x)*4+3]>40){top=Math.min(y,top);bottom=Math.max(y,bottom);left=Math.min(left,x);right=Math.max(right,x)}
  if(!bottom)throw Error(id);
  let size=(bottom-top)*.407,cx=(left+right)/2;
  const portrait=document.createElement('canvas');portrait.width=200;portrait.height=230;
  portrait.getContext('2d').drawImage(a,cx-size*.37,top-4,size*.87,size,0,0,200,230);
  images[id]=portrait.toDataURL();g.drawImage(portrait,index%4*200,Math.floor(index/4)*230);index++;
 }
 return [images,grid.toDataURL()]
},require('./portrait-input.json'));
fs.writeFileSync('moon-portraits.png',Buffer.from(sheet.split(',')[1],'base64'));
fs.writeFileSync('moon-portraits.json',JSON.stringify(images))
}finally{await b.close()}})()




