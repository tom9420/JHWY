"""Headless project consistency check. This does not certify an editor import."""
import base64
import hashlib
import json
from pathlib import Path
import uuid

root = Path(__file__).resolve().parents[1]
def read(p):
    return json.loads((root/p).read_text(encoding='utf-8-sig'))
def check(state, message):
    if not state:
        raise ValueError(message)
check(read('package.json')['creator']['version']=='3.8.8','wrong Creator')
cfg = read('checks/web-mobile.json')
check(cfg['platform']=='web-mobile' and cfg['buildScriptsOnly'] is False,'not a full H5 build')
check(cfg['buildPath']=='project://build' and cfg['outputName']=='web-mobile','unexpected output')
scene = 'assets/scenes/Boot.scene'
check(cfg['startScene']==read(scene+'.meta')['uuid'],'startScene mismatch')
check(cfg['scenes']==[{'url':'db://'+scene,'uuid':cfg['startScene']}],'scene mismatch')
ids=set()
for path in (root/'assets').rglob('*'):
    check(not path.is_symlink(), 'symlink')
    if path.suffix == '.meta':
        check(path.with_suffix('').exists(), 'orphan meta '+path.name)
        continue
    uid = uuid.UUID(read(str(path)+'.meta')['uuid'])
    check(uid not in ids,'duplicate UUID')
    ids.add(uid)
uid=uuid.UUID(read('assets/scripts/Boot.ts.meta')['uuid']).hex
script_id=uid[:5]+base64.b64encode(bytes.fromhex('000'+uid[5:])).decode()[2:]
nodes=read(scene)
check(sum(obj.get('__type__')==script_id for obj in nodes)==1,'unbound Boot')
check(any(obj.get('__type__')=='cc.Canvas' for obj in nodes),'no canvas')
for name in ('town','sheet','martial','teacher'):
    p=root/'assets/resources/street'/(name+'.png')
    check(p.read_bytes()[:8]==b'\x89PNG\r\n\x1a\n',name)
check(hashlib.sha256((root/'preview/cc.js').read_bytes()).hexdigest()==
      (root/'checks/engine.sha256').read_text().strip(),'runtime digest')
print('PASS Creator 3.8.8 H5 inputs, scene, UUIDs, PNGs and pinned runtime')

