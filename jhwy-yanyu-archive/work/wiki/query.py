import sqlite3,argparse
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument('word',nargs='?')
p.add_argument('--kind',default='')
p.add_argument('--limit',type=int,default=12)
p.add_argument('--full',action='store_true')
args=p.parse_args()
db=sqlite3.connect(Path(__file__).with_name('wiki.db').as_uri()+'?mode=ro',uri=True)
def query(s):
 s=s.strip()
 if not s:return
 where='rowid in (select rowid from search where search match ?)' if len(s)>=3 else '(instr(title,?) or instr(body,?))'
 params=['"'+s.replace('"','""')+'"'] if len(s)>=3 else [s,s]
 sql=' from docs where '+where+' and instr(kind,?)'
 params.append(args.kind)
 print('命中',db.execute('select count(*)'+sql,params).fetchone()[0])
 for k,t,f,v,b in db.execute('select *'+sql+' order by (title=?) desc,(kind like "待采%"),(instr(title,?)>0) desc,length(body) limit ?',params+[s,s,args.limit]):
  start=max(0,b.find(s)-60)
  print(f'\n[{k}] {t}  版本/修订 {v}\n{f}\n',b if args.full else b[start:start+210])
if args.word:query(args.word)
else:
 while True:
  s=input('搜索关键词，回车退出 > ')
  if not s.strip():break
  query(s)
