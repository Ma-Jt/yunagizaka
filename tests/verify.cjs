const {chromium}=require('playwright-core')
const {pathToFileURL}=require('node:url'),fs=require('node:fs'),assert=require('node:assert/strict')
process.chdir(__dirname)
fs.mkdirSync('checks',{recursive:true})
const file=pathToFileURL(process.env.YUNAGI_ENTRY || '../index.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu','--ignore-gpu-blocklist']})
 let passes=[],errors=[]
 const OK=(v,key,info='')=>{assert.ok(v,key+' '+JSON.stringify(info));passes.push(key);console.log(key,info)}
 async function open(review,mobile=false){
   const p=await b.newPage({viewport:mobile?{width:390,height:844}:{width:1330,height:786},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile,offline:true,...(mobile?{userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'}:{})})
   p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
   p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
   p.on('request',r=>{if(!/^(file:|data:|blob:)/.test(r.url()))errors.push(r.url().slice(0,140))})
   await p.goto(file+(review?'?review':''))
   await p.waitForFunction(()=>document.body.dataset.ready==='yes',{},{timeout:14000})
   await p.waitForTimeout(460)
   return p
 }
 let state=p=>p.evaluate(()=>yunagi.read())
 try{
 const q=await open(true)
 async function walk(pose,keys,n=185){
  await q.evaluate(p=>{explore.home();explore.set(...p)},[...pose,0,8.6])
  for(let k of keys)await q.keyboard.down(k)
  const s=await q.evaluate(n=>{explore.step(n);return explore.read()},n)
  for(let k of keys)await q.keyboard.up(k)
  return s
 }
 for(let [title,start,keys,n,test] of [
  ['pillar',[0,0,0],['w'],215,s=>s.s>2.58&&s.s<2.74],
  ['vending',[2,9.1,0],['a'],170,s=>s.x>.81&&s.x<.969],
  ['bench',[-1.9,14.5,0],['d'],180,s=>s.x<-.5&&s.x>-.61],
  ['steps',[0,19,0],['Shift','w'],135,s=>s.s>19.6&&s.s<19.71],
  ['steps opposite',[.43,32.22,180],['w'],135,s=>s.s>31.31&&s.s<31.48],
  ['east doors',[2.5,2,0],['Shift','d'],200,s=>s.x>3.97&&s.x<4.025],
  ['west doors',[-2,2,0],['Shift','a'],200,s=>s.x< -3.97&&s.x> -4.025],
  ['slide along walls',[3.97,0,0],['w','d'],296,s=>s.s>4.2&&s.x<=4.025],
  ['look relative',[2,5,90],['w'],51,s=>s.x>2.86&&Math.abs(s.s-5)<.002],
  ['opposite direction',[-2,5,180],['w'],55,s=>s.s<4.1],
  ['in-bounds east corridor',[2.71,-18,0],['Shift','w'],2200,s=>s.s>71.84&&s.s<72.01],
  ['in-bounds west corridor',[-2.31,71.6,0],['Shift','s'],2200,s=>s.s<-19.03&&s.s>-19.17],
  ['cross width at stairs',[3.1,32,0],['a'],370,s=>s.x<-3.87],
  ['cross width at start',[3.1,0,0],['a'],370,s=>s.x<-3.87],
  ['cross width by vending',[-3.1,6.38,0],['d'],370,s=>s.x>3.87],
  ['diagonal speed',[2.2,0,0],['w','a'],90,s=>Math.hypot(s.x-2.2,s.s)>1.75&&Math.hypot(s.x-2.2,s.s)<2.01],
 ]){
  let s=await walk(start,keys,n)
  OK(test(s),title,[s.x.toFixed(4),s.s.toFixed(4)])
 }
 await q.evaluate(()=>explore.set(3.25,18.9,59,5,22))
 await q.mouse.click(460,342)
 await q.waitForFunction(()=>yunagi.read().voices.length>=2)
 await q.waitForTimeout(330)
 const audible=await q.evaluate(()=>{
  const {buffers}=explore.audio()
  return Object.fromEntries(Object.entries(buffers).map(([key,b])=>{
   const a=b.getChannelData(0);let power=0,peak=0;for(let x of a){power+=x*x;peak=Math.max(Math.abs(x),peak)}
   return [key,[b.duration,Math.sqrt(power/a.length),peak]]
  }))
 })
 OK(Object.keys(audible).length===4&&Object.values(audible).every(([d,r,pk])=>d>14&&r>.0002&&pk>.07&&pk<1),'All four offline audio layers decode',audible)
 async function facing(yaw){
  await q.evaluate(a=>{explore.set(2,10,a,0,8.75);explore.advance(.008)},yaw)
  await q.waitForTimeout(260)
  return (await state(q)).trains[0].pan
 }
 const pan=[await facing(0),await facing(180)]
 OK(pan[0]<-.65&&pan[1]>.65,'Turn changes train stereo direction',pan)
 const visuallyFlying=await q.evaluate(()=>{
  explore.set(3.4,18.9,58,5,22)
  const onScreen=explore.birds.filter(b=>b.body.visible&&b.body.position.clone().project(explore.camera).length()<1.36)
  let pos=onScreen.map(b=>[b.body.position.x,b.wings[0].wing.rotation.z])
  explore.advance(.061)
  return onScreen.filter((b,i)=>b.body.position.x!==pos[i][0]&&pos[i][1]!==b.wings[0].wing.rotation.z).length
 })
 OK(visuallyFlying>=2,'Swifts glide and flap in skyline',visuallyFlying)
 await q.close()
 const p=await open(false)
 const initial=await state(p)
 OK(await p.locator('#guide .desk').first().isVisible()&&!(await p.locator('#guide .touch').isVisible()),'Desktop only shows desktop hints')
 await p.screenshot({path:'checks/play.jpg',quality:90})
 await p.waitForTimeout(860)
 let cur=await state(p)
 OK(cur.t>.65&&!cur.enabled&&cur.x===initial.x&&cur.s===initial.s&&cur.yaw===initial.yaw,'Start idle, camera fixed')
 await p.keyboard.down('w');await p.waitForTimeout(920);await p.keyboard.up('w')
 await p.waitForFunction(()=>yunagi.read().voices.includes('summer'))
 cur=await state(p)
 OK(cur.s>1.08&&cur.audio==='running'&&cur.enabled,'Physical key initiates walking and birds',cur.s)
 await p.mouse.move(436,386);await p.mouse.down();await p.mouse.move(894,290,{steps:12});await p.mouse.up()
 const moved=await state(p);await p.waitForTimeout(2400);cur=await state(p)
 OK(moved.yaw>24&&cur.yaw===moved.yaw&&cur.s===moved.s&&cur.pitch===moved.pitch,'No automatic recentering after mouse release')
 await p.mouse.wheel(0,-185);await p.waitForTimeout(170)
 OK((await state(p)).zoom>1,'Manual zoom')
 await p.keyboard.press('r')
 cur=await state(p);OK(cur.s===0&&cur.x===initial.x&&cur.zoom===1&&cur.t>moved.t,'Home keeps ambient clock running')
 await p.keyboard.press('Space')
 let a=await state(p);await p.waitForTimeout(310);cur=await state(p)
 OK(a.t===cur.t&&cur.paused&&cur.voices.length===0,'Pause silences world')
 await p.keyboard.press('Space');await p.waitForTimeout(330)
 OK((await state(p)).voices.length>1,'Resume restores sound')
 await p.keyboard.press('m');await p.keyboard.down('s');await p.waitForTimeout(390);await p.keyboard.up('s')
 cur=await state(p);OK(!cur.enabled&&!cur.voices.length&&cur.s<-.19,'Mute persists when moving')
 await p.click('#sound');await p.waitForTimeout(300)
 OK((await state(p)).audio==='running'&&(await state(p)).enabled,'Restore audio')
 await p.click('#full');await p.waitForTimeout(250)
 OK(await p.evaluate(()=>!!document.fullscreenElement),'Desktop fullscreen')
 await p.keyboard.press('f');await p.waitForTimeout(260)
 OK(await p.evaluate(()=>!document.fullscreenElement),'Exit fullscreen')
 await p.close()
 const m=await open(false,true)
 OK(await m.locator('#guide .touch').isVisible()&&!(await m.locator('#guide .desk').first().isVisible()),'Phone only shows touch hints')
 await m.screenshot({path:'checks/phone.jpg',quality:90})
 const cdp=await m.context().newCDPSession(m)
 const send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
 const j=await m.locator('#joystick').boundingBox()
 const base={x:j.x+j.width/2,y:j.y+j.height/2,id:0}
 const stick={...base,y:base.y-30}
 await send('touchStart',[base])
 await send('touchMove',[stick]);await m.waitForTimeout(300)
 await send('touchStart',[stick,{x:218,y:314,id:1}])
 for(let k=1;k<=10;k++)await send('touchMove',[stick,{x:218+12*k,y:314-3*k,id:1}])
 await m.waitForTimeout(465)
 await send('touchEnd',[])
 await m.waitForTimeout(250)
 cur=await state(m)
 OK(cur.hand&&cur.yaw>6&&cur.s>.67&&cur.enabled&&cur.stick.id===null,'Two touch points walk and turn together',[cur.x,cur.s,cur.yaw])
 await m.waitForTimeout(410)
 let stop=await state(m)
 OK(cur.x===stop.x&&cur.s===stop.s&&cur.pitch===stop.pitch&&cur.yaw===stop.yaw,'Touch release stops all movement')
 await m.setViewportSize({width:844,height:390});await m.waitForTimeout(400)
 await m.screenshot({path:'checks/land.jpg',quality:90})
 OK((await state(m)).s===stop.s&&await m.evaluate(()=>document.querySelector('canvas').width>document.querySelector('canvas').height),'Rotate preserves position')
 await m.tap('canvas',{position:{x:420,y:217}});await m.tap('#home')
 OK((await state(m)).s===0,'Touch return to start')
 await m.close()
 OK(errors.length===0,'No network dependency or page error',errors)
 }finally{
 console.log(passes.length,'passed',errors)
 fs.writeFileSync('checks/verify.json',JSON.stringify({passes,errors},null,2));await b.close()
 }
})().catch(e=>{console.error(e);process.exitCode=1})
