const wins=[...document.querySelectorAll('section')];let topZ=4,night=false
function draw(){let c=wall.getContext('2d'),seed=99,rand=()=>((seed=seed*16807%2147483647)/2147483647)
for(let y=0;y<300;y++){c.fillStyle=night?'hsl(250 48% '+(16+y*.14)+'%)':'hsl('+(224+y*.22)+' 94% '+(68+y*.083)+'%)';c.fillRect(0,y,480,1)}
for(let i=0;i<150;i++){let x=rand()*480|0,y=rand()*270|0;c.fillStyle='#fff7c9';c.fillRect(x,y,1,1);if(i%8==0){c.fillRect(x-1,y,3,1);c.fillRect(x,y-2,1,5)}}
for(let i=0;i<20;i++){let x=rand()*540-60|0,y=rand()*280+20|0;for(let j=0;j<6;j++){let a=rand()*19+4|0;for(let k=0;k<a;k++){let b=Math.sqrt(a*a-k*k)|0;c.fillStyle=night?'#6764a7':k<4?'#f6cfe8':'#fff6f1';c.fillRect(x+j*11-b,y-k,b*2,1)}}}
for(let i=0;i<4;i++)for(let x=0;x<480;x++){c.fillStyle=['#9985d7','#7062aa','#43447c','#252d53'][i];let y=247+i*15+10*Math.sin(x/27+i*5)+5*Math.cos(x/11)+rand()*4|0;c.fillRect(x,y,1,300-y)}}
draw()
function tick(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit'})+' JST'}tick();setInterval(tick,10000)
function focusWin(w){w.hidden=false;w.style.zIndex=++topZ}
function openApp(i){menu.hidden=true;if(i==5){night=!night;draw();return}focusWin(wins[i]);tasks.children[i].hidden=false}
start.onclick=()=>menu.hidden=!menu.hidden
document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>openApp(+b.dataset.id))
wins.forEach((w,i)=>{let t=w.firstElementChild,b=document.createElement('button');b.textContent=document.querySelectorAll('nav button')[i].textContent;b.setAttribute("aria-label",b.textContent);tasks.append(b);b.hidden=w.hidden;b.onclick=()=>w.style.zIndex==topZ&&!w.hidden?w.hidden=true:focusWin(w)
w.onpointerdown=()=>{menu.hidden=true;focusWin(w)}
let [min,max,close]=t.children;min.onclick=()=>w.hidden=true;max.onclick=()=>w.classList.toggle('full');close.onclick=()=>b.hidden=w.hidden=true
t.onpointerdown=e=>{if(e.target!==t||innerWidth<=900||w.classList.contains('full'))return;let dx=e.clientX-w.offsetLeft,dy=e.clientY-w.offsetTop;t.setPointerCapture(e.pointerId);t.onpointermove=e=>{w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth-5,e.clientX-dx))+'px';w.style.top=Math.max(0,Math.min(innerHeight-w.offsetHeight-55,e.clientY-dy))+'px'};t.onlostpointercapture=()=>t.onpointermove=null}
})
focusWin(wins[0]);wall.onclick=()=>menu.hidden=true

function showLinkedWindow(){
const key=location.hash.slice(1)
if(['papers','publications','mapa','ddel'].includes(key)){
openApp(1)
document.querySelector('#filters button').click()
const item=document.getElementById(key)
if(item)item.scrollIntoView({block:'nearest'})
}else if(key==='contact')openApp(2)
else if(key==='news')openApp(3)
else if(['background','education','experience'].includes(key))openApp(4)
else if(key)openApp(0)
}
addEventListener('hashchange',showLinkedWindow)
addEventListener('load',showLinkedWindow)

document.querySelectorAll('#w3 a[href^="#"]').forEach(a=>a.onclick=()=>{if(location.hash===a.hash)showLinkedWindow()})
