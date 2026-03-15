/* Air Tyrrhenia — main.js */

// Cursor
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
if (cur && ring) {
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
  (function tick(){
    if(cur){cur.style.left=mx+'px';cur.style.top=my+'px'}
    rx+=(mx-rx)*.13;ry+=(my-ry)*.13;
    if(ring){ring.style.left=rx+'px';ring.style.top=ry+'px'}
    requestAnimationFrame(tick);
  })();
}

// Nav scroll
const nav = document.getElementById('nav');
const onScroll = () => { if(nav) nav.classList.toggle('scrolled', window.scrollY > 55); };
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

// Burger
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    const [s1,s2,s3] = burger.querySelectorAll('span');
    s1.style.transform = open ? 'translateY(7px) rotate(45deg)' : '';
    s2.style.opacity   = open ? '0' : '';
    s3.style.transform = open ? 'translateY(-7px) rotate(-45deg)' : '';
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }));
}

// Particles
const pc = document.getElementById('particles');
if (pc) {
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    const sz = Math.random()*3+1.5;
    Object.assign(p.style, {
      position:'absolute', width:sz+'px', height:sz+'px',
      borderRadius:'50%', background:'rgba(200,149,26,.45)',
      left:Math.random()*100+'%', bottom:'-20px',
      animationName:'float-p', animationDuration:(Math.random()*14+9)+'s',
      animationDelay:(Math.random()*10)+'s', animationTimingFunction:'linear',
      animationIterationCount:'infinite'
    });
    pc.appendChild(p);
  }
}

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
if (reveals.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)} });
  }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => io.observe(el));
}

// Counter
function animCount(el, target, dur=1600) {
  let start=null;
  const step = ts => {
    if(!start) start=ts;
    const p = Math.min((ts-start)/dur, 1);
    const ease = 1-Math.pow(1-p, 4);
    el.textContent = Math.round(ease*target);
    if(p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}
document.querySelectorAll('[data-count]').forEach(el => {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ animCount(el, parseInt(el.dataset.count)); io.unobserve(e.target); } });
  }, { threshold:.5 });
  io.observe(el);
});

// Tilt on cards
if (window.innerWidth > 768) {
  document.querySelectorAll('.dest-tile,.dest-full-card,.staff-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width-.5;
      const y = (e.clientY-r.top)/r.height-.5;
      card.style.transform = `translateY(-10px) perspective(700px) rotateY(${x*7}deg) rotateX(${-y*7}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

// Parallax hero
const heroBg = document.getElementById('heroBg');
window.addEventListener('scroll', () => {
  if(heroBg) heroBg.style.transform = `translateY(${window.scrollY*.22}px)`;
}, {passive:true});

// Active nav
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if(a.getAttribute('href') === page) a.classList.add('active');
});

// Inscription form
const form = document.getElementById('inscriptionForm');
const success = document.getElementById('formSuccess');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Envoi en cours...';
    btn.disabled = true;
    setTimeout(() => {
      form.style.display = 'none';
      if(success) success.style.display = 'block';
    }, 1200);
  });
}

// Page fade in
document.body.style.opacity = '0';
document.body.style.transition = 'opacity .5s ease';
window.addEventListener('load', () => { document.body.style.opacity = '1'; });

console.log('%c✦ Air Tyrrhenia', 'color:#C8951A;font-family:Georgia,serif;font-size:18px;font-weight:bold');
console.log('%cCompagnie Aérienne Corse · IVAO · LFKF Figari', 'color:#E8B830;font-size:11px');
