
const form=document.getElementById('loginForm'),pin=document.getElementById('pin'),lock=document.getElementById('lock'),site=document.getElementById('site'),error=document.getElementById('error');
const intro=document.getElementById('cinemaIntro'),begin=document.getElementById('beginLetter'),introPhoto=document.getElementById('introPhoto');
const loginPortrait=document.getElementById('loginPortrait');
const sourcePortrait=document.querySelector('.photo img');
if(loginPortrait && sourcePortrait) loginPortrait.src=sourcePortrait.src;
form.addEventListener('submit',e=>{e.preventDefault();if(pin.value==='1912'){
 const portrait=document.querySelector('.photo img');
 if(portrait) introPhoto.style.backgroundImage='url("'+portrait.src+'")';
 lock.style.opacity='0';lock.style.visibility='hidden';site.classList.add('visible');
 setTimeout(()=>{lock.remove();intro.classList.add('active');intro.setAttribute('aria-hidden','false')},500);
}else{error.textContent='الرقم مش مظبوط.. جرّبي تاني يا حبيبة.';pin.value='';pin.focus()}});
begin.addEventListener('click',()=>{intro.classList.add('leaving');intro.setAttribute('aria-hidden','true');setTimeout(()=>{intro.classList.remove('active','leaving');intro.style.display='none';document.querySelector('.hero').scrollIntoView({behavior:'smooth'})},1000)});
document.getElementById('last').addEventListener('click',()=>{const box=document.getElementById('hidden');box.classList.toggle('open');document.getElementById('last').textContent=box.classList.contains('open')?'اقفلي الكلمة الأخيرة ♡':'في كلمة أخيرة ♡'});

// Cinematic entrance and subtle depth movement (respects reduced-motion settings).
(function(){
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const sections=[...document.querySelectorAll('section.content, .letter-heading, .letter, .card, .song-copy, .player, .truth .wrap, .end h2')];
 sections.forEach((el,i)=>{if(!el.classList.contains('end')) el.classList.add('reveal-item')});
 if(!reduce && 'IntersectionObserver' in window){
   document.documentElement.classList.add('reveal-ready');
   const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
     if(entry.isIntersecting){entry.target.classList.add('in-view');io.unobserve(entry.target)}
   }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
   sections.forEach(el=>io.observe(el));
 }else{sections.forEach(el=>el.classList.add('in-view'))}
 const photo=document.querySelector('.photo');
 if(photo && !reduce && window.matchMedia('(hover:hover)').matches){
   let raf=0;
   photo.addEventListener('pointermove',e=>{
     const r=photo.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
     cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>photo.style.transform=`perspective(1100px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-3px)`);
   });
   photo.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);photo.style.transform=''});
 }
})();


// A fine progress line gives the long letter a quiet sense of journey.
(function(){
 const bar=document.createElement('div');
 bar.setAttribute('aria-hidden','true');
 Object.assign(bar.style,{position:'fixed',top:'0',right:'0',height:'2px',width:'0%',zIndex:'20',background:'linear-gradient(90deg,#c49b7e,#8e6653)',boxShadow:'0 0 12px #bd9278aa',pointerEvents:'none',transition:'width .08s linear'});
 document.body.appendChild(bar);
 let ticking=false;
 function update(){const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%';ticking=false}
 addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true}},{passive:true});
 update();
})();


// Gentle scroll depth for the portrait: cinematic, restrained, and mobile friendly.
(function(){
 const image=document.querySelector('.photo');
 if(!image || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 let busy=false;
 function move(){
   const r=image.getBoundingClientRect(),vh=window.innerHeight;
   const progress=(r.top+r.height/2-vh/2)/vh;
   const y=Math.max(-12,Math.min(12,-progress*12));
   image.style.setProperty('--scroll-depth',y+'px');
   image.style.transform='translate3d(0,'+y+'px,0)';
   busy=false;
 }
 addEventListener('scroll',()=>{if(!busy){requestAnimationFrame(move);busy=true}},{passive:true});
 move();
})();

