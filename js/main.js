const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
const root = document.documentElement;

// Loader
window.addEventListener('load', () => setTimeout(() => $('#loader').classList.add('hide'), 700));

// Dark mode toggle (remembers choice)
$('#theme').onclick = () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = t; localStorage.setItem('theme', t);
};

// Mobile navigation
const menu = $('#menu'), burger = $('#burger');
burger.onclick = () => { menu.classList.toggle('open'); burger.classList.toggle('open'); };
$$('#menu a').forEach(a => a.onclick = () => { menu.classList.remove('open'); burger.classList.remove('open'); });

// Header style, scroll-to-top, active link
const links = $$('#menu a'), sections = links.map(a => $(a.getAttribute('href')));
window.addEventListener('scroll', () => {
  const y = scrollY;
  $('#header').classList.toggle('scrolled', y > 40);
  $('#top').classList.toggle('show', y > 500);
  let cur = 0; sections.forEach((s, i) => { if (s && s.offsetTop - 140 <= y) cur = i; });
  links.forEach((a, i) => a.classList.toggle('active', i === cur));
});
$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
$$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 0.12 + 's'; io.observe(el); });

// Animated counters
$$('[data-n]').forEach(el => {
  const end = +el.dataset.n; let n = 0;
  const step = () => { n += Math.ceil(end / 40); el.textContent = Math.min(n, end); if (n < end) requestAnimationFrame(step); };
  setTimeout(step, 900);
});

// Testimonial slider
const track = $('#track'), count = track.children.length, dots = $('#dots'); let idx = 0, timer;
for (let i = 0; i < count; i++) { const b = document.createElement('button'); b.setAttribute('aria-label', 'Slide ' + (i + 1)); b.onclick = () => { go(i); }; dots.append(b); }
function go(i) {
  idx = (i + count) % count; track.style.transform = `translateX(-${idx * 100}%)`;
  $$('button', dots).forEach((b, j) => b.classList.toggle('on', j === idx));
  clearInterval(timer); timer = setInterval(() => go(idx + 1), 5000);
}
go(0);

// Form validation
const form = $('#form');
form.addEventListener('submit', e => {
  e.preventDefault(); let valid = true;
  const rules = {
    name: v => v.trim().length >= 3 || 'Please enter your name (min 3 letters).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Please enter a valid email.',
    message: v => v.trim().length >= 10 || 'Message must be at least 10 characters.'
  };
  for (const k in rules) {
    const f = form.elements[k], r = rules[k](f.value), l = f.closest('label');
    l.classList.toggle('err', r !== true); $('small', l).textContent = r === true ? '' : r;
    if (r !== true) valid = false;
  }
  if (valid) { $('#ok').textContent = '✅ Thank you! We will contact you shortly.'; form.reset(); setTimeout(() => $('#ok').textContent = '', 5000); }
});

// ===== v2: scroll progress bar =====
addEventListener('scroll', () => {
  const h = document.documentElement;
  $('#progress').style.width = (scrollY / (h.scrollHeight - innerHeight) * 100) + '%';
});

// ===== Menu category filter =====
$$('#filters button').forEach(b => b.onclick = () => {
  $$('#filters button').forEach(x => x.classList.remove('on')); b.classList.add('on');
  let i = 0;
  $$('#cards .card').forEach(c => {
    const show = b.dataset.f === 'all' || c.dataset.cat === b.dataset.f;
    c.classList.toggle('hide', !show);
    c.classList.remove('pop');
    if (show) { c.style.animationDelay = (i++ * 0.06) + 's'; void c.offsetWidth; c.classList.add('pop'); }
  });
});

// ===== 3D tilt + glow on cards (desktop only) =====
if (matchMedia('(hover:hover)').matches) {
  $$('.tilt').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      c.style.transform = `perspective(900px) rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg) translateY(-8px)`;
    });
    c.addEventListener('mouseleave', () => c.style.transform = '');
  });
}

// ===== Hero parallax =====
addEventListener('scroll', () => {
  const y = scrollY; if (y > 800) return;
  $$('.blob').forEach((b, i) => b.style.translate = `0 ${y * (i ? -.12 : .15)}px`);
});
