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
