/* Mobile menu toggle */
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (toggle){
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
document.querySelectorAll('.nav-link').forEach(a =>
  a.addEventListener('click', () => menu.classList.remove('open'))
);

/* Demo contact submit */
function handleSubmit(e){
  e.preventDefault();
  alert('Thanks! We will contact you shortly.');
  e.target.reset();
}
document.getElementById('y') && (document.getElementById('y').textContent = new Date().getFullYear());

/* --------- HERO SLIDER --------- */
(function(){
  const slider = document.querySelector('.hero-slider');
  if(!slider) return;

  const slides = Array.from(slider.querySelectorAll('.slide'));
  const prevBtn = slider.querySelector('.prev');
  const nextBtn = slider.querySelector('.next');
  const dotsWrap = slider.querySelector('.dots');

  let i = 0;
  const AUTOPLAY_MS = 2000;
  let timer;

  // Build dots
  dotsWrap.innerHTML = '';
  slides.forEach((_, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role','tab');
    b.setAttribute('aria-label', 'Go to slide ' + (idx+1));
    b.addEventListener('click', () => { goTo(idx); restart(); });
    dotsWrap.appendChild(b);
  });

  function render(){
    slides.forEach((s, idx) => s.classList.toggle('is-active', idx === i));
    dotsWrap.querySelectorAll('button').forEach((d, idx) =>
      d.setAttribute('aria-selected', idx === i ? 'true' : 'false')
    );
  }

  function goTo(index){
    i = (index + slides.length) % slides.length;
    render();
  }

  function step(delta, user=false){
    i = (i + delta + slides.length) % slides.length;
    render();
    if(user) restart();
  }

  function start(){ stop(); timer = setInterval(() => step(1), AUTOPLAY_MS); }
  function stop(){ if (timer) clearInterval(timer); }
  function restart(){ start(); }

  // Controls
  prevBtn.addEventListener('click', () => step(-1, true));
  nextBtn.addEventListener('click', () => step(1, true));

  // Pause on hover (desktop)
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);

  // Basic swipe (mobile)
  let x0=null;
  slider.addEventListener('touchstart', e=> x0 = e.touches[0].clientX, {passive:true});
  slider.addEventListener('touchend', e=>{
    if(x0===null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if(Math.abs(dx) > 40) step(dx>0 ? -1 : 1, true);
    x0=null;
  });

  // Keyboard
  window.addEventListener('keydown', e=>{
    if(e.key==='ArrowLeft') step(-1, true);
    if(e.key==='ArrowRight') step(1, true);
  });

  render(); start();
})();
