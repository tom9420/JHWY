import tempfile, pathlib, io, unittest
from unittest.mock import patch
import sync as s
from PIL import Image

class Offline(unittest.TestCase):
 def test_resume(self):
  with tempfile.TemporaryDirectory() as d,patch.object(s,'D',pathlib.Path(d)),patch.object(s,'build'),patch.object(s,'api') as api,patch.object(s,'get') as get:
   s.save(s.D/'media-todo.json',{'File:test.png':['示例']})
   b=io.BytesIO();Image.new('RGB',(2,2)).save(b,'PNG')
   url='https://patchwiki.biligame.com/images/yanyu/test.png'
   def response(**kw):
    if 'list' in kw:return {'query':{'allimages':[{'name':'test.png','url':url},{'name':'shot.png','url':url.replace('test','shot')}]}}
    if 'titles' in kw:return {'query':{'pages':{'3':{'title':'File:test.png','imageinfo':[{'url':url}]}}}}
    i=kw.get('gapcontinue',1)
    return {'query':{'pages':{'1':{'title':'测试','lastrevid':i,'pageid':i}}},**({'continue':{'gapcontinue':2}} if i==1 else {})}
   api.side_effect=response
   get.side_effect=lambda u:b.getvalue() if u.endswith('.png') else ('"wgRevisionId":'+u[-1]+',mw-parser-output').encode()
   s.sync()
   self.assertEqual(len(list((s.D/'pages').glob('*.html'))),2)
   self.assertEqual(len(list((s.D/'remote').glob('*.bin'))),2)
   get.reset_mock()
   s.sync()
   get.assert_not_called()
   self.assertFalse(s.failures)
if __name__=='__main__':unittest.main()
