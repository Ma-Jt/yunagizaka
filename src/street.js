const lp=texture('vinyl face',768,768,({circle,g,line})=>{
 circle(384,384,384,'#181c38')
 for(let i=10;i<22;i++)circle(384,384,0,'#111')
 for(let r=363;r>126;r-=13){g.beginPath();g.arc(384,384,r,0,pi*2);g.strokeStyle=r%3?'#303654':'#4f5171';g.lineWidth=2.5;g.stroke()}
 for(let start of [.2,pi+.2]){
 g.fillStyle='#c2deff44';g.beginPath();g.moveTo(384,384);g.arc(384,384,374,start,start+.2);g.fill()
 }
 circle(384,384,169,'#b82e32');circle(384,384,108,'#ed5820');circle(384,384,45,lemon);circle(384,384,29,black)
})
const recordSign=texture('Onpa Records',1536,384,({rect,circle,text,poly,grad})=>{
 rect(0,0,1536,384,grad(0,0,0,384,'#ff6820','#e32e17'))
 poly([[0,0],[326,0],[243,384],[0,384]],'#ffb71f')
 circle(139,188,118,black);circle(139,188,48,'#f84518');circle(139,188,7,paper)
 rect(275,279,1217,76,black)
 text('音波レコード',880,179,171,'#932815',900,1089);text('音波レコード',874,169,171,paper,900,1089)
 text('O N P A   R E C O R D S   •   S I N C E   1 9 8 2',887,320,36,'#ffda61',900)
})
const storeTag=texture('Shop',780,218,({rect,text})=>{
 rect(0,0,780,218,black);text('ONPA RECORDS',390,57,53,lemon);rect(7,98,766,114,lemon)
 for(let [i,c,n] of [[0,mint,'ROCK'],[1,citrus,'JAZZ'],[2,paper,'POPS']]){rect(16+253*i,106,242,97,c);text(n,137+253*i,158,39,black)}
})
const sale=texture('sale flag',150,373,({rect,text,circle})=>{rect(0,0,150,373,'#fa471a');text('中古',75,47,42,paper);circle(75,171,69,black);circle(75,171,28,citrus);rect(0,268,150,105,lemon);text('SALE!',75,318,42,black)})
const catflag=texture('Night',162,337,a=>{a.rect(0,0,162,337,'#0cd2ac');mascot(a,81,87,73);a.text('夜市',81,210,61,black);a.rect(0,269,162,80,black);a.text('8.22',81,303,38,lemon)})
const fan=texture('AC unit',272,224,({circle,rect,line})=>{
 rect(0,0,272,224,'#c1c1c9');circle(109,112,103,'#252c46');for(let i=0;i<14;i++){let p=pi*2*i/14;line([[109,112],[109+101*sin(p),112+101*cos(p)]],'#999fb1',4)}for(let r=36;r<=97;r+=17){for(let i=0;i<32;i++){let a=i*pi/16,b=a+pi/16;line([[109+r*sin(a),112+r*cos(a)],[109+r*sin(b),112+r*cos(b)]],'#63697a',4)}}
 circle(109,112,17,'#b0b1b9');rect(223,25,28,169,'#7a8195')
})
function railing(x,y,s,w,h=.49){
 for(let j=0;j<=Math.ceil(w/1.4);j++)box(x-w/2+j*w/Math.ceil(w/1.4),y+h*.5,s,.046,h,.053,navy)
 for(let i of [h,h*.53])box(x,y+i,s,w,.053,.05,ink)
}
function ac(x,y,s){
 box(x,y,s,.991,.751,.693,0xb5b1bd)
 face(x,y,s-.351,.912,.682,fan)
 box(x+.261,y+.139,s-.366,.183,.051,.021,edge)
}
function awning(x,y,s,w,c,n=14){
 for(let i=0;i<n;i++){
 let X=x-w/2+(i+.5)*w/n
 box(X,y,s,w/n+.001,.07,.97,i%2?c:0xfbe3d8,'',-.23)
 box(X,y-.201,s-.46,w/n+.001,.199,.067,i%2?c:0xdccdc6)
 }
}
function shopshell(w,c,y){
 box(0,(y-5.3)*.5,3.39,w,y+5.3,6.87,c,'OUT')
 box(0,y,3.38,w+.18,.139,7.09,steel)
 box(0,y+.088,-.115,w+.249,.067,.153,edge)
 for(let v of [1.81,-1.31,-4.46]){
 let cnt=Math.floor((w-.55)/1.229),d=(w-.82)/cnt
 for(let i=0;i<cnt;i++){
 let u=-(w-.82)*.5+(i+.5)*d
 box(u,v,-.077,d-.048,2.041,.163,navy)
 box(u,v,-.174,d-.173,1.861,.042,pick([0x1a2b44,0x2c3f57,0x28354e,0x202f44]),'GLASS')
 box(u,v+.336,-.219,d-.059,.047,.071,steel)
 box(u,v+.797,-.208,d*.63,.042,.062,i%5?gold:0xffdd95,'FLAT')
 }
 box(0,v-1.162,-.078,w+.196,.17,.496,steel)
 box(0,v-1.056,-.279,w+.21,.067,.193,0xe89962)
 }
}
function lampRow(w,y,s,n=4){
 for(let i=0;i<n;i++){
 let x=-w*.47+w*.94/(n-1)*i
 rod([x,y,s+.287],[x,y+.32,s-.37],.033,ink)
 box(x,y+.282,s-.33,.49,.083,.225,navy,'',-.454)
 box(x,y+.238,s-.354,.397,.071,.212,0xffd152,'GLOW',-.454)
 }
}
function store(){
 begin('音波レコード ｜ record shop')
 local(20.54,0,23.77,-H,()=>{
 shopshell(6.98,0xad452d,4.81)
 railing(0,4.921,.089,6.96,.472)
 for(let k of [-1,1]){box(k*3.227,.617,-.141,.169,8.216,.205,red);box(k*3.232,2.264,-.319,.078,4.411,.081,gold)}
 for(let j=0;j<2;j++)ac(-2.28,5.28+.789*j,.57)
 let y=3.77
 box(0,y,-.291,6.508,1.878,.656,ink)
 panel(0,y,-.64,6.367,1.748,recordSign,.215,.045,red)
 for(let k of [-1,1])face(k*3.267,y,-.332,.572,1.578,sale,k*H)
 lampRow(5.97,4.712,-.501)
 awning(0,-2.913,-.689,6.513,0xd8482a,18)
 awning(0,.61,-.512,6.41,0xb3371f,14)
 for(let j=0;j<25;j++)orb(-3+.246*j,2.701,-.424,.033,.049,.035,[gold,teal,red,white][j%4],'GLOW',6)
 for(let i=0;i<7;i++)face(-2.772+i*.909,1.498,-.303,.671,1.145,[adcat,sale,firework,catFes,storeTag,adcat,firework][i],0,0,'FLAT')
 for(let z of [0,-3.31]){
 box(0,z+.527,-.474,6.82,.166,1.134,0xa44231)
 railing(0,z+.594,-.914,6.81,.713)
 }
 panel(-.461,-.243,-.889,4.324,1.133,storeTag,.222,.05,ink)
 for(let k=0;k<4;k++){
 let x=-2.052+1.184*k
 box(x,-2.343,-.678,1.118,.633,.797,0x134254)
 box(x,-2.31,-1.099,.877,.32,.044,0x009587)
 box(x-.148,-2.235,-1.135,.394,.087,.038,gold)
 for(let j=0;j<12;j++)box(x-.412+.074*j,-1.792,-.696,.087,.781,.492,pick([gold,red,white,green,0x2456a2,0xff8a27,ink]),'',0,0,-.117)
 }
 for(let k of [-1,1]){
 let u=k*3.043
 rod([u,-2.711,-.83],[u,-.527,-.83],.031,ink)
 panel(u,-1.613,-.934,.658,1.671,sale,.091,.02)
 }
 for(let x of [-1.21,1.213]){rod([x,4.677,.272],[0,6.689,.14],.084,ink);rod([x,4.677,.272],[x,6.308,.272],.046,ink)}
 for(let i=0;i<19;i++)box(3.76,-3.186+.263*i,-1.89+.242*i,.866,.159,.294,navy)
 })
 finish()
 begin('レコード ｜ neon vinyl and stylus')
 local(20.59,6.915,23.77,-H,()=>{
 cyl(0,0,0,1.923,.284,ink,H,0,80)
 face(0,0,-.15,3.814,3.814,lp,0,0,'FLAT CUT')
 ring(0,0,-.178,1.864,.019,0xffd956,0,0,'GLOW',100)
 for(let i=0;i<18;i++){let p=i*pi/9;orb(cos(p)*1.853,sin(p)*1.853,-.193,.045,.034,.034,gold,'GLOW',7)}
 path([[1.531,1.31,-.265],[1.311,.117,-.265],[.778,-.596,-.265]],.069,0xadb8c3)
 cyl(1.531,1.291,-.256,.204,.185,red,H,0,22);cyl(1.531,1.291,-.356,.132,.049,gold,H,0,20,'GLOW')
 box(.826,-.573,-.31,.359,.217,.116,gold,'FLAT',0,0,.838)
 })
 finish()
 begin('純喫茶 ｜ café and shopping street')
 local(21.089,0,15.756,-H,()=>{
 shopshell(7.4,0x007c73,5.12)
 panel(0,3.561,-.424,6.994,1.298,label('cafe','純喫茶    夕 な ぎ','#005c52','#fff0c9',6,58),.219,.03,green)
 lampRow(6.56,4.211,-.45,4);awning(0,1.31,-.58,6.962,green);awning(0,-2.682,-.663,7.41,green)
 for(let i of [-2,-1,0,1,2]){rod([i*1.355,1.25,-.77],[i*1.355,.74,-.77],.011,ink);orb(i*1.355,.64,-.77,.15,.255,.15,0xffb54c,'GLOW');box(i*1.358,-.134,-.63,1.281,.738,.062,green);ring(i*1.358,-.138,-.674,.198,.016,white)}
 for(let k of [-1,1])ac(k*2.659,5.624,1.23)
 })
 for(let i=-5;i<=12;i++){
 if(i===0||i===-1)continue
 let w=range(6.9,7.54),x=range(21.984,24.49),z=23.94+i*7.754,c=pick([0x9893a6,0xbb8179,0xb7bfca,0x557781,0xceb596,0x9f5743,0x73838d])
 local(x,0,z,-H,()=>{
 let h=range(2.604,3.34);shopshell(w,c,h);railing(0,h+.12,.38,w-.21,.652)
 if(i%2===0)ac(-1.217,h+.481,.51)
 if(i%4==2){panel(0,2.421,-.339,4.625,.98,label('booktown','汐月書店　 BOOKS','#214656','#ffeeae',5.5,56),.244,.04,ink);lampRow(4.28,2.948,-.454,3)}
 awning(0,-1,-.636,w-.25,pick([red,navy,green,0x499594]))
 box(.14,1.06,-.199,w*.927,.176,.179,0xb5543c)
 for(let k of [-1,1])box(k*(w/2-.283),-.722,-.183,.139,7.283,.146,steel)
 })
 }
 finish()
}
store()
begin('汐月書店 ｜ book kiosk')
local(-11.21,0,5.45,H,()=>{
 box(0,1.15,0,3.916,2.3,1.546,0x774938)
 box(0,2.304,0,4.23,.243,1.745,navy);box(0,2.308,-.887,4.182,.126,.037,gold,'GLOW')
 panel(0,1.957,-.881,4.09,.497,label('booktown','汐月書店　 BOOKS','#214656','#ffeeae',5.5,56))
 for(let j=0;j<4;j++){
 box(.766,.388+.338*j,-.919,2.03,.063,.32,ink)
 for(let k=0;k<23;k++)box(-.195+k*.087,.577+.338*j,-.87,.079,range(.177,.336),.234,pick([cream,gold,red,teal,0x634248,navy]))
 }
 face(-1.079,1,-.798,1.374,1.229,firework)
})
finish()

