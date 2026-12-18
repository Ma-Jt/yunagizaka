import RAPIER from '@dimforge/rapier3d-compat'

const $=id=>document.getElementById(id)
const initial=Object.freeze({x:1.97,s:0,yaw:-1.28*D,pitch:-3.8*D,zoom:1})
const player={...initial}
const keys=new Set(),stick={id:null,x:0,y:0}
const step=1/90
let physics,shape
const upright={x:0,y:0,z:0,w:1}
let elapsed=0,last=0,accumulator=0,speedNow=0,paused=false,lost=false,ready=false
let hand=mobile||matchMedia('(pointer:coarse)').matches,stickTurn=null
const suspended=()=>document.hidden||lost
const testing=location.search.includes('review')
document.body.classList.toggle('hand',hand)
document.body.classList.toggle('review',testing)

if(!document.fullscreenEnabled||!document.documentElement.requestFullscreen)$('full').style.display='none'

async function navigation(){
 await RAPIER.init()
 physics=new RAPIER.World({x:0,y:0,z:0})
 physics.timestep=step
 for(const b of objects){
   const desc=RAPIER.ColliderDesc.cuboid(b.width/2,1.3,b.length/2)
     .setTranslation(b.x,1.1,-b.s)
     .setRotation({x:0,y:sin(b.turn/2),z:0,w:cos(b.turn/2)})
   physics.createCollider(desc)
 }
 // All barriers cross waist height. A circular footprint slides in the
 // horizontal plane, without any step-up or camera movement in the Y axis.
 shape=new RAPIER.Ball(.262)
 physics.updateSceneQueries()
}
function place(x,s){
 player.x=x;player.s=s
}
function axis(...codes){return Number(codes.some(c=>keys.has(c)))}
function tickMovement(dt){
 const turn=axis('ArrowRight','KeyE')-axis('ArrowLeft','KeyQ')
 if(turn)player.yaw+=turn*dt*1.76/player.zoom
 let forward=axis('KeyW','ArrowUp')-axis('KeyS','ArrowDown')-stick.y
 let right=axis('KeyD')-axis('KeyA')+stick.x
 const len=Math.hypot(forward,right)
 if(len<.0001){speedNow=0;return}
 const running=axis('ShiftLeft','ShiftRight')||stick.id!==null&&len>.93
 const target=(running?4.14:1.99)*Math.min(1,len)
 speedNow=Math.min(target,speedNow+16.4*dt)
 const stride=dt*speedNow/len
 const dx=stride*(forward*sin(player.yaw)+right*cos(player.yaw))
 const ds=stride*(forward*cos(player.yaw)-right*sin(player.yaw))
 const to={x:player.x+dx,y:.887,z:-player.s-ds}
 // At most 4.6 cm per substep. Resolve only the normal component, so that
 // a grazing contact preserves the portion of motion parallel to the wall.
 for(let i=0;i<4;i++){
   let touched=false
   physics.intersectionsWithShape(to,upright,shape,wall=>{
     let hit=wall.contactShape(shape,to,upright,.001)
     if(hit&&hit.distance<0){
       const push=.00002-hit.distance
       to.x+=push*hit.normal1.x;to.z+=push*hit.normal1.z
       touched=true
     }
     return true
   })
   if(!touched)break
 }
 player.x=to.x;player.s=-to.z
}
function resize(){
 let ratio=Math.min(devicePixelRatio,hand?1.7:1.85,Math.sqrt((hand?1850000:3380000)/(innerWidth*innerHeight)))
 gl.setSize(Math.round(innerWidth*ratio),Math.round(innerHeight*ratio),false)
 camera.aspect=innerWidth/Math.max(1,innerHeight)
 if(ready)render()
}
function fov(){
 const base=53.51+clamp((1.49-camera.aspect)*24,0,24)
 return 2*Math.atan(Math.tan(base*D/2)/player.zoom)/D
}
function render(){
 camera.position.set(player.x,1.62,-player.s)
 camera.rotation.set(player.pitch,-player.yaw,0,'YXZ')
 camera.fov=fov()
 camera.updateProjectionMatrix()
 sky.position.copy(camera.position)
 moveTrains(elapsed)
 animateWorld(elapsed)
 renderFrame()
}
function advance(dt){
 if(suspended()||paused)return
 const before=player.s
 accumulator+=Math.min(.1,dt)
 while(accumulator>=step){
   tickMovement(step);accumulator-=step
 }
 elapsed=wrap(elapsed+dt,period)
 render()
 soundFrame(dt>0?(player.s-before)/dt:0)
}
function run(now){
 const dt=last?Math.max(0,(now-last)*.001):0
 last=now
 advance(dt)
 requestAnimationFrame(run)
}
function ui(){
 $('sound').dataset.label=enabled?'':errorAudio?'重试声音':'开启鸟鸣'
 $('sound').setAttribute('aria-pressed',String(enabled))
 $('sound').setAttribute('aria-label',enabled?'静音':'开启鸟鸣')
 $('wave').setAttribute('d',enabled?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6')
 $('pauseIcon').setAttribute('d',paused?'M6 4l13 8-13 8z':'M8 5v14m8-14v14')
 $('pause').setAttribute('aria-label',paused?'继续':'暂停')
}
let tipTimer,fadeTimer
function reveal(){
 clearTimeout(fadeTimer)
 document.body.classList.remove('quiet')
 fadeTimer=setTimeout(()=>{
   if(!paused&&$('help').hidden&&choiceMade&&!$('bar').matches(':hover'))document.body.classList.add('quiet')
 },3000)
}
function hintDone(){
 clearTimeout(tipTimer)
 $('guide').classList.add('hidden')
}
function showHelp(on=$('help').hidden){
 $('help').hidden=!on
 $('helpBtn').setAttribute('aria-expanded',String(on))
 hintDone();reveal()
}
function centerStick(){
 stick.id=null;stick.x=stick.y=0
 $('knob').style.transform='translate(0px,0px)'
}
function release(){
 keys.clear();centerStick();stickTurn=null;speedNow=0;accumulator=0
}
function home(){
 release()
 Object.assign(player,initial)
 place(initial.x,initial.s)
 render();soundFrame(0);reveal()
}
function togglePause(){
 paused=!paused;last=0
 release()
 if(paused){cutAudio();if(document.pointerLockElement)document.exitPointerLock()}
 else{unlock();soundFrame(0)}
 ui();reveal()
}
function toggleFull(){
 const req=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
 req?.catch(()=>{})
}
function mouseLook(){
 if(document.pointerLockElement===canvas){document.exitPointerLock();return}
 if(!canvas.requestPointerLock)return
 showHelp(false)
 try{canvas.requestPointerLock()?.catch(()=>reveal())}catch{reveal()}
}
for(const [id,action] of Object.entries({home,sound:()=>enableSound(!enabled),pause:togglePause,full:toggleFull,helpBtn:()=>showHelp()})){
 $(id).onclick=e=>{e.currentTarget.blur();action();reveal()}
}
$('bar').addEventListener('pointerleave',reveal)
const moveCodes=new Set(['KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'])
const commands={KeyR:home,KeyF:toggleFull,KeyM:()=>enableSound(!enabled),KeyH:()=>showHelp(),KeyL:mouseLook,Space:togglePause}
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||!ready)return
 if(e.code==='Escape'){showHelp(false);release();return}
 if(e.code==='Space'&&e.target?.tagName==='BUTTON')return
 if(!moveCodes.has(e.code)&&!Object.hasOwn(commands,e.code))return
 e.preventDefault()
 if(e.repeat)return
 reveal();hintDone()
 if(commands[e.code]){commands[e.code]();return}
 if(!paused){
   if(!e.code.startsWith('Shift'))unlock()
   keys.add(e.code)
 }
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',release)
document.addEventListener('pointerlockchange',()=>{
 const locked=document.pointerLockElement===canvas
 document.body.classList.toggle('locked',locked)
 release();if(locked)unlock();else reveal()
})
function turnView(dx,dy,touch=false){
 const sensitivity=(touch?1.32:1.02)*fov()*D/Math.min(innerHeight,innerWidth*1.32)
 player.yaw+=dx*sensitivity
 player.pitch=clamp(player.pitch-dy*sensitivity,-83*D,84*D)
 if(paused)render()
}
document.addEventListener('mousemove',e=>{
 if(document.pointerLockElement===canvas)turnView(e.movementX,e.movementY)
})
canvas.addEventListener('pointerdown',e=>{
 if(!ready||e.button!==0||stickTurn||document.pointerLockElement)return
 if(e.pointerType==='touch'&&!hand){hand=true;document.body.classList.add('hand')}
 if(!paused)unlock()
 hintDone();showHelp(false);reveal()
 stickTurn={id:e.pointerId,x:e.clientX,y:e.clientY}
 canvas.setPointerCapture(e.pointerId)
})
canvas.addEventListener('pointermove',e=>{
 if(!document.pointerLockElement)reveal()
 if(!stickTurn||e.pointerId!==stickTurn.id||document.pointerLockElement)return
 turnView(e.clientX-stickTurn.x,e.clientY-stickTurn.y,e.pointerType==='touch')
 stickTurn.x=e.clientX;stickTurn.y=e.clientY
})
for(const name of ['pointerup','pointercancel','lostpointercapture']){
 canvas.addEventListener(name,e=>{if(e.pointerId===stickTurn?.id)stickTurn=null})
 $('joystick').addEventListener(name,e=>{if(e.pointerId===stick.id)centerStick()})
}
canvas.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.metaKey||!ready)return
 e.preventDefault()
 player.zoom=clamp(player.zoom*Math.exp(-e.deltaY*(e.deltaMode ? .047 : .00118)),.83,2.47)
 render();reveal()
},{passive:false})
canvas.oncontextmenu=e=>e.preventDefault()
function joystick(e){
 if(e.pointerId!==stick.id)return
 const rect=$('joystick').getBoundingClientRect(),r=rect.width*.341
 let x=e.clientX-rect.left-rect.width*.5,y=e.clientY-rect.top-rect.height*.5
 const d=Math.hypot(x,y),l=Math.max(.001,d)
 const v=clamp((d/r-.103)/.897,0,1)
 stick.x=x/l*v;stick.y=y/l*v
 $('knob').style.transform='translate('+stick.x*r+'px,'+stick.y*r+'px)'
}
$('joystick').onpointerdown=e=>{
 if(!ready||stick.id!==null||paused)return
 e.preventDefault();unlock();hintDone();reveal()
 stick.id=e.pointerId
 $('joystick').setPointerCapture(e.pointerId);joystick(e)
}
$('joystick').onpointermove=joystick
window.addEventListener('resize',()=>{release();resize()})
document.addEventListener('visibilitychange',()=>{
 release();last=0
 if(document.hidden)cutAudio()
 else if(enabled&&ctx)ctx.resume().catch(()=>{})
})
canvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault();lost=true;cutAudio();release();document.body.dataset.ready='no'
})
canvas.addEventListener('webglcontextrestored',()=>{
 lost=false;last=0;resize();document.body.dataset.ready='yes'
})
function readState(){
 return {t:elapsed,enabled,paused,loaded:Object.keys(buffers),audio:ctx?.state,voices:Object.keys(voices),
 x:player.x,s:player.s,yaw:player.yaw/D,pitch:player.pitch/D,zoom:player.zoom,
 position:camera.position.toArray(),direction:camera.quaternion.toArray(),
 trains:lines.map(t=>({nose:t.nose,x:t.node.position.x,visible:t.node.visible,pan:voices[t.audio]?.pan?.pan.value})),
 birds:birds.filter(q=>q.body.visible).length,hand,stick:{...stick}}
}
async function boot(){
 await navigation()
 if(!skytex.image)await new Promise((resolve,reject)=>{
   const deadline=performance.now()+14500
   const poll=()=>{if(skytex.image)resolve();else if(performance.now()>deadline)reject(Error('clouds'));else setTimeout(poll,24)}
   poll()
 })
 resize();ui();render();ready=true
 document.body.dataset.ready='yes'
 reveal();tipTimer=setTimeout(hintDone,6100)
 if(testing){
   window.explore={
     set(x,s,yaw,pitch,t){place(x,s);player.yaw=yaw*D;player.pitch=pitch*D;elapsed=t;render()},
     advance,read:readState,objects,lines,scene,camera,home,
     step(n){for(let i=0;i<n;i++)tickMovement(step);render()},
     audio:()=>({ctx,master,voices,buffers}),birds,
   }
 }else requestAnimationFrame(run)
}
window.yunagi={read:readState}
boot().catch(e=>{console.error(e);$('boot').textContent='场景加载失败，请在 Chrome 中重新打开。'})
