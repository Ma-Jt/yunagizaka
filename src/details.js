// New sight lines from the back of the platform. All distances are in metres.
// Logical position (x,s) maps to the horizontal Three.js plane (x,-s).
const limits={south:-19.41,north:72.26,east:4.265}
const objects=[]
const obstacle=(name,x,s,width,length,turn=0)=>objects.push({name,x,s,width,length,turn})
for(let k of [-1,1])obstacle('platform doors',k*(limits.east+.32),26,.64,97)
obstacle('south fence',0,limits.south-.084,10,.168)
obstacle('north fence',0,limits.north+.084,10,.168)
obstacle('umbrella',.514,3.132,.42,.147)
obstacle('recycling',.013,7.929,.839,.78)
obstacle('vending machines',.065,9.825,1.081,2.982)
obstacle('alarm',.438,11.743,.289,.257)
obstacle('seating',.053,13.91,.689,3.68)
obstacle('summer posters',0,16.755,1.961,.207,H-.096)
obstacle('stairs',0,25.526,3.003,11.198)
const backBoard=texture('Yunagi line map',1380,640,a=>{
 const {rect,text,circle,line,w,h}=a
 rect(0,0,w,h,'#f1eadd')
 rect(0,0,w,109,black)
 text('夕凪線　路線図',206,56,43,paper)
 text('YŪNAGI LINE     /     ROUTE MAP',1078,57,24,paper)
 const names=['潮見','小浜','千草','夕凪坂','水原','青葉','白峰']
 const en=['Shiomi','Ohama','Chigusa','Yūnagizaka','Mizuhara','Aoba','Shiramine']
 line([[0,302],[w,302]],'#008476',25)
 for(let j=0;j<7;j++){
 let x=109+193*j,is=j===3
 circle(x,302,is?44:31,is?citrus:black)
 circle(x,302,is?28:22,paper)
 if(is)circle(x,302,16,citrus)
 text(names[j],x,209,is?47:40,is?'#df4019':black,900)
 text(en[j],x,384,23,black,600)
 stamp(a,x,454,74,String(j+4).padStart(2,'0'))
 }
 rect(0,538,w,102,'#008476')
 text('◀    3 番線　千草方面',273,590,34,paper)
 text('4 番線　水原方面    ▶',1109,590,34,paper)
})
const doNotEnter=texture('staff access',660,170,a=>{
 const {rect,text,circle}=a
 rect(0,0,660,170,paper)
 circle(92,85,60,'#d6371a')
 rect(49,73,86,23,paper)
 text('立入禁止',367,63,61,black,900)
 text('STAFF   ONLY',367,126,24,black)
 rect(595,0,65,170,'#ec481a')
})
const mapSign=label('map header','ご案内     /     INFORMATION',black,paper,9.3,57)
begin('帰り道 ｜ station information')
for(let i=-2;i<10;i++){
 if(i===3)continue
 const s=pillarAt(i)
 obstacle('pillar',0,s,.835,.861)
 local(0,0,s,pi,()=>{
 panel(0,1.816,-.333,.53,1.29,side,.062,.026,navy)
 face(0,2.621,-.308,.19,.223,label('07','07',black,paper,.96,75))
 for(let x of [-.211,.211])for(let y of [1.238,2.399])cyl(x,y,-.372,.018,.018,steel,H,0,7)
 for(let j=0;j<3;j++)box(-.155,.546+.082*j,-.324,.19,.035,.024,navy)
 })
}
// The vending machines used to be viewed only from the east.
for(let s of [9.088,10.563]){
 local(-.498,0,s,-H,()=>{
 panel(0,1.141,0,1.245,1.547,s<10?adcat:catFes,.073,.023,navy)
 for(let i=0;i<5;i++)box(0,.137+.032*i,-.046,1.053,.013,.026,ink)
 })
}
for(let s of [-7.647,35.763,57.15]){
 local(0,0,s,-H,()=>{
 for(let k of [-1,1]){
 box(k*1.107,1.06,0,.095,2.12,.097,navy)
 box(k*1.107,.057,0,.173,.114,.525,steel)
 }
 soft(0,1.387,0,2.428,1.248,.118,.041,navy)
 box(0,2.071,0,2.526,.135,.193,green)
 for(let k of [-1,1]){
 face(0,1.39,.061*k,2.321,1.132,backBoard,k<0?0:pi)
 face(0,2.071,.101*k,1.533,.128,mapSign,k<0?0:pi)
 }
 })
 obstacle('map',0,s,.398,2.532)
}
for(let s of [-14.14,42.28,50.056,64.076]){
 let dir=s===42.28||s<0?-1:1
 local(0,0,s,dir*H,()=>{
 box(0,.293,0,3.297,.121,.127,navy)
 for(let k of [-1,1]){box(k*1.09,.162,0,.095,.313,.203,steel);box(k*1.09,.042,0,.143,.083,.639,navy)}
 for(let j=0;j<6;j++){
 let x=(j-2.5)*.537,col=[0xee5115,0xffb514,0xf85214,0xe94a13,0xffb615,0xeb5315][j]
 soft(x,.431,0,.518,.124,.536,.057,col,'GLOSS')
 soft(x,.691,.218,.518,.569,.142,.051,col,'GLOSS',-.198)
 soft(x,.52,.135,.503,.158,.202,.061,col,'GLOSS',-.62)
 }
 for(let x of [-1.65,0,1.65]){
 box(x,.502,.09,.05,.318,.071,navy)
 soft(x,.665,0,.067,.051,.491,.021,navy)
 }
 })
 obstacle('seating',0,s,.706,3.391)
}
finish()

