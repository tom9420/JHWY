from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'dist'
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--disable-gpu','--renderer-process-limit=1','--disable-extensions','--disable-background-networking'])
 t=b.new_page(viewport={'width':960,'height':540})
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto((base/'fuzhou.html').as_uri()+'#verify')
 t.wait_for_function('!!window.checkMap',timeout=13000)
 t.evaluate('checkMap.fast()')
 def click(n,root='#options'):t.locator(root+' button').filter(has_text=n).first.click(timeout=3000)
 def state():return t.evaluate('checkMap.life.s')
 def act(n,verb,timed=False):
  t.evaluate('n=>checkMap.visit(n)',n)
  t.wait_for_function('!checkMap.busy',timeout=13000)
  if verb=='歇息':click('客房','#here')
  click(verb)
  if timed:t.wait_for_timeout(3300)
 act('采茶女','接下采茶活')
 act('春茶','采茶',True)
 act('采茶女','交付茶芽')
 act('驿卒','给予新茶')
 act('知客僧','询问风声')
 act('风鸣洞','搜索',True)
 act('知客僧','给予拓片')
 act('老渔翁','打听失网')
 act('搁浅渔舟','搜索',True)
 act('老渔翁','归还渔网')
 assert state()['coin']==189
 act('南街脚店','歇息')
 act('南街脚店','歇息')
 assert state()['day']==2
 act('春茶','采茶',True)
 assert state()['bag']['茶芽']==1
 assert not errors,errors
 print('PASS',state()['track'],state()['day'])
 b.close()
