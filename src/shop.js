function mascot(a,x,y,r){
 const {g,circle,poly,line}=a
 g.save();g.translate(x,y);g.scale(r/100,r/100)
 circle(0,0,99,'#192443');circle(0,1,88,'#007e76');circle(0,1,82,black)
 for(let j of [-1,1]){
 poly([[74*j,7],[68*j,-73],[20*j,-32]],j<0?'#f06422':'#17213d')
 poly([[60*j,-29],[63*j,-61],[39*j,-34]],'#ffac86')
 }
 g.beginPath();g.ellipse(0,9,76,54,0,0,2*pi);g.fillStyle=paper;g.fill()
 for(let j of [-1,1]){
 g.beginPath();g.ellipse(43*j,-20,33,25,.65*j,0,pi*2);g.fillStyle=j==1?black:'#eb581f';g.fill()
 circle(47*j,23,9,'#ff996e')
 g.beginPath();g.arc(27*j,14,12,pi+.36,2*pi-.36);g.lineWidth=6;g.strokeStyle=black;g.stroke()
 for(let k=0;k<2;k++)line([[59*j,16+k*11],[83*j,13+18*k]],black,3)
 a.rect(j*78-8,-13,17,39,mint,8)
 }
 circle(0,18,5,black)
 line([[-14,24],[-8,29],[0,24],[8,29],[14,24]],black,4)
 poly([[-4,-57],[-24,-83],[-10,-81],[1,-65],[16,-90],[42,-89],[6,-61]],mint)
 g.restore()
}
const adcat=texture('MIKE poster',550,921,a=>{
 let {rect,circle,text,grad}=a;rect(0,0,550,921,grad(0,0,0,921,'#ee4724','#bf281f'));rect(0,513,550,408,'#182437')
 circle(275,343,225,lemon);mascot(a,275,336,200);text('炭酸と夏のレコード',275,64,36,paper)
 text('MIKE',275,647,130,'#fff8e8',900);text('ソ ー ダ',275,748,54,lemon);rect(57,825,436,5,mint);text('Y U N A G I   •   1 9 8 2',275,869,23)
})
const catFes=texture('Night market',520,890,a=>{
 let {rect,circle,text}=a;rect(0,0,520,890,'#ffdc27');rect(0,0,520,61,black);text('YUNAGIZAKA  /  SUMMER',260,32,24,paper)
 circle(260,314,216,'#fff2d5');mascot(a,260,319,191)
 rect(0,558,520,138,black);text('夕凪坂夜市',260,629,84,'#fff2c4',900);text('8.22  土   17:00 — 21:30',260,763,37,black)
 text('S U M M E R     M A R K E T',260,835,22,black)
})
const firework=texture('Fireworks',520,890,({g,rect,text,line,grad})=>{
 rect(0,0,520,890,grad(0,0,0,890,'#1d1937','#6b2534','#d9401e'));for(let [x,y,r] of [[111,243,207],[431,400,177],[320,96,110],[59,540,113]]){
 for(let j=0;j<96;j++){let a=j*pi/48,c=pick(['#f98e59','#fff1be','#ffb973']);for(let d=.23;d<1;d+=.15){let f=d+range(-.08,.01);line([[x+cos(a)*r*f,y+sin(a)*r*f+31*d*d],[x+cos(a)*r*(f+.093),y+sin(a)*r*(f+.09)+30*d*d]],c,range(1,3))}}}
 rect(207,52,106,568,'#ffdfaa');Array.from('夕凪花火大会').forEach((s,i)=>text(s,260,109+90*i,72,'#442137'));text('8.15  SAT',260,726,83,'#ffdfbf');text('YŪNAGI  FIREWORKS  FESTIVAL',260,816,24)
})
const names=['Cóla','SODA','レモン','緑 茶','LAGO','MIKE','COFFEE','桃','ラムネ','LIME','MELON','むぎ茶']
const cans=['#d83126','#1462bb','#fcad10','#54842d','#148b99','#eee4ba','#312536','#ef5b56','#d4ecec','#97b719','#1b745a','#8a412d']
function canTex(j){return texture('drink '+j,132,200,({rect,text,grad,line,circle})=>{
 let fg=[2,5,8,9].includes(j)?'#143852':'#fff4ce';rect(0,0,132,200,cans[j]);rect(0,0,132,200,grad(0,0,132,0,'#02032a66','#ffffff4a','#ffffff00','#22305311','#0b0a2477'))
 line([[4,57],[66,51],[131,56]],fg,2);rect(3,143,128,2,fg);rect(8,151,119,1,fg)
 text(names[j],66,95,41,fg,900,126);text(j%2?'S P A R K L I N G':'Y U N A G I',66,122,10,fg);text('350ml',68,169,12,fg);circle(64,30,9,fg)
})}
function catModel(){
 cyl(0,.009,0,.242,.037,ink,0,0,36);cyl(0,.032,0,.227,.017,gold,0,0,36)
 orb(0,.18,0,.21,.164,.182,0xffe6cc,'GLOSS',26)
 for(let k of [-1,1]){
 let patch=k==1?navy:0xf66a21
 orb(k*.092,.269,-.046,.101,.068,.114,patch,'',16,.31*k)
 local(k*.13,.306,-.012,0,()=>{
 cyl(0,.019,0,.069,.137,patch,0,0,8,'',.077)
 meshTri([[-.037,-.023,-.057],[.037,-.023,-.057],[0,.058,-.019]],0xffac90)
 },-.27*k)
 path(Array.from({length:9},(_,i)=>[k*(.071+.032*cos(pi*i/8)),.179+.021*sin(pi*i/8),-.173+.012*cos(pi*i/8)]),.007,ink)
 orb(.118*k,.145,-.147,.023,.013,.009,0xff9982)
 for(let i=0;i<2;i++)rod([k*.147,.15-i*.02,-.129],[k*.215,.153-i*.036,-.139],.004,ink)
 cyl(.206*k,.196,.003,.086,.047,ink,0,H,28)
 cyl(.237*k,.196,.003,.071,.019,teal,0,H,28)
 cyl(.25*k,.196,.003,.044,.013,gold,0,H,28,'GLOW')
 }
 orb(0,.154,-.181,.016,.011,.006,ink)
 path([[-.036,.144,-.179],[-.019,.133,-.184],[0,.142,-.184],[.019,.133,-.184],[.036,.144,-.179]],.005,ink)
 path(Array.from({length:17},(_,i)=>[.212*cos(i*pi/16),.203+.177*sin(i*pi/16),.023]),.018,0x007571)
 orb(.036,.398,-.033,.061,.014,.026,teal,'',12,.52);orb(-.024,.394,-.03,.037,.01,.019,0x599d3b,'',12,-.62)
}
function vendor(x,z,color,idx){
 begin(idx?'自販機 ｜ tangerine':'自販機 ｜ turquoise')
 local(x,0,z,H,()=>{
 let tx=idx?'#ff5913':'#04d4ad',hi=idx?0xffea7a:0x71fff2;
 soft(0,1.06,0,1.382,2.052,.873,.061,ink)
 box(0,1.095,.036,1.394,1.95,.712,color);box(0,1.135,-.381,1.409,1.948,.088,navy)
 box(0,1.391,-.449,1.361,1.406,.051,0x101933)
 for(let k of [-1,1]){
 box(k*.621,.071,0,.093,.128,.633,ink)
 soft(k*.658,1.084,-.481,.085,1.988,.106,.027,color,'GLOSS')
 for(let j of [1.035,1.39,1.745]){box(.613*k,j,-.57,.031,.251,.029,hi,'GLOW')}
 for(let y of [.724,1.945])cyl(k*.662,y,-.541,.017,.023,edge,H,0,9)
 box(k*.697,1.23,0,.055,1.359,.571,navy)
 face(k*.727,1.24,0,.548,1.127,adcat,k*H)
 for(let t of [-1,1])box(k*.7,1.246,t*.343,.059,1.586,.064,steel)
 }
 let banner=(key)=>texture('MIKE marquee '+key,960,130,a=>{
 a.rect(0,0,960,130,tx);a.rect(11,13,938,104,black);a.poly([[12,13],[282,13],[194,117],[12,117]],tx);a.poly([[210,13],[255,13],[181,117],[131,117]],lemon)
 mascot(a,73,66,56);a.text('MIKE',399,73,101,'#fffae0',900);a.text('ソーダ',662,72,60,'#ffdb40',900)
 a.rect(803,13,142,104,tx);a.text('24H',878,49,38,black);a.text('冷たい',875,91,25,black)
 })
 panel(0,2.007,-.524,1.38,.218,banner(idx),.092,.015,color)
 for(let j=0;j<3;j++){
 let y=.86+j*.358
 soft(0,y-.006,-.533,1.24,.111,.151,.011,0x202536)
 box(0,y+.051,-.613,1.188,.041,.012,lit,'GLOW')
 for(let i=0;i<12;i++){
 let u=(i-5.5)*.097,code=(j*4+i+idx*5)%12,bt=(j==2&&i<8)||(j==1&&i%4==2),r=bt?.036:.04,h=bt?.173:.197,c=parseInt(cans[code].slice(1),16),v=y+.081+h*.5
 cyl(u,v,-.532,r,h,c,0,0,12,'GLOSS');cyl(u,y+.081,-.532,r,.009,edge)
 if(bt){
 cyl(u,v+h*.5+.022,-.532,r,.047,c,0,0,12,'GLOSS',.47);cyl(u,v+h*.5+.057,-.532,.018,.027,[gold,white,red][i%3])
 }else cyl(u,v+h*.5,-.532,r,.01,0xbabfc8)
 let geom=cached('labelwrap',()=>new T.CylinderGeometry(1,1,1,12,1,true,-pi*.501,pi*1.002))
 add(geom,u,v,-.532,0xffffff,'FLAT',canTex(code),0,0,0,r+.0006,h*.927,r+.0006)
 face(u,y+.051,-.62,.087,.036,label('price'+i%3,'¥'+(120+i%3*10),'#fff5c3',black,2.62,72))
 orb(u,y-.014,-.616,.033,.019,.008,ink,'',8)
 orb(u,y-.014,-.626,.023,.011,.006,i%5||j!=0?hi:red,'GLOW',8)
 }
 }
 panel(-.149,.631,-.512,.958,.243,banner(idx),.112,.022,ink)
 soft(.48,.475,-.508,.276,.516,.184,.036,steel)
 box(.474,.638,-.606,.202,.064,.018,ink)
 box(.474,.639,-.618,.155,.022,.015,aqua,'GLOW')
 cyl(.479,.482,-.618,.077,.028,ink,H,0,24);ring(.479,.482,-.641,.058,.008,teal)
 box(.479,.482,-.647,.015,.075,.006,edge)
 box(.476,.317,-.609,.139,.057,.019,ink)
 soft(-.148,.342,-.495,.913,.256,.125,.042,steel)
 soft(-.148,.342,-.547,.804,.184,.048,.019,ink)
 box(-.148,.373,-.579,.709,.088,.017,navy);box(-.148,.317,-.58,.704,.012,.013,edge)
 for(let j=0;j<3;j++)box(-.397,.132+j*.024,-.449,.483,.013,.028,navy)
 if(!idx)local(-.411,2.135,-.297,-.805,catModel)
 })
 finish()
}
vendor(-.037,9.088,0x00b9a3,0)
vendor(-.037,10.563,0xff4c13,1)
begin('リサイクル ｜ bins and safety box')
local(-.02,0,7.929,H,()=>{
 soft(0,.566,0,.736,1.031,.701,.045,0x17465a)
 box(0,.074,0,.75,.139,.726,ink);soft(0,1.045,0,.765,.236,.729,.048,steel)
 soft(0,1.044,-.024,.78,.153,.709,.028,0xe39921)
 for(let i of [-1,1]){cyl(.179*i,1.05,-.39,.106,.036,ink,H,0,24);ring(.179*i,1.05,-.419,.103,.012,i==1?0xffd03b:teal)}
 panel(0,.823,-.361,.646,.126,label('recycle','カン ・ ビン    ペットボトル',paper,black,6.1,49),.034,.009)
 box(-.36,.611,0,.021,.525,.52,navy)
 face(-.377,.606,0,.44,.402,label('recycle side','♻','#135063','#d2e5db',1.04,97),-H)
 face(-.377,.819,0,.438,.086,label('recycleletter','リサイクル','#135063',paper,5.7,68),-H)
 box(-.362,.236,0,.022,.079,.381,ink)
})
local(.386,0,11.743,H,()=>{box(0,.791,0,.18,1.582,.189,red);panel(0,1.262,-.122,.235,.387,rescue,.071,.011,red)})
finish()
begin('ベンチ ｜ molded seats and headphones')
local(.063,0,13.91,H,()=>{
 trans.scale(new T.Vector3(.911,1,1))
 for(let y of [.247,.359])box(0,y,0,3.915,.092,.143,navy)
 for(let x of [-1.55,0,1.55]){box(x,.194,0,.092,.334,.14,steel);box(x,.047,0,.147,.081,.648,steel)}
 for(let i=0;i<7;i++){
 let x=(i-3)*.563,c=[0xee5714,0xfc6017,0xffb416,0xef5117,0xe8511d,0xffb61d,0xe65114][i]
 local(x,0,0,0,()=>{
 soft(0,.441,0,.548,.132,.53,.064,c,'GLOSS',-.042)
 soft(0,.673,.226,.548,.564,.144,.07,c,'GLOSS',-.185)
 soft(0,.532,.117,.539,.144,.201,.061,c,'GLOSS',-.62)
 for(let f of [-1,1]){cyl(f*.207,.5,-.188,.008,.012,edge);cyl(f*.185,.762,.161,.007,.017,edge,H,0,8)}
 if(i%3===0||!i){box(-.279,.501,.045,.048,.317,.06,navy);soft(-.279,.66,0,.078,.054,.492,.024,navy)}
 })
 }
 box(1.974,.481,.029,.046,.341,.059,navy);box(1.978,.659,0,.079,.056,.488,navy)
 local(.56,.534,-.09,.3,()=>{
 path(Array.from({length:21},(_,i)=>[.119*cos(i*pi/20),.018,.128*sin(i*pi/20)]),.016,ink)
 for(let k of [-1,1]){cyl(k*.113,.023,0,.055,.044,navy,0,0,20);ring(k*.113,.052,0,.039,.009,red,H);cyl(k*.113,.053,0,.024,.012,teal)}
 path([[-.112,0,0],[-.189,0,.036],[-.17,.001,.129],[-.09,.002,.156],[-.058,0,.09],[-.065,0,-.096]],.004,ink)
 soft(-.103,.002,-.119,.147,.023,.079,.009,ink);box(-.103,.016,-.119,.094,.005,.064,teal)
 })
 local(1.153,.53,-.03,-.37,()=>{box(0,0,0,.211,.021,.271,navy);face(0,.012,0,.199,.249,catFes,0,-H)})
})
finish()
begin('ポスター ｜ summer festival')
local(0,0,16.755,H-.096,()=>{
 for(let k of [-1,1]){box(k*.7,.957,0,.08,1.881,.084,navy);box(k*.7,.082,0,.17,.154,.486,steel)}
 soft(0,1.126,0,1.793,1.552,.146,.045,navy)
 for(let k of [-1,1]){face(k*.417,1.133,-.076,.808,1.415,k===-1?firework:catFes);face(k*.417,1.133,.076,.805,1.415,k==1?firework:catFes,pi)}
 box(0,1.913,0,1.956,.077,.227,steel)
})
finish()
