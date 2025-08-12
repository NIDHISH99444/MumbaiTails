/* ---------------- MOBILE MENU TOGGLE ---------------- */
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (toggle && menu){
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
document.querySelectorAll('.nav-link').forEach(a =>
  a.addEventListener('click', () => menu && menu.classList.remove('open'))
);

/* ---------------- YEAR STAMP ---------------- */
document.getElementById('y') && (document.getElementById('y').textContent = new Date().getFullYear());

/* ---------------- CONTACT SUBMIT → WHATSAPP ---------------- */
// Business WhatsApp number (no +, include country code)
const OWNER_NUMBER = "919944429911";

/**
 * Called by the form's onsubmit attribute: onsubmit="handleSubmit(event)"
 * Sends a prefilled WhatsApp message with Name, WhatsApp, Breed, Temperament.
 */
function handleSubmit(e){
  e.preventDefault();
  const form = e.target;

  const name = (form.querySelector('#name')?.value || '').trim();
  const whatsappRaw = (form.querySelector('#whatsapp')?.value || '').trim();
  const breed = (form.querySelector('#breed')?.value || '').trim();

  const temperament = Array.from(
    form.querySelectorAll('input[name="temperament"]:checked')
  ).map(el => el.value);

  // Basic validation
  if (!name || !whatsappRaw || !breed) {
    alert('Please fill in Name, WhatsApp and Breed.');
    return;
  }
  if (temperament.length === 0) {
    alert('Please select at least one temperament option.');
    return;
  }

  // Normalize WhatsApp number (best effort for India)
  const clientWa = normalizeIndianNumber(whatsappRaw);

  // Build message
  const text = [
    "MumbaiTails enquiry:",
    `Name: ${name}`,
    `WhatsApp: ${clientWa || whatsappRaw}`,
    `Breed: ${breed}`,
    `Temperament: ${temperament.join(', ')}`
  ].join('\n');

  // Open WhatsApp chat to your business number with prefilled text
  const url = `https://wa.me/${OWNER_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener');

  form.reset();
}

/**
 * Best-effort normalization to Indian format without '+'
 * - Keeps only digits
 * - If 10 digits, prefix with 91
 * - If 12 digits starting with 91, keep as is
 */
function normalizeIndianNumber(input) {
  const digits = (input.match(/\d+/g) || []).join('');
  if (digits.length === 10) return '91' + digits;
  if (digits.length === 12 && digits.startsWith('91')) return digits;
  return digits; // fallback (still usable in message)
}

/* ---------------- HERO SLIDER ---------------- */
(function(){
  const slider = document.querySelector('.hero-slider');
  if(!slider) return;

  const slides = Array.from(slider.querySelectorAll('.slide'));
  const prevBtn = slider.querySelector('.prev');
  const nextBtn = slider.querySelector('.next');
  const dotsWrap = slider.querySelector('.dots');

  let i = 0;
  const AUTOPLAY_MS = 7000;
  let timer;

  // Build dots (guard if dots container exists)
  if (dotsWrap) {
    dotsWrap.innerHTML = '';
    slides.forEach((_, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role','tab');
      b.setAttribute('aria-label', 'Go to slide ' + (idx+1));
      b.addEventListener('click', () => { goTo(idx); restart(); });
      dotsWrap.appendChild(b);
    });
  }

  function render(){
    slides.forEach((s, idx) => s.classList.toggle('is-active', idx === i));
    if (dotsWrap) {
      dotsWrap.querySelectorAll('button').forEach((d, idx) =>
        d.setAttribute('aria-selected', idx === i ? 'true' : 'false')
      );
    }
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

  // Controls (guard buttons)
  prevBtn && prevBtn.addEventListener('click', () => step(-1, true));
  nextBtn && nextBtn.addEventListener('click', () => step(1, true));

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
