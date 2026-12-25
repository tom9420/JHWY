(function(root){'use strict';
function rate(data,book,layer,progress){const row=data.rate[(layer-1)*4+progress+1];return Math.min(row?.['kf_'+Math.min(5,Math.max(1,book.grade))]||0,1);}
function contributions(data,book,layer,progress){const cfg=data.books[book.id];if(!cfg)return null;const ratio=rate(data,book,layer,progress),out={ratio};for(const k of ['atk','def','hit','parry','dodge','speed','hp'])out[k]=Math.floor(Math.max(0,Number(cfg[k])||0)*ratio);return out;}
const api={rate,contributions};if(typeof module!=='undefined')module.exports=api;else root.BattleLabProgression=api;
})(globalThis);
