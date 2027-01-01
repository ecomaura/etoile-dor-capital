// Replace with the real WhatsApp number: country code + number, digits only
const WA='910000000000';
const url=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a=>a.href=url('Hello, I would like to make an enquiry.'));
const h=document.querySelector('header'),m=document.querySelector('.menu');
const s=()=>h.classList.toggle('on',scrollY>20);addEventListener('scroll',s,{passive:true});s();
m.onclick=()=>m.setAttribute('aria-expanded',h.classList.toggle('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'){h.classList.remove('open');m.setAttribute('aria-expanded',false)}});
if('IntersectionObserver'in window){document.documentElement.classList.add('js');
const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),o.unobserve(e.target))),{threshold:.08});
document.querySelectorAll('section h2,.split>*,.grid>*,.faq').forEach(e=>{e.classList.add('r');o.observe(e)})}
const f=document.getElementById('enq');
if(f)f.onsubmit=e=>{e.preventDefault();open(url([...new FormData(f)].map(([k,v])=>k+': '+v).join('\n')),'_blank')};

const bar=document.body.appendChild(document.createElement('i'));bar.className='bar';
const dock=document.body.appendChild(document.createElement('a'));dock.className='btn dock';dock.href='contact.html';dock.textContent='Investor Enquiry';
if(f)dock.remove();
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max?scrollY/max:0})`;dock.classList.toggle('show',scrollY>500&&scrollY<max-200);
const hw=document.querySelector('.hero .w');if(motion&&scrollY<innerHeight)hw.style.translate=`0 ${scrollY*.12}px`};
addEventListener('scroll',onScroll,{passive:true});onScroll();
document.querySelectorAll('.grid article').forEach(a=>{a.style.transitionDelay=[...a.parentNode.children].indexOf(a)%4*.1+'s';
a.addEventListener('transitionend',()=>a.style.transitionDelay='',{once:true});
a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect();a.style.setProperty('--x',e.clientX-r.left+'px');a.style.setProperty('--y',e.clientY-r.top+'px')})});
const home=document.querySelector('.hero:not(.small)');
if(home){const words=['Manufacturing','Healthcare','Technology','Consumer','Financial Services','Logistics'].map(w=>`<span>${w}</span>`).join('');
home.insertAdjacentHTML('afterend',`<div class="ticker" aria-hidden="true"><div>${words+words}</div></div>`)}
