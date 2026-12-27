const scene=`<svg viewBox="0 0 600 326" aria-label="A seated reader, a cream envelope and a man entering a doorway">
<defs><clipPath id="doorNUM"><rect x="406" y="32" width="131" height="225"/></clipPath></defs>
<rect width="600" height="326" fill="#29494a"/><path fill="#11282b" d="M0 234H600V326H0zM394 20H549V260H394z"/><path fill="#eec88e" d="M406 32H537V257H406z"/><path fill="#d0a36e" d="M406 32L433 56V235L406 257Z"/><path fill="#947655" d="M406 257H537L600 307V326H268Z"/>
<g clip-path="url(#doorNUM)"><g class="man" fill="#162a30"><ellipse cx="475" cy="91" rx="17" ry="22"/><path d="M467 105H483L487 116L504 125L511 186L502 191L494 149L495 189L500 260H480L474 194L469 260H450L455 189L454 150L441 190L433 186L444 125L463 115Z"/></g></g>
<path d="M38 41H130V165H38Z" fill="#183234"/><path d="M47 50H121V156H47Z" fill="#55706b"/><path d="M50 147L105 80L121 126V156H50Z" fill="#355557"/>
<path d="M359 152H364V240H359Z M323 161L342 115H381L400 161Z" fill="#0e2326"/><path d="M328 161H395" stroke="#ffcd83" stroke-width="5"/>
<path d="M201 167L162 161L128 183L114 274H219Z" fill="#102428"/><path d="M163 118L186 135L192 171L160 159Z" fill="#bf8c67"/><path d="M147 121Q133 69 179 68Q211 68 210 105L218 116L210 117L206 137L184 140L158 131Z" fill="#e8b58a"/><circle cx="204" cy="100" r="2.6" fill="#19292b"/><path d="M214 90Q209 57 169 63Q132 68 142 132L159 149L175 117L184 113L190 86Z" fill="#101e27"/><circle cx="137" cy="100" r="22" fill="#101e27"/>
<path class="arm" stroke="#dba47b" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M145 189Q149 149 184 177L206 214L168 226Z" fill="#496964"/>
<g class="paper"><rect width="67" height="42" fill="#fff1cc"/><path d="M0 0L34 26L67 0Z" fill="#c9924d"/><ellipse cy="31" cx="4" rx="9" ry="7" fill="#e8b58a"/></g>
<path fill="#142527" d="M110 241H408V326H110Z"/><path fill="#996849" d="M104 241H415V251H104Z"/><path fill="#355454" d="M227 260H382V309H227Z"/><path stroke="#e1b180" stroke-width="5" d="M289 280H323"/>
</svg>`;
const $=id=>document.getElementById(id)
let seq=0
function player(box,offset=0,done=()=>{}){
 const el=$(box)
 el.innerHTML=scene.replaceAll('NUM',++seq)
 let t=0,frame,last
 const find=s=>el.querySelector('.'+s)
 function draw(v){
 t=Math.min(6,Math.max(0,v))
 const u=Math.max(0,Math.min(1,(t-2.5-offset)*2)),x=229+41*u,y=144+97*u
 find('man').setAttribute('transform','translate('+Math.max(0,1-(t-3)/.55)*76+' 0)')
 find('man').style.visibility=t<3?'hidden':'visible'
 find('paper').setAttribute('transform','translate('+x+' '+y+') rotate('+(-12+12*u)+')')
 find('arm').setAttribute('d','M175 196 L211 222 L'+(x+5)+' '+(y+30))
 }
 draw(0)
 function pause(){cancelAnimationFrame(frame)}
 function play(){pause();last=performance.now();draw(0);function tick(now){draw((now-last)/1000);if(t<6)frame=requestAnimationFrame(tick);else done()}frame=requestAnimationFrame(tick)}
 return {draw,play,pause,set:v=>{offset=v;draw(t)}}
}
