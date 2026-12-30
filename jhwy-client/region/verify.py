from playwright.sync_api import sync_playwright
from pathlib import Path
import json
base=Path(__file__).resolve().parents[1]
with sync_playwright() as engine:
 b=engine.chromium.launch(channel='chrome',args=['--disable-gpu','--renderer-process-limit=1','--disable-extensions','--disable-background-networking','--disable-component-update'])
 t=b.new_page(viewport={'width':1672,'height':1063})
 err=[]
 t.on('pageerror',lambda e:err.append(str(e)))
 t.goto((base/'dist/region.html').as_uri())
 t.wait_for_timeout(1800)
 print(t.locator('body').inner_text()[:140],err,flush=True)
 t.wait_for_function('window.review!==undefined',timeout=7000)
 result=t.evaluate('''()=>{let {points,report,tiles,project,quests}=review;return {report,points,quests,tiles,offset:points.map(p=>[p.name,Math.round(Math.hypot(p.x-project(p.t)[0],p.y-project(p.t)[1]))]).sort((a,b)=>b[1]-a[1]).slice(0,8)}}''')
 print(result['report'],result['offset'],flush=True)
 (base/'dist/region.json').write_text(json.dumps(result,ensure_ascii=False,indent=1),encoding='utf8')
 def shot(n):
  t.wait_for_timeout(250)
  t.screenshot(path=str(base/'dist'/(n+'.jpg')),quality=95)
 for i,n in enumerate(['region','doors','people','items','bounds','quest']):
  t.locator('#top button').nth(i).click()
  shot(n)
 t.click('#next')
 t.wait_for_function('review.path.length===0',timeout=18000)
 t.click('#next')
 t.wait_for_function('review.path.length===0',timeout=16000)
 print(t.locator('#msg').inner_text(),flush=True)
 t.click('#plus')
 t.click('#plus')
 shot('close')
 t.click('#home')
 t.locator('#top button').nth(4).click()
 before=t.evaluate('review.pos')
 t.mouse.click(14,80)
 assert t.evaluate('review.pos')==before and '不可通行' in t.locator('#msg').inner_text()
 assert len(set(tuple(k['t']) for k in result['points'] if k['type']))==sum(result['report']['counts'][1:])
 assert t.evaluate("review.points.every(p=>review.route(review.pos,p.t).every((n,i,a)=>Math.abs(n[0]-(i?a[i-1]:review.pos)[0])+Math.abs(n[1]-(i?a[i-1]:review.pos)[1])===1))")
 t.set_viewport_size({'width':844,'height':390})
 t.locator('#top button').nth(5).click()
 t.select_option('#where','1')
 t.click('#next')
 t.wait_for_function('review.path.length===0',timeout=16000)
 assert '里正' in t.locator('#msg').inner_text()
 assert not err,err
 b.close()
