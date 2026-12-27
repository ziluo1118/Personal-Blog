function options(id,callback,initial=0){
 const buttons=[...$(id).querySelectorAll('button')]
 function change(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));callback(i)}
 buttons.forEach((b,i)=>b.onclick=()=>change(i));change(initial)
}
const loopShot=player('loopShot'),thought=player('thought')
options('cycle',i=>{loopShot.draw([0,2.8,3,4][i]);$('loopnote').innerHTML=[
 '<b>Give the actor a motive</b>She wants to hide the letter without drawing attention to her hands.',
 '<b>Watch as a stranger</b>I know the secret. What could someone who has never read the script see?',
 '<b>Notice the gap</b>Her hand moves before he appears. Did she even notice him?',
 '<b>Give a smaller note</b>Keep the same gesture. Let us see him for a beat before she moves.'][i]})
options('versions',i=>{
 thought.set(i-1);thought.draw(2.8);const lines=[['2.0 s · One second early','She may already have decided to put it away.','An ordinary action could look unhurried.','Has the letter mattered at all?'],['3.0 s · At entry','The two actions coincide. Either motive is plausible.','A viewer might suspect anticipation.','Did she expect him?'],['4.0 s · One second later','His arrival may look like the trigger.','The same gesture might now feel guarded.','Is she keeping something from him?']][i]
 $('steps').innerHTML=lines.map((v,j)=>'<div><b>'+['Timing','Possible cause','Emotional reading','Story question'][j]+'</b>'+v+'</div>').join('')
},1)
options('measures',i=>$('measure').innerHTML=[
 '<b>Did the edit land?</b>Measure the gap between requested and observed frames. Flag any change to the face, camera or background.',
 '<b>Did the director get the take?</b>Trace the versions they kept, rejected and revisited. Ask which choice felt hard to express and why.',
 '<b>Did viewers infer the intended cause?</b>Compare unprompted explanations with the fixed brief. Analyse emotion and confidence separately from the primary outcome.'][i])
