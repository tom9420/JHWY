"""Package the Creator web runtime for offline smoke tests without starting the editor."""
import base64, hashlib, json
from pathlib import Path
here = Path(__file__).resolve().parent
assets = here.parent / 'assets'
STREET_IMAGES = ('market', 'hero', 'npc', 'ui', 'attack')
out = here.parent / 'dist'
out.mkdir(exist_ok=True)
def read(filename):
    return filename.read_text(encoding='utf8')
def image(name):
    data = (assets/'resources'/'street'/(name+'.png')).read_bytes()
    if not data.startswith(b'\x89PNG\r\n\x1a\n'):
        raise ValueError(name)
    return 'data:image/png;base64,' + base64.b64encode(data).decode('ascii')
engine = read(here/'cc.js')
if '3.8.8' not in engine:
    raise ValueError('Expected Cocos 3.8.8')
scene = read(assets/'scripts'/'SouthStreet.js')
if scene.count('export function mount(') != 1:
    raise ValueError('Entry missing')
scripts = [engine, 'const pics='+json.dumps(list(map(image,STREET_IMAGES))),
           scene.replace('export function mount(', 'function mount('), read(here/'boot.js')]
blocks = '\n'.join('<script>'+s.replace('</script','<\\/script')+'</script>' for s in scripts)
page = read(here/'shell.html').replace('<!--bundle-->',blocks+'<!--'+read(here/'LICENSE.md')+'-->')
data = page.encode('utf8')
(out/'index.html').write_bytes(data)
digest = hashlib.sha256(data).hexdigest()
(out/'SHA256SUMS').write_text(digest+'  index.html\n',encoding='ascii')
print(digest,len(data))
