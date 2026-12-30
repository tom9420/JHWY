"""Test the exported package through real browser input, without a debug API."""
import functools
import http.server
import json
import sys
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

web=Path(sys.argv[1]).resolve()
proof=Path(sys.argv[2]).resolve()
proof.mkdir(parents=True,exist_ok=True)
assert (web/'index.html').is_file()
handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(web))
with http.server.ThreadingHTTPServer(('127.0.0.1',0),handler) as server,sync_playwright() as pw:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 b=pw.chromium.launch(channel='chrome',args=['--renderer-process-limit=1','--disable-extensions','--enable-unsafe-swiftshader'])
 context=b.new_context(viewport={'width':1440,'height':810},record_video_dir=str(proof))
 page=context.new_page()
 page.set_default_timeout(10000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 try:
  page.goto('http://127.0.0.1:%d/'%server.server_port)
  page.wait_for_selector('#jhwy-fuzhou #here button',timeout=45000)
  assert page.evaluate('typeof window.checkMap')=='undefined'
  def snap(key):
   page.wait_for_timeout(420)
   page.screenshot(path=str(proof/(key+'.jpg')),quality=95)
  def click(where,name):
   page.locator('#'+where+' button').filter(has_text=name).first.click()
  snap('south')
  page.mouse.click(595,182)
  page.wait_for_selector('#here button:has-text("走出房屋")')
  snap('guild')
  click('here','陆镖师')
  click('options','打听')
  snap('ask')
  click('options','返回')
  click('options','接下水路单')
  page.wait_for_selector('#options button:has-text("关闭")')
  click('options','关闭')
  click('here','走出房屋')
  page.wait_for_timeout(700)
  assert '走出房屋' not in page.locator('#here').inner_text()
  page.reload()
  page.wait_for_selector('#here button',timeout=24000)
  assert '船公' in page.locator('#track').inner_text()
  page.set_viewport_size({'width':844,'height':390})
  snap('phone')
  assert not errors,errors
  print('Creator smoke PASS',b.version)
 finally:
  page.screenshot(path=str(proof/'last.jpg'))
  (proof/'errors.json').write_text(json.dumps(errors,ensure_ascii=False),encoding='utf8')
  context.close()
  b.close()
  server.shutdown()
