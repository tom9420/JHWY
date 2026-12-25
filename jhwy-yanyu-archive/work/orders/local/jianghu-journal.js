(function(root){'use strict';
root.JianghuJournal={async install(data,maps,plain){await window.localImport('./wangyou-journal.js');const original=WangyouJournal.tasks;
 WangyouJournal.tasks=function(s,steps,kind){const prior=original(s,steps,kind);if(!s.journey||kind==='side')return prior;const current=data.nodes.find(n=>n.id===s.journey.node),stage=Number(String(current?.stage||current?.id||0).split('_')[0]),groups=new Map();for(const n of data.nodes.filter(n=>n.manual)){const id=String(n.stage||n.id).split('_')[0];if(!groups.has(id))groups.set(id,n);}
 const rows=[];for(const [id,n]of groups){const visited=data.nodes.some(v=>String(v.stage||v.id).split('_')[0]===id&&s.journey.completed[v.id]);if(!visited&&Number(id)!==stage)continue;const done=s.journey.done||Number(id)<stage?1:0;rows.push({id:'chapter-'+id,title:n.title,location:maps.maps[n.map]?.name||'江湖',steps:[plain(n.hint||n.title)],done,current:Number(id)===stage,extra:Number(id)===stage?plain(current?.hint||''):null});}return [...prior,...rows.sort((a,b)=>Number(a.id.slice(8))-Number(b.id.slice(8)))];};
}};
})(window);
