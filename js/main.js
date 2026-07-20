// SOORYA DAYARUWAN — The White Stage · shared scripts

// Theme (persisted)
(function () {
  const saved = localStorage.getItem('sd-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
  else if (window.matchMedia('(prefers-color-scheme: dark)').matches)
    document.documentElement.setAttribute('data-theme', 'dark');
})();

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('img[src*="img.youtube.com/vi/"]').forEach((image) => {
    image.addEventListener('error', () => {
      if (image.src.includes('/maxresdefault.jpg')) image.src = image.src.replace('/maxresdefault.jpg', '/hqdefault.jpg');
    }, { once: true });
  });
  // Theme toggle
  const toggle = document.querySelector('.theme-toggle');
  const setIcon = () => {
    if (toggle) toggle.textContent =
      document.documentElement.getAttribute('data-theme') === 'dark' ? '○' : '●';
  };
  setIcon();
  toggle && toggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('sd-theme', next);
    setIcon();
  });

  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  menuBtn && menuBtn.addEventListener('click', () =>
    document.querySelector('nav .links').classList.toggle('open'));

  // Scroll reveal
  const io = new IntersectionObserver(
    es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')),
    { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Active nav link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav .links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // Gallery / list filters
  document.querySelectorAll('.filter-tabs').forEach(tabs => {
    tabs.addEventListener('click', e => {
      const btn = e.target.closest('button'); if (!btn) return;
      tabs.querySelectorAll('button').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const f = btn.dataset.filter;
      const scope = document.querySelector(tabs.dataset.target);
      scope && scope.querySelectorAll('[data-cat]').forEach(item => {
        item.style.display = (f === 'all' || item.dataset.cat === f) ? '' : 'none';
      });
    });
  });

  // Booking form (demo)
  const form = document.querySelector('form.booking');
  form && form.addEventListener('submit', e => {
    e.preventDefault();
    form.innerHTML = '<p style="font-size:17px;">Thank you. Your enquiry has been received — the management team responds within 48 hours.</p>';
  });
});
