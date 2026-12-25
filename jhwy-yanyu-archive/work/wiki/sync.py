from build import D,read,save,base,js,build,Image,hashlib,json,datetime,urlsplit
import time,sys,io,urllib.request,urllib.parse,urllib.error,socket,re
from urllib.robotparser import RobotFileParser
agent='YanyuLocalReference/1.0'
rules={}
last=0
failures=[]
def get(url,policy=True):
 global last
 host=urlsplit(url).hostname
 if not (url.startswith(base) or url.startswith('https://patchwiki.biligame.com/images/yanyu/')) and policy:raise ValueError(url)
 if policy and host not in rules:
  rp=RobotFileParser()
  try:rp.parse(get('https://'+host+'/robots.txt',False).decode().splitlines())
  except urllib.error.HTTPError as e:
   if e.code!=404:raise
   rp.allow_all=True
  rules[host]=rp
 if policy and not rules[host].can_fetch(agent,url):raise PermissionError(url)
 time.sleep(max(0,last+max(1.2,(rules[host].crawl_delay(agent) or 0) if policy else 0)-time.monotonic()))
 last=time.monotonic()
 with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':agent}),timeout=18) as resp:
  b=resp.read(32*1024*1024+1)
  if len(b)>32*1024*1024:raise ValueError('文件超限')
  return b
def api(**kw):
 x=json.loads(get(base+'api.php?'+urllib.parse.urlencode(dict(action='query',format='json',**kw))))
 if 'error' in x:raise ValueError(x['error'])
 return x
def log(item,e):
 failures.append([item,str(e)])
 save(D/'sync-errors.json',failures)
 if isinstance(e,(PermissionError,urllib.error.URLError,TimeoutError)) and getattr(e,'code',None)!=404:raise e
def key(s):return hashlib.sha256(s.encode()).hexdigest()
def sync():
 for name in ['pages','remote']:(D/name).mkdir(exist_ok=True)
 cursor=D/'cursor.json'
 state=read(cursor) if cursor.exists() else {}
 while True:
  x=api(generator='allpages',gapnamespace=0,gaplimit=50,prop='info',**state)
  for row in x['query']['pages'].values():
   t=row['title'];v=row['lastrevid'];p=D/'pages'/(str(row['pageid'])+'.html')
   if p.exists() and ('"wgRevisionId":'+str(v)+',') in p.read_text('utf8'):continue
   try:
    b=get(base+'index.php?oldid='+str(v))
    if b'mw-parser-output' not in b or not re.search(rb'"wgRevisionId":'+str(v).encode()+rb'\b',b):raise ValueError('正文或版本不符')
    tmp=p.with_suffix('.tmp');tmp.write_bytes(b);tmp.replace(p)
   except Exception as e:log(t,e)
  state=x.get('continue',{})
  save(cursor,state)
  if not state:break
 build()
 todo=read(D/'media-todo.json')
 jobs={u:[v,[]] for u,v in todo.items() if u.startswith('https:')}
 names=[u for u in todo if u.startswith('File:')]
 for start in range(0,len(names),25):
  group=names[start:start+25]
  try:
   q=api(titles='|'.join(group),prop='imageinfo',iiprop='url')['query']
   norm={x['to']:x['from'] for x in q.get('normalized',[])}
   for x in q['pages'].values():
    a=norm.get(x['title'],x['title'])
    if not x.get('imageinfo'):log(a,'无公开图片地址');continue
    u=x['imageinfo'][0]['url']
    pages,aliases=jobs.setdefault(u,[[],[]]);aliases.append(a);pages.extend(todo.get(a,[]))
  except Exception as e:log(group,e)
 # 文件命名空间也包括正文中未引用的截图和原尺寸配图。
 inventory=D/'file-list.json'
 files=read(inventory) if inventory.exists() else {}
 position=D/'file-cursor.json'
 state=read(position) if position.exists() else {}
 while True:
  x=api(list='allimages',ailimit=100,aiprop='url|timestamp',**state)
  for row in x['query']['allimages']:
   files[row['name']]=[row['url'],row.get('timestamp','')]
  save(inventory,files)
  state=x.get('continue',{})
  save(position,state)
  if not state:break
 for name,(u,stamp) in files.items():
  if u.startswith('https://patchwiki.biligame.com/images/yanyu/'):
   jobs.setdefault(u,[[],[]])[0].append(name+' '+stamp)
 for u,(pages,aliases) in jobs.items():
  p=D/'remote'/key(u)
  try:
   if p.with_suffix('.json').exists() and p.with_suffix('.bin').exists():
    old=read(p.with_suffix('.json'))
    if set(pages).issubset(old['pages']) and set(aliases).issubset(old['aliases']):continue
    pages=sorted(set(old['pages']+pages))
    aliases=sorted(set(old['aliases']+aliases))
   if urlsplit(u).path.lower().endswith(('.svg','.ogg','.mp3','.mp4','.pdf','.zip')):continue
   b=get(u)
   with Image.open(io.BytesIO(b)) as im:im.load()
   p.with_suffix('.bin').write_bytes(b)
   save(p.with_suffix('.json'),dict(url=u,pages=pages,aliases=aliases))
  except Exception as e:log(u,e)
 build()
 save(D/'sync-errors.json',failures)
if __name__=='__main__':
 try:sync()
 except Exception as e:
  failures.append([datetime.now().isoformat(),str(e)])
  save(D/'sync-errors.json',failures)
  sys.exit('同步中断，已有库保留。'+str(e))
