(() => {
  const photos = [...document.querySelectorAll('[data-photo]')];
  const viewer = document.querySelector('.photo-viewer');
  if (!photos.length || !viewer || typeof viewer.showModal !== 'function') return;
  const stage = viewer.querySelector('.photo-viewer__stage');
  const image = stage.querySelector('img');
  const count = viewer.querySelector('[data-photo-count]');
  // Deter casual saving; publicly displayed images cannot be copy-protected.
  document.querySelectorAll('.photo, .photo-viewer__stage img').forEach(element => {
    element.addEventListener('contextmenu', event => event.preventDefault());
    element.addEventListener('dragstart', event => event.preventDefault());
  });
  document.querySelectorAll('.photo img, .photo-viewer__stage img').forEach(element => {
    element.draggable = false;
  });
  let current = 0;
  let opener;

  const fullSrc = photo => photo.dataset.full || photo.querySelector('img').src;

  // The thumbnail shows at once, so the picture always matches its caption; the
  // full photo replaces it once decoded, and the neighbours are fetched ahead.
  function show(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    const thumb = photo.querySelector('img');
    image.src = thumb.currentSrc || thumb.src;
    image.alt = thumb.alt;
    count.textContent = `P-${String(current + 1).padStart(2, '0')} · ${photo.dataset.category} · ${current + 1} of ${photos.length}`;
    const full = new Image();
    full.src = fullSrc(photo);
    full.decode().then(() => {
      if (photos[current] === photo) image.src = full.src;
    }, () => {});
    [1, -1].forEach(step => {
      new Image().src = fullSrc(photos[(current + step + photos.length) % photos.length]);
    });
  }

  photos.forEach((photo, index) => {
    photo.addEventListener('click', event => {
      event.preventDefault();
      opener = photo;
      show(index);
      viewer.showModal();
    });
  });
  viewer.querySelector('[data-photo-close]').addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-photo-prev]').addEventListener('click', () => show(current - 1));
  viewer.querySelector('[data-photo-next]').addEventListener('click', () => show(current + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  // A click on the backdrop lands on the dialog itself; its content fills the box.
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });

  // Swipe between photos on touch screens.
  let startX = null;
  let startTime = 0;
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    startX = event.clientX;
    startTime = event.timeStamp;
  });
  stage.addEventListener('pointerup', event => {
    if (startX === null) return;
    const dx = event.clientX - startX;
    const speed = Math.abs(dx) / Math.max(1, event.timeStamp - startTime);
    startX = null;
    if (Math.abs(dx) > 50 || (Math.abs(dx) > 20 && speed > 0.11)) show(current + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener('pointercancel', () => { startX = null; });

  viewer.addEventListener('close', () => {
    opener?.focus({ preventScroll: true });
  });
})();
