(() => {
  const root = document.documentElement;

  // Theme: follows the system until the visitor picks one.
  const toggle = document.getElementById('theme');
  const current = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const label = () => toggle && toggle.setAttribute('aria-label', current() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  label();
  toggle?.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
  });

  // Plotting: each drawing is drawn when its sheet comes into view.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]static\b/.test(location.search);
  const figures = [...document.querySelectorAll('.sheet__dwg svg')];
  if (!reduce && 'IntersectionObserver' in window) {
    figures.forEach(svg => {
      svg.querySelectorAll('.dw > *, .dim > path, .mk > path').forEach(el => {
        if (typeof el.getTotalLength === 'function') {
          el.style.setProperty('--len', Math.ceil(el.getTotalLength()) + 1);
        }
      });
      svg.classList.add('plot');
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('plotted');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -15% 0px' });
    figures.forEach(svg => io.observe(svg));
  }

  // Current section in the top bar.
  const links = [...document.querySelectorAll('.bar__nav a')];
  const targets = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + entry.target.id));
        links.forEach(a => a.hasAttribute('aria-current') && a.setAttribute('aria-current', 'true'));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(t => spy.observe(t));
  }

  // Drawing index: the sheet in view is struck red.
  const rows = [...document.querySelectorAll('.index__rows a')];
  const sheets = rows.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sheets.length) {
    const mark = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        rows.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sheets.forEach(s => mark.observe(s));
  }
})();
