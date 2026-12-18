// World time is independent of audio permission. At each train, the listener
// hears the rail joint at their own position, including while walking.
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const wrap=(x,p)=>((x%p)+p)%p
let ctx=null,master,loadSounds,enabled=false,choiceMade=false,errorAudio=false
const buffers={},voices={}
function cutAudio(){
 for(let key of Object.keys(voices)){
   let v=voices[key]
   v.src.stop()
   v.src.disconnect()
   v.gain.disconnect()
   v.pan?.disconnect()
   delete voices[key]
 }
}
function enableSound(on){
 choiceMade=true
 enabled=on;errorAudio=false
 if(!on){cutAudio();ui();return}
 try{
 if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   master=ctx.createGain();master.gain.value=.96;master.connect(ctx.destination)
 }
 const unlocked=ctx.resume()
 if(!loadSounds){
   loadSounds=Promise.all(Object.entries(AUDIO).map(async ([key,base64])=>{
      let b=atob(base64),buf=new Uint8Array(b.length)
      for(let i=0;i<b.length;i++)buf[i]=b.charCodeAt(i)
      buffers[key]=await ctx.decodeAudioData(buf.buffer)
   }))
 }
 Promise.all([unlocked,loadSounds]).then(()=>{if(enabled){ui();soundFrame(0)}}).catch(audioFailure)
 }catch{audioFailure()}
 ui()
}
function audioFailure(){
 enabled=false;errorAudio=true;loadSounds=null;cutAudio();ui()
}
function unlock(){
 if(!choiceMade)enableSound(true)
 else if(enabled&&ctx&&ctx.state!=='running')ctx.resume().catch(audioFailure)
}
function voice(key,pos,level,balance=0,speed=1,repeat=false){
 let v=voices[key],buffer=buffers[key]
 if(!buffer)return
 const now=ctx.currentTime
 if(v){
   const elapsed=now-v.stamp
   v.head+=v.rate*elapsed
   v.stamp=now
   if(repeat)v.head=wrap(v.head,period)
 }
 const active=repeat||pos>=0&&pos<buffer.duration-.025
 let diff=v?pos-v.head:0
 if(repeat)diff=wrap(diff+27,54)-27
 if(v&&(!active||Math.abs(diff)>.105)){
   v.src.stop()
   v.src.disconnect();v.pan?.disconnect();v.gain.disconnect()
   delete voices[key];v=null
 }
 if(!active)return
 if(!v){
   const src=ctx.createBufferSource(),gain=ctx.createGain(),pan=key==='summer'?null:ctx.createStereoPanner?.()
   src.buffer=buffer;src.loop=repeat
   if(repeat)src.loopEnd=Math.min(buffer.duration,period)
   src.connect(gain)
   if(pan){gain.connect(pan);pan.connect(master)}else gain.connect(master)
   gain.gain.value=0
   src.playbackRate.value=speed
   src.start(now,pos)
   v=voices[key]={src,pan,gain,stamp:now,head:pos,rate:speed};diff=0
 }
 v.rate=clamp(speed+diff*.43,.44,1.52)
 v.src.playbackRate.setTargetAtTime(v.rate,now,.036)
 v.gain.gain.setTargetAtTime(level,now,.064)
 if(v.pan)v.pan.pan.setTargetAtTime(clamp(balance,-.91,.91),now,.047)
}
function soundFrame(along){
 if(!ctx||ctx.state!=='running'||!enabled||paused||suspended())return
 const lateral=(x,s)=>(x*cos(player.yaw)-s*sin(player.yaw))/Math.max(1,Math.hypot(x,s))
 voice('summer',elapsed,1,0,1,true)
 let cx=4.721-player.x,cs=21.246-player.s
 voice('chime',elapsed,1.04/(1+Math.hypot(cx,cs)*.096),lateral(cx,cs)*.69,1,true)
 for(let train of lines){
   const s=clamp(player.s,train.nose,train.nose+train.length)-player.s,x=train.x-player.x
   const head=(player.s-train.nose)/train.speed
   voice(train.audio,head+4,clamp(2.12/Math.sqrt(Math.abs(x)),.57,1.15),lateral(x,s)*.81,1+along/train.speed)
 }
}
