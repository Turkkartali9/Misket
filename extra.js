import {bank} from './questions.js'
import {duration,track,step,runner,points} from './src/track.js'
export function begin(r,t,rand,shuffle){
 const g=r.game
 r.go=t
 r.end=t+15000
 if(g===6){
   const pool=bank.map((_,i)=>i).filter(i=>!r.category||bank[i].category===r.category)
   let remaining=pool.filter(i=>!r.history.includes(i))
   if(!remaining.length){r.history=r.history.filter(i=>!pool.includes(i));remaining=pool}
   const id=remaining[rand(remaining.length)],card=bank[id]
   r.history.push(id);r.topic=card.category;r.q=card.q
   r.choices=shuffle([card.answer,...shuffle(card.others).slice(0,3)])
   r.a=r.choices.indexOf(card.answer)
 }else if(g===7){
   r.seed=rand(1000000);r.go=t+3000;r.end=r.go+22000
 }else if(g===8){
   r.pattern=Array.from({length:3+r.n},()=>rand(4))
   r.go=t+1000+r.pattern.length*650;r.end=r.go+10000
 }else if(g===9){
   r.light=false;r.flash=t+1800+rand(3600);r.end=t+9000
 }else if(g===10){
   const op=rand(3),a=op===2?3+rand(13):20+rand(80),b=2+rand(op===2?11:18)
   const result=[a+b,a-b,a*b][op]
   r.q=a+' '+['+','−','×'][op]+' '+b+' = ?'
   r.choices=shuffle([result,...shuffle([-1,1,2,-2,5,-5,10,-10].filter(d=>d+result>=0)).slice(0,3).map(d=>d+result)]).map(String)
   r.a=r.choices.indexOf(String(result));r.end=t+8000
 }else{
   r.grid=Array(42).fill(0);r.turn=r.n%2;r.end=t+25000
 }
}
export function play(r,i,op,v,t,finish){
 const g=r.game,late=t>=r.end
 if(g===11){
   if(late){r.gain[1-r.turn]=100;r.q='Süre doldu';finish(r);return}
   if(op!=='move'||r.turn!==i||!Number.isInteger(v)||v<0||v>6||r.grid[v])return
   let y=5
   while(r.grid[y*7+v])y--
   r.grid[y*7+v]=i+1
   for(const [dx,dy] of [[0,1],[1,0],[1,1],[1,-1]]){
     let count=1
     for(const d of [-1,1]){
       let x=v+d*dx,row=y+d*dy
       while(x>=0&&x<7&&r.grid[row*7+x]===i+1){count++;x+=d*dx;row+=d*dy}
     }
     if(count>=4){r.gain[i]=100;r.q=r.p[i].name+' dörtledi!';finish(r);return}
   }
   if(r.grid.every(Boolean)){r.q='Berabere!';finish(r);return}
   r.turn=1-i;r.end=t+25000;return
 }
 if(g===9&&!r.light&&t>=r.flash&&!late){r.light=true;r.go=t;r.end=t+3500;return}
 if(late)return finish(r)
 if(op!=='move'||r.entries[i]!==undefined||t<r.go)return
 let bonus=Math.ceil(50*(r.end-t)/(r.end-r.go))
 if(g===6||g===10){
   if(!Number.isInteger(v)||v<0||v>3)return
   r.entries[i]=v;r.gain[i]=v===r.a?100+bonus:0
 }else if(g===7){
   if(!Array.isArray(v)||v.length>32||!v.every((x,k)=>Number.isInteger(x)&&x>=0&&x<duration&&(!k||x>v[k-1])))return
   let p=runner(),land=track(r.seed),j=0
   while(!p.lost&&p.t<duration){let jump=v[j]===p.t;step(p,land,jump);if(jump)j++}
   if(p.t*1000/60>t-r.go+300)return
   r.gain[i]=points(p);r.entries[i]=Math.floor(p.t/6)+' m · '+p.stars+' ★'
 }else if(g===8){
   if(!Array.isArray(v)||v.length!==r.pattern.length||!v.every(n=>Number.isInteger(n)&&n>=0&&n<4))return
   let hits=v.filter((x,k)=>x===r.pattern[k]).length
   r.entries[i]=hits+'/'+v.length;r.gain[i]=hits*10+(hits===v.length?50+bonus:0)
 }else if(g===9){
   r.entries[i]=r.light?(t-r.go)+' ms':'Erken!'
   r.gain[i]=r.light?Math.max(10,200-Math.round((t-r.go)/5)):0
 }
 if(Object.keys(r.entries).length===r.p.length)finish(r)
}
