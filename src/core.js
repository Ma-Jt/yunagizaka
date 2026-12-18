import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const pi=Math.PI, H=pi/2, D=pi/180, sin=Math.sin, cos=Math.cos, V=(x,y,s)=>new T.Vector3(x,y,-s)
let seed=550112, rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rand()*a.length)],range=(a,b)=>a+(b-a)*rand()
const ink=0x1a2139,navy=0x29334d,steel=0x495576,edge=0x8792ac,white=0xffedda,cream=0xfff5df,red=0xf55623,teal=0x00b69f,green=0x008678,gold=0xffbb27,lit=0xfffbe8,aqua=0x63fff4
const scene=new T.Scene(),camera=new T.PerspectiveCamera(52,16/9,.035,310)
const canvas=document.querySelector('canvas')
const capture=location.search.includes("render"), gl=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:capture,powerPreference:'high-performance'})
gl.outputColorSpace=T.SRGBColorSpace
const skytex=new T.TextureLoader().load(SKYURL)
skytex.wrapS=T.MirroredRepeatWrapping;skytex.wrapT=T.ClampToEdgeWrapping
const sky=new T.Mesh(new T.SphereGeometry(229,64,36),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{map:{value:skytex}},
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 uniform sampler2D map;
 varying vec3 dir;
 void main(){
 vec3 d=normalize(dir);
 float a=atan(d.x,-d.z);float h=asin(d.y);
 float da=atan(sin(a-.703),cos(a-.703));
 vec2 uv=vec2(.48+da/2.18,.322+(h-.177)/1.04);
 uv.x=mix(uv.x,.70,smoothstep(2.13,3.1415926,abs(da)));
 vec3 c=texture2D(map,uv).rgb;
 c=mix(c,vec3(.98,.63,.58),smoothstep(0.,.43,-h));
 c=mix(c,vec3(.21,.56,.88),smoothstep(.58,1.41,h));
 float r=length(vec2(da*cos(h),h-.177));
 c+=vec3(.19,.12,.04)*exp(-r*5.)+vec3(.28,.16,.14)*exp(-r*22.);
 c=mix(c,vec3(1.,1.,.992),1.-smoothstep(.020,.022,r));
 gl_FragColor=vec4(c,1.);}`}))
sky.name='Summer clouds';sky.renderOrder=-10;scene.add(sky)
const atlas=new Map(), mats=new Map(), units=new Map()
function texture(key,w,h,draw){
 if(atlas.has(key))return atlas.get(key)
 let c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d')
 function rect(x,y,w,h,color,r=0){g.fillStyle=color;if(!r)g.fillRect(x,y,w,h);else{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}}
 function text(s,x,y,size,color='#fff',weight=800,max=w,align='center',font='Arial, "Hiragino Sans", "Hiragino Kaku Gothic ProN", "PingFang SC", sans-serif'){
 g.font=weight+' '+size+'px '+font;g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;g.fillText(s,x,y,max)}
 function circle(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,pi*2);g.fill()}
 function line(p,color,b=2,closed=false){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(closed){g.fillStyle=color;g.closePath();g.fill()}else{g.strokeStyle=color;g.lineWidth=b;g.stroke()}}
 function poly(p,color){line(p,color,0,true)}
 function grad(x,y,x2,y2,...colors){let gr=g.createLinearGradient(x,y,x2,y2);colors.forEach((k,i)=>gr.addColorStop(i/(colors.length-1),k));return gr}
 draw({g,w,h,rect,text,circle,line,poly,grad})
 const t=new T.CanvasTexture(c);t.name=key;t.anisotropy=Math.min(8,gl.capabilities.getMaxAnisotropy());atlas.set(key,t);return t
}
const vertex=`
 attribute vec3 tint;varying vec2 fuv;varying vec3 col;varying vec3 wp;varying vec3 norm;
 void main(){
 fuv=uv;col=tint;
 wp=(modelMatrix*vec4(position,1.)).xyz;
 norm=normalize(mat3(modelMatrix)*normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`
const fragment=`
 varying vec2 fuv;varying vec3 col;varying vec3 wp;varying vec3 norm;
 uniform sampler2D pict;uniform float alpha;
 float sat(float v){return clamp(v,0.,1.);}
 float sq(float t){return t*t;}
 float boxdist(vec2 v,vec2 b){return length(max(abs(v)-b,0.));}
 void main(){
 vec3 d=wp-cameraPosition;
 float dist=length(d);
 d/=dist;
 vec3 n=normalize(norm);
 vec4 a=vec4(col,1.);
 #ifdef MAP
 a*=texture2D(pict,fuv);
 #endif
 #ifdef CUT
 if(a.a<.38) discard;
 #endif
 vec3 c=a.rgb;
 float x=wp.x,s=-wp.z,y=wp.y;
 float sun=dot(d,vec3(.636,.176,-.751));
 float halo=exp((sun-1.)*13.);
 #ifndef FLAT
 float up=max(0.,n.y);
 float shade=.836+.134*n.x+.14*up+.068*n.z+.19*min(n.y,0.);
 float rim=pow(max(0.,1.-abs(dot(n,d))),3.);
 c*=vec3(shade-.026,shade-.006,shade+.043);
 c+=vec3(.065,.073,.115)*(rim+.25)*max(0.,n.y);
 c+=vec3(.08,.05,.044)*max(dot(n,vec3(.7,.61,-.36)),0.)*max(.2,1.-max(-x+5.,0.)*.13);
 c*=.8+.2*smoothstep(.0,.23,abs(y));
 #ifdef GLOSS
 c+=vec3(.17,.15,.125)*pow(max(dot(reflect(d,n),normalize(vec3(.32,.76,.55))),0.),22.);
 c+=vec3(.16,.19,.19)*pow(max(dot(reflect(d,n),normalize(vec3(-.81,.5,-.19))),0.),23.);
 #endif
 #endif
 #ifdef GROUND
 vec2 q=vec2(x,s);
 float lane=mod(s-x*.76+3.159,7.20);
 float direct=(smoothstep(.26,.33,lane)-smoothstep(1.4,1.46,lane))+.9*(smoothstep(1.62,1.66,lane)-smoothstep(1.75,1.79,lane));
 direct*=smoothstep(1.16,1.44,x)*(1.-smoothstep(4.34,4.56,x));
 direct+=(1.-smoothstep(1.38,1.56,abs(x+.6+.021*s)))*.612;
 direct+=(1.-smoothstep(-1.1,-.86,x))*smoothstep(.34,.43,lane)*(1.-smoothstep(3.7,3.8,lane))*.81;
 float ao=1.-.32*exp(-abs(abs(x)-4.48)*2.6);
 ao*=1.-.59*exp(-boxdist(q-vec2(0.,9.42),vec2(.45,1.94))*3.);
 ao*=1.-.55*exp(-boxdist(q-vec2(.07,13.91),vec2(.4,1.795))*2.8);
 ao*=1.-.4*exp(-boxdist(q-vec2(0.,25.5),vec2(1.41,5.46))*3.6);
 float ps=mod(s-3.28+3.6,7.2)-3.6;
 if(s>-.32&&s<6.88)ps=s-3.389;
 if(s>6.88&&s<14.08)ps=s-11.697;
 if(s>14.08&&s<21.28)ps=s-17.885;
 if(s>28.48&&s<35.68)ps=s-33.132;
 if(s>42.88&&s<50.08)ps=s-46.184;
 if(s>72.2||s<-14.72)ps=10.;
 ao*=1.-.6*exp(-boxdist(vec2(x,ps),vec2(.39))*4.);
 float bench=min(min(abs(s+14.14),abs(s-42.28)),min(abs(s-50.056),abs(s-64.076)));
 ao*=1.-.52*exp(-boxdist(vec2(x,bench),vec2(.357,1.62))*3.6);
 float signD=min(abs(s-16.755),min(abs(s+7.647),min(abs(s-35.763),abs(s-57.15))));
 ao*=1.-.42*exp(-boxdist(vec2(x,signD),vec2(.18,.993))*4.);
 float gloss=pow(max(0.,dot(normalize(vec3(.475,-.23,-.85)),d)),14.);
 c=mix(c*vec3(.98,1.,1.05),c*vec3(1.31,1.04,.70)+vec3(.32,.14,.014),min(1.,direct*.88));
 c+=vec3(.17,.143,.108)*gloss;
 c+=vec3(.081,.091,.13)*pow(abs(d.z),9.);
 c*=ao;
 c+=vec3(.075,.055,.02)*direct*smoothstep(1.2,2.4,x);
 c+=vec3(.027,.025,.031)*pow(abs(d.z),4.);
 #endif
 #ifdef GLASS
 c+=vec3(.035,.082,.095)*smoothstep(-.14,.8,n.y)+vec3(.045,.026,.021)*sin((wp.x+wp.z-wp.y)*4.);
 #endif
 #ifdef OUT
 c+=vec3(.21,.125,.03)*smoothstep(2.,5.,y)*max(0.,n.y+.15);
 #endif
 #ifdef GLOW
 c+=.14;
 #endif
 float fog=1.-exp(-pow(max(0.,dist-5.)*.0144,1.54));
 vec3 haze=mix(vec3(.671,.682,.852),vec3(1.,.724,.649),sat(halo*1.64));
 c=mix(c,haze,fog*.94);
 c+=vec3(1.,.49,.22)*(halo*(.03+.20*smoothstep(4.,42.,dist))+.21*exp((sun-1.)*91.));
 float beam=mod(s-x*.76+y*.81+3.15,7.2);
 float slant=smoothstep(.24,.315,beam)-smoothstep(1.34,1.415,beam);
 if(abs(x)<5.1&&y>0.05&&y<3.1){
 float warm=(1.-smoothstep(-3.53,-2.,x))*.87+smoothstep(3.21,4.63,x)*.156;
 c+=vec3(.22,.123,.015)*slant*warm;
 if(abs(x)<.84){c*=vec3(.95,.922,.948)+.104*max(dot(n,vec3(.81,.22,.17)),0.);}
 }
 c+=vec3(.016,.018,.044)*(1.-smoothstep(.0,.4,length(c)));
 gl_FragColor=vec4(c,a.a*alpha);
 }`
function material(tex,type='',alpha=1){
 let key=(tex?.name||'paint')+'-'+type+'-'+alpha
 if(!mats.has(key)){
 const defines={};if(tex)defines.MAP=1;for(let k of type.split(' '))if(k)defines[k]=1
 const m=new T.ShaderMaterial({name:key,defines,vertexShader:vertex,fragmentShader:fragment,uniforms:{pict:{value:tex},alpha:{value:alpha}},transparent:alpha<1,depthWrite:alpha===1,side:type.includes('TWO')||type.includes('CUT')?T.DoubleSide:T.FrontSide})
 mats.set(key,m)
 }
 return mats.get(key)
}
let block,buckets,trans=new T.Matrix4()
function begin(name,parent=scene,x=0,y=0,s=0,rot=0){
 block=new T.Group();block.name=name;block.position.set(x,y,-s);block.rotation.y=rot;parent.add(block);buckets=new Map();trans.identity();return block
}
function local(x,y,s,ry,fn,rz=0,rx=0){
 let save=trans;trans=trans.clone().multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,-s))
 fn();trans=save
}
function add(geom,x,y,s,color,type='',tex=null,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1,alpha=1,quat=null){
 const m=material(tex,type,alpha)
 if(!buckets.has(m))buckets.set(m,[])
 const transform=new T.Matrix4().compose(V(x,y,s),quat||new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new T.Vector3(sx,sy,sz)).premultiply(trans)
 buckets.get(m).push({geom,transform,color})
}
function finish(){
 for(const [m,arr] of buckets){
 let n=0,ni=0
 for(const a of arr){n+=a.geom.attributes.position.count;ni+=a.geom.index?.count||a.geom.attributes.position.count}
 const p=new Float32Array(n*3),normal=new Float32Array(n*3),co=new Uint8Array(n*3),uv=new Float32Array(n*2),ii=n>65534?new Uint32Array(ni):new Uint16Array(ni)
 let k=0,j=0;const v=new T.Vector3(),mat=new T.Matrix3()
 for(let {geom,transform,color} of arr){
 const a=geom.attributes;let len=a.position.count
 mat.getNormalMatrix(transform)
 for(let i=0;i<len;i++){
 v.fromBufferAttribute(a.position,i).applyMatrix4(transform).toArray(p,(k+i)*3)
 v.fromBufferAttribute(a.normal,i).applyNormalMatrix(mat).toArray(normal,(k+i)*3)
 co[(k+i)*3]=color>>16;co[(k+i)*3+1]=color>>8;co[(k+i)*3+2]=color
 }
 if(a.uv)uv.set(a.uv.array,2*k)
 if(geom.index){for(let i of geom.index.array)ii[j++]=i+k}else{for(let i=0;i<len;i++)ii[j++]=i+k}
 k+=len
 }
 const g=new T.BufferGeometry()
 for(let [key,arr,size] of [['position',p,3],['normal',normal,3],['tint',co,3],['uv',uv,2]])g.setAttribute(key,new T.BufferAttribute(arr,size,key==='tint'))
 g.setIndex(new T.BufferAttribute(ii,1));const mesh=new T.Mesh(g,m);mesh.name=block.name+' '+m.name;block.add(mesh)
 }
 buckets.clear()
 return block
}
const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry()
function cached(key,f){if(!units.has(key))units.set(key,f());return units.get(key)}
function box(x,y,s,w,h,d,col,type='',rx=0,ry=0,rz=0){add(cube,x,y,s,col,type,null,rx,ry,rz,w,h,d)}
function soft(x,y,s,w,h,d,r,col,type='',rx=0,ry=0,rz=0){let a=cached('b'+[w,h,d,r],()=>new RoundedBoxGeometry(w,h,d,1,r));add(a,x,y,s,col,type,null,rx,ry,rz)}
function face(x,y,s,w,h,tex,ry=0,rx=0,type='FLAT',co=0xffffff,alpha=1,rz=0){add(plane,x,y,s,co,type,tex,rx,ry,rz,w,h,1,alpha)}
function cyl(x,y,s,r,h,col,rx=0,rz=0,n=12,type='',ratio=1){let a=cached('c'+n+':'+ratio,()=>new T.CylinderGeometry(ratio,1,1,n));add(a,x,y,s,col,type,null,rx,0,rz,r,h,r)}
function rod(a,b,r,col,n=7,r2=r,type=''){
 let u=V(...a),v=V(...b),delta=v.clone().sub(u),len=delta.length();if(len<.00001)return
 let geom=cached('c'+n+':'+(r2/r).toFixed(2),()=>new T.CylinderGeometry(r2/r,1,1,n))
 u.lerp(v,.5)
 add(geom,u.x,u.y,-u.z,col,type,null,0,0,0,r,len,r,1,new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize()))
}
function orb(x,y,s,w,h,d,col,type='',n=12,rz=0,ry=0,rx=0){const a=cached('o'+n,()=>new T.SphereGeometry(1,n,Math.max(4,n*.66|0)));add(a,x,y,s,col,type,null,rx,ry,rz,w,h,d)}
function ring(x,y,s,r,th,col,rx=0,ry=0,type='',n=32){let a=cached('r'+[r,th,n],()=>new T.TorusGeometry(r,th,6,n));add(a,x,y,s,col,type,null,rx,ry)}
function path(points,r,col,n=6,type=''){for(let i=1;i<points.length;i++)rod(points[i-1],points[i],r,col,n,r,type)}
function panel(x,y,s,w,h,tex,th=.089,r=.028,bg=navy){
 soft(x,y,s,w,h,th,r,bg)
 face(x,y,s-th*.5-.002,w-r*1.72,h-r*1.72,tex)
}
function meshTri(v,col,type='TWO'){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v.flatMap(([x,y,s])=>[x,y,-s]),3));g.computeVertexNormals();add(g,0,0,0,col,type)
}
