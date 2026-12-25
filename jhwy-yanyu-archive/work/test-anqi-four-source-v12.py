from pathlib import Path
import json,runpy,hashlib
rebuild=runpy.run_path('work/rebuild-script-tables.py')['rebuild']
a=rebuild('wapp__excel-7efc63e1.json');d=rebuild('wapp__excel-71200474.json');skills=rebuild('wapp__excel-5a2bce21.json');idx=json.loads(Path('work/yanyu-official-asset-index.json').read_text('utf8'))
report={'package':idx['package'],'playerDarts':{},'sameNameSkills':{},'note':'Same-name NPC skills are not evidence of the player-item animation mapping.'}
for k in ['3508','3509','3510','3511']:
 row=d[k];action=str(row['action']);matches=[x['name'] for x in idx['entries'] if '/effect/' in x['name'] and action in Path(x['name']).name];report['playerDarts'][k]={'config':row,'action':a[action],'matchingNamedEffects':matches};assert a[action]=={'id':int(action)};assert not matches
for k in ['29001','43558','43602']:report['sameNameSkills'][k]={'skill':skills[k],'action':a[str(skills[k]['ani'])]}
base=json.loads(Path('work/battle-lab-baseline.json').read_text('utf-8-sig'));changed=[p for p,h in base.items() if not Path(p).exists() or hashlib.sha256(Path(p).read_bytes()).hexdigest()!=h];report['protectedFiles']={'checked':len(base),'changed':changed};assert not changed
Path('work/anqi-four-audit-v12.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8');print('PASS four original empty mappings, three distinct NPC skills,',len(base),'protected files unchanged')

