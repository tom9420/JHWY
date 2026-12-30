// Extract atlas regions once per boot. Use native artwork at every screen size.
function skin(images){
 const root=document.documentElement.style, c=document.createElement('canvas');
 function region(name,img,x,y,w,h,size){
  c.width=size||w;c.height=size||h;
  const g=c.getContext('2d');
  g.imageSmoothingQuality='high';
  if(img===images[7])g.filter=name==='railArt'?'saturate(.59) brightness(.93)':name==='foot'||name==='bar'?'saturate(.45) brightness(.74)':'saturate(.65)';
  g.drawImage(img,x,y,w,h,0,0,c.width,c.height);
  root.setProperty('--'+name,'url('+c.toDataURL()+')')
 }
 for(const [name,x,y,w,h] of [
  ['railArt',6,7,390,1006],['bar',460,39,1000,113],['foot',445,199,1010,124],
  ['paper',460,382,982,77],['red',400,487,1109,101],['jade',400,606,1109,102],['scroll',400,722,1108,291]
 ])region(name,images[7],x,y,w,h);
 for(let i=0;i<16;i++){
  const j=i>>2,top=[0,305,607,916,1241];
  region('i'+i,images[8],(i%4)*317,top[j],316,top[j+1]-top[j],112)
 }
 const step=images[2].width/4;
 for(let i=8;i<16;i++){
  region('portrait'+i,images[2],step*(i%4+.16),step*(Math.floor(i/4)+.03),step*.68,step*.68,112)
 }
}
