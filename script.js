const ticks=document.getElementById('ticks');
for(let i=0;i<60;i++){const t=document.createElement('div');t.className='tick';
if(i%15===0)t.classList.add('cardinal');else if(i%5===0)t.classList.add('major');
t.style.transform='rotate('+(i*6)+'deg)';ticks.appendChild(t);}
const hour=document.querySelector('.needle.hour'),minute=document.querySelector('.needle.minute'),second=document.querySelector('.needle.second');
const n24=document.getElementById('subNeedle24'),nMs=document.getElementById('subNeedleMs');
const timeEl=document.getElementById('timeDisplay'),dateEl=document.getElementById('dateDisplay');
let lastMin=-1;
function tick(){
const now=new Date(),ms=now.getMilliseconds(),s=now.getSeconds()+ms/1000,m=now.getMinutes()+s/60,h=(now.getHours()%12)+m/60;
hour.style.transform='rotate('+(h*30)+'deg)';
minute.style.transform='rotate('+(m*6)+'deg)';
second.style.transform='rotate('+(s*6)+'deg)';
n24.style.transform='rotate('+(((now.getHours()*60+now.getMinutes())/1440)*360)+'deg)';
nMs.style.transform='rotate('+(ms*0.36)+'deg)';
if(now.getMinutes()!==lastMin){lastMin=now.getMinutes();
let hh=now.getHours()%12||12;const mm=String(now.getMinutes()).padStart(2,'0');
timeEl.innerHTML=hh+':'+mm+' <span class="ampm">'+(now.getHours()>=12?'PM':'AM')+'</span>';
const wd=now.toLocaleDateString('en-US',{weekday:'long'}),mo=now.toLocaleDateString('en-US',{month:'short'});
dateEl.innerHTML=wd+', '+mo+' <span class="circle">'+now.getDate()+'</span>';}
requestAnimationFrame(tick);}
tick();
const root=document.documentElement,btn=document.getElementById('themeToggle');
function setTheme(dark){root.classList.toggle('dark',dark);
btn.innerHTML=dark?'<i class="fa-solid fa-sun"></i><span>Light Mode</span>':'<i class="fa-solid fa-moon"></i><span>Dark Mode</span>';
document.querySelector('meta[name=theme-color]').setAttribute('content',dark?'#070b12':'#e2e8f0');
try{localStorage.setItem('yyy-clock-theme',dark?'dark':'light')}catch(e){}}
let saved=null;try{saved=localStorage.getItem('yyy-clock-theme')}catch(e){}
setTheme(saved?saved==='dark':true);
btn.addEventListener('click',()=>setTheme(!root.classList.contains('dark')));
