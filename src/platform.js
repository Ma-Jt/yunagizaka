function ground(x,s,w,d){
 const geo=new T.PlaneGeometry(w,d),uv=geo.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,(x-w/2+uv.getX(j)*w)/3.15,(s-d/2+uv.getY(j)*d)/3.15)
 add(geo,x,0,s,0xffffff,'FLAT GROUND',tile,-H)
 box(x,-.28,s,w,.54,d,steel)
}
begin('島式ホーム ｜ island platform')
ground(0,0,9.36,40);ground(0,52,9.36,42)
for(let t of [-1,1])ground(3.04*t,25.5,3.28,11)
ground(-12.22,27,5.9,91)
for(let k of [-1,1]){
 const x=k*4.5
 for(let s=-19;s<73;s+=1.4)face(k*4.01,.004,s,.35,1.4,paving,0,-H,'FLAT GROUND')
 for(let [x,w,c] of [[4.26,.12,0x222c43],[4.32,.024,0xdde0e1],[3.78,.034,0x22253c],[3.65,.025,white],[3.72,.033,red],[4.56,.13,steel]])box(x*k,.006,26,w,.009,92,c,'FLAT')
 for(let s=-17.5;s<67;s+=4.4){
 for(let j=0;j<7;j++)box(k*2.16,.005,s+j*.62,.029,.01,.27,0xdedee0,'FLAT')
 for(let z of [-.79,.79]){box(k*2.959,.006,s+z,1.29,.007,.024,white,'FLAT');face(k*2.52,.009,s+z+.24,.31,.4,arrows,k>0?pi:0,-H,'FLAT CUT')}
 face(k*3.37,.011,s,.48,1.25,queueSign(4+Math.round((s+17.5)/4.4)%5),0,-H)
 face(k*2.96,.01,s,.239,.69,floorTag,0,-H)
 }
}
for(let s=0;s<26;s++){
 const z=30.8-s*.27,h=-s*.157;box(0,h-.083,z,2.78,.162,.282,steel);box(0,h-.004,z-.128,2.78,.03,.034,edge)
}
box(0,-4.26,25.53,2.83,.12,10.96,ink)
for(let k of [-1,1]){
 const x=1.37*k;box(x,.47,25.6,.133,.94,11,navy);box(x,.96,25.6,.18,.071,11.01,edge);box(x,1.01,25.6,.224,.034,11.09,0xb5acaa)
 box(x-k*.07,.367,25.6,.021,.58,10.9,0xe5ddc6);box(x-k*.07,.59,25.6,.043,.056,10.9,green);box(x-k*.07,.736,25.6,.043,.085,10.9,lit,'GLOW')
 box(x,.72,20.08,.25,1.42,.23,steel);box(x,1.08,19.953,.168,.48,.03,gold)
 for(let i=0;i<7;i++){box(x+k*.079,.479,20.94+i*1.54,.026,.72,1.47,i%2?0xb7cdcc:0xe5d8b8);box(x+k*.115,.497,20.94+i*1.54,.027,.27,1.36,i%2?green:0xcf5026)}
 rod([x-k*.13,.73,20],[x-k*.13,-1.61,24.04],.04,edge);rod([x-k*.13,.73,20],[x-k*.13,.069,20],.036,edge)
}
box(0,-1.679,22.4,2.76,5.181,.138,steel)
panel(0,.37,22.28,2.54,.65,label('exit','↙　出口　 EXIT　　南口',black,'#ffcf3b',5.1,60))
for(let k of [-1,1])box(2.82,.012,19.51,2.62,.009,.08,0xf9c239,'FLAT',0,k*.4)
finish()

