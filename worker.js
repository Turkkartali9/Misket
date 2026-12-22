import {begin,play} from './extra.js'
// @ts-nocheck

const words="patates korsan zürafa penguen şemsiye kitaplık elektrik dondurma kaktüs uzaylı kaplumbağa karınca tavşan makarna kelebek volkan ahtapot karpuz şeftali mandalina ananas limonata otobüs baykuş kabak salyangoz havuç dürbün palyaço pizza çorap terlik piyano davul balina süpürge mikroskop domates balon bisiklet robot".split(' ')
words.push(...'limuzin kaykay çamaşır_makinesi tost_makinesi astronot unicorn uçurtma elektrikli_süpürge çaydanlık martı kurabiye uçan_daire su_kaydırağı deniz_kızı dans_eden_kedi gökkuşağı okul_servisi kardan_adam sinirli_limon uçan_pizza uykucu_ayı robot_süpürge yürüyen_ev uzay_istasyonu yüzen_fil nazar_boncuğu trafik_lambası uzay_gemisi elma_şekeri lunapark vampir denizanası şelale pusula kulaklık mikrofon teleskop basketbol orkestra köpekbalığı dinozor ejderha helikopter gitar ninja timsah börek hamak deniz_feneri'.replaceAll('_','~').split(' ').map(s=>s.replaceAll('~',' ')))
const places='lunapark|okul kantini|sirk|uçak|müze|hayvanat bahçesi|tren istasyonu|uzay istasyonu|sinema|pastane|akvaryum|kayak merkezi|stadyum|kütüphane|plaj|kamp alanı|alışveriş merkezi|konser alanı|oyun salonu|düğün salonu'.split('|')
const prompts='Gece yarısı yenecek bir şey|Bir süper güç|Bir tatil şehri|Pizzaya yakışmayan bir şey|Uzaylıya verilecek ilk hediye|Bir çizgi film karakteri|Bir okul bahanesi|Komik bir kedi ismi|Bir sokak lezzeti|Bir kahvaltılık|Bir masa oyunu|Bir meyve|Uçabilen bir şey|Bir renk|En sinir bozucu ses|Bir dondurma çeşidi|Çantadan çıkan garip bir şey|Bir meslek|Bir spor|Adada yanına alacağın bir şey|Bir tatlı|Bir müzik aleti|Bir ulaşım aracı'.split('|')
const likely='Issız adaya Wi-Fi kurmaya çalışır|Bir günlüğüne ünlü olur|Kendi sürpriz partisini bozar|Uzaylılarla arkadaş olur|Korku filminde ilk uyuyakalır|Konserde şarkının sözlerini uydurur|Kaybolup rehberlik yapmaya devam eder|Bir pengueni evlat edinir|Yemek yaparken tarifi baştan yazar|Bir hafta boyunca sadece pizza yer|Okula pijamayla gider|Bir yarışma programı kazanır|Arkadaş grubuna şarkı besteler|Gülmeden fıkra anlatamaz|Bir robota sır verir|Bir gün kendi oyununu yapar|Aynı diziyi on kez izler|Yanlış trene binip geziye çıkar|Karaokede mikrofonu bırakmaz|Kedisine doğum günü düzenler'.split('|')
const rand=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n
const pick=a=>a[rand(a.length)]
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=rand(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
const norm=s=>String(s).toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[^a-z0-9]/g,'')
function round(r,t){
let g=r.game,deck=[words,words,places,prompts,likely,[]][g]||[],choices=shuffle(deck.filter(s=>!r.used.includes(s))).slice(0,3)
if(g>=2&&g<5)r.used.push(choices[0])
Object.assign(r,{phase:g<2?'choose':'play',q:g===3||g===4?choices[0]:'',a:g===2?choices[0]:'',choices,artist:g<2||g===5?r.n%r.p.length:-1,killer:g===2?rand(r.p.length):-1,lines:[],chat:[],seq:0,entries:{},votes:{},gain:r.p.map(()=>0),end:t+[15000,15000,45000,30000,25000,90000][g]})
if(g>=6)begin(r,t,rand,shuffle)
}
function choose(r,t,i){r.phase='play';r.a=r.choices[i];r.used.push(r.a);r.end=t+(r.game?90000:75000)}
function finish(r){
let g=r.game,count=r.p.map((_,i)=>Object.values(r.votes).filter(v=>v===i).length),top=Math.max(...count)
if(g===2){
let caught=top>0&&count[r.killer]===top&&count.filter(x=>x===top).length===1
r.q=caught?'Katil yakalandı!':'Katil kaçtı!'
r.gain=r.p.map((_,i)=>i===r.killer?(caught?0:150):caught?100:0)
}
if(g===3)r.gain=r.p.map((_,i)=>r.entries[i]?50*(Object.values(r.entries).filter(s=>norm(s)===norm(r.entries[i])).length-1):0)
if(g===4)r.gain=r.p.map((_,i)=>count[r.votes[i]]===top?100:0)
if(g===5&&r.a!=='')r.gain=r.p.map((_,i)=>i===r.artist?Object.values(r.votes).filter(v=>v!==r.a).length*50:r.votes[i]===r.a?100:0)
r.phase='result';r.p.forEach((p,i)=>p.score+=r.gain[i])
}
function update(r,me,op,value,t){
let g=r.game,own=me===r.artist,N=r.p.length,late=t>=r.end,s=typeof value==='string'?value.trim().slice(0,90):'',idx=Number.isInteger(value)&&value>=0
if(g>=6)return play(r,me,op,value,t,finish)
if(r.phase==='choose'){if(late||own&&op==='choose'&&idx&&value<3)choose(r,t,late?0:value);return}
let voting=r.phase==='vote'
if(!late){
if(op==='chat'&&s&&(voting||g<2&&!own&&!r.entries[me])){
if(g<2&&norm(s)===norm(r.a)){r.entries[me]=true;r.gain[me]=60+Math.ceil((r.end-t)/(g?2250:1875));r.gain[r.artist]+=50;s='Doğru bildi!'}
r.chat.push([me,s]);r.chat=r.chat.slice(-24)
}
if(voting&&op==='vote'&&idx&&value<(g===2?N:3)&&(g===2?me!==value:!own)&&r.votes[me]===undefined)r.votes[me]=value
if(!voting){
if((g===2||g===3)&&op==='submit'&&norm(s)&&!r.entries[me])r.entries[me]=s
if(g===4&&op==='vote'&&idx&&value<N&&r.votes[me]===undefined)r.votes[me]=value
if(g===5&&own&&op==='story'&&Array.isArray(value)&&value.length===3&&value.every(x=>typeof x==='string'&&x.trim()&&x.length<=90)&&new Set(value).size===3){r.choices=shuffle(value);r.a=r.choices.indexOf(value[2])}
}}
let voted=Object.keys(r.votes).length,entered=Object.keys(r.entries).length
if(!voting&&(g===2&&(late||entered===N)||g===5&&r.a!=='')){r.phase='vote';r.end=t+45000;return}
if(late||(voting?voted===N-(g===5?1:0):g<2?entered===N-1:g===3?entered===N:g===4?voted===N:false))finish(r)
}
function view(r,me,t,full){let code=r.code,version=r.version
let {history,flash,a,used,killer,choices,entries={},votes={},lines,seq,missing,expires,...pub}=r,g=r.game,done=r.phase==='result',own=me===r.artist
return ({...pub,gain:done?r.gain:undefined,t,code,me,v:version,p:r.p.map(({id,...p})=>p),
lines:!full?undefined:g===1&&own&&!done?[]:lines,seq:own?seq:0,
choices:g===6||g===10||g<2&&own&&r.phase==='choose'||g===5&&(r.phase==='vote'||done)?choices:[],
entries:done||g===2&&r.phase==='vote'?entries:{[me]:entries[me]},votes:done?votes:{[me]:votes[me]},
count:Object.keys(r.phase==='vote'||g===4?votes:entries).length,
killer:done?killer:undefined,role:g===2?(me===killer?'Katil':'Tanık'):'',
answer:done||g<2&&own||g===2&&me!==killer?a:'',
mask:g<2&&r.phase==='play'?Array.from(a,(x,i)=>x===' '?'  ':r.end-t<=25000&&i%4===0?x:'_').join(' '):''})
}
export default {
  fetch(req,env){
    let url=new URL(req.url)
    if(url.pathname!='/ws'||req.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response('Not found',{status:404})
    if(req.headers.get('Origin')!==url.origin&&req.headers.get('Origin')!==env.GITHUB_ORIGIN)return new Response('Forbidden',{status:403})
    let code=url.searchParams.get('room')
    if(code==='new')code=Array.from({length:5},()=>pick('ABCDEFGHJKLMNPRSTUVYZ23456789')).join('')
    if(!/^[A-Z0-9]{5}$/.test(code||''))return new Response('Kod hatalı',{status:400})
    url.searchParams.set('code',code)
    return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(new Request(url,req))
  }
}
function emit(ws,x){try{ws.send(typeof x==='string'?x:JSON.stringify(x))}catch{}}
function close(ws,reason){try{ws.close(4000,reason)}catch{}}
const active=r=>['play','choose','vote'].includes(r.phase)
export class Room {
  constructor(ctx){
    this.ctx=ctx
    this.limits=new WeakMap()
    ctx.blockConcurrencyWhile(async()=>{this.r=await ctx.storage.get('room')})
  }
  fetch(req){
    let params=new URL(req.url).searchParams
    if(this.ctx.getWebSockets().length>=26)return new Response('Dolu',{status:429})
    let [client,ws]=Object.values(new WebSocketPair())
    this.ctx.acceptWebSocket(ws)
    ws.serializeAttachment({code:params.get('code'),make:params.get('room')==='new',until:Date.now()+12000})
    this.schedule()
    return new Response(null,{status:101,webSocket:client})
  }
  schedule(){
    let r=this.r,at=r?.expires||Infinity
    if(r){
      if(r.game===9&&r.phase==='play'&&!r.light)at=Math.min(at,r.flash)
      if(active(r))at=Math.min(at,r.end)
      if(r.phase==='play'&&r.game<2&&!r.hint)at=Math.min(at,r.end-25000)
      for(let ts of Object.values(r.missing))at=Math.min(at,ts)
    }
    for(let ws of this.ctx.getWebSockets()){let a=ws.deserializeAttachment();if(a?.until)at=Math.min(at,a.until)}
    if(at===this.at)return
    this.at=at
    if(isFinite(at))this.ctx.storage.setAlarm(at)
    else this.ctx.storage.deleteAlarm()
  }
  save(full=false){
    let r=this.r
    if(!r)return
    if(this.flush){clearTimeout(this.flush);this.flush=null}
    if(!r.p.length){this.r=null;this.ctx.storage.delete('room');this.schedule();return}
    r.version++
    this.ctx.storage.put('room',r)
    this.schedule()
    let t=Date.now()
    for(let ws of this.ctx.getWebSockets()){
      let i=r.p.findIndex(p=>p.id===ws.deserializeAttachment()?.id)
      if(i!==-1)emit(ws,view(r,i,t,full))
    }
  }
  join(ws,a,x,t){
    let {id,name,av}=x,r=this.r
    if(!/^[0-9a-f-]{36}$/.test(id)||typeof id!=='string'||typeof name!=='string'||!name.trim()||name.length>16||!Array.isArray(av)||![3,4].includes(av.length)||!av.every((z,k)=>Number.isInteger(z)&&z>=0&&z<[12,10,14,6][k]))return close(ws,'İsim veya karakter geçersiz.')
    if(a.make&&r)return close(ws,'Tekrar oda oluştur.')
    if(!a.make&&(!r||r.expires<=t))return close(ws,'Oda bulunamadı.')
    if(!r)r=this.r={code:a.code,p:[],phase:'lobby',game:6,history:[],category:0,size:10,version:0,missing:{}}
    if(!r.p.some(p=>p.id===id)){
      if(r.phase!=='lobby'||r.p.length>=13)return close(ws,'Oyun başladı veya oda dolu.')
      if(r.p.some(p=>p.name===name))return close(ws,'Bu isim kullanılıyor.')
      r.p.push({id,name,av,score:0})
    }
    for(let old of this.ctx.getWebSockets())if(old!==ws&&old.deserializeAttachment()?.id===id){old.serializeAttachment({closed:true});close(old,'Başka sekmede bağlandın.')}
    ws.serializeAttachment({id})
    delete r.missing[id]
    r.expires=t+10800000
    this.save(true)
  }
  remove(i){
    let r=this.r,id=r.p[i].id
    for(let ws of this.ctx.getWebSockets())if(ws.deserializeAttachment()?.id===id){ws.serializeAttachment({closed:true});close(ws,'Odadan ayrıldın.')}
    delete r.missing[id]
    r.p.splice(i,1)
    this.reset()
  }
  reset(){
    let {history,category,size,code,p,game,version,missing,expires}=this.r
    this.r={history,category,size,code,p,game,version,missing,expires,phase:'lobby'}
  }
  webSocketMessage(ws,msg){
    let t=Date.now(),a=ws.deserializeAttachment()
    if(a.closed)return
    if(typeof msg!=='string'||msg.length>24000)return close(ws,'Mesaj çok uzun.')
    let lim=this.limits.get(ws)
    if(!lim||t>=lim.end){lim={end:t+1000,n:0};this.limits.set(ws,lim)}
    if(++lim.n>24)return close(ws,'Çok hızlı işlem yapıldı.')
    let x
    try{x=JSON.parse(msg)}catch{return}
    if(!x||typeof x!=='object')return
    if(!a.id)return this.join(ws,a,x,t)
    let r=this.r,me=r?.p.findIndex(p=>p.id===a.id)
    if(!r||me<0)return close(ws,'Oda kapandı.')
    let {op,value,n}=x
    if(op==='leave'||op==='kick'&&me===0&&r.phase==='lobby'&&Number.isInteger(value)&&value>0&&r.p[value]){
      this.remove(op==='leave'?me:value);return this.save()
    }
    if(active(r)&&t>=r.end){update(r,-1,'tick',null,t);return this.save(true)}
    if(op==='draw'){
      if(r.phase!=='play'||r.artist!==me||r.game>=2||n!==r.n||!Array.isArray(value))return
      let [at,add]=value
      if(!Number.isInteger(at)||at<0||at>r.lines.length||!Array.isArray(add)||at+add.length>3000||!add.every(l=>Array.isArray(l)&&l.length===6&&l.every((z,i)=>Number.isInteger(z)&&z>=0&&z<=[600,320,600,320,7,24][i])))return
      r.lines.length=at;r.lines.push(...add)
      let packet=JSON.stringify({patch:[at,add],n})
      for(let other of this.ctx.getWebSockets())if(other!==ws&&other.deserializeAttachment()?.id)emit(other,packet)
      // Save a checkpoint before hibernation, without a write per stroke.
      if(!this.flush)this.flush=setTimeout(()=>{this.flush=null;if(this.r===r)this.ctx.storage.put('room',r)},4000)
      return
    }
    let old=r.phase
    if(me===0&&op==='lobby'){this.reset();return this.save()}
    if(me===0&&op==='select'&&old==='lobby'&&Number.isInteger(value)&&value>=0&&value<12)r.game=value
    else if(me===0&&old==='lobby'&&op==='category'&&Number.isInteger(value)&&value>=0&&value<=5)r.category=value
    else if(me===0&&old==='lobby'&&op==='size'&&[5,10,20,40].includes(value))r.size=value
    else if(me===0&&op==='start'&&(r.game!==11||r.p.length===2)&&old==='lobby'&&r.p.length>=(r.game===2?3:2)){
      r.p.forEach(p=>p.score=0);r.n=0;r.used=[];r.history??=[];r.total=r.game===6?r.size||10:r.game===7||r.game===11?3:r.game===10?10:r.game<2?r.p.length*2:r.game===5?r.p.length:5;round(r,t)
    }else if(me===0&&op==='next'&&old==='result'&&r.n===n){
      if(++r.n===r.total)r.phase='done';else round(r,t)
    }else if(active(r)&&n===r.n&&['move','choose','vote','submit','story','chat'].includes(op)){
      update(r,me,op,value,t)
    }else return
    if(old!==r.phase){r.hint=false;r.expires=t+10800000}
    this.save(old!==r.phase)
  }
  webSocketClose(ws){
    let id=ws.deserializeAttachment()?.id
    if(!id||!this.r?.p.some(p=>p.id===id))return
    if(this.ctx.getWebSockets().some(s=>s!==ws&&s.deserializeAttachment()?.id===id))return
    this.r.missing[id]=Date.now()+45000
    this.save()
  }
  webSocketError(ws){this.webSocketClose(ws)}
  alarm(){
    this.at=null
    let t=Date.now()
    for(let ws of this.ctx.getWebSockets())if(ws.deserializeAttachment()?.until<=t){ws.serializeAttachment({closed:true});close(ws,'Zaman aşımı.')}
    if(!this.r)return this.schedule()
    for(let i=this.r.p.length-1;i>=0;i--)if(this.r.missing[this.r.p[i].id]<=t||this.r.expires<=t)this.remove(i)
    let r=this.r
    if(active(r)&&(t>=r.end||r.game===9&&!r.light&&t>=r.flash)){update(r,-1,'tick',null,t);r.hint=false}
    if(r.phase==='play'&&r.game<2&&r.end-t<=25000)r.hint=true
    this.save(true)
  }
}
