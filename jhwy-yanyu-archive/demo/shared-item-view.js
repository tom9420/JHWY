(function(root){'use strict';
const labels={atk:'攻击',def:'防御',hp:'气血',hit:'命中',parry:'招架',dodge:'闪避',speed:'速度',energy:'韧性',tenacity:'韧性'};
function details(it,esc){return `${it.lv?`<p>等级需求：${esc(it.lv)}</p>`:''}${Object.entries(labels).filter(([k])=>Number.isFinite(it[k])&&it[k]!==0).map(([k,label])=>`<p class="shared-item-stat">◆ ${label} ＋${esc(it[k])}</p>`).join('')}<p>${esc(it.desc||'')}</p>`;}
root.SharedItemView={details};
})(globalThis);
