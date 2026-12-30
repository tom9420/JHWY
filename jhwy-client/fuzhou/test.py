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
 return [cc.director.getScene().name,m.cells.length,m.stops.length,m.stops.filter(o=>Math.hypot(o.x-o.to[0],o.y-o.to[1])>4).map(o=>[o.name,o.to]),[0,1,2].map(i=>m.stops.filter(o=>(o.t>=4?1:o.t)===i).length)]
 }'''),flush=True)
 snap('city')
 # Click exposed heads on the live street. Recenter to make each click independent.
 for who,px,py in [('铁匠',368,285),('药师',483,489),('小禾',749,358)]:
  t.mouse.click(px,py)
  wait()
  assert t.locator('#title').inner_text()==who,(who,t.locator('#title').inner_text())
  t.evaluate('checkMap.go([0,0])')
  wait()
 t.mouse.click(595,182)
 wait()
 assert '走出房屋' in t.locator('#here').inner_text()
 t.locator('#here button').filter(has_text='走出房屋').click(timeout=3000)
 wait()
 assert '走出房屋' not in t.locator('#here').inner_text()
 t.evaluate('checkMap.go([0,0])')
 wait()
 t.click('#book')
 t.locator('#list button').filter(has_text='水碓房').click()
 wait()
 snap('farm')
 def click(n,root='#options'):
  t.locator(root+' button').filter(has_text=n).first.click(timeout=3500)
 def st():return t.evaluate('checkMap.life.s')
 def go(n):
  t.evaluate('n=>checkMap.visit(n)',n)
  wait()
 def side(n):click(n,'#here')
 side('齿轴')
 click('搜索')
 click('取消')
 assert '旧木销' not in st()['bag']
 side('齿轴')
 click('搜索')
 t.wait_for_timeout(3300)
 assert st()['bag']['旧木销']==1
 click('关闭')
 side('走出房屋')
 wait()
 t.evaluate('checkMap.fast()')
 go('里正')
 click('打听水碓')
 go('木匠')
 click('给予旧木销')
 go('碓工')
 click('装上木销')
 assert st()['coin']==155
 go('福州镖局')
 snap('guild')
 side('陆镖师')
 click('打听')
 snap('ask')
 click('返回')
 click('接下水路单')
 go('船公')
 click('给予水路单')
 go('陆镖师')
 click('交回凭据')
 assert st()['coin']==180
 go('陆镖师')
 assert '交回凭据' not in t.locator('#options').inner_text() and st()['coin']==180
 go('茶山木箱')
 click('开箱')
 t.wait_for_timeout(3300)
 assert st()['coin']==192
 go('茶山木箱')
 click('开箱')
 assert st()['coin']==192 and '空' in t.locator('#body').inner_text()
 go('赤铜矿')
 click('采矿')
 assert '铁镐' in t.locator('#body').inner_text()
 go('铁匠')
 click('买卖')
 click('铁镐')
 go('赤铜矿')
 click('采矿')
 t.wait_for_timeout(3300)
 assert st()['bag']['赤铜']==1
 go('赤铜矿')
 click('采矿')
 assert '明日' in t.locator('#body').inner_text()
 go('南街布庄')
 side('布庄掌柜')
 click('买卖')
 snap('shop')
 click('青布')
 assert st()['bag']['青布']==1
 click('出售')
 click('青布')
 assert not st()['bag'].get('青布')
 for name,shot in [('竹隐寺','hill'),('风鸣洞','cave'),('杉木场','wood'),('东桥','bridge'),('双柳渡','pier'),('芦花滩','reed'),('榕下驿','inn'),('茶寮','tea')]:
  go(name)
  t.evaluate("checkMap.life.close()")
  print(shot,t.evaluate('checkMap.pos'),flush=True)
  snap(shot)
 t.click('#layer')
 snap('grid')
 t.evaluate('checkMap.go([0,0])')
 wait()
 t.set_viewport_size({'width':844,'height':390})
 t.click('#layer')
 snap('phone')
 go('南街脚店')
 side('客房')
 click('歇息')
 assert st()['night']
 click('关闭')
 snap('night')
 go('船公')
 assert '走出房屋' in t.locator('#here').inner_text()
 side('船公')
 assert t.locator('#title').inner_text()=='船公'
 saved=st()
 t.reload()
 t.wait_for_function('!!window.checkMap',timeout=13000)
 assert st()==saved
 assert not errors,errors
 print('PASS')
 b.close()
