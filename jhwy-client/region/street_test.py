from playwright.sync_api import sync_playwright
from pathlib import Path
root=Path(__file__).resolve().parents[1]/'dist'
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--disable-gpu','--renderer-process-limit=1','--disable-extensions','--disable-background-networking'])
 t=b.new_page(viewport={'width':1280,'height':720})
 errors=[]
 t.on('pageerror',lambda e:(errors.append(str(e)),print(str(e)[:130],flush=True)))
 t.goto((root/'region.html').as_uri())
 t.wait_for_selector('#jhwy-street',timeout=8000)
 def shot(name):
  t.wait_for_timeout(240)
  t.screenshot(path=str(root/(name+'.jpg')),quality=96)
  assert not errors,errors
 def tap(x,y,delay=300):
  t.mouse.click(x,y)
  t.wait_for_timeout(delay)
 def clue(n):assert t.evaluate("localStorage.getItem('fz.saddle')")==str(n),n
 shot('fresh')
 tap(93,87,2900)
 shot('alley')
 tap(645,670)
 shot('yard')
 tap(93,87,3700)
 tap(645,670)
 shot('old')
 clue(1)
 tap(473,670,1300)
 tap(645,670)
 clue(2)
 tap(473,670,4600)
 tap(645,670)
 clue(3)
 shot('return')
 tap(810,670)
 tap(1218,677,3600)
 tap(645,670)
 shot('back')
 assert t.evaluate("JSON.parse(localStorage.getItem('jhwy.fz.zoom.1')).pos[0]<0")
 t.mouse.click(220,32)
 t.wait_for_timeout(500)
 t.reload()
 t.wait_for_selector('#jhwy-street')
 clue(3)
 t.set_viewport_size({'width':844,'height':390})
 shot('small')
 b.close()
