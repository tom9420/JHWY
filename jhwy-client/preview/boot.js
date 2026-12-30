(async()=>{
 const cc=ccm;
 const images=await Promise.all(pics.map(src=>new Promise((resolve,reject)=>{
   const image=new Image();
   image.onload=()=>resolve(image);
   image.onerror=()=>reject(new Error('场景资源解码失败'));
   image.src=src;
 })));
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

