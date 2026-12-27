
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const lightbox=document.querySelector('.lightbox');
const lightboxImage=lightbox?.querySelector('img');
document.querySelectorAll('[data-lightbox]').forEach(img=>img.addEventListener('click',()=>{if(lightbox&&lightboxImage){lightboxImage.src=img.src;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');}}));
function closeLightbox(){lightbox?.classList.remove('open');lightbox?.setAttribute('aria-hidden','true');}
lightbox?.querySelector('button')?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();


const frames=document.querySelectorAll('iframe[data-src]');
document.addEventListener('securitypolicyviolation',e=>{if(e.violatedDirective.startsWith('frame')||e.violatedDirective.startsWith('child'))frames.forEach(f=>f.remove());});
frames.forEach(f=>f.src=f.dataset.src);

const v=document.querySelector('.slides video'),vb=document.querySelector('.vbtn');
if(v){v.muted=true;const play=()=>v.play().catch(()=>{vb.textContent='Play video'});play();v.onplaying=()=>vb.textContent='Pause video';v.onerror=()=>{v.remove();vb.remove()};vb.onclick=()=>{if(v.paused)play();else{v.pause();vb.textContent='Play video'}};}
