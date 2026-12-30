(async()=>{
 const cc=ccm;
 const images=[];
 for(let i=0;i<pics.length;i++){
   const image=new Image();
   image.decoding='async';
   await new Promise((resolve,reject)=>{
     const timer=setTimeout(()=>finish(new Error('场景资源载入超时')),30000);
     function finish(error){
       clearTimeout(timer);
       image.onload=image.onerror=null;
       if(error)reject(error);else resolve();
     }
     image.onload=()=>finish();
     image.onerror=()=>finish(new Error('场景资源解码失败'));
     image.src=pics[i];
   });
   if(typeof image.decode==='function')await image.decode();
   if(!image.naturalWidth||!image.naturalHeight)throw new Error('场景资源为空');
   images.push(image);
   pics[i]=null;
 }
 const scene=new cc.Scene('福州南街');
 class StreetHost extends cc.Component{
   enter(){
     this.runtime=mount(this.node,cc,images);
     document.getElementById('loading').remove();
   }
   update(dt){this.runtime?.frame(dt)}
   onDestroy(){this.runtime?.dispose()}
 }
 cc._decorator.ccclass('StreetHost')(StreetHost);
 const node=new cc.Node('Boot');scene.addChild(node);const host=node.addComponent(StreetHost);
 await cc.game.init({debugMode:0,overrideSettings:{rendering:{renderMode:3},screen:{frameRate:60},splashScreen:{totalTime:0}}});
 cc.game.run(()=>{cc.director.runSceneImmediate(scene);host.enter()});
})().catch(e=>showLoadProblem(e.message||'载入中断'));