begin('住宅街 ｜ skyline')
box(0,-5.51,17,371,.25,351,0x534962)
for(let z of [104,-62])for(let x=-87;x<=87;x+=9.67){
 let h=range(4.37,21.88);box(x,h*.5-4.27,z,10,h+4.46,10,0xa591ae)
 for(let j=0;j<4;j++)box(x,h-7.37-2.093*j,z+(z<0?5.02:-5.02),9.194,.766,.041,0x686e93)
}
for(let [x,n] of [[32,14],[49,15],[73,18],[-20,14],[-37,17]]){
 let side=x<0?1:-1
 for(let i=-6;i<n;i++){
 let w=range(7.8,11.96),z=i*10.423+range(-2,2),h=range(5.08,13.29)+Math.max(0,Math.abs(x)-31)*.207,c=pick([0xaca5b8,0xcdb4b4,0x96a1c5,0xc4c4ce,0x838fae,0xd5baa7])
 if(x>0&&z>17&&z<44)h*=.596
 if(x>0&&Math.abs(z-(19+(x-3)*1.191))<.55*x+3)h=Math.min(h*.47,4.01+(x-30)*.16)
 local(x+range(-1.71,1.611),0,z,side*H,()=>{
 box(0,(h-5.3)*.5,5.8,w,h+5.3,11.7,c,'OUT');box(0,h,5.75,w+.229,.208,12,edge,'OUT')
 box(w*.18,h+.631,4,w*.391,1.161,4,c,'OUT')
 for(let i=0;i<2;i++)box((-i+.86)*w*.37,h*.29,-.012,.014,h*1.126,.022,steel);
 if(i%3)rod([w*.3,h,1],[w*.3,h+2.391,1],.038,navy)
 for(let j=0;j<(h+2.48)/2.424;j++){
 let y=h-1.517-j*2.38
 box(0,y-.63,-.153,w+.067,.118,.334,edge)
 for(let k=-2;k<=2;k++)box(w*k/5.436,y,-.12,w*.144,.843,.168,pick([0x65769a,0x535b76,0x7384a1,0x697797,0xffc994]))
 }
 })
 }
}
finish()
begin('電波塔 ｜ television mast')
local(54.271,0,93,0,()=>{
 for(let k of [-1,1])for(let l of [-1,1]){
 let last=[4.31*k,-2,4.31*l]
 for(let i=0;i<14;i++){
 let r=4.31*Math.exp(-i*.215),q=[r*k,i*1.522,l*r]
 rod(last,q,.141,i%5<3?0xf73821:white)
 if(i){rod(last,[-r*k,i*1.522,l*r],.063,red);rod(q,[r*k,i*1.522,-l*r],.081,white)}
 last=q
 }
 }
 for(let [y,r] of [[10.55,3.711],[17.21,1.42]]){cyl(0,y,0,r,1.016,edge,0,0,12);cyl(0,y+.544,0,r+.124,.176,white);cyl(0,y-.514,0,r,.281,red)}
 for(let i=0;i<11;i++)cyl(0,19.3+i*.819,0,.265-i*.017,.823,i%2?white:0xff250d,0,0,8)
 orb(0,28.084,0,.149,.143,.149,red,'GLOW')
})
finish()
// Small irregular clusters of hand-painted leaves on crossing planes around a branching crown
const leaves=Array.from({length:5},(_,j)=>texture('foliage '+j,448,254,({poly,g,line})=>{
 const palettes=[['#102f40','#11504b','#14604c','#20744f','#41893b','#7caa40','#b5cd55'],['#163c43','#005448','#00644b','#24803d','#469c41','#87b93c','#c8de63'],['#1b3445','#10454a','#0c5a54','#266949','#187e4c','#66ac36','#99c74b'],['#11364a','#125a54','#06724a','#378647','#78a838','#bbca43','#ffe483'],['#0f3448','#134150','#18544d','#036549','#238349','#5b9d39','#b5ce51']]
 let colors=palettes[j]
 const spots=[]
 for(let i=0;i<35;i++){
 let a=rand()*pi*2,r=Math.sqrt(rand()),x=222+173*r*cos(a),y=127+77*r*sin(a)
 spots.push([x,y,range(26,59)])
 line([[230,217],[(x+204)/2,y*.4+111],[x,y]],'#3b3f38',2.2)
 }
 for(let [x,y,r] of spots){g.fillStyle=colors[Math.floor(range(0,2.9))];g.beginPath();g.ellipse(x,y,r*.81,r*.605,rand()*.7,0,2*pi);g.fill()}
 for(let [x,y,r] of spots.sort((a,b)=>b[1]-a[1])){
 for(let i=0;i<100;i++){
 let a=rand()*pi*2,l=r*Math.sqrt(rand()),u=x+1.07*l*cos(a),v=y+l*.82*sin(a),p=range(-1.04,1.04),w=range(4,14)
 let m=(y-v)/r*2.04+3.02+(108-y)/59+range(-1.32,1.19),col=colors[Math.floor(Math.max(0,Math.min(6,m)))]
 const dx=w*cos(p),dy=w*sin(p)
 poly([[u+dx,v+dy],[u-dy*.38,v+dx*.44],[u-dx,v-dy],[u+dy*.32,v-dx*.36]],col)
 }
 }
}))
function tree(x,z,y,size){
 let ox=range(-.304,.313),oz=range(-.371,.328),b=y-2.365*size
 rod([x,-5.4,z],[x+ox,b,z+oz],.196*size,0x573f45,9,.126*size)
 for(let j=0;j<8;j++){
 let p=2*pi*j/7+range(-.25,.251),L=(j===7?.117:range(.85,1.975))*size
 let u=x+cos(p)*L,v=z+sin(p)*L,h=j===7?y+.472*size:y+range(-.62,.23)*size
 let mid=[u*.51+(x+ox)*.49,h-range(.599,1.011)*size,v*.48+(z+oz)*.52]
 rod([x+ox,b-range(0,.339),z+oz],mid,.089*size,0x4f3441,7,.052*size);rod(mid,[u,h,v],.056*size,0x73504b,7,.029*size)
 for(let l of [-1,1]){
 let q=[u+.728*cos(p+l),h+.094,v+.692*sin(p+l)]
 rod(mid,q,.024,0x503441,5,.018)
 }
 for(let l=0;l<3;l++)face(u+range(-.266,.248),h+range(-.11,.184)*size,v+range(-.28,.28),range(2.19,3.37)*size,range(1.126,1.536)*size,leaves[j===7?3:pick([0,1,2,4])],(x>0?-H:H)+l*1.051+range(-.406,.445),range(-.44,.441),'FLAT CUT TWO')
 }
}
begin('並木 ｜ street trees')
for(let i=-4;i<13;i++){
 let z=17.885+i*6.259
 if(i!==1)tree(16.013+range(-.391,.39),z,range(.969,1.774),range(.823,1.187))
 if(i%2===0)tree(-16.449,z+2,range(1.554,2.895),1.172)
 rod([17.639,-5.36,z+1.16],[17.639,.31,z+1.16],.049,ink)
 rod([17.639,.31,z+1.16],[17.639,.31,z+.211],.037,ink)
 face(17.631,-.641,z+.651,.748,1.733,i%2===0?catflag:sale,-H,0,'FLAT TWO')
}
finish()
begin('架線 ｜ overhead catenaries')
for(let k of [1,-1]){
 let x=k*6.64
 for(let i=-2;i<6;i++){
 let s=14.85+16.35*i
 cyl(k*8.77,1.17,s,.081,9.43,steel)
 for(let j=0;j<2;j++){
 let y=5.11+j*.49
 rod([k*8.9,y,s],[k*5.536,y,s],.044,navy)
 rod([k*8.73,y-1.393,s],[k*5.886,y,s],.038,navy)
 for(let t of [5.802,6.721,8.022])cyl(k*t,y+.117,s,.069,.221,edge)
 }
 rod([8.74*k,4.18,s],[6.037*k,3.686,s-.055],.031,navy)
 rod([8.74*k,3.728,s],[6.152*k,3.669,s],.033,navy)
 for(let y of [3.675,4.44,5.07]){
 let xx=x+(y-3.675)*k*.417
 for(let j=0;j<8;j++){
 let pt=f=>[xx,y-(y===3.675?0:.281)*sin(pi*f),s+16.35*f]
 rod(pt(j/8),pt((j+1)/8),y===4.44?.009:.013,ink,5)
 if(j%2===0&&y===4.44)rod(pt(j/8),[x,3.677,s+16.35*j/8],.007,ink,5)
 }
 }
 }
}
for(let j=-4;j<8;j++){
 let x=13.64,s=15.132*j+26.72
 cyl(x,.984,s,.127,12.29,0x796467,0,0,12,'',.707)
 for(let y of [.72,2.484,4.21,5.65,6.807])cyl(x,y,s,.128,.081,navy)
 rod([x,6.803,s-1.224],[x,6.803,s+1.224],.063,navy)
 for(let i of [-1,0,1]){
 cyl(x,6.967,s+i*.938,.087,.236,edge)
 for(let l=0;l<10;l++){
 let p=t=>[x+i*.629,6.94-.483*sin(pi*t),s+15.132*t+i*.938]
 rod(p(l/10),p((l+1)/10),.015,navy)
 }
 }
 for(let k=0;k<3;k++)rod([x-.215,.445+k*.257,s],[x-.215,.445+k*.257,s+15.132],.023,ink)
 for(let k of [-1,1]){
 box(x,3.549,s+.268*k,.647,.857,.463,0x453846)
 box(x,4.001,s+.263*k,.695,.068,.529,navy)
 rod([x,4.693,s],[x,4.029,s+k*.504],.041,ink)
 }
}
for(let z of [-8,35,56,78]){
 cyl(5.429,.011,z,.056,4.915,navy)
 local(5.429,2.41,z,0,()=>{soft(0,0,0,.368,.857,.267,.071,ink);for(let j=0;j<3;j++){cyl(0,.265*(j-1),-.143,.094,.05,j===0?0x26ffaf:0x412339,H,0,16,j===0?'GLOW':'');box(0,.263*(j-1)+.103,-.237,.204,.025,.266,navy)}})
}
finish()
