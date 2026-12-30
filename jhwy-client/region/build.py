from pathlib import Path
import json,base64,sys
root=Path(__file__).resolve().parent
client=root.parent
p=client/'preview'
def read(x):return x.read_text(encoding='utf8')
def png(x):return 'data:image/png;base64,'+base64.b64encode(x.read_bytes()).decode()
shell=read(p/'shell.html').replace('福州南街','福州行图').replace('南 街','行 图').replace('正在载入南街','正在载入福州')
if '--layout' in sys.argv:
    view=read(root/'view.html')
    parts=[read(p/'cc.js'),'const pics='+json.dumps([png(root/'land.png'),png(client/'assets/resources/street/hero.png'),png(client/'assets/resources/street/npc.png')]),read(root/'points.js'),read(root/'walk.js'),read(p/'boot.js').replace('福州南街','福州行图')]
else:
    view=''
    resources=[png(client/'assets/resources/street'/(name+'.png')) for name in ('market','hero','npc','ui','attack')]
    script=read(client/'assets/scripts/SouthStreet.js').replace('export function mount(', 'function mount(')
    parts=[read(p/'cc.js'),'const pics='+json.dumps(resources+[png(root/'courtyard.png')]),script,read(root/'courtyard.js'),read(p/'boot.js').replace('mount(this.node,cc,images)','mount(this.node,cc,[...images.slice(0,5),courtyard(images[5])])')]
page=shell.replace('<!--bundle-->',view+''.join('<script>'+s.replace('</script','<\\/script')+'</script>' for s in parts)+'<!--'+read(p/'LICENSE.md')+'-->')
(client/'dist').mkdir(exist_ok=True)
(client/'dist'/'region.html').write_text(page,encoding='utf8')
