from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'dist'
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--disable-gpu','--renderer-process-limit=1','--disable-extensions','--disable-background-networking','--disable-component-update'])
 t=b.new_page(viewport={'width':1440,'height':810})
 errors=[]
 t.on('pageerror',lambda e:(errors.append(str(e)),print(str(e)[:180],flush=True)))
 t.goto((base/'fuzhou.html').as_uri()+'#verify')
 t.wait_for_function('!!window.checkMap',timeout=13000)
 def snap(n):
  t.wait_for_timeout(160)
  t.screenshot(path=str(base/('fz-'+n+'.jpg')),quality=95)
 def wait():t.wait_for_function('!checkMap.busy',timeout=16000)
 print(t.evaluate('''()=>{
 const {M:m}=checkMap;
 for(const o of m.stops){
 const r=m.path([0,0],o.to);if(!r||r.some((n,i)=>{let a=i?r[i-1]:[0,0];return Math.abs(n[0]-a[0])+Math.abs(n[1]-a[1])!==1}))throw Error(o.name)
 }
 return [cc.director.getScene().name,m.cells.length,m.stops.length,m.stops.filter(o=>Math.hypot(o.x-o.to[0],o.y-o.to[1])>4).map(o=>[o.name,o.to]),[0,1,2].map(i=>m.stops.filter(o=>(o.t===4?1:o.t)===i).length)]
 }'''),flush=True)
 snap('city')
 t.click('#book')
 t.get_by_text('水碓房',exact=True).click()
 wait()
 snap('farm')
 t.click('#tip')
 assert t.locator('#title').inner_text()=='水碓房'
 t.click('#close')
 t.evaluate('checkMap.fast()')
 for name,shot in [('竹隐寺','hill'),('风鸣洞','cave'),('杉木场','wood'),('东桥','bridge'),('船公','pier'),('芦花滩','reed'),('榕下驿','inn'),('茶寮','tea'),('陆镖师','escort')]:
  t.evaluate('n=>checkMap.visit(n)',name)
  wait()
  print(shot,t.evaluate('checkMap.pos'),flush=True)
  snap(shot)
 t.click('#layer')
 snap('grid')
 t.evaluate('checkMap.go([0,0])')
 wait()
 t.set_viewport_size({'width':844,'height':390})
 t.click('#layer')
 snap('phone')
 t.click('#book')
 t.get_by_text('物件',exact=True).click()
 assert t.locator('#list button').count()==34
 t.click('#quit')
 t.evaluate("checkMap.go([16,8])")
 assert t.evaluate("checkMap.pos.join()")=='0,0' and not t.evaluate("checkMap.busy")
 t.evaluate("checkMap.visit('陆镖师')")
 wait()
 t.click('#tip')
 t.click('#lead')
 wait()
 t.click('#tip')
 assert t.locator('#title').inner_text()=='船公'
 t.click('#close')
 pos=t.evaluate("checkMap.pos")
 t.reload()
 t.wait_for_function('!!window.checkMap',timeout=13000)
 assert t.evaluate("checkMap.pos")==pos
 print('water, clue and save checks passed')
 assert not errors,errors
 b.close()
