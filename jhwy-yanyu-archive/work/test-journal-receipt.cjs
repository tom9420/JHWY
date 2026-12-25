const assert=require('node:assert/strict');
const {chromium}=require('D:/Users/LOCAL_USER/game_rosebud/battle-workcopy/demo/rosebud-battle/node_modules/playwright');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});try{
const p=await b.newPage({viewport:{width:1280,height:800}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto('http://127.0.0.1:4173/journal-review.html');await p.locator('[data-ws="journal-achieve"]').click();
await p.locator('[data-achieve-test="catalog-0"]').click();
assert.match(await p.locator('[data-achieve-test="catalog-0"]').innerText(),/待领取/);
await p.locator('[data-claim="catalog-0"]').click();
assert.match(await p.locator('[data-reward-receipt]').innerText(),/洗髓丹.*1.*丹药/s);
await p.locator('[data-reward-bag="xisui"]').click();
assert.match(await p.locator('.bag-heading').innerText(),/洗髓丹/);
assert.match(await p.locator('[data-bag-item="xisui"]').getAttribute('aria-label'),/持有1/);
await p.reload();await p.locator('[data-reward-bag="xisui"]').click();
assert.match(await p.locator('[data-bag-item="xisui"]').getAttribute('aria-label'),/持有1/);
await p.locator('[data-open]').click();
await p.locator('[data-reward-receipt]').waitFor(); await p.screenshot({path:'work/journal-reward-receipt.png'});
assert.deepEqual(errors,[]);console.log('PASS achievement ready vs claim, receipt, direct category/item, refresh, no duplicate grant, no JS errors');
}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});

