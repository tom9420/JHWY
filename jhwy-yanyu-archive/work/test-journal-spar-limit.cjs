const assert=require('node:assert/strict'),M=require('../demo/wangyou-journal-records.js');
const s={journalDailyConfig:{spar:{unlocked:true,limit:3}}},now=Date.parse('2026-12-08T10:00:00+08:00');
for(let i=0;i<5;i++)assert(M.recordDaily(s,'spar',now),'武馆切磋第 '+(i+1)+' 次');
assert(!M.recordDaily(s,'spar',now));
assert.equal(M.dailyRow(JSON.parse(JSON.stringify(s)),M.daily.find(d=>d.id==='spar'),now).count,5);
assert(M.recordDaily(s,'spar',Date.parse('2026-12-09T05:00:00+08:00')));
console.log('PASS spar five daily attempts, cap, restore and 5am reset');