begin('ホーム端 ｜ gates and stairs')
function fence(x,s,angle,w){
 local(x,0,s,angle,()=>{
 const n=Math.ceil(w/1.111)
 for(let j=0;j<=n;j++){
 let u=j*w/n-w/2
 box(u,.67,0,.087,1.34,.1,steel)
 box(u,.069,0,.168,.131,.175,navy)
 box(u,1.18,0,.091,.101,.104,red)
 box(u,1.351,0,.119,.035,.122,edge)
 }
 for(let u=-w/2+.1;u<w/2;u+=.113)box(u,.709,0,.02,1.109,.028,navy)
 for(let y of [.181,.971,1.303])box(0,y,0,w,.069,.094,steel)
 box(0,1.359,0,w+.108,.034,.129,0x939caf)
 panel(0,1.036,-.079,1.297,.389,doNotEnter,.048,.017,navy)
 face(0,1.038,.063,1.27,.35,doNotEnter,pi)
 })
}
fence(0,limits.south,pi,8.835)
fence(0,limits.north,0,8.835)
fence(-12.223,-18.057,pi,5.8)
fence(-12.223,72.014,0,5.8)
for(let x of [-1.349,1.349]){
 box(x,-2.123,25.5,.104,4.205,11,steel)
 for(let y of [-1.037,-1.195,-1.396])box(x*.955,y,25.5,.078,.081,10.99,y===-1.037?lit:teal,'FLAT')
 box(x,.529,30.964,.195,1.088,.177,navy)
}
box(0,.41,20.076,2.712,.807,.151,navy)
box(0,.859,20.076,2.91,.082,.197,edge)
face(0,.467,19.994,2.399,.57,label('underground','↙   出口　南口   EXIT',black,'#ffd151',5.2,61))
box(0,.056,30.995,2.82,.097,.216,0xcf9f29)
box(0,.68,30.957,2.747,.064,.052,0xb9391c)
face(0,.681,30.994,2.723,.069,hazard,pi)
face(0,.681,30.921,2.723,.069,hazard)
box(0,.677,30.973,.886,.273,.078,navy)
face(0,.677,31.016,.866,.256,label('closure','通行止め　CLOSED','#c5391d','#fff5e1',4.1,46),pi)
for(let k of [-1,1]){
 rod([k*1.173,.765,30.761],[k*1.173,-3.24,23.893],.036,0xb4bdca)
 rod([k*1.173,.765,30.761],[k*1.173,.027,30.761],.038,edge)
}
finish()

begin('跨線橋 ｜ rail cuttings')
// Separate train bores hide the far-away incoming and outgoing ends.
for(let [s,ry] of [[92,0],[-44,pi]]){
 local(0,0,s,ry,()=>{
 box(0,5.81,2,31,3.16,5.81,steel)
 box(0,7.499,2,31.267,.317,6.15,edge)
 box(0,6.07,-.933,30.81,.24,.164,teal)
 for(let x of [-12.57,0,12.57]){
 box(x,-.776,3,x===0?8.5:7.27,11.056,7.652,0x53627a)
 box(x,3.94,-.933,x===0?8.7:7.41,.351,.209,navy)
 }
 for(let x of [-6.632,6.587]){
 for(let y of [-1.35,4.21])box(x,y,12,4.48,.195,24,0x1f263c)
 for(let k of [-1,1])box(x+k*2.188,1.355,12,.198,5.68,24,ink)
 for(let j=0;j<5;j++)box(x,3.941,2+j*4,1.211,.055,.166,0xffe6b6,'GLOW')
 box(x,1.29,22,4.53,5.93,.32,0x151d31)
 }
 })
}
for(let i=0;i<2;i++){
 const from=i?73:-44,to=i?92:-20
 box(0,-1.507,(from+to)/2,9.5,.261,to-from,0x655769)
 for(let x of [-8.928,8.928])box(x,-.72,(from+to)/2,.255,1.83,to-from,steel)
}
for(let s of [-31,78.231])for(let x of [-6.632,6.587]){
 let u=x+Math.sign(x)*2.12
 cyl(u,1.573,s,.092,6.062,steel)
 rod([u,4.495,s],[x-Math.sign(x)*.85,4.488,s],.058,navy)
 rod([u,3.733,s],[x,4.482,s],.043,navy)
}
finish()
for(let [t,s,sign,n] of [[11.3,69,-1,3],[34.1,3,1,2],[45.8,87,1,3]]){
 for(let j=0;j<n;j++){
 swift(++birdID,t+j*.36,range(-2.71,2.9),range(.711,1.16),sign,range(8.6,11.3))
 birds.at(-1).zone=s
 }
}
