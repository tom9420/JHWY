require('./session.cjs')(async({p,shot,goto,walk,buttons,state})=>{
 const plans={lingyue:[[29,16],[23,16],[21,13],[12,14],[12,9],[4,21],[10,23],[15,25],[21,22],[35,18]],yz:[[17,13],[22,13],[23,15],[23,17],[19,17],[21,19],[8,20],[13,25],[7,32],[17,35],[21,27],[4,3]],qz:[[21,23],[21,17],[19,18],[24,15],[22,10],[21,11],[18,3],[12,5],[11,15],[14,17],[9,27],[21,29]]};
 for(const [key,points]of Object.entries(plans)){
 if(key!=='lingyue')await goto(key,...points[0]);
 for(const [x,y]of points){await walk(key,x,y);await shot('walk-'+key+'-'+x+'-'+y);console.log((await buttons()).slice(0,8).join(' '))}
 }
})