const thumbnails=Array.from({length:9},(_,i)=>{const cell=document.createElement('div');cell.id='thumb'+i;$('strip').append(cell);return player(cell.id)})
const monitor=player('frame'),left=player('a'),right=player('b')
let time=0,raf=0,mode='timeline',draft=0,takes,current
function render(t){time=t;monitor.draw(t);$("strip").style.setProperty("--pos",t/6*100+"%");$('seek').value=t;$('clock').textContent=t.toFixed(2)+' s';$('mark').disabled=t<1.5||t>4.5}
function stop(){cancelAnimationFrame(raf);raf=0;$('play').textContent=time>=6?'Replay':'Play'}
function play(){if(time>=6)render(0);let start=performance.now()-time*1000;$('play').textContent='Pause';function tick(n){render(Math.min(6,Math.max(0,(n-start)/1000)));if(time>=6)stop();else raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick)}
$('play').onclick=()=>raf?stop():play()
$('seek').oninput=()=>{render(+$('seek').value);stop()}
const cue=v=>v?Math.abs(v).toFixed(1)+' s '+(v<0?'before':'after')+' entry':'at entry'
const title=i=>'Take '+String(i+1).padStart(2,'0')
function edit(v){
 draft=v
 const ok=Number.isFinite(v)&&Math.abs(v)<=1.5
 $('branch').disabled=!ok
 $('status').textContent=ok?'Target · letter hidden at '+(3+v).toFixed(1)+' s':'Use a timing cue within ±1.5 seconds.'
 if(!ok)return
 $('pin').style.left=(3+v)*100/6+'%'
 $('offset').value=v
 if(mode==='timeline')$('cue').value=cue(v)
 ;[...$('presets').children].forEach((b,i)=>b.setAttribute('aria-pressed',v===i-1))
}
function switchTo(m){mode=m;$('visual').hidden=m==='text';$('written').hidden=m!=='text';for(const key of ['timeline','text'])$(key).setAttribute('aria-pressed',m===key);$('cue').value=cue(+$('offset').value);edit(+$('offset').value)}
for(const m of ['text','timeline'])$(m).onclick=()=>switchTo(m)
$('cue').oninput=()=>{const s=$('cue').value.toLowerCase().trim(),match=s.match(/^(\d+(?:\.\d)?)\s*(s|seconds?)\s+(before|after) entry\.?$/);edit(match?+match[1]*(match[3]==='before'?-1:1):s==='at entry'?0:NaN)}
$('offset').oninput=()=>edit(+$('offset').value)
$('mark').onclick=()=>{stop();edit(Math.round((time-3)*10)/10)}
;[...$('presets').children].forEach((b,i)=>b.onclick=()=>edit(i-1))
function viewPair(){left.pause();right.pause();[left,right].forEach((p,i)=>{p.set(takes[+$(i?'right':'left').value].v);p.draw(0)})}
$('left').onchange=$('right').onchange=viewPair
$('sync').onclick=()=>{left.play();right.play()}
function list(){
 $('tree').replaceChildren()
 takes.forEach(({v,flag,parent,level},i)=>{
 const b=document.createElement('button');b.style.marginLeft=Math.min(4,level)*13+'px'
 b.innerHTML='<span>'+(i?'└ ':'')+title(i)+' · '+cue(v)+(i?' · from '+(parent+1):'')+'</span><span>'+flag+'</span>'
 const icon=document.createElement('i');icon.id='snap'+i;b.prepend(icon);$('tree').append(b);player(icon.id,v).draw(2.8);b.setAttribute('aria-pressed',current===i);b.onclick=()=>load(i);$('tree').append(b)
 })
 ;[...$('flags').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===takes[current].flag))
}
function load(i){
 current=i;$('feedback').textContent='';monitor.set(takes[i].v);thumbnails.forEach((p,k)=>{p.set(takes[i].v);p.draw(k*.75)});render(0);stop();$('cue').value=cue(takes[i].v);edit(takes[i].v)
 $('active').textContent=title(i);$('noteLabel').textContent=title(i)+' · Script notes';$('notes').value=takes[i].note;list()
}
function setupPair(i,j){
 for(const id of ['left','right']){$(id).replaceChildren(...takes.map((t,k)=>new Option(title(k)+' · '+(3+t.v).toFixed(1)+' s',k)))}
 $('left').value=i;$('right').value=j;viewPair()
}
$('notes').oninput=()=>takes[current].note=$('notes').value
for(const b of $('flags').children)b.onclick=()=>{if(b.textContent==='Select')takes.forEach(t=>{if(t.flag==='Select')t.flag='Keep'});takes[current].flag=b.textContent==='Unmark'?'':b.textContent;list()}
$('branch').onclick=()=>{const n=takes.length;takes.push({parent:current,level:takes[current].level+1,v:draft,note:'',flag:''});setupPair(current,n);load(n);$('tree').scrollTop=$('tree').scrollHeight;play()}
function reset(){takes=[.5,-1,0,1].map((v,i)=>({v,parent:0,note:'',level:i?1:0,flag:''}));switchTo('timeline');load(0);setupPair(1,3)}
$('reset').onclick=()=>{if(confirm('Clear all notes and restore the four example takes?'))reset()}
reset()
const links=[...document.querySelectorAll('aside a')]
function highlight(){let current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<145).pop()||links[0];links.forEach(a=>a.classList.toggle('current',a===current))}
addEventListener('scroll',highlight);highlight()
function annotate(label,target){
 stop()
 const err=time-target
 $('feedback').textContent=label+' marked at '+time.toFixed(2)+' s · '+(Math.abs(err)<.0417?'Within one frame at 24 fps.':Math.abs(err).toFixed(2)+' s '+(err<0?'early':'late')+'.')+' The pilot retains its fixed cues.'
}
$('inmark').onclick=()=>annotate('Entrance',3)
$('outmark').onclick=()=>annotate('Disappearance',3+takes[current].v)
const shots=[-1,0,1].map((v,i)=>player('shot'+i,v))
let allTime=2.8,allFrame=0
function drawAll(v){
 allTime=v;shots.forEach(p=>p.draw(v));$('shuttle').value=v;$('tc').textContent='0'+v.toFixed(2)+' s'
 $('triptych').style.setProperty('--pos',v/6*100+'%')
}
function pauseAll(){cancelAnimationFrame(allFrame);allFrame=0;$('runAll').textContent='▶　Play all three'}
$('runAll').onclick=()=>{
 if(allFrame)return pauseAll()
 const start=performance.now();$('runAll').textContent='Ⅱ　Pause'
 function tick(n){drawAll(Math.max(0,Math.min(6,(n-start)/1000)));if(allTime<6)allFrame=requestAnimationFrame(tick);else pauseAll()}
 allFrame=requestAnimationFrame(tick)
}
$('shuttle').oninput=()=>{pauseAll();drawAll(+$('shuttle').value)}
$('atEntry').onclick=()=>{pauseAll();drawAll(3)}
$('strip').onclick=e=>{stop();render(6*(e.clientX-$('strip').getBoundingClientRect().left)/$('strip').clientWidth)}
drawAll(2.8)
