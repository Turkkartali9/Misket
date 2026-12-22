import WebSocket from 'ws'
import assert from 'node:assert/strict'
let root='http://127.0.0.1:8796',count=0
const pause=ms=>new Promise(r=>setTimeout(r,ms))
async function until(fn){for(let i=0;i<460;i++){if(fn())return;await pause(25)}throw Error('timeout '+fn)}
async function open(room,name,id=crypto.randomUUID()){
 let w=new WebSocket(root.replace('http','ws')+'/ws?room='+room,{origin:root})
 let c={id,w,send:(op,value)=>w.send(JSON.stringify({op,value,n:c.n}))}
 w.on('open',()=>w.send(JSON.stringify({id,name,av:[11,9,13,5]})))
 w.on('message',m=>{count++;let x=JSON.parse(m);if(x.patch)c.patch=x.patch;else Object.assign(c,x)})
 w.on('close',(n,s)=>c.closed=s.toString()||'closed')
 await until(()=>c.code||c.closed)
 if(c.closed)throw Error(c.closed)
 return c
}
import {bank} from './questions.js'
import {step,runner,track,duration} from './src/track.js'
assert.equal(new Set(bank.map(x=>x.q)).size,200)
for(let card of bank)assert(card.answer&&card.others.length>=3&&!card.others.includes(card.answer))
for(let seed=0;seed<1000;seed++){
 let p=runner(),l=track(seed)
 while(!p.lost&&p.t<duration){
   let platform=l.find(a=>a.x<=p.x&&p.x<a.x+a.w)
   step(p,l,platform&&platform.x+platform.w-p.x<=21)
 }
 assert(!p.lost)
}
console.log('200 cards and 1000 playable courses OK')
const a=await open('new','Host'),b=await open(a.code,'Partner')
a.send('select',11);a.send('start')
await until(()=>b.phase==='play')
for(let i=0;i<7;i++){
 let who=i%2?b:a
 await until(()=>who.turn===i%2&&who.grid.filter(Boolean).length===i)
 who.send('move',i%2)
}
await until(()=>a.phase==='result')
assert.deepEqual(a.gain,[100,0])
a.send('lobby');await until(()=>a.phase==='lobby')
let group=[a,b]
for(let i=2;i<13;i++)group.push(await open(a.code,'P'+i))
await until(()=>a.p.length===13)
await assert.rejects(open(a.code,'extra'),/dolu/)
a.send('start');await pause(120);assert.equal(a.phase,'lobby')
console.log('Dörtle and capacity OK')
for(let g of [6,10,8,9,7]){
 a.send('select',g);a.send('category',1);a.send('size',5);a.send('start')
 await until(()=>group.every(c=>c.phase==='play'))
 let seen=new Set()
 for(let n=0;n<(g===6?5:1);n++){
   await until(()=>group.every(c=>c.phase==='play'&&c.n===n))
   if(g===6){
    assert.equal(a.topic,1);assert(!seen.has(a.q));seen.add(a.q)
    assert.equal(a.answer,'');assert.equal(new Set(a.choices).size,4)
   }
   if(g===8)await pause(a.go-a.t+120)
   if(g===9){a.send('move',1);await until(()=>b.light)}
   if(g===7)await pause(5600)
   group.forEach((c,i)=>c.send('move',g===8?a.pattern:g===7?[]:i%4))
   await until(()=>group.every(c=>c.phase==='result'))
   assert(a.gain.some(x=>x>0))
   if(g===9)assert.equal(a.gain[0],0)
   if(g===6){assert.equal(a.choices[a.answer],bank.find(x=>x.q===a.q).answer);a.send('next')}
 }
 if(g===6)await until(()=>a.phase==='done')
 a.send('lobby');await until(()=>group.every(c=>c.phase==='lobby'))
 console.log(g,'13 players OK')
}
group.forEach(c=>c.send('leave'))
