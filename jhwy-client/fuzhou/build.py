from pathlib import Path
import base64,json,hashlib
base=Path(__file__).resolve().parent
preview=base.parent/'preview'
read=lambda p:p.read_text(encoding='utf8')
images=['data:image/png;base64,'+base64.b64encode((base/(n+'.png')).read_bytes()).decode() for n in ['houses','props','people','ground','details','extra','streetart','uiwork','icons']]
scripts=[read(preview/'cc.js'),'const pics='+json.dumps(images),read(base/'land.js'),read(base/'life.js'),read(base/'skin.js'),read(base/'play.js'),read(preview/'boot.js').replace('福州南街','福州府')]
shell=read(preview/'shell.html').replace('福州南街','福州府').replace('南 街','行 旅').replace('载入南街','载入山川街巷').replace('12000','30000').replace('12 秒','30 秒')
page=shell.replace('<!--bundle-->',read(base/'hud.html')+''.join('<script>'+s.replace('</script','<\\/script')+'</script>' for s in scripts)+'<!--'+read(preview/'LICENSE.md')+'-->')
out=base.parent/'dist/fuzhou.html'
out.parent.mkdir(exist_ok=True)
out.write_bytes(page.encode())
print(len(page),hashlib.sha256(page.encode()).hexdigest())
