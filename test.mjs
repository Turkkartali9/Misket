import WebSocket from 'ws'
import assert from 'node:assert/strict'
let root='http://127.0.0.1:8796',count=0
const pause=ms=>new Promise(r=>setTimeout(r,ms))
async function until(fn){for(let i=0;i<200;i++){if(fn())return;await pause(25)}throw Error('timeout '+fn)}
async function open(room,name,id=crypto.randomUUID()){
 let w=new WebSocket(root.replace('http','ws')+'/ws?room='+room,{origin:root})
 let c={id,w,send:(op,value)=>w.send(JSON.stringify({op,value,n:c.n}))}
 w.on('open',()=>w.send(JSON.stringify({id,name,av:[0,1,2]})))
 w.on('message',m=>{count++;let x=JSON.parse(m);if(x.patch)c.patch=x.patch;else Object.assign(c,x)})
 w.on('close',(n,s)=>c.closed=s.toString()||'closed')
 await until(()=>c.code||c.closed)
 if(c.closed)throw Error(c.closed)
 return c
}
async function team(size=6){
 let a=await open('new','A')
 let group=[a,...await Promise.all(Array.from({length:size-1},(_,i)=>open(a.code,'P'+i)))]
 await until(()=>group.every(z=>z.p.length===size))
 return group.sort((x,y)=>x.me-y.me)
}
async function test(group,g){
 let [a,b,...rest]=group
 a.send('select',g);a.send('start')
 await until(()=>group.every(z=>z.phase===(g<2?'choose':'play')))
 assert.equal(a.game,g)
 if(g<2){
 assert.equal(a.choices.length,3);assert.equal(b.choices.length,0)
 a.send('choose',0);await until(()=>group.every(c=>c.phase==='play'))
 assert(!b.answer)
 a.send('draw',[0,[[1,2,3,4,0,5]]])
 await until(()=>group.slice(1).every(c=>c.patch))
 assert(!a.patch)
 if(g===1){
   a.w.close();await pause(100)
   group[0]=a=await open(a.code,'A',a.id)
   assert.equal(a.lines.length,0)
 }
 group.slice(1).forEach(c=>c.send('chat',a.answer))
 }else if(g===2){
 let k=group.find(c=>c.role==='Katil');assert(!k.answer);assert.equal(group.filter(c=>c.answer).length,group.length-1)
 group.forEach(c=>c.send('submit','İpucu'));await until(()=>group.every(c=>c.phase==='vote'))
 group.forEach(c=>c.send('vote',c===k?(c.me+1)%group.length:k.me))
 }else if(g===3||g===4)group.forEach(c=>c.send(g===3?'submit':'vote',g===3?'kedi':3))
 else{a.send('story',['bir','iki','üç']);await until(()=>group.every(c=>c.phase==='vote'));group.slice(1).forEach(c=>c.send('vote',c.choices.indexOf('üç')))}
 await until(()=>group.every(c=>c.phase==='result'))
 if(g<2)assert.equal(a.lines.length,1)
 assert(a.p.some(c=>c.score>0))
 a.send('lobby');await until(()=>group.every(c=>c.phase==='lobby'));group.forEach(c=>delete c.patch)
}
assert.equal((await fetch(root)).status,200)
let groups=await Promise.all(Array.from({length:5},()=>team()))
groups.push(await team(13));console.log('5 × 6 + 13 OK')
for(let g=0;g<6;g++){await Promise.all(groups.map(group=>test(group,g)));console.log(g,'OK')}
let before=count;await pause(1500);assert.equal(count,before)
console.log('Idle OK')
groups.flat().forEach(c=>c.send('leave'))
