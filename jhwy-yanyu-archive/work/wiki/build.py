import os,sys,json,sqlite3,re,hashlib,shutil,csv
from pathlib import Path
from urllib.parse import urljoin,unquote,quote,urlsplit
from datetime import datetime
D=Path(__file__).resolve().parent
W=D.parent
R=W.parent
sys.path.insert(0,str(W/'pydeps'))
from bs4 import BeautifulSoup
from PIL import Image
base='https://wiki.biligame.com/yanyu/'
def read(f):return json.loads(f.read_text('utf-8-sig'))
def js(x):return json.dumps(x,ensure_ascii=False,separators=(',',':'))
def save(f,x):
 t=f.with_suffix(f.suffix+'.tmp')
 t.write_text(js(x),'utf8')
 t.replace(f)
def rel(p):return p.relative_to(R).as_posix() if p.is_relative_to(R) else str(p)
def build():
 db=sqlite3.connect(D/'building.db')
 db.executescript('DROP TABLE IF EXISTS docs; DROP TABLE IF EXISTS search; CREATE TABLE docs(kind,title,source,revision,body);')
 def add(k,t,f,v,b):
  db.execute('INSERT INTO docs VALUES(?,?,?,?,?)',(k,str(t),rel(f) if isinstance(f,Path) else f,str(v or '未知'),b if isinstance(b,str) else js(b)))
 pages={};queue=set();media={};missing=set()
 for f in [*sorted((W/'kungfu-wiki').glob('*.json')),W/'kungfu-extra-wiki.json',W/'kungfu-new-wiki.json']:
  x=read(f)
  for p in (x['query']['pages'].values() if 'query' in x else [x]):
   t=p['title']
   if not p.get('revisions'):missing.add(t);continue
   a=p['revisions'][0]
   if a.get('revid',0)>=pages.get(t,(0,))[0]:pages[t]=(a.get('revid',0),f,a)
 for t,(v,f,a) in pages.items():
  body=a.get('*') or a.get('slots',{}).get('main',{}).get('*','')
  add('Wiki源码',t,f,v,[base+quote(t),a.get('timestamp'),body])
  for name in re.findall(r'\[\[(?:文件|图片|File|Image):([^|\]\n]+)',body,re.I):media.setdefault('File:'+name.strip(),set()).add(t)
 prov={p['title']:p for p in read(W/'kungfu-wiki-data-provenance.json')}
 master=W/'kungfu-WuXueData.json'
 data=read(master)
 for k in ('武学','状态库'):
  rows=data[k]
  for i,x in (rows.items() if isinstance(rows,dict) else enumerate(rows)):
   add('Wiki'+k,x.get('名称',i),master,prov['Data:WuXueData.json']['revid'],[x.get('id',i),x])
   if x.get('图标'):media.setdefault('File:'+x['图标'],set()).add('Data:WuXueData.json')
 for t,v in prov.items():add('Wiki数据表',t,W/('kungfu-'+t.split(':')[1]),v['revid'],v)
 add('Wiki核对笔记','泠月宫每日任务',base+'index.php?oldid=61122',61122,'2026-12-23 门派任务找赵月芙。按外门、内门、内门执事、掌门弟子顺序，每日次数为 10、8、5、3，合计贡献分别为 1050、1100、1150、1200。版本与实机流程待核。')
 from web_notes import rows
 for row in rows():add(*row)
 if (D/'web-media.json').exists():
  for url,refs in read(D/'web-media.json').items():media.setdefault(url,set()).update(refs)
 full=set(pages)
 for f in [*W.glob('*-wiki.html'),W/'craft-research/index.html',*sorted((D/'pages').glob('*.html'))]:
  raw=f.read_text('utf-8-sig')
  soup=BeautifulSoup(raw,'html.parser')
  main=soup.select_one('.mw-parser-output')
  title=re.search(r'"wgTitle":"(.*?)"',raw)
  rev=re.search(r'"wgRevisionId":(\d+)',raw)
  if not (title and main and rev and int(rev[1])):continue
  t=title[1].replace('\\/','/')
  for a in soup.select('a[href*="/yanyu/"]'):
   link=urlsplit(urljoin(base,a['href']))
   name=unquote(link.path.split('/yanyu/')[-1]).replace('_',' ')
   if link.hostname=='wiki.biligame.com' and name and ':' not in name and name!='index.php':queue.add(name)
  for a in main.select('img'):
   u=urljoin(base,a.get('data-src') or a.get('src',''))
   if u.startswith('https://patchwiki.biligame.com/images/yanyu/'):media.setdefault(u,set()).add(t+' '+a.get('alt',''))
  for a in main.select('script,style,noscript,.mw-editsection'):a.decompose()
  add('Wiki正文',t,f,rev[1],base+quote(t)+'\n'+main.get_text(' ',strip=True))
  full.add(t)
 if (D/'web.json').exists():
  for x in read(D/'web.json'):
   queue.add(x['title'])
   add('Wiki网页索引',x['title'],x['url'],x['rev'],[x['sections'],x['coords'],'2026-12-23 章节与坐标片段，坐标需核对上下文'])
 for t in sorted((queue|missing)-full):add('待采页面',t,base+quote(t),'','待获取正文')
 save(D/'pages-todo.json',sorted((queue|missing)-full))
 for k,f in [('地图','chapter-48024c04'),('地点','chapter-40329fdc'),('角色与敌人','chapter-npc-master'),('资源','chapter-service-resources'),('任务','chapter-original/numbered'),('道具','../demo/assets/jianghu/items')]:
  path=(W/(f+'.json')).resolve()
  for i,x in read(path).items():add('本地'+k,x.get('name') or i,path,'',[i,x])
 for n in ['maps','services','interactions']:
  path=R/'demo/assets/jianghu'/(n+'.json')
  data=read(path)
  for k,v in data.items():
   if k=='version':continue
   for i,x in (v.items() if isinstance(v,dict) else enumerate(v)):
    if isinstance(x,dict):add('项目配置'+k,x.get('name') or i,path,data['version'],[i,x])
 for f in (W/'orders').glob('*evidence.md'):add('项目核对记录',f.stem,f,'',f.read_text('utf-8-sig'))
 home=Path.home()/'Downloads'/'烟雨江湖'
 info={}
 for f in home.glob('*/*.csv'):
  with f.open(encoding='utf-8-sig',newline='') as h:
   for x in csv.DictReader(h):
    if x.get('SHA256'):info[x['SHA256'].lower()]=x
    elif x.get('证据图'):add('截图标注',x['状态'],f,'',x)
    elif x.get('图块') or x.get('图块名'):add('图块标注',x.get('图块') or x.get('图块名'),f,'',x)
 pics=[];errors=[];seen=set()
 previous=read(D/'images.json') if (D/'images.json').exists() else []
 def picture(p,kind,src,context):
  try:
   b=p.read_bytes();key=hashlib.sha256(b).hexdigest()
   with Image.open(p) as im:
    im.load();size=list(im.size);suffix=im.format.lower()
   dest=D/'images'/key[:2]/(key+'.'+suffix)
   dest.parent.mkdir(exist_ok=True,parents=True)
   if not dest.exists() or hashlib.sha256(dest.read_bytes()).hexdigest()!=key:dest.write_bytes(b)
   row=dict(category=kind,source=src,path=rel(dest),size=size,sha256=key,notes=context or info.get(key,{}))
   pics.append(row);seen.add(key)
   add(kind,p.name,rel(dest),'',row)
  except Exception as e:errors.append([src,str(e)])
 for p in [*home.rglob('*'),*W.glob('xiaohuan-original-*.jpg'),*(W/'reference').glob('*'),*(W/'visual-reference').glob('*'),R/'demo/assets/wangyou/actual-reference.jpg']:
  if not p.is_file() or p.suffix.lower() not in ['.png','.jpg','.jpeg','.webp','.gif']:continue
  k=('截图证据待核' if '截图证据' in p.parts else '界面参考' if '14类' in str(p) else '本地原图') if p.is_relative_to(home) else '项目参考待核'
  picture(p,k,rel(p),'')
 for folder,kind in [('item-icons','项目道具图标'),('chapter-map-source','项目地图素材'),('battle-lab-source','项目战斗素材')]:
  for p in (W/folder).rglob('*'):
   if p.suffix.lower() in ['.png','.webp','.jpeg','.jpg','.gif']:picture(p,kind,rel(p),'')
 sources={x['source'] for x in pics}
 for row in previous:
  if row['category']!='Wiki图片' and row['source'] not in sources and (R/row['path']).is_file():
   pics.append(row);seen.add(row['sha256'])
   add(row['category'],Path(row['source']).name,row['path'],'',row)
 for f in (D/'remote').glob('*.json'):
  x=read(f);picture(f.with_suffix('.bin'),'Wiki图片',x['url'],x['pages'])
  media.pop(x['url'],None)
  for a in x.get('aliases',[]):media.pop(a,None)
 save(D/'images.json',pics);save(D/'errors.json',errors)
 save(D/'media-todo.json',{u:sorted(v) for u,v in media.items()})
 for u,v in media.items():add('待采图片',unquote(u.split('/')[-1]),u,'',sorted(v))
 db.executescript("""CREATE VIRTUAL TABLE search USING fts5(title,body,content='docs',tokenize='trigram'); INSERT INTO search(search) VALUES('rebuild');""")
 stats=dict(db.execute('SELECT kind,count(*) FROM docs GROUP BY kind'))
 assert db.execute('PRAGMA integrity_check').fetchone()[0]=='ok'
 db.commit();db.close()
 (D/'building.db').replace(D/'wiki.db')
 result=dict(time=datetime.now().astimezone().isoformat(),categories=stats,uniqueImages=len(seen),imageErrors=len(errors),wikiTitles=len(full))
 save(D/'status.json',result);print(js(result))
if __name__=='__main__':build()
