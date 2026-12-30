"""Windows only. Attach before loading the packer or the browser driver."""
import ctypes as c, os, sys, runpy, threading
from pathlib import Path
from ctypes import wintypes as w
k=c.WinDLL('kernel32',use_last_error=True)
def api(name,restype,*types):
 f=getattr(k,name);f.argtypes=types;f.restype=restype;return f
def check(ok):
 if not ok:raise c.WinError(c.get_last_error())
 return ok
H=w.HANDLE;U=w.DWORD;P=c.c_size_t;Q=c.c_ulonglong
class Limits(c.Structure):
 _fields_=[('time',Q*2),('flags',U),('min',P),('max',P),('count',U),('mask',P),('priority',U),('sched',U),('io',Q*6),('process',P),('memory',P),('peak',P),('allpeak',P)]
assert c.sizeof(Limits)==144
job=check(api('CreateJobObjectW',H,H,w.LPCWSTR)(None,None))
setlimit=api('SetInformationJobObject',w.BOOL,H,c.c_int,c.c_void_p,U)
l=Limits();l.flags=0x2000|8|0x200|0x100;l.memory=2048<<20;l.process=1350<<20;l.count=16
check(setlimit(job,9,c.byref(l),c.sizeof(l)))
cpu=(U*2)(5,2500)
check(setlimit(job,15,c.byref(cpu),8))
check(api('AssignProcessToJobObject',w.BOOL,H,H)(job,H(-1)))
query=api('QueryInformationJobObject',w.BOOL,H,c.c_int,c.c_void_p,U,c.c_void_p)
def status():
 x=Limits();check(query(job,9,c.byref(x),144,None));assert x.count==16 and x.memory==l.memory and x.flags&l.flags==l.flags
 return x
status()

import time,subprocess
def available():
 mem=(Q*8)();mem[0]=64;check(k.GlobalMemoryStatusEx(mem))
 return mem[2]>>20
def watch():
 data=(P*20)()
 check(query(job,3,c.byref(data),c.sizeof(data),None))
 nodes=0
 for pid in data[1:1+c.cast(data,c.POINTER(U))[1]]:
  proc=api('OpenProcess',H,U,w.BOOL,U)(4096,False,pid)
  if not proc:continue
  s=c.create_unicode_buffer(1024);n=U(1024)
  if api('QueryFullProcessImageNameW',w.BOOL,H,U,w.LPWSTR,c.POINTER(U))(proc,0,s,c.byref(n)) and Path(s.value).name.lower()=='node.exe':nodes+=1
  api('CloseHandle',w.BOOL,H)(proc)
 return nodes
def build():
 directory=Path(sys.argv[1]).resolve()
 config=directory/'checks/web-mobile.json'
 exe=Path(sys.argv[2]).resolve()
 if not exe.is_file() or not config.is_file():raise SystemExit('Editor or stage missing')
 if (directory/'build').exists():raise SystemExit('Use a fresh stage without earlier output')
 mutex=api('CreateMutexW',H,H,w.BOOL,w.LPCWSTR)(None,True,'JHWY_South_Creator_Build')
 if not mutex or c.get_last_error()==183:raise SystemExit('Build already active')
 print('available MiB',available(),flush=True)
 if available()<4096:raise SystemExit('memory floor')
 os.environ.update(NODE_OPTIONS='--max-old-space-size=768',UV_THREADPOOL_SIZE='1')
 os.environ['TEMP']=os.environ['TMP']=str(directory/'temp-cli')
 Path(os.environ['TEMP']).mkdir(exist_ok=True)
 cache=directory/'editor-cache'
 cache.mkdir(exist_ok=True)
 os.environ.update(HOME=str(cache),USERPROFILE=str(cache),APPDATA=str(cache),LOCALAPPDATA=str(cache),ELECTRON_ENABLE_LOGGING='1')
 log=directory/'cli.log'
 start=time.monotonic()
 with log.open('w',encoding='utf8') as out:
  p=subprocess.Popen([str(exe),'--disable-crash-reporter','--crash-dumps-dir='+str(cache),'--user-data-dir='+str(cache),'--enable-logging=file','--log-file='+str(directory/'electron.log'),'--disable-gpu','--project',str(directory),'--build','configPath='+str(config)],cwd=directory,creationflags=subprocess.CREATE_NO_WINDOW,stdout=out,stderr=subprocess.STDOUT)
  peak=0
  while p.poll() is None:
   time.sleep(.2)
   peak=max(peak,watch())
   if peak>2 or available()<3072 or status().allpeak>2010<<20 or time.monotonic()-start>360:
    print('stop',peak,status().allpeak>>20,flush=True)
    os._exit(90)
 print('Creator exit',p.returncode,'seconds',int(time.monotonic()-start),'peak node',peak,'peak MiB',status().allpeak>>20)
 web=directory/'build/web-mobile'
 if p.returncode != 36 or not (web/'index.html').is_file():
  print('Editor failed; inspect the isolated log')
  sys.exit(1)
 import hashlib
 if not any(b'jhwy.south.creator.offline.1' in file.read_bytes() for file in web.rglob('*.js')):
  raise SystemExit('Unexpected scene in build')
 (web/'SHA256SUMS').write_text(''.join(hashlib.sha256(f.read_bytes()).hexdigest()+'  '+f.relative_to(web).as_posix()+'\n' for f in sorted(web.rglob('*')) if f.is_file()),encoding='utf8')
build()
