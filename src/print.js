const black='#18223a',paper='#ffefda',citrus='#ff521b',mint='#00bca7',lemon='#ffc433'
function symbol({poly,circle},x,y,w){
 poly([[x-.48*w,y+.12*w],[x-.2*w,y-.09*w],[x-.067*w,y-.105*w],[x+.046*w,y-.036*w],[x+.47*w,y+.10*w],[x+.047*w,y+.057*w],[x-.032*w,y+.23*w],[x-.08*w,y+.043*w]],'#008770')
 circle(x+.195*w,y-.078*w,.094*w,citrus)
}
function stamp(a,x,y,d,k='07'){
 a.rect(x-d/2,y-d/2,d,d,citrus,d*.1);a.rect(x-d*.43,y-d*.43,.86*d,.86*d,paper,.05*d);a.text('YN',x,y-d*.18,d*.27,black,900);a.text(k,x,y+d*.17,d*.41,black,900)
}
const station=texture('Yunagizaka',1536,510,a=>{
 const {text,rect,poly,w}=a;rect(0,0,w,510,'#f5e8dc');rect(0,378,w,132,black)
 rect(0,275,w,98,'#00897e');poly([[632,275],[852,275],[812,373],[592,373]],citrus)
 poly([[1362,274],[1426,274],[1508,323],[1426,373],[1362,373],[1440,323]],paper)
 poly([[0,0],[217,0],[154,275],[0,275]],black);stamp(a,92,123,143)
 text('夕 凪 坂',740,112,178,black,900,765);text('ゆうなぎざか',737,226,57,black,700)
 text('夕凪線快速',1352,80,34,black,900);text('YUNAGI LINE',1352,118,21,black)
 for(let i=0;i<7;i++){let x=1240+i*33;poly([[x,215],[x+21,175],[x+42,175],[x+22,215]],i<5?citrus:'#018d79')}
 stamp(a,69,447,90,'06');stamp(a,1462,447,90,'08')
 for(let [x,en,ja] of [[251,'Chigusa','ちぐさ'],[1275,'Mizuhara','みずはら']]){text(ja,x,413,31,paper,600);text(en,x,465,46,paper,700)}
 text('Yūnagizaka',766,451,82,paper,700)
})
const vert=texture('enameled station light',210,1130,a=>{
 let {rect,grad,text}=a;rect(0,0,210,1130,grad(0,0,210,0,'#d5b578','#fff9c2','#fffadb','#ffe096'));rect(0,0,210,215,black);stamp(a,105,107,163)
 Array.from('ゆうなぎざか').forEach((t,i)=>text(t,105,289+121*i,118,'#231f30',900))
 rect(0,973,210,157,'#02825f');text('Yūnagizaka',105,1048,26,'#fffab9',800)
})
const side=texture('direction guide',310,760,a=>{
 const {rect,text,poly}=a;rect(0,0,310,760,'#dbc7ba')
 rect(0,80,310,92,black,7);poly([[0,80],[92,80],[60,172],[0,172]],lemon)
 text('4',37,129,70,black);text('夕凪線快速',191,113,29,paper);text('17:26  ·  青 葉 方面',189,149,14,lemon)
 rect(0,246,310,181,paper);symbol(a,155,319,302)
 rect(0,558,310,75,black,6);text('⚠',40,598,43,lemon);text('足もと注意',180,586,27,paper);text('WATCH YOUR STEP',179,616,14,lemon)
})
function label(key,str,back,fg='#fff',aspect=5,size=72,weight=800){return texture(key,Math.round(110*aspect),110,({w,rect,text})=>{rect(0,0,w,110,back);text(str,w/2,58,size,fg,weight,w*.937)})}
const warning=label('warning','⚠   足もと注意',black,'#ffe78e',4.3,59)
const platformPlate=k=>texture('platform '+k,768,168,({w,h,rect,text})=>{
 rect(0,0,w,h,paper);rect(0,h-17,w,17,citrus);rect(0,0,165,h,black);text(k,82,91,132);text('夕凪線　快速',360,50,44,black,850);text(k==4?'青葉・水原方面':'千草・海浜公園方面',406,109,32,black,700);text('YUNAGI LINE',646,52,22,'#d64a1a')
})
const timeBoard=(num)=>texture('Next trains '+num,1120,420,({rect,text,w,h,g})=>{
 rect(0,0,w,h,'#101820');rect(0,0,w,83,'#252736');rect(0,0,81,83,citrus);text(num,40,45,63)
 text('夕凪線   水原・青葉方面',319,42,34,paper);text('YUNAGI LINE   /   TIME TABLE',895,43,23,paper)
 for(let i=0;i<2;i++){let y=168+i*156;rect(15,y-57,174,114,'#ad411f',3);text('快速',103,y+2,52,'#ffe4ad');text(num==4?['17:26','17:32'][i]:['17:25','17:34'][i],345,y,92,'#ffb633',600,254);text(num==4?['青　葉','白　峰'][i]:['千　草','海　浜'][i],658,y,77,'#ffb633',670);text('12 両',956,y,69,'#c7fa96',600)}
 g.fillStyle='rgba(0,0,0,.37)';for(let i=0;i<w;i+=6)g.fillRect(i,89,1,h);for(let i=90;i<h;i+=6)g.fillRect(0,i,w,1)
})
const clockTex=texture('station clock',420,420,({circle,line,text})=>{
 circle(210,210,210,'#e6eadd')
 for(let i=0;i<60;i++){let p=i*pi/30;line([200,i%5?188:177].map(r=>[210+r*sin(p),210-r*cos(p)]),black,i%5?2.4:6);if(i%5===0)text(i/5||12,210+143*sin(p),210-143*cos(p),37,black)}
 text('YN',210,145,23,black);for(let [v,r,b,c] of [[5.41*pi/6,100,12,black],[24*pi/30,149,9,black],[42*pi/30,178,3,'#d33d32']])line([[210,210],[210+r*sin(v),210-r*cos(v)]],c,b)
 circle(210,210,11,black)
})
const barrierLogo=texture('yn safety',356,133,({rect,text,poly})=>{rect(0,0,356,133,'#eee6da');poly([[0,0],[234,0],[199,133],[0,133]],'#e94318');text('YN',112,70,86,'#fff');text('07',283,69,78,black)})
const band=i=>texture('Car '+i,1024,87,({rect,text,circle,line,w,h})=>{
 rect(0,0,w,h,'#e4481a');rect(0,0,w,5,'#ff8640');rect(680,6,303,75,'#f2e2d7');text(i+' 号車   1 番ドア',833,46,46,black,700,287)
 rect(46,12,270,62,'#e9d7cc');text('⚠  かけこみ禁止',181,45,29,black)
 for(let x of [413,588]){rect(x-35,8,70,70,paper);circle(x,44,30,'#d63715');circle(x,44,24,paper);circle(x,32,7,black);rect(x-8,39,15,22,black);line([[x-23,21],[x+23,65]],'#d63715',6)}
})
const tile=texture('slate tile',1536,1536,({rect,g,w,h})=>{
 rect(0,0,w,h,'#383e56');for(let i=0;i<6;i++)for(let j=0;j<6;j++){let x=i*256,y=j*256,u=Math.floor(range(-6,7));rect(x+2,y+2,252,252,'rgb('+[97+u,106+u,133+u]+')');rect(x+3,y+3,249,2,'#848aa1');rect(x+3,y+4,2,248,'#727e96')}
 const im=g.getImageData(0,0,w,h),data=im.data;for(let j=0;j<data.length;j+=4){let k=range(-7,7);for(let i=0;i<3;i++)data[j+i]+=k}g.putImageData(im,0,0)
})
tile.wrapS=tile.wrapT=T.RepeatWrapping
const paving=texture('tactile paving',192,768,({rect,circle})=>{
 rect(0,0,192,768,'#c8860b');for(let i=0;i<4;i++){rect(2,i*192,188,189,'#efb61c');for(let u=20;u<192;u+=31)for(let v=18;v<192;v+=31){circle(u,v+i*192+2,7,'#a56a12');circle(u,v+i*192-1,6.4,'#ffce40');circle(u-1,v+i*192-3,4,'#fff1a4')}}
})
const arrows=texture('waymark',256,384,({poly,rect})=>{
 for(let x of [7,126])poly([[x,112],[x+64,10],[x+114,10],[x+53,112],[x+114,214],[x+64,214]],'#eeeae7')
 rect(0,251,256,12,'#eeeae7')
})
const queueSign=i=>texture('queue '+i,380,630,({w,rect,text,poly})=>{
 rect(0,0,w,630,'#222a40');rect(5,5,370,620,'#e2e2da');rect(10,10,360,610,'#313c50');for(let j of [33,60,564,590])rect(16,j,348,6,paper);rect(282,110,79,391,'#e94417');text('乗',322,189,56);text('車',322,265,56);text('口',322,337,56);text('01',322,440,48)
 text('12 両',147,231,53,paper);text('◀   '+i+'   ▶',146,349,55,paper);text('LOCAL',149,448,27,paper)
})
const floorTag=texture('platform number',180,445,a=>{a.rect(0,0,180,445,'#f1ebe4');a.rect(0,0,180,211,citrus);a.text('04',88,109,108,paper);a.text('快速',90,263,44,black);a.poly([[27,313],[153,313],[90,410]],'#008c7b')})
const hazard=texture('hazard',512,120,({rect,poly})=>{rect(0,0,512,120,'#eab51a');for(let i=-50;i<550;i+=58)poly([[i,0],[i+31,0],[i-10,120],[i-41,120]],'#18223d')})
const rescue=texture('emergency',215,370,({rect,text,circle})=>{rect(0,0,215,370,'#f73726');text('SOS',108,52,82);text('非常停止',108,119,41);circle(107,234,80,paper);circle(107,233,69,'#a80e12');text('PUSH',109,235,34);text('EMERGENCY',108,343,24)})
