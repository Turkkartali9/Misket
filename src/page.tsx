// @ts-nocheck
'use client'
import {useState as state,useRef,useEffect} from 'react'
import {Buddy,Art,colors,Badge} from './art'
import {UsersRound,Plus,Copy,Dices,SlidersHorizontal,CircleHelp,Gamepad2,Volume2,VolumeX,LogOut,X,Hash,Sparkles,Star} from 'lucide-react'
import {EyeOff,VenetianMask,Brain,Vote,Drama,Undo2,Eraser,Trash2} from 'lucide-react'
import {Arcade,Settings} from './arcade'
import {Trophy,Footprints,Grid2X2,CircleDot} from 'lucide-react'
const looks=[colors,['Neşeli','Havalı','Kıkırdak','Şaşkın','Meraklı','Hayret','Kahkaha','Hayran','Sersem','Göz kırp'],['Şapka','Taç','Filiz','Tavşan','Peruk','Yok','Fiyonk','Kulaklık','Aşçı','Büyücü','Hale','Parti','Pervane','Ördek'],['Misket','Kedi','Ayı','Canavar','Uzaylı','Balık']]
function Closet({av,A}){
 const [tab,change]=state(3)
 return <><Buddy av={av}/><section className="tabs">{['Renk','Yüz','Aksesuar','Tür'].map((x,i)=><button key={x} className={i===tab?'chosen':''} onClick={()=>change(i)}>{x}</button>)}</section>
 <div className={'closet c'+tab}>{looks[tab].map((name,i)=>{
 let next=av.slice();next[tab]=i
 return <button key={i} title={name} aria-pressed={av[tab]===i} className={av[tab]===i?'active':''} style={{background:tab?'white':name}} onClick={()=>A(next)}>{tab?<><Buddy av={next}/>{name}</>:av[0]===i?'✓':''}</button>})}</div></>
}
const titles=['Çiz Bakalım','Kör Çizer','Katil Kim?','Aynı Kafa','Kim Yapar?','İki Doğru','Bilgi Kapışması','Zıp Zıp','Renk Hafızası','Şipşak','Jet İşlem','Dörtle']
const rules=['Üç kelimeden birini seç ve 75 saniyede çiz. Hızlı bilen daha çok puan alır. Çizene her doğru tahmin için 50 puan!','Kendi çizgilerini göremeden çiz! Diğerleri 90 saniye boyunca tahmin etsin. Eserin tur sonunda ortaya çıkar.','3–13 kişi. Tanıklar olay yerini bilir. Katil, yeri bilmeden tanık gibi davranır. İfadeleri karşılaştırın, tartışın ve oylayın. Eşitlikte katil kaçar.','Birbirinize söylemeden aynı cevabı yazmaya çalışın. Her eşleşme 50 puan.','Bu grupta bunu en çok kim yapar? Gizli oy ver. En çok oy alan kişiyi seçtiysen 100 puan!','İki gerçek, bir uydurma yaz. Arkadaşların hangisinin yalan olduğunu bulsun. Her kandırdığın kişi için 50 puan, bilene 100 puan!','Beş kategoriden birini veya karışık desteyi seç. 15 saniyede doğru cevabı bul, 100 puana ek olarak hızına göre 50 puana kadar bonus kazan.','Üç parkur, tek tuş! Koşarken boşluk tuşu veya dokunuşla boşlukları aş. Her metre 1, her yıldız 15 puan. Yıldızlar için yere yakın kal.','Işıklı şekilleri sırayla tekrarla. Her doğru konum 10 puan, kusursuz dizide hız bonusu! Her tur bir şekil eklenir.','Yeşil yanınca hemen bas. Erken basan puan alamaz. En hızlı tepki en çok puanı getirir.','10 tur, her işlem için 8 saniye! Doğru cevabı hızlı seç, 150 puana kadar kazan.','Sadece 2 kişi. Sütuna dokunup pulunu bırak. Yatay, dikey veya çapraz dört taşı sırala. 25 saniyede hamle yapmazsan tur rakibinin. Üç tur oynanır.']
function Icon({i}){if([7,8,11].includes(i))return <Badge i={i}/>;if(i===9||i===10)return <Art i={i===9?5:3}/>;if(i>=6){let Shape=[Trophy,Footprints,Grid2X2,null,null,CircleDot][i-6];return <Shape className="symbol" fill={['#ffcc46','#faf6ff','#b790ff','','','#ff8fad'][i-6]}/>}let Tag=[null,EyeOff,VenetianMask,Brain,Vote,Drama][i];return Tag?<Tag className="symbol" fill={['','#fff','#b19af9','#ffb5ce','#fff','#ffe886'][i]}/>:<Art i={0}/>}
const paint=['#26233a','#fc556d','#3377ee','#2cb477','#ffaf25','#9551ef','#90502f','#fff']
function Board({r,send}){
let canvas=useRef(),last=useRef(),lines=useRef(r.lines.slice()),undo=useRef([]),dirty=useRef(false),sent=useRef(r.lines.length),painted=useRef([]),[pen,set]=state(0),[width,W]=state(5),mine=r.me===r.artist&&r.phase==='play',blind=mine&&r.game===1
function draw(l){let c=canvas.current.getContext('2d');c.lineWidth=l[5];c.lineCap='round';c.strokeStyle=paint[l[4]];c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2]+.01,l[3]);c.stroke()}
function render(ls){canvas.current.width=600;ls.forEach(draw)}
useEffect(()=>{if(!mine){let old=painted.current;if(old.length&&old.length<=r.lines.length&&old.at(-1)===r.lines[old.length-1])r.lines.slice(old.length).forEach(draw);else render(r.lines);painted.current=r.lines}},[r.v])
useEffect(()=>{if(!mine)return;if(!blind)render(r.lines);let h=setInterval(()=>{if(dirty.current){let at=sent.current,tail=lines.current.slice(at,at+350);if(send('draw',[at,tail])){sent.current=at+tail.length;dirty.current=sent.current<lines.current.length}}},100);return()=>clearInterval(h)},[mine])
function move(e){if(!mine||!e.currentTarget.hasPointerCapture(e.pointerId))return
let b=e.currentTarget.getBoundingClientRect(),pt=[e.clientX-b.left,e.clientY-b.top].map((x,i)=>Math.round(Math.min(i?320:600,Math.max(0,x*600/b.width))))
if(last.current&&Math.hypot(last.current[0]-pt[0],last.current[1]-pt[1])<2)return; if(lines.current.length<3000){let l=[...(last.current||pt),...pt,pen,pen===7?24:width];if(!blind)draw(l);lines.current.push(l);dirty.current=true}last.current=pt}
function trim(all){let k=all?0:undo.current.pop();if(k===undefined)return;lines.current.length=k;sent.current=Math.min(sent.current,k);if(all)undo.current=[];render(lines.current);dirty.current=true}
return <div className="board">{blind&&<b><EyeOff/> Çizgilerin tur sonunda görünecek.</b>}<canvas ref={canvas} width="600" height="320" style={{touchAction:mine?'none':'auto',cursor:mine?'crosshair':'default'}} onPointerDown={e=>{last.current=null;undo.current.push(lines.current.length);e.currentTarget.setPointerCapture(e.pointerId);move(e)}} onPointerMove={move}/>{mine&&<><section>{paint.slice(0,blind?7:8).map((color,i)=><button key={color} aria-label={['Siyah','Kırmızı','Mavi','Yeşil','Sarı','Mor','Kahverengi','Silgi'][i]} style={{background:color}} className={pen===i?'active dot':'dot'} onClick={()=>set(i)}>{i===7&&<Eraser/>}</button>)}</section><section>{[3,7,14].map(w=><button key={w} className={width===w?'active dot':'dot'} aria-label={w+' piksel'} onClick={()=>W(w)}><span style={{borderRadius:30,width:w,height:w,background:'#252139'}}/></button>)}{!blind&&<button aria-label="Geri al" onClick={()=>trim(false)}><Undo2/></button>}<button aria-label="Temizle" onClick={()=>trim(true)}><Trash2/></button></section>{lines.current.length>=3000&&'Çizgi sınırı doldu. Tahtayı temizleyebilirsin.'}</>}</div>}
function Match({r,send,time}){
let {game:g,me,p,phase,artist,entries,votes,choices,answer}=r,own=artist===me,done=phase==='result',vote=phase==='vote',draw=g<2
let [val,V]=state(''),[story,F]=state(['','','']),feed=useRef()
useEffect(()=>{if(feed.current)feed.current.scrollTop=feed.current.scrollHeight},[r.v])
function form(op,placeholder){return <form onSubmit={e=>{e.preventDefault();if(val.trim()){send(op,val);V('')}}}><input value={val} placeholder={placeholder} maxLength={90} onChange={e=>V(e.target.value)}/><button className="join">Gönder</button></form>}
let options=g===5?choices:p.map(x=>x.name)
return <><b className="timer">{titles[g]} · Tur {r.n+1}/{r.total} {!done&&' · '+Math.max(0,Math.ceil((r.end-time)/1000))+' sn'}</b>
{g>=6?<Arcade r={r} send={send} time={time}/>:phase==='choose'?<><h2>{own?'Neyi çizeceksin?':p[artist].name+' kelime seçiyor…'}</h2><section>{choices.map((x,i)=><button key={x} onClick={()=>send('choose',i)}>{x}</button>)}</section></>:<>
{draw&&<><h2>{done?'Çizilen • '+answer:own?'Çiz • '+answer:p[artist].name+' çiziyor'}</h2>{!own&&!done&&<b className="mask">{r.mask}</b>}</>}
{g===2&&<><h2>{done?r.q:'Gizli rolün • '+r.role}</h2><p>{done?'Katil • '+p[r.killer].name+' — Olay yeri • '+answer:r.role==='Katil'?'Olay yerini bilmiyorsun. İnandırıcı bir ifade ver.':'Olay yeri • '+answer+'. Adını söylemeden bir ipucu ver.'}</p>{(vote||done)&&<div className="list">{p.map((x,i)=><p key={i}><b>{x.name}</b> · {entries[i]||'Sessiz kaldı'}</p>)}</div>}</>}
{(g===3||g===4)&&<h2>{r.q}{g===4?'… Kim?':''}</h2>}
{g===5&&<><h2>{done?(answer===''?'Süre doldu':'Yalan • '+choices[answer]):vote?'Hangisi yalan?':own?'İki gerçek, bir yalan':p[artist].name+' yazıyor…'}</h2>{!done&&!vote&&own&&<form className="story" onSubmit={e=>{e.preventDefault();send('story',story.map(x=>x.trim()))}}>{story.map((x,i)=><input key={i} required maxLength={90} placeholder={['İlk gerçek','İkinci gerçek','Yalan'][i]} value={x} onChange={e=>F(story.map((z,k)=>k===i?e.target.value:z))}/>)}<button className="join" disabled={new Set(story.map(x=>x.trim())).size<3||story.some(x=>!x.trim())}>Karıştır ve gönder</button></form>}</>}
{!done&&!vote&&(g===2||g===3)&&<>{entries[me]?<p>Yanıtın • {entries[me]}</p>:form('submit',g===2?'O sırada ne yapıyordun?':'Tek bir cevap yaz')}<b>{r.count}/{p.length} yanıt</b></>}
{(draw||vote)&&<div className={draw?'split':'discussion'}>{draw&&<Board r={r} send={send}/>}<aside><b>{draw?'Tahminler':'Tartışma'}</b><div ref={feed} className="feed">{!r.chat.length&&<p>{draw?'Henüz tahmin yok.':'Oydan önce konuşun.'}</p>}{r.chat.map(([i,s],j)=><p key={j}><b>{p[i]?.name}</b> · {s}</p>)}</div>{!done&&(vote||!own&&!entries[me]?form('chat',draw?'Tahminin':'Mesaj yaz'):!own?'Bildin!':null)}</aside></div>}
{!done&&(vote||g===4)&&<><b>{r.count}/{p.length-(g===5?1:0)} oy · {g===2?'Katili seç':g===5&&own?'Arkadaşların oyluyor':'Oyunu ver'}</b><section>{options.map((opt,i)=><button className={votes[me]===i?'active':''} key={i} disabled={votes[me]!==undefined||g===2&&me===i||g===5&&own} onClick={()=>send('vote',i)}>{opt}</button>)}</section></>}
{done&&<><div className="list">{p.map((x,i)=><p key={i}><b>{x.name}</b> {g===3?entries[i]:options[votes[i]]} <b>+{r.gain[i]}</b></p>)}</div>{me===0?<button className="primary" onClick={()=>send('next')}>{r.n+1===r.total?'Sonuçlar':'Sonraki tur'}</button>:'Oda sahibi bekleniyor'}</>}
</>}</>}
export default function Home(){
let [name,N]=state(''),[code,C]=state(''),[av,A]=state([0,0,0,0]),[modal,M]=state(-1),[r,R]=state(null),[msg,E]=state(''),[input,I]=state(''),[sound,S]=state(true),[time,T]=state(0),[busy,B]=state(false)
let live=useRef(null),offset=useRef(0),audio=useRef(null)
useEffect(()=>{let params=new URLSearchParams(location.search);C(params.get('oda')?.slice(0,5)||'');N(localStorage.nick||'');try{let saved=JSON.parse(localStorage.look||'[]');A(looks.map((list,i)=>Number.isInteger(saved[i])&&list[saved[i]]?saved[i]:0))}catch{};if(sessionStorage.room&&(!params.get('oda')||params.get('oda')===sessionStorage.room))send('join',null,sessionStorage.room)},[])
function ding(){if(muted.current||!window.AudioContext)return;let a=audio.current??=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.frequency.value=580;g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.16);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.17)}
let socket=useRef(null),retry=useRef(0),rejoin=useRef(null),muted=useRef(false),epoch=useRef(0)
muted.current=!sound
function send(op,value,room){
  if(op!=='draw')E('')
  let s=socket.current
  if(op==='create'||op==='join'){
    if(!room){
      if(!name.trim())return E('Önce bir isim seç.')
      if(op==='join'&&code.length!==5)return E('5 karakterli oda kodunu gir.')
      localStorage.nick=name.trim();localStorage.look=JSON.stringify(av);ding()
    }
    return connect(op==='create'?'new':room||code)
  }
  if(op==='leave'){
    clearTimeout(rejoin.current);delete sessionStorage.room
    socket.current=null;R(live.current=null);B(false)
    if(s?.readyState===1)s.send(JSON.stringify({op}))
    s?.close();return
  }
  if(s?.readyState!==1){E('Yeniden bağlanılıyor…');return false}
  s.send(JSON.stringify({op,value,n:live.current?.n}));return true
}
function connect(target){
  B(true);clearTimeout(rejoin.current)
  let base=(window as any).MISKET_API||location.origin
  if(!/^https?:/.test(base)){B(false);return E('Yerel başlatıcıyı kullan.')}
  let s=new WebSocket(base.replace(/^http/,'ws')+'/ws?room='+encodeURIComponent(target))
  let old=socket.current;socket.current=s;old?.close()
  let slow=setTimeout(()=>{if(socket.current===s&&first)E('Sunucuya bağlanılıyor…')},4000)
  let timer=setTimeout(()=>{if(socket.current===s)s.close()},42000)
  let first=true
  s.onopen=()=>s.send(JSON.stringify({id:sessionStorage.pid??=crypto.randomUUID(),name:localStorage.nick,av:JSON.parse(localStorage.look||'[0,0,0]')}))
  s.onmessage=e=>{
    if(socket.current!==s)return
    let x=JSON.parse(e.data),prev=live.current
    if(x.patch){
      if(!prev||prev.phase!=='play'||x.n!==prev.n)return
      let [at,add]=x.patch
      if(at>prev.lines.length)return s.close()
      R(live.current={...prev,lines:prev.lines.slice(0,at).concat(add),v:prev.v+1})
      return
    }
    clearTimeout(slow);clearTimeout(timer);retry.current=0;B(false)
    if(first){epoch.current++;E('');first=false}
    x.lines??=prev?.lines||[]
    x.epoch=epoch.current
    offset.current=x.t-Date.now();T(x.t)
    if(x.phase!==prev?.phase){E('');if(x.phase==='result'&&!muted.current)ding()}
    sessionStorage.room=x.code;R(live.current=x)
  }
  s.onclose=e=>{
    clearTimeout(slow);clearTimeout(timer)
    if(socket.current!==s)return
    socket.current=null;B(false)
    if(e.code!==4000&&sessionStorage.room&&retry.current<5){
      E('Bağlantı kesildi. Yeniden deneniyor…')
      rejoin.current=setTimeout(()=>connect(sessionStorage.room),600*2**retry.current++)
    }else{
      retry.current=0;delete sessionStorage.room;R(live.current=null)
      E(e.code===4000?e.reason:'Sunucuya ulaşılamadı. Bağlantını ve ücretsiz kotayı kontrol et.')
    }
  }
}
useEffect(()=>{if(!['choose','play','vote'].includes(r?.phase))return;let k=setInterval(()=>T(Date.now()+offset.current),500);return()=>clearInterval(k)},[r?.phase])
let host=r?.me===0,g=r?.game,playing=r?.phase==='play',ready=time>=r?.go
useEffect(()=>{if(r)window.scrollTo(0,0)},[r?.phase,r?.n])
function games(){return <div className="games">{[6,7,8,9,10,11,0,1,2,3,4,5].map(i=><button key={i} className={'tile t'+i+(g===i?' active':'')} onClick={()=>host?send('select',i):M(i)}><Icon i={i}/>{titles[i]}<small>{i===11?"2":i===2?"3–13":"2–13"} kişi</small></button>)}</div>}
function field(){return <div className="code"><Hash size={19}/><input placeholder="Oda kodu" aria-label="Oda kodu" maxLength={5} value={code} onChange={e=>C(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,''))} onKeyDown={e=>e.key==='Enter'&&!busy&&send('join')}/></div>}
return <main>
<header><strong><i>••</i>misket</strong><section><button aria-label="Ses" onClick={()=>S(!sound)}>{sound?<Volume2/>:<VolumeX/>}</button><button onClick={()=>M(12)}><CircleHelp/><span>Nasıl oynanır?</span></button>{r&&<button aria-label="Odadan ayrıl" onClick={()=>send('leave')}><LogOut/></button>}</section></header>
{!r?<><article className="home">
<div className="studio"><div className="stars"><Star fill="#ffda53"/><Sparkles fill="white"/><b>〰</b><b>✦</b></div>
<Buddy av={av}/><section><button onClick={()=>M(13)}><SlidersHorizontal/>Karakterini düzenle</button><button aria-label="Rastgele karakter" onClick={()=>A(looks.map(list=>Math.floor(Math.random()*list.length)))}><Dices/></button></section></div>
<div className="entry"><h1>Hadi oynayalım!</h1>
<label htmlFor="nick">Oyuncu adı</label><input id="nick" placeholder="İsmini yaz" maxLength={16} value={name} onChange={e=>N(e.target.value)}/>
<button className="primary" disabled={busy} onClick={()=>send('create')}><Plus/>{busy?'Bağlanıyor…':'Oda oluştur'}</button>
<div className="or">veya</div><section>{field()}<button className="join" disabled={busy} onClick={()=>send('join')}>Katıl</button></section></div></article>
<div className="heading"><h2><Gamepad2/>Oyunlar</h2><section><UsersRound/>2–13 kişi</section></div>{games()}</>:<article className="room">
<section><button onClick={async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname+'?oda='+r.code);E('Davet bağlantısı kopyalandı.')}catch{E('Oda kodu '+r.code)}}}>Oda {r.code} <Copy/></button><b>{r.p.length}/13 kişi</b></section>
<section className={'people '+(r.phase!=='lobby'&&r.phase!=='done'?'compact':'')}>{r.p.map((p,i)=><div className={r.phase==="result"&&r.gain[i]>0?"yay":""} key={p.name}><Buddy av={p.av}/><b>{i===0?'♛ ':''}{p.name}{r.me===i?' (sen)':''}</b>{r.phase!=='lobby'?<div>{p.score} puan</div>:host&&i>0&&<button aria-label="Odadan çıkar" onClick={()=>send('kick',i)}><X/></button>}</div>)}</section>
{r.phase==='lobby'?<><h2>{host?'Oyun seç':'Oda sahibinin seçimi'}</h2><h2>{titles[g]}</h2><p>{rules[g]}</p>{g===6&&<Settings r={r} send={send} host={host}/>}{g===11&&r.p.length>2?<p>Dörtle için iki kişilik bir oda gerekiyor.</p>:r.p.length<(g===2?3:2)?<p>Oda koduna tıkla, davet bağlantısını arkadaşına gönder.</p>:host&&<button className="primary" onClick={()=>send('start')}>Oyunu başlat</button>}{games()}</>:r.phase==='done'?<><h1>🏆 {r.p.filter(p=>p.score===Math.max(...r.p.map(x=>x.score))).map(p=>p.name).join(', ')}</h1><p>Oyun bitti!</p></>:<>
<Match r={r} send={send} time={time} key={r.epoch+"-"+r.n+"-"+r.phase}/></>}
{host&&r.phase!=='lobby'&&<button onClick={()=>send('lobby')}>Lobiye dön</button>}</article>}
{msg&&<button className="notice" onClick={()=>E('')}>{msg} <X/></button>}
{modal>=0&&<div className="shade" onClick={()=>M(-1)}><article onClick={e=>e.stopPropagation()}><button className="close" aria-label="Kapat" onClick={()=>M(-1)}><X/></button>
{modal===13?<Closet av={av} A={A}/>:modal===12?<><h2>Nasıl oynanır?</h2><p>Karakterini ve adını seç. Oda oluşturup kodu arkadaşlarına gönder veya onların koduyla katıl.</p><p>Dörtle iki, Katil Kim en az üç kişiyle oynanır. 2–13 kişi hazır olduğunda oda sahibi oyunu seçip başlatır. Her oyunun kendi puanlama kuralı var. En yüksek puan kazanır!</p></>:<><Icon i={modal}/><h2>{titles[modal]}</h2><p>{rules[modal]}</p></>}
<button className="primary" onClick={()=>{localStorage.look=JSON.stringify(av);M(-1)}}>Tamam</button></article></div>}
</main>}
