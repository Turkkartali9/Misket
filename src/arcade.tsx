import {useRef,useEffect,useState} from 'react'
import {Buddy} from './art'
import {duration,track,runner,step,points} from './track'
export const topics=['Karışık','Tarih','Siyaset','Magazin','Popüler kültür','Genel kültür']
const shades=['#ffb8cc','#98ddff','#ffdf79','#93e8b0']
export function Settings({r,send,host}){
 return <section className="settings">{[['category',topics],['size',[5,10,20,40]]].map(([key,list])=><label key={key}>{key==='size'?'Soru sayısı':'Kategori'} <select disabled={!host} value={r[key]??(key==='size'?10:0)} onChange={e=>send(key,+e.target.value)}>{list.map((v,i)=><option key={v} value={typeof v==='number'?v:i}>{v}</option>)}</select></label>)}</section>
}
function Race({r,send}){
 const world=useRef(),hero=useRef(),hud=useRef(),tap=useRef(0),[land]=useState(()=>track(r.seed))
 useEffect(()=>{
   let start=performance.now()+r.go-r.t,p=runner(),id,jumps=[],sent=false
   function key(e){if(e.code==='Space'){e.preventDefault();if(!e.repeat)tap.current=performance.now()+110}}
   function frame(now){
    let elapsed=now-start
    while(p.t<Math.min(duration,Math.floor(elapsed*.06))&&!p.lost){
      const jump=tap.current>=now&&p.ground
      if(jump){tap.current=0;jumps.push(p.t)}
      step(p,land,jump)
    }
    if(p.seen>=0){let star=world.current.children[p.seen]?.lastElementChild;if(star&&star.style.visibility!=='hidden')star.style.visibility='hidden'}
    world.current.setAttribute('transform','translate('+(86-p.x)+' 0)')
    hero.current.setAttribute('transform','translate(86 '+p.y+') rotate('+p.v*1.8+')')
    hud.current.textContent=elapsed<0?'Hazır… '+Math.ceil(-elapsed/1000):Math.floor(p.t/6)+' m   ·   ★ '+p.stars+'   ·   '+points(p)+' puan'
    if(p.lost||p.t>=duration){if(!sent)sent=send('move',jumps);if(sent)return}
    id=requestAnimationFrame(frame)
   }
   id=requestAnimationFrame(frame);window.addEventListener('keydown',key)
   return ()=>{cancelAnimationFrame(id);window.removeEventListener('keydown',key)}
 },[])
 return <div className="race" onPointerDown={()=>tap.current=performance.now()+110}>
 <svg viewBox="0 0 640 300" stroke="#252139" strokeWidth="3" strokeLinejoin="round">
 <rect width="640" height="300" fill="#ade4ff" stroke="none"/>
 <circle cx="542" cy="67" r="36" fill="#ffdb60"/>
 <path d="M0 220Q110 50 254 224Q385 55 510 214Q600 125 650 198V302H0" fill="#aca1fa" stroke="none"/>
 {[50,280,450].map((x,k)=><path key={x} transform={'translate('+x+' '+[89,46,98][k]+')'} fill="white" d="M0 0q-8-20 18-19 13-35 40-5 30-4 29 24Z"/>)}
 <g ref={world}>{land.map(({x,y,w})=><g key={x} transform={'translate('+x+' '+y+')'}>
 <rect width={w} height="170" rx="12" fill="#f8b181"/><rect width={w} height="21" rx="10" fill="#82e79c"/>
 <path fill="#ffda45" transform={'translate('+w/2+' -36)'} d="M0-16L5-5 17-4 8 4 11 16 0 10-11 16-8 4-17-4-5-5Z"/>
 </g>)}</g>
 <g ref={hero}><svg x="-35" y="-58" width="70" height="62"><Buddy av={r.p[r.me].av}/></svg></g>
 <text x="16" y="30" stroke="none" fontSize="19" fontWeight="1000" fill="#252139" ref={hud}/>
 </svg><button className="join" onClick={e=>{if(!e.detail)tap.current=performance.now()+110}}>Zıpla · Boşluk / dokun</button></div>
}
export function Arcade({r,send,time}){
 let {game:g,me,choices,entries,answer,p}=r,done=r.phase==='result',mine=entries[me],locked=mine!==undefined||done
 let [seq,set]=useState([]),[now,clock]=useState(r.t)
 useEffect(()=>{
   if(g!==8||done)return
   let start=performance.now()-r.t,k=setInterval(()=>{let t=performance.now()-start;clock(t);if(t>=r.go)clearInterval(k)},45)
   return ()=>clearInterval(k)
 },[])
 let move=(v)=>send('move',v),quiz=g===6||g===10
 let elapsed=now-r.go+(r.pattern?.length||0)*650
 return <>
 {g===6&&<b>{topics[r.topic]}</b>}
 {quiz&&<><h2>{r.q}</h2><div className="answers">{choices.map((x,i)=><button key={i} style={{background:done?answer===i?'#96efb3':mine===i?'#ffacb5':'#f5f3fa':shades[i]}} className={mine===i?'active':''} disabled={locked} onClick={()=>move(i)}>{done&&answer===i?'✓ ':''}{x}</button>)}</div></>}
 {g===7&&(locked?<h2>{mine||'Süre doldu'}</h2>:<Race r={r} send={send}/>)}
 {g===8&&<><h2>{done?'Doğru sıra':now<r.go?'Aklında tut!':'Sıra sende!'}</h2><div className="pads">{shades.map((c,i)=><button key={c} style={{background:c}} disabled={locked||now<r.go||seq.length===r.pattern.length} className={!done&&now<r.go&&elapsed>=0&&elapsed%650<480&&r.pattern[Math.floor(elapsed/650)]===i?'lit':''} onClick={()=>{let a=[...seq,i];set(a);if(a.length===r.pattern.length)move(a)}}>{['●','▲','★','◆'][i]}</button>)}</div>
 <section>{r.pattern.map((x,k)=><b key={k} style={{fontSize:24}}>{['●','▲','★','◆'][done?x:seq[k]]||'·'}</b>)}</section></>}
 {g===9&&!done&&<button className="signal" disabled={locked} style={{background:r.light?'#98f6a5':'#ffacbc'}} onClick={()=>move(1)}>{mine??(r.light?'ŞİMDİ!':'Yeşili bekle…')}</button>}
 {g===11&&<><h2>{done?r.q:r.turn===me?'Sıra sende':p[r.turn].name+' oynuyor'}</h2><section>{p.map((x,i)=><b key={i} style={{background:shades[i],padding:6,borderRadius:10}}>{x.name}</b>)}</section><div className="four">{Array.from({length:7},(_,k)=><button key={k} aria-label={(k+1)+'. sütun'} disabled={done||r.turn!==me||!!r.grid[k]} onClick={()=>move(k)}>{r.grid.filter((_,i)=>i%7===k).map((v,i)=><span key={i} style={{background:shades[v-1]||'white'}}/>)}</button>)}</div></>}
 {!done&&g!==11&&<b>{locked?'Tamamlandı · ':''}{r.count}/{p.length} oyuncu hazır</b>}
 {done&&<><div className="list">{p.map((x,i)=>({x,i})).sort((a,b)=>r.gain[b.i]-r.gain[a.i]).map(({x,i})=><p key={i}><b>{x.name}</b> {quiz?choices[entries[i]]:entries[i]} <b>+{r.gain[i]}</b></p>)}</div>
 {me===0?<button className="primary" onClick={()=>send('next')}>{r.n+1===r.total?'Sonuçlar':'Sonraki tur'}</button>:'Oda sahibi bekleniyor'}</>}
 </>
}
