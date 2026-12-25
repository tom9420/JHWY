import json, sqlite3
from pathlib import Path

root = Path(__file__).resolve().parent
kind = 'Wiki网页摘记'

def rows():
    data = json.loads((root/'web-notes.json').read_text('utf-8-sig'))
    for x in data:
        body = {'检索日期':'2026-12-23','原页':x['title']}
        for key, label in [('sections','部分章节'), ('points','地点、横坐标、纵坐标、表列数值、检索行号'), ('fields','属性、值、检索行号'), ('notes','核对记录')]:
            if x.get(key):
                body[label] = x[key]
        if len(body)>2:
            yield kind,x.get('name',x['title']),x['url'],x.get('rev') or '未知',json.dumps(body,ensure_ascii=False)

if __name__ == '__main__':
    entries=list(rows())
    assert entries
    media=json.loads((root/'media-todo.json').read_text('utf8'))
    for url,refs in json.loads((root/'web-media.json').read_text('utf8')).items():
        media[url]=sorted(set(media.get(url,[])+refs))
    db=sqlite3.connect((root/'wiki.db').as_uri()+'?mode=rw',uri=True)
    with db:
        db.execute('DELETE FROM docs WHERE kind=?',(kind,))
        db.executemany('INSERT INTO docs VALUES(?,?,?,?,?)',entries)
        from urllib.parse import unquote
        db.execute("DELETE FROM docs WHERE kind='待采图片'")
        db.executemany('INSERT INTO docs VALUES(?,?,?,?,?)',(('待采图片',unquote(url.split('/')[-1]),url,'未知',json.dumps(refs,ensure_ascii=False)) for url,refs in media.items()))
        db.execute("INSERT INTO search(search) VALUES('rebuild')")
        db.execute("INSERT INTO search(search,rank) VALUES('integrity-check',1)")
        assert db.execute('PRAGMA integrity_check').fetchone()[0]=='ok'
    stats=root/'status.json'
    data=json.loads(stats.read_text('utf8'))
    data['categories'][kind]=len(entries)
    data['categories']['待采图片']=len(media)
    (root/'media-todo.json').write_text(json.dumps(media,ensure_ascii=False),'utf8')
    stats.write_text(json.dumps(data,ensure_ascii=False),'utf8')
    print(len(entries),db.execute('SELECT count(*) FROM docs').fetchone()[0])
    db.close()
