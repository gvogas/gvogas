(() => {
  const root = document.documentElement;
  const paper = { light: '#f7f7f4', dark: '#121418' };

  // Theme: follows the system until the visitor picks one.
  const toggle = document.getElementById('theme');
  const current = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const label = () => toggle && toggle.setAttribute('aria-label', current() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  // A picked theme beats the system one, so the browser bar follows the pick too.
  const paint = () => {
    if (!root.dataset.theme) return;
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
      meta.removeAttribute('media');
      meta.content = paper[root.dataset.theme];
    });
  };
  label();
  paint();
  toggle?.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
    paint();
  });

  // Plotting: each drawing is drawn once, where the reader stops. A drawing passed
  // during a smooth scroll waits until it is actually seen.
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
    const waits = new Map();
    const io = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        clearTimeout(waits.get(target));
        if (!isIntersecting) return;
        waits.set(target, setTimeout(() => {
          target.classList.add('plotted');
          io.unobserve(target);
        }, 250));
      });
    }, { rootMargin: '0px 0px -15% 0px' });
    figures.forEach(svg => io.observe(svg));
  }

  // Current location, in the top bar and the drawing index. The cover has no
  // link of its own, so reaching it clears both.
  const cover = document.getElementById('cover');
  const mark = (links, id) => links.forEach(a => {
    if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  const spy = (links, rootMargin) => {
    const targets = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if (!('IntersectionObserver' in window) || !targets.length) return;
    const observer = new IntersectionObserver(entries => {
      // Entries come in observation order, so About wins when it sits beside Skills.
      const hit = entries.find(entry => entry.isIntersecting);
      if (hit) mark(links, hit.target.id);
    }, { rootMargin });
    [cover, ...targets].forEach(target => target && observer.observe(target));
  };
  spy([...document.querySelectorAll('.bar__nav a')], '-45% 0px -50% 0px');
  spy([...document.querySelectorAll('.index__rows a')], '-40% 0px -55% 0px');

  // Contact form: without this it posts to Formspree and lands on their thank-you
  // page. With it, it sends in place and says what happened. The browser checks the
  // fields first, so a submit here is already filled in.
  const form = document.querySelector('.contact__form');
  if (form && window.fetch) {
    const status = form.querySelector('.contact__status');
    const button = form.querySelector('button[type="submit"]');
    const buttonLabel = button.querySelector('.stamp__label');
    const say = (text, tone) => { status.textContent = text; status.dataset.tone = tone || ''; };
    const busy = on => { button.disabled = on; buttonLabel.textContent = on ? 'Sending' : 'Send message'; };
    const fallback = 'You can also message me on LinkedIn.';
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (button.disabled) return;
      form.querySelectorAll('[aria-invalid]').forEach(field => field.removeAttribute('aria-invalid'));
      busy(true);
      say('Sending your message.');
      try {
        const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (response.ok) {
          form.reset();
          say("Sent. Thanks, I'll reply by email.");
          return;
        }
        const data = await response.json().catch(() => ({}));
        const errors = Array.isArray(data.errors) ? data.errors : [];
        const lines = errors.map(error => {
          const field = error.field && form.elements[error.field];
          if (!field) return error.message;
          field.setAttribute('aria-invalid', 'true');
          const name = form.querySelector(`label[for="${field.id}"]`)?.textContent || 'This field';
          if (error.code === 'TYPE_EMAIL') return 'Check the email address';
          if (/^REQUIRED_FIELD/.test(error.code || '')) return name + ' is empty';
          return name + ' ' + error.message;
        }).filter(Boolean);
        say((lines.length ? lines.join('. ') + '.' : "That didn't send. Try again in a minute.") + ' ' + fallback, 'error');
        form.querySelector('[aria-invalid="true"]')?.focus();
      } catch (e) {
        say("That didn't send. Check your connection and try again. " + fallback, 'error');
      } finally {
        busy(false);
      }
    });
  }
})();
