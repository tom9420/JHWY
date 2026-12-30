"""GitHub runner only. Fetch the pinned public editor in bounded ranges."""
import hashlib
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

URL='https://download.cocos.com/CocosCreator/v3.8.8/CocosCreator-v3.8.8-win-121518.zip'
SHA='e365030aa4f24b515f499cf093cd86fdf38a0f763b5fbcacb20e96253e0fcc0b'
SIZE=1027270586
STEP=16*1024*1024
dest=Path(sys.argv[1])

def chunk(start):
 end=min(start+STEP,SIZE)-1
 for attempt in range(2):
  try:
   req=urllib.request.Request(URL,headers={'Range':f'bytes={start}-{end}'})
   with urllib.request.urlopen(req,timeout=40) as response:
    if response.status==200 and start==0:
     return False
    if response.getheader('Content-Range')!=f'bytes {start}-{end}/{SIZE}':
     raise ValueError("unexpected content range")
    with dest.open('r+b') as file:
     file.seek(start)
     for pos in range(start,end+1,1024*1024):
      n=min(1024*1024,end+1-pos)
      data=response.read(n)
      if len(data)!=n:raise IOError('short download')
      file.write(data)
    return True
  except OSError as exc:
   if attempt:raise
   print(start,str(exc),flush=True)
   time.sleep(2)

if not dest.exists():
 with dest.open('xb') as f:f.truncate(SIZE)
 if chunk(0):
  with ThreadPoolExecutor(max_workers=4) as pool:
   for i,_ in enumerate(pool.map(chunk,range(STEP,SIZE,STEP)),2):
    if i%8==0:print(i,'parts ready',flush=True)
 else:
  urllib.request.urlretrieve(URL,dest)
with dest.open('rb') as f:
 if hashlib.file_digest(f,'sha256').hexdigest()!=SHA:raise SystemExit('unexpected editor file')
print('Editor archive verified')
