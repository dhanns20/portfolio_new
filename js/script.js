// ISI DATA ANDA DI SINI. Tombol otomatis muncul jika sudah diisi.
const SITE = {
  email: '',
  github: 'https://github.com/dhanns20',
  linkedin: '',
  instagram: '',
  cv: '',
  limitix: 'https://github.com/dhanns20/Limitix',
  hydro: '',
  adariyah: 'https://github.com/dhanns20/adariyah_db',
  matdis: 'https://github.com/dhanns20/Matdis-Kelompok8',
  ukk: 'https://github.com/dhanns20/ukk_baru',
  eazynn: 'https://github.com/dhanns20/eazynn',
  arms: '',
  blog: 'https://nrs20.blogspot.com/2019/10/tempat-wisata-jogja.html',
  cert1: 'https://skilvul.com/courses/python-dasar/student/clk68uuy6059101qkmu05drbp/',
  cert2: 'https://mikrotik.com/training/certificates/c455908cce9060b75134',
  cert3: ''
};

document.documentElement.classList.add('js');
document.querySelectorAll('[data-link]').forEach(a => {
  const key = a.dataset.link, value = SITE[key];
  if (!value) return;
  a.href = key === 'email' ? 'mailto:' + value : value;
  a.hidden = false;
  if (value.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
});
const $ = id => document.getElementById(id);
$('nocontact').hidden = ['email', 'github', 'linkedin', 'instagram'].some(k => SITE[k]);
$('year').textContent = new Date().getFullYear();

const menu = $('menu'), nav = $('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Tutup' : 'Menu'; };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.matches('a')) setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Tandai menu sesuai bagian yang sedang dilihat
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.hash === '#' + en.target.id));
}), { rootMargin: '-40% 0px -55%' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));

// Filter proyek
const filters = document.querySelectorAll('[data-f]');
filters.forEach(btn => btn.onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('[data-c]').forEach(card => card.hidden = btn.dataset.f !== 'all' && !card.dataset.c.split(' ').includes(btn.dataset.f));
});

// Teks peran bergantian (dimatikan jika pengguna mengurangi animasi)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const roles = ['Web Development', 'Jaringan Komputer', 'Internet of Things'];
  let i = 0;
  setInterval(() => $('role').textContent = roles[++i % roles.length], 2500);
}

/* === PATCH: ANIMASI & EFEK HIDUP === */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  // Reveal on scroll
  const revealEls = document.querySelectorAll('.band, .win, .time, .facts, .note');
  revealEls.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  revealEls.forEach(el => io.observe(el));

  // Parallax halus pada foto hero
  const photo = document.querySelector('.photo');
  if (photo) {
    addEventListener('pointermove', e => {
      const { innerWidth: w, innerHeight: h } = window;
      const x = (e.clientX / w - .5) * 10;
      const y = (e.clientY / h - .5) * 10;
      photo.style.transform = `translate(${x}px, ${y}px) rotate(2deg)`;
    }, { passive: true });
  }

  // Tilt 3D pada kartu proyek
  document.querySelectorAll('.projects .win').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `translateY(-6px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  // Progress scroll
  const setScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
    document.body.style.setProperty('--scroll', p + '%');
  };
  addEventListener('scroll', setScroll, { passive: true });
  setScroll();
}