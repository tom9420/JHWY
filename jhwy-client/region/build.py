from pathlib import Path
import json,base64
root=Path(__file__).resolve().parent
client=root.parent
p=client/'preview'
def read(x):return x.read_text(encoding='utf8')
def png(x):return 'data:image/png;base64,'+base64.b64encode(x.read_bytes()).decode()
shell=read(p/'shell.html').replace('福州南街','福州行图').replace('南 街','行 图').replace('正在载入南街','正在载入福州')
parts=[read(p/'cc.js'),'const pics='+json.dumps([png(root/'land.png'),png(client/'assets/resources/street/hero.png'),png(client/'assets/resources/street/npc.png')]),read(root/'points.js'),read(root/'walk.js'),read(p/'boot.js').replace('福州南街','福州行图')]
page=shell.replace('<!--bundle-->',read(root/'view.html')+''.join('<script>'+s.replace('</script','<\\/script')+'</script>' for s in parts)+'<!--'+read(p/'LICENSE.md')+'-->')
(client/'dist').mkdir(exist_ok=True)
(client/'dist'/'region.html').write_text(page,encoding='utf8')
