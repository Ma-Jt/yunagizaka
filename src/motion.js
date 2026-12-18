const slip=texture('風鈴短冊',152,550,a=>{
 const {rect,text}=a;rect(0,0,152,550,'#fff8db')
 rect(5,9,142,7,citrus);rect(5,531,142,6,citrus);symbol(a,76,76,130)
 Array.from('夕凪通り').forEach((k,i)=>text(k,76,161+i*84,68,black,900))
 rect(47,461,56,56,'#e5451f');text('凪',75,490,42,paper)
})
begin('風鈴 ｜ roof hook')
rod([4.238,3.951,21.246],[4.745,3.891,21.246],.023,ink)
rod([4.721,3.886,21.246],[4.721,3.051,21.246],.0056,ink)
for(let i=0;i<4;i++)cyl(4.721,3.078+i*.042,21.246,.028,.044,[gold,navy,red,ink][i])
finish()
let chime=begin('硝子 ｜ glass bell',scene,4.721,3.055,21.246,-.965)
rod([0,0,0],[0,-.743,0],.0051,ink)
for(let i=0;i<2;i++)cyl(0,-.714-i*.021,0,.026+i*.009,.022,i?gold:red)
for(let [r,y,c] of [[.081,-.772,0x027071],[.104,-.821,0xd75b29],[.106,-.865,0x11777c],[.099,-.89,0x144256]])ring(0,y,0,r,.0044,c,H)
for(let i=0;i<19;i++){
 let p=2*pi*i/19
 orb(.113*cos(p),-.831+sin(p*3)*.021,.113*sin(p),.0091,.0112,.0091,[teal,red,gold,0xef6340][i%4],'GLOSS',7)
}
orb(.056,-.801,-.086,.016,.028,.009,lit,'GLOW',10,-.45)
orb(.073,-.836,-.091,.005,.007,.006,lit,'GLOW',8)
for(let k of [-1,1])path(Array.from({length:11},(_,i)=>[k*.117*cos(.966-i*.138),-.838+.103*sin(.966-i*.138),0]),.0029,0x56767b)
add(new T.SphereGeometry(.115,28,13,0,2*pi,0,pi*.689),0,-.832,0,0xaffdfb,'GLASS TWO',null,0,0,0,1,.889,1,.182)
finish()
let paperTail=begin('短冊 ｜ paper wish',chime,0,-.795,0)
rod([0,0,0],[0,-.171,0],.0031,navy);orb(0,-.099,0,.017,.037,.017,gold)
face(0,-.333,0,.098,.336,slip,0,0,'FLAT TWO')
box(0,-.164,0,.102,.012,.006,ink)
finish()

// Small swifts bank, flap their upper arms and flex the long primaries with a slight lag.
const birds=[]
function swift(id,t0,offset,scale,sign,alt){
 let body=begin('飛燕 '+id)
 const feather=0x292437
 orb(0,0,0,.046,.049,.155,feather,'',9)
 orb(0,.021,.117,.045,.041,.052,0x211e31,'',8)
 rod([0,.024,.143],[0,.021,.228],.021,0x382435,6,.001)
 for(let k of [-1,1])meshTri([[k*.018,0,-.08],[k*.075,.013,-.29],[0,0,-.14]],feather)
 finish()
 let wings=[]
 for(let k of [-1,1]){
 let wing=begin('wing '+k,body,0,0,.012)
 meshTri([[0,0,.082],[k*.186,.006,.097],[k*.184,0,-.031],[0,0,.082],[k*.184,0,-.031],[0,.005,-.113]],feather)
 finish()
 let tip=begin('primaries '+k,wing,.18*k,0,.024)
 meshTri([[0,0,.073],[.11*k,.007,.042],[.216*k,0,-.112],[0,0,.073],[.216*k,0,-.112],[0,.006,-.055]],0x322837)
 finish()
 wings.push({wing,tip,k})
 }
 birds.push({body,wings,t0,offset,scale,sign,alt,phase:rand()*2*pi})
}
let birdID=0
for(let [t,count,sign,alt] of [[1.13,2,1,9.34],[21.95,5,-1,8.466],[24.55,3,1,11.12],[29.22,2,-1,8.91],[41.98,4,1,10.33],[49.7,2,-1,9.097]]){
 for(let i=0;i<count;i++)swift(++birdID,t+(i-(count-1)/2)*.336,range(-3.5,4.7),range(.631,1.06),sign,alt+range(-1.012,1.442))
}
function fly(t){
 for(let q of birds){
 const {body,wings,t0,offset,scale,sign,alt,phase}=q,u=(t0<3&&t>50?t-54:t)-t0
 body.visible=Math.abs(u)<4.19
 let v=6.357*sign,dx=18+offset+v*u*.63,ds=(q.zone??(t0<3||t0>48?20:34))+offset-v*u*.777
 let fade=Math.min(Math.max((4.201-Math.abs(u))*1.7,0),1)
 let beat=2*pi*(u*4.271+sin(u*1.133+phase)*.243)+phase,amount=.091+.833*Math.min(1,Math.max(0,(sin(3.622*u+phase)+.54)*1.392))
 body.position.set(dx,alt+.43*sin(u*1.517+phase)+.148*u-.04*cos(beat),-ds)
 body.rotation.set(.078*cos(u*1.52+phase),Math.atan2(-v*.63,-v*.777),.33*sin(1.224*u+phase),'YXZ')
 body.scale.setScalar(Math.max(.00001,scale*fade))
 for(let {wing,tip,k} of wings){
 wing.rotation.z=k*(.155+amount*sin(beat)*.894)
 tip.rotation.z=k*(-.113+.473*amount*cos(beat+.5))
 tip.rotation.y=k*(.03+.18*amount*sin(beat+.3))
 }
 }
}
const floating=[]
for(let i=0;i<46;i++){
 const node=begin('木の葉 '+i)
 let c=pick([0xff9782,0xe78836,0xfdb032,0xe8947a,0xa9b649,0xffddd0])
 meshTri([[-.053,.012,0],[0,0,-.028],[.058,.011,0],[.058,.011,0],[0,0,.031],[-.053,.012,0]],c)
 finish()
 floating.push({node,x:range(7,17),y:range(-.5,8.2),z:range(19.4,40),a:range(0,pi*2)})
}
function animateWorld(t){
 let p=t*2*pi/54
 chime.rotation.order='YXZ';chime.rotation.z=.034*sin(39*p)+.016*sin(50*p+1)
 chime.rotation.x=.017*sin(27*p+.4)
 paperTail.rotation.order='YXZ';paperTail.rotation.z=.283*sin(87*p+.72)+.132*cos(65*p)
 paperTail.rotation.y=.68*sin(44*p+.44);paperTail.rotation.x=.24*cos(79*p)
 fly(t)
 for(let {node,x,y,z,a} of floating){
 let u=(p*3+a)%(pi*2)
 let size=Math.max(0,sin(u*.5))
 node.position.set(x+1.261*sin(3*u+a),y+1.1*cos(2*u+a)+2.57-u,-z+u*1.507-.75*cos(4*u))
 node.rotation.set(4*u+a,5*u,9*u+a)
 node.scale.setScalar(size*size)
 }
}
