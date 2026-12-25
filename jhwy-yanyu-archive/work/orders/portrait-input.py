import json,runpy,re,zipfile,base64
from pathlib import Path
r=runpy.run_path('work/rebuild-script-tables.py')['rebuild']
hair,front=[r('wapp__excel-'+n+'.json') for n in ('061b0bc9','41d8d360')]
npc=json.loads(Path('work/chapter-npc-master.json').read_text('utf8'))
assets={};configs={}
pngs={Path(x['source']).name:x['path'] for x in json.loads(Path('work/wiki/images.json').read_text('utf8')) if 'hero\\woman\\' in x['source']}
z=zipfile.ZipFile(next(Path().glob('*.apk')))
for i in [31201,31202,31200,31204,31206,31207,31208,31220]:
 n=npc[str(i)]
 f={k:int(v) for k,v in re.findall(r'(\w+)\s*=\s*(\d+)',n['xx'])}
 h=hair[str(f['hair'])];f['hairParts']=[h['w_name1'],h['w_name2']];f['hairBeforeRegion']=front[str(f['hairBefore'])]['woman_name']
 print(i,n['name'],f['cloth'])
 configs[i]=dict(sex=1,features=f,assetRoot='assets/moon/',viewport=dict(width=576,height=736,scale=3.6,baseline=35))
 key='clothes_'+str(f['cloth'])
 for ext in ['.atlas','.png']:
  b=z.read('assets/res_encrypt/hero/woman/'+key+ext) if ext=='.atlas' else Path(pngs[key+ext]).read_bytes()
  assets['assets/moon/'+key+ext]=['text/plain' if ext=='.atlas' else 'image/png',base64.b64encode(b).decode()]
Path('work/orders/portrait-input.json').write_text(json.dumps([assets,configs]),'utf8')