function pillar(s,x=0){
 local(x,0,s,0,()=>{
 box(0,2,0,.574,4,.6,steel);box(0,.104,0,.83,.2,.85,navy);box(0,.234,0,.732,.102,.735,ink)
 for(let [y,h,w,col] of [[.32,.063,.66,steel],[.379,.058,.675,red],[.657,.475,.642,0x343d57],[.919,.079,.692,green],[.995,.092,.718,teal],[2.775,.057,.63,navy],[2.783,.105,.71,teal],[2.931,.18,.67,ink],[3.348,.129,.76,navy],[3.72,.074,.64,ink]])box(0,y,0,w,h,w,col)
 for(let k of [-1,1]){
 for(let u of [-1,1])box(.282*k,1.987,.29*u,.052,1.98,.052,navy)
 face(0,2.931,.337*k,.669,.167,hazard,k==-1?0:pi)
 face(.337*k,2.931,0,.67,.169,hazard,k*H)
 local(0,0,0,H*k,()=>{
 box(0,1.932,-.305,.39,1.72,.046,ink);box(0,1.932,-.334,.35,1.66,.024,green)
 face(0,1.932,-.352,.297,1.586,vert)
 for(let a of [-1,1])box(.177*a,1.932,-.352,.011,1.627,.012,edge)
 box(0,.66,-.332,.583,.37,.04,ink)
 for(let i=0;i<3;i++)box(0,.544+i*.09,-.358,.53,.02,.018,edge)
 })
 }
 panel(0,1.816,-.333,.53,1.29,side,.062,.026,navy)
 for(let x of [-.211,.211])for(let y of [1.238,2.399]){cyl(x,y,-.372,.018,.018,steel,H,0,7);cyl(x,y,-.383,.01,.004,0xd3d9da,H,0,6)}
 face(0,2.622,-.306,.191,.223,label('07','07',black,paper,.96,75))
 for(let j=0;j<3;j++)box(-.155,.546+.082*j,-.324,.19,.035,.024,navy)
 for(let i of [-1,1]){
 rod([i*.22,3.45,0],[i*1.41,3.89,0],.081,ink);rod([i*.28,3.41,.04],[i*.82,3.61,.04],.06,red)
 }
 })
}
begin('夕凪坂 ｜ station pillars and umbrella')
const pillarAt=i=>({0:3.389,1:11.697,2:17.885,4:33.132,6:46.184}[i]??3.28+7.2*i)
for(let i=-2;i<10;i++){if(i!==3)pillar(pillarAt(i));if(i<7)pillar(3.28+7.2*i,-12.4)}
local(.691,.029,3.129,0,()=>{
 rod([0,0,0],[0,.81,0],.012,edge)
 cyl(0,.393,0,.022,.589,0x08688a,0,0,10,'',3.12);cyl(0,.589,0,.061,.048,0x503f48)
 for(let i=0;i<6;i++)rod([.019*cos(i*pi/3),.09,.019*sin(i*pi/3)],[.069*cos(i*pi/3),.69,.069*sin(i*pi/3)],.005,i%2?0x122c4d:0x429097)
 path(Array.from({length:15},(_,i)=>[.079-.079*cos(i*pi/14),.788+.078*sin(i*pi/14),0]),.017,0x9f4926)
},.405)
finish()
begin('天井 ｜ canopy, joists, conduits and fluorescents')
for(let [cx,r] of [[0,4.66],[-12.16,3.02]]){
 box(cx,4.13,26,r*2,.15,94,0x454f6c)
 for(let x=-r;x<=r;x+=.181){box(cx+x,4.003,26,.065,.105,94,0x343d56);box(cx+x-.03,3.954,26,.011,.012,94,0x636d82)}
 for(let x of [-r,r]){
 box(cx+x,4.056,26,.165,.25,94,steel);box(cx+x+Math.sign(x)*.09,4.061,26,.025,.134,94,teal)
 box(cx+x,3.907,26,.33,.064,94,navy);box(cx+x,3.865,26,.14,.019,94,edge)
 cyl(cx+x*.919,3.753,26,.053,94,0x44536a,H)
 }
 for(let s=-16.886;s<73;s+=3.6){
 box(cx,3.86,s,r*2,.14,.088,navy);box(cx,3.776,s,r*2,.033,.194,steel)
 for(let k of [-1,1]){
 let x=cx+k*(r-.806)
 for(let px of [x,...(cx===0?[cx+1.29*k]:[])]){
 box(px,3.731,s+1.76,.289,.091,3.39,navy);box(px,3.673,s+1.76,.241,.027,3.24,edge)
 for(let u of [-1,1])box(px+.071*u,3.65,s+1.76,.056,.021,3.21,0xfffafd,'GLOW')
 for(let t of [.085,3.43])box(px,3.671,s+t,.29,.092,.118,steel)
 }
 cyl(cx+k*r*.919,3.753,s,.074,.14,red,H)
 }
 }
 for(let s=-17;s<69;s+=1.1){box(cx-.536,3.847,s,.85,.038,.053,edge)}
 for(let x of [-.831,-.217])box(cx+x,3.887,26,.032,.098,94,steel)
}
finish()
function hanging(x,y,s,w,h,tex){
 for(let k of [-1,1]){let X=x+k*w*.351;rod([X,y+.45*h,s],[X,3.95,s],.022,ink);box(X,y+.526*h,s,.145,.088,.12,steel);box(X,y+h*.5+.072,s,.134,.018,.1,red);box(x+k*w*.5,y,s,.041,h*.6,.12,red)}
 panel(x,y,s,w,h,tex,.158,.045,ink)
 face(x,y,s+.081,w-.0774,h-.0774,tex,pi)
 box(x,y-h*.49,s-.086,.079,.014,.025,aqua,'GLOW')
}
begin('行先案内 ｜ suspended enamel and LED signs')
for(let s of [6.91,16.886,34.1,49.61,63.84]){
 hanging((s===16.886?.411:.9),2.81,s,2.453,.892,station)
 hanging(-2.87,2.58,s+.92,1.607,.429,platformPlate(3))
 hanging(-10.86,2.63,s-.73,1.66,.425,platformPlate(2))
}
for(let z of [22.1,44.23]){
 for(let j of [-1,1]){
 hanging(2.05*j,2.91,z,2.93,1.104,timeBoard(j>0?4:3))
 hanging(2.93*j,2.459,z+3.573,1.96,.52,platformPlate(j>0?4:3))
 }
 rod([0,2.72,z],[0,3.94,z],.047,ink)
 cyl(0,2.889,z,.478,.161,ink,H,0,48)
 ring(0,2.889,z-.089,.453,.025,edge,0,0,'',48)
 face(0,2.889,z-.093,.87,.87,clockTex,0,0,'FLAT CUT')
 ring(0,2.889,z+.089,.453,.025,edge,0,0,'',48)
 face(0,2.889,z+.093,.87,.87,clockTex,pi,0,'FLAT CUT')
 hanging(0,2.22,z+3,2.01,.391,z<30?label('stairs','⬇  出口   改札・南口',paper,black,6.2,72):label('connection','↑  乗り換え   1・2 番線',paper,black,6.2,64))
}
finish()
function gates(x,side=1){
 for(let j=-4;j<=16;j++){
 const z=j*4.4+.102
 local(x,0,z,H*side,()=>{
 box(0,.069,0,4.4,.126,.225,ink);box(0,.146,0,4.4,.048,.19,edge)
 box(0,1.182,0,4.4,.135,.18,navy);box(0,1.262,0,4.4,.055,.225,0xc1c0bf)
 box(0,1.025,0,4.4,.156,.107,red)
 for(let i=0;i<17;i++)box(-.874+i*.109,.558,0,.033,.806,.069,steel)
 for(let y of [.221,.77,.911])box(0,y,0,1.86,.031,.092,navy)
 box(0,1.034,.059,1.86,.068,.017,ink);face(0,1.039,.072,.64,.058,label('door','《  ◀  ひらく  ▶  》','#b8391c',paper,10))
 for(let k of [-1,1]){
 let u=k*1.564
 box(u,.628,0,1.259,1.188,.194,steel)
 box(u,.235,.104,1.21,.023,.012,red)
 box(u,1.044,.107,1.24,.133,.038,red)
 box(u,.937,.118,1.245,.021,.021,navy)
 box(u,1.243,0,1.26,.074,.286,0xd0c8bd)
 box(u,1.289,0,1.199,.012,.241,0xe4d5c5)
 face(u,1.298,0,.313,.103,hazard,0,-H); for(let dd of [-1,1])for(let f of [-1,1])cyl(u+dd*.556,1.302,.087*f,.016,.008,navy,0,0,7)
 box(u,.589,.131,1.016,.58,.069,navy)
 soft(u,.598,.176,.961,.543,.059,.026,0xe6d9d1)
 for(let i of [-1,1])for(let t of [.388,.812])cyl(u+.426*i,t,.21,.015,.012,steel,H,0,6)
 if(k>0)face(u,.589,.21,.497,.185,barrierLogo,pi)
 else{
 for(let i=0;i<6;i++)box(u+.168,.417+.046*i,.211,.209,.015,.008,steel)
 face(u-.197,.764,.212,.354,.094,warning,pi)
 }
 let p=.966*k
 box(p,.679,0,.109,1.282,.297,ink);box(p,1.274,0,.189,.111,.32,navy)
 box(p,1.306,.114,.152,.062,.145,aqua,'GLOW')
 box(p,.927,.158,.071,.269,.043,0xf6751d)
 for(let i=0;i<3;i++)box(p,.23+.043*i,.152,.107,.022,.014,gold)
 }
 face(1.563,1.043,.133,1.227,.118,band(4+((j+8)%7)),pi)
 face(-1.56,1.043,.133,1.231,.118,band(4+((j+9)%7)),pi)
 })
 }
}
for(let k of [1,-1]){
 begin(k===1?'四番線 ｜ platform doors':'三番線 ｜ platform doors');gates(4.49*k,k);finish()
}
begin('Across the tracks')
for(let z=-16;z<69;z+=2){
 box(-9.503,.605,z,2*.075,1.188,2,steel);box(-9.44,1.021,z,.044,.146,2,red)
 box(-9.475,1.222,z,.214,.084,2,edge);box(-9.378,.62,z,.025,.563,1.579,white);box(-9.357,1.08,z-1,.066,.51,.067,ink)
 box(-9.354,1.26,z-1,.135,.052,.142,aqua,'GLOW')
}
for(let x of [-7,6.59]){
 box(x,-1.47,26,4.7,.26,171,navy)
 for(let s=-56;s<110;s+=.59)box(x,-1.287,s,2.52,.134,.238,0x4a4050)
 for(let k of [-1,1]){box(x+k*.72,-1.184,26,.082,.169,171,steel);box(x+k*.72,-1.078,26,.121,.047,171,edge)}
}
finish()
