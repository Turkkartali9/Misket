// World coordinates in pixels, fixed 60 Hz physics, shared by browser and Worker.
export const duration=1200
export function track(seed){
 const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let list=[{x:0,y:222,w:460}]
 while(list.at(-1).x<4100){
   let last=list.at(-1)
   list.push({x:last.x+last.w+55+random(38),y:Math.min(246,Math.max(155,last.y+random(61)-30)),w:208+random(145)})
 }
 return list
}
export function runner(){return {x:86,y:222,v:0,t:0,ground:true,stars:0,seen:-1,lost:false}}
export function step(p,land,jump){
 if(p.lost||p.t>=duration)return
 if(jump&&p.ground)p.v=-10.6
 let old=p.y
 p.x+=3;p.t++;p.y+=p.v+=.38;p.ground=false
 for(let i=0;i<land.length;i++){
  const a=land[i]
  if(p.x<a.x-7||p.x>a.x+a.w+7)continue
  if(old<=a.y&&p.y>=a.y&&p.v>=0){p.v=0;p.y=a.y;p.ground=true}
  if(i>p.seen&&Math.abs(p.x-a.x-a.w/2)<22&&Math.abs(p.y-a.y+15)<43){p.stars++;p.seen=i}
 }
 if(p.y>333)p.lost=true
}
export const points=p=>Math.floor(p.t/6)+p.stars*15
