const {chromium}=require('playwright-core')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs')
const assert=require('node:assert/strict')
process.chdir(__dirname)
fs.mkdirSync('checks',{recursive:true})
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu','--ignore-gpu-blocklist']})
 try{
 const p=await b.newPage({offline:true,viewport:{width:940,height:540}}),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))errors.push(r.url().slice(0,130))})
 await p.goto(pathToFileURL(process.env.YUNAGI_ENTRY || '../index.html').href)
 await p.waitForFunction(()=>!!window.yunagi&&document.body.dataset.ready==='yes')
 await p.mouse.click(465,300)
 await p.waitForFunction(()=>yunagi.read().voices.includes('summer'),null,{timeout:6000})
 const result=await p.evaluate(async ()=>{
 const initial=yunagi.read(),limit=performance.now()+61100
 let last=initial,stationary=true,passes=[0,0],birdChanges=0,frames=0,audio=true,ever=new Set(),wraps=0
 const data=[]
 while(performance.now()<limit){
   await new Promise(r=>requestAnimationFrame(r))
   let s=yunagi.read();frames++
   if(s.t<last.t)wraps++
   if(s.voices.includes('summer')===false||s.audio!=='running')audio=false
   s.voices.forEach(k=>ever.add(k))
   if(JSON.stringify([s.position,s.direction])!==JSON.stringify([initial.position,initial.direction]))stationary=false
   if(s.birds!==last.birds)birdChanges++
   for(let i=0;i<2;i++)if(s.trains[i].nose<0&&last.trains[i].nose>=0){
     passes[i]++;data.push({train:i,at:s.t,visible:s.trains[i].visible,pan:s.trains[i].pan})
   }
   last=s
 }
 return {frames,stationary,passes,birdChanges,audio,ever:Array.from(ever),wraps,data}
 })
 result.errors=errors
 fs.writeFileSync('checks/loop.json',JSON.stringify(result,null,2));console.log(result)
 assert.deepEqual(result.passes,[2,1]);assert.ok(result.stationary&&result.audio&&result.ever.length===4&&result.wraps===1&&result.birdChanges>6&&!errors.length)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
