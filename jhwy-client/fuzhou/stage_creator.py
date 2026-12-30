"""Stage the isolated South Street Creator build. No editor or process is launched."""
import argparse
import json
from pathlib import Path
import re
import shutil
import uuid

HERE = Path(__file__).resolve().parent
CLIENT = HERE.parent
ART = ('houses', 'props', 'people', 'ground', 'details', 'extra', 'streetart', 'uiwork', 'icons')
PROJECT_ID = uuid.uuid5(uuid.NAMESPACE_URL, 'jhwy://isolated/south-creator/1')


def read(path):
    return path.read_text(encoding='utf-8-sig')


def write(path, content):
    path.parent.mkdir(exist_ok=True, parents=True)
    with path.open('x', encoding='utf8', newline='\n') as stream:
        stream.write(content)


def dump(path, value):
    write(path, json.dumps(value, ensure_ascii=False, indent=2) + '\n')


def once(source, old, new):
    if source.count(old) != 1:
        raise ValueError('Check source before staging: ' + old)
    return source.replace(old, new)


def make_script():
    hud = read(HERE/'hud.html')
    if '<script' in hud.lower() or hud.count('id="street"') != 1:
        raise ValueError('Expected the static South Street HUD')
    # Put the HUD above the editor canvas. Keep the real scene clock and input lifecycle.
    style = """<style>
#jhwy-fuzhou {position:fixed;inset:0;z-index:6;color:#fff2ce;overflow:hidden;
 font:17px STKaiti,KaiTi,"Noto Serif SC",serif;text-align:left}
#jhwy-fuzhou, #jhwy-fuzhou * {box-sizing:border-box;user-select:none;-webkit-user-select:none;
 -webkit-tap-highlight-color:transparent}
#street{position:fixed;inset:0;width:100%;height:100%;touch-action:none}
</style>"""
    hud = re.sub(r'(?<![#\w-])body(?=[,{])', '#jhwy-fuzhou', hud)
    setup = """export function mount(host, cc, images) {
 if (images.length !== 9 || document.getElementById('jhwy-fuzhou')) throw Error('Invalid street mount');
 const panel = document.createElement('div');
 panel.id='jhwy-fuzhou';
 panel.innerHTML=__HUD__;
 const streetHost = new cc.Node('SouthStreet');
 const cleanup=[];
 let runtime, disposed=false;
 function listen(target, type, handler, capture=false) {
   target.addEventListener(type,handler,capture);
   cleanup.push(()=>target.removeEventListener(type,handler,capture));
 }
 function dispose() {
   if(disposed)return;
   disposed=true;
   try {runtime?.dispose()} finally {
     for (const off of cleanup) off();
     panel.remove();
     if(cc.isValid(streetHost,true))streetHost.destroy();
   }
 }
 try {
   document.body.appendChild(panel);
   host.addChild(streetHost);
   runtime=enterStreet(streetHost,cc,images);
   return {frame:runtime.frame,dispose};
 } catch(error) {dispose();throw error}
""".replace('__HUD__', json.dumps(style+hud, ensure_ascii=False))
    skin = once(read(HERE/'skin.js'), 'document.documentElement.style', 'panel.style')
    play = once(read(HERE/'play.js'), 'function mount(', 'function enterStreet(')
    play = once(play, "const memory='jhwy.fuzhou.roads.1'", "const memory='jhwy.south.creator.offline.1'")
    play = once(play, "const $=id=>document.getElementById(id)", "const $=id=>panel.querySelector('#'+id)")
    play = play.replace('window.addEventListener(', 'listen(window,').replace('document.addEventListener(', 'listen(document,')
    play = once(play, 'life.sync();life.refresh();', 'cleanup.push(()=>life.close());life.sync();life.refresh();')
    play = re.sub(r"(?m)^if\(location.hash==='#verify'\).*?$", "", play)
    # close() needs the still-mounted HUD. All game functions are private to this scene.
    return '\n'.join([setup, read(HERE/'land.js'), read(HERE/'life.js'), skin, play, '}\n'])


def stage(out):
    out = out.resolve()
    if out.is_relative_to(CLIENT.parent) or out.exists() or not out.parent.is_dir():
        raise ValueError('Choose a new directory outside the repo in an existing parent')
    source = make_script()
    maps = 'const maps = ' + repr(list(ART)) + ' as const;'
    boot = once(read(CLIENT/'assets/scripts/Boot.ts'),
                "const maps = ['market', 'hero', 'npc', 'ui', 'attack'] as const;", maps)
    meta = json.loads(read(CLIENT/'assets/resources/street/market.png.meta'))
    pngs = []
    for name in ART:
        path = HERE/(name+'.png')
        with path.open('rb') as stream:
            header = stream.read(26)
        if header[:8] != b'\x89PNG\r\n\x1a\n' or header[25] not in (2,6):
            raise ValueError('Expected RGB or RGBA PNG: '+name)
        pngs.append((path, header[25] == 6))
    out.mkdir()
    package = json.loads(read(CLIENT/'package.json'))
    package.update(name='jhwy-south-offline', uuid=str(PROJECT_ID))
    dump(out/'package.json', package)
    for rel in ('tsconfig.json', 'settings/v2/packages/engine.json', 'checks/web-mobile.json',
                'assets/scenes.meta', 'assets/scripts.meta', 'assets/resources.meta',
                'assets/resources/street.meta', 'assets/scenes/Boot.scene', 'assets/scenes/Boot.scene.meta',
                'assets/scripts/Boot.ts.meta', 'assets/scripts/SouthStreet.js.meta',
                'assets/scripts/SouthStreet.d.ts', 'assets/scripts/SouthStreet.d.ts.meta'):
        target = out/rel
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(CLIENT/rel, target)
    write(out/'assets/scripts/Boot.ts', boot)
    write(out/'assets/scripts/SouthStreet.js', source)
    dest = out/'assets/resources/street'
    dest.mkdir()
    for path, alpha in pngs:
        shutil.copyfile(path, dest/path.name)
        meta['uuid'] = str(uuid.uuid5(PROJECT_ID, path.name))
        meta['userData']['hasAlpha'] = alpha
        dump(dest/(path.name+'.meta'), meta)
    print('Staged offline project', out, 'Images', len(pngs), 'C19 integration not assessed')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination', type=Path, help='New project directory outside the repository')
    stage(parser.parse_args().destination)
