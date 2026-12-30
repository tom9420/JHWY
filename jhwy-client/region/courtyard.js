function courtyard(image){
 let clue=0;
 try{clue=Number(localStorage.getItem('fz.saddle'))||0}catch{}
 function set(n){clue=n;try{localStorage.setItem('fz.saddle',String(n))}catch{}}
 return {image,spawn:[790,562],target:()=>['rack','smith','guard','back'][clue],hint:()=>['查验旧鞍','问问鞍匠','核对竹印','返回南街'][clue],
 road:[[151,720],[366,565],[822,454],[1119,346],[1155,275],[1344,214],[1352,388],[1578,461],[1430,514],[1246,629],[1002,797],[694,916],[297,898],[177,799]],
 foreground:[[[0,400],[151,469],[353,584],[401,672],[268,706],[116,695],[70,810],[246,865],[252,941],[0,941]],[[788,941],[1023,819],[1061,757],[1258,613],[1382,569],[1534,464],[1672,478],[1672,941]]],
 crowd:[['guard',4,627,510,190],['bridge',2,899,456,177],['smith',0,1290,410,178],['runner',7,1250,300,159]],
 objects:{guard:[-7,-4,'询问镖师',624,424],bridge:[8,-4,'请教徐把式',899,375],rack:[29,-7,'细看旧鞍',1470,329],smith:[19,-7,'询问鞍匠',1290,340],back:[-23,9,'返回南街',365,784]},
 hit(x,y){
  if(x>1380&&x<1640&&y>155&&y<440)return 'rack';
  if(x>488&&x<754&&y>134&&y<522)return 'guard';
  if(x>767&&x<900&&y>260&&y<465||x>368&&x<492&&y>336&&y<524)return 'bridge';
  if(x>1235&&x<1365&&y>270&&y<457)return 'smith';
 },
 act(id,{ask,seek,training,back,closePanel}){
  const leave=['告辞',closePanel],ret=['回南街',()=>seek('back')];
  if(id==='back')return back();
  if(id==='book')return ask('行旅手记',['听说镖局退回一副旧鞍，去街东的鞍架看看。','铜扣下刻有半片竹叶，问问鞍匠。','鞍匠说缺了半片的印记是镖局的，去问门前的镖师。','镖师认出了竹印。旧鞍已交还失主。'][clue],[['循迹',()=>seek(['rack','smith','guard','guard'][clue])],ret,leave]);
  if(id==='rack'){if(!clue)set(1);return ask('旧马鞍','皮面被雨水泡得发白。翻过铜扣，底下刻着半片竹叶。',[['问鞍匠',()=>seek('smith')],leave])}
  if(id==='smith'){if(!clue)return ask('鞍匠','原主留了记号。你瞧瞧铜扣底下。',[['翻看铜扣',()=>seek('rack')],leave]);
   if(clue===1)set(2);return ask('鞍匠','这半片叶是镖局的合印。另一半，在当值镖师手上。',[['去镖局',()=>seek('guard')],leave])}
  if(id==='bridge')return ask('徐把式','这木桩打得响不稀奇。棍梢停在桩前三分，你试试。',[['过两招',training],leave]);
  if(id==='guard'){if(clue===2){set(3);return ask('镖师','两片竹叶正好合上！是老周丢的那副。谢了，我替他收下。',[ret,leave])}
   return ask('镖师',clue===3?'老周已经把鞍领回去了。':'东头鞍架上有一副退回来的旧鞍。你若识得它的来处，烦请告诉我。',[[clue===3?'找徐把式':'去看旧鞍',()=>seek(clue===3?'bridge':'rack')],ret,leave])}
 }};
}
