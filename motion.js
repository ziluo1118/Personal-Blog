const $=id=>document.getElementById(id)
let seq=0
function player(box,offset=0,done=()=>{}){
 const el=$(box)
 el.classList.add('still')
 el.setAttribute('role','img')
 let t=0,frame,last,prev=''
 function draw(v){
 t=Math.min(6,Math.max(0,v))
 const row=t>=3+offset?2:t>=2.5+offset?1:0,col=t>=3?1:0,key=col+'-'+row
 if(key===prev)return
 prev=key
 el.style.backgroundPosition=(col?'99.6%':'0.4%')+' '+[0.25,50,99.75][row]+'%'
 el.setAttribute('aria-label',['Holding the envelope','Lowering the envelope','Envelope out of sight'][row]+(col?', man in doorway':', empty doorway'))
 }
 draw(0)
 function pause(){cancelAnimationFrame(frame)}
 function play(){pause();last=performance.now();draw(0);function tick(now){draw((now-last)/1000);if(t<6)frame=requestAnimationFrame(tick);else done()}frame=requestAnimationFrame(tick)}
 return {draw,play,pause,set:v=>{offset=v;draw(t)}}
}
