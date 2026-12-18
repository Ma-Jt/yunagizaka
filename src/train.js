const windowTex=texture('smoked safety glass',1024,384,({rect,poly,grad,g,line})=>{
 rect(0,0,1024,384,grad(0,0,0,384,'#1a2c41','#416687','#30455e'))
 for(let j=0;j<2;j++){
 let x=24+510*j;rect(x,36,469,295,'#233348',17);rect(x+8,45,448,271,grad(0,0,0,315,'#638098','#335369','#304357'),12)
 for(let k of [114,382]){let u=x+k;rect(u,34,4,289,'#475772');line([[u,53],[u-13,106],[u+14,106],[u,53]],'#91a0a1',4)}
 }
 for(let i of [21,81,333])rect(0,i,1024,5,'#1b2d42')
 for(let i of [62,509,887])poly([[i,384],[i+356,0],[i+436,0],[i+76,384]],'#aadefc23')
 rect(12,3,450,6,'#e4f4f477');rect(614,7,410,5,'#dfe3ef55')
})
const led=label('front',' 快速    青  葉     A O B A ','#161925','#ffcf6b',6,71)
function trainBuild(k,num){
 const color=k==1?0x008b80:0xf95e17,trim=k==1?0xffac26:0xfcae2f,back=0xc3cbda
 const train=begin(k==1?'海浜線 ｜ 4-car local':'夕凪快速 ｜ 7-car express')
 finish()
 for(let j=0;j<num;j++){
 begin('車両 0'+(j+1),train,0,0,j*17.6+8.8)
 soft(0,1.178,0,2.979,3.139,17.33,.227,back)
 box(0,-.628,0,2.343,.514,16.861,navy)
 for(let q of [-1,1]){
 let z=q*5.99
 box(0,2.772,z,2.307,.193,2.73,edge)
 for(let i=-5;i<=5;i++)box(0,2.885,z+i*.208,1.98,.051,.088,steel)
 box(0,-.787,z,2.331,.313,3.409,ink)
 for(let p of [-1,1])cyl(0,-.856,z+p*1.1,.371,2.71,0x1b2334,0,H,16)
 }
 if(j>0)box(0,1,-8.8,2.44,2.98,.369,ink)
 if(j%2===0){
 path([[-.45,2.809,-2.1],[-.45,3.251,-.71],[-.45,3.664,-1.95]],.043,ink)
 path([[.45,2.809,-2.1],[.45,3.251,-.71],[.45,3.664,-1.95]],.043,ink)
 rod([-.984,3.668,-1.939],[.984,3.668,-1.939],.044,navy)
 }
 for(let side of [-1,1])local(0,0,0,side*H,()=>{
 box(0,2.398,-1.491,17.19,.087,.045,color);box(0,.87,-1.49,17.188,.32,.042,color)
 box(0,.64,-1.504,17.216,.047,.028,trim)
 box(0,1.69,-1.49,17.248,1.03,.026,0x364361)
 box(0,2.194,-1.517,17.187,.032,.027,0x9eabbe)
 for(let i=0;i<4;i++){
 let u=-6.59+i*4.396
 box(u,.973,-1.519,1.39,2.399,.038,ink)
 for(let q of [-1,1]){
 let x=u+q*.34
 box(x,1.001,-1.55,.651,2.314,.04,edge)
 box(x,1.603,-1.578,.538,.988,.029,0x30394f)
 face(x,1.602,-1.598,.501,.922,windowTex)
 box(x,.83,-1.576,.646,.334,.028,color)
 box(x,.628,-1.575,.647,.033,.035,trim)
 box(u+q*.723,1.088,-1.538,.03,2.22,.06,gold)
 box(u+q*.694,2.083,-1.61,.018,.259,.019,cream,'FLAT')
 }
 box(u,2.14,-1.617,.222,.063,.023,trim,'GLOW')
 if(i<3){
 let mid=u+2.198;box(mid,1.696,-1.529,2.706,1.012,.074,ink)
 face(mid,1.699,-1.569,2.59,.93,windowTex)
 for(let q of [-1,0,1])box(mid+q*1.246,1.718,-1.589,.035,.95,.029,navy)
 box(mid,1.961,-1.589,2.536,.035,.023,ink)
 box(mid,1.206,-1.586,2.556,.025,.016,0x9fb6c8)
 if(i===1)panel(mid,2.277,-1.567,1.154,.229,led,.044,.014,ink)
 }else{face(8.06,1.66,-1.536,1.05,.904,windowTex)}
 }
 face(-8.041,1.66,-1.539,1.126,.904,windowTex)
 face(3.8,.872,-1.538,.495,.186,barrierLogo)
 })
 if(!j||j===num-1)local(0,0,0,j?pi:0,()=>{
 soft(0,1.173,-8.599,2.931,2.981,.258,.128,0x4c5973)
 soft(0,1.599,-8.711,2.711,1.867,.131,.061,ink)
 for(let f of [-1,1]){
 box(f*.646,1.442,-8.783,1.221,1.31,.026,0x34425e)
 box(f*.681,1.56,-8.802,1.11,1.024,.011,0x435271)
 rod([f*.096,1.781,-8.828],[f*.93,.799,-8.828],.018,ink)
 rod([f*.404,1.544,-8.832],[f*.815,1.047,-8.832],.021,navy)
 box(f*.989,2.299,-8.796,.437,.125,.046,j?red:lit,'GLOW')
 box(f*1.198,.366,-8.78,.269,.122,.035,j?red:gold,'GLOW')
 }
 panel(0,2.297,-8.81,1.4,.296,led,.034,.022,ink)
 box(0,.642,-8.797,2.771,.238,.049,color)
 box(0,.032,-8.788,2.701,.119,.045,navy)
 })
 finish()
 }
 return train
}
const express=trainBuild(-1,7),localTrain=trainBuild(1,4)

// The train wraps behind the tunnels. The near end remains continuous at t=0.
const lines=[
 {node:express,audio:'express',at:4.91,x:-6.632,speed:9.85,length:7*17.6},
 {node:localTrain,audio:'local',at:32.75+18/11,x:6.587,speed:11,length:4*17.6}
]
const period=54
function moveTrains(t){
 for(const train of lines){
   const first=(t-train.at+period+17)%period-17
   train.nose=-first*train.speed
   train.node.position.set(train.x,0,-train.nose)
   train.node.visible=train.nose<111&&train.nose+train.length>-54
 }
}
