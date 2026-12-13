(() => {
  const gallery = document.querySelector('[data-home-gallery]');
  if (!gallery) return;

  const image = gallery.querySelector('[data-gallery-main]');
  const stage = gallery.querySelector('.home-gallery__stage');
  const nextImage = image.cloneNode(false);
  nextImage.removeAttribute('data-gallery-main');
  nextImage.removeAttribute('src');
  nextImage.alt = '';
  nextImage.setAttribute('aria-hidden', 'true');
  nextImage.classList.remove('is-active');
  stage.insertBefore(nextImage, image.nextSibling);
  const caption = gallery.querySelector('[data-gallery-caption]');
  const counter = gallery.querySelector('[data-gallery-count]');
  const items = [
    { src: './gallery/optimized/hero-wide-01.jpg', alt: 'Planted concrete planter at a modern villa entry', caption: 'Villa entry' },
    { src: './gallery/optimized/hero-wide-02.jpg', alt: 'Planted concrete piece beside a luxury hotel porch seating area', caption: 'Hotel porch' },
    { src: './gallery/optimized/hero-wide-03.jpg', alt: 'Concrete planter placed beside a resort terrace column and reflecting pool', caption: 'Resort terrace' },
    { src: './gallery/optimized/hero-wide-04.jpg', alt: 'Planted concrete planter composed with seating in a premium living room', caption: 'Living room' },
    { src: './gallery/optimized/hero-wide-05.jpg', alt: 'Planted concrete planter integrated with a villa garden path', caption: 'Villa garden' },
    { src: './gallery/optimized/hero-wide-06.jpg', alt: 'Graduated group of planted concrete pots framing a villa courtyard entry', caption: 'Courtyard grouping' },
    { src: './gallery/optimized/hero-wide-07.jpg', alt: 'Coordinated concrete planters arranged beside a hotel porch', caption: 'Porch composition' },
    { src: './gallery/optimized/hero-wide-08.jpg', alt: 'Three planted concrete pots elevating a resort arrival court', caption: 'Resort arrival' },
  ];
  let current = 0;
  let activeImage = image;
  let inactiveImage = nextImage;
  let transitionRequest = 0;
  let rotationTimer = null;
  let paused = false;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const show = (index) => {
    current = (index + items.length) % items.length;
    const item = items[current];
    const target = inactiveImage;
    const request = ++transitionRequest;
    let activated = false;
    const activateImage = () => {
      if (activated || request !== transitionRequest) return;
      activated = true;
      requestAnimationFrame(() => {
        if (request !== transitionRequest) return;
        target.alt = item.alt;
        target.removeAttribute('aria-hidden');
        target.classList.add('is-active');
        activeImage.alt = '';
        activeImage.setAttribute('aria-hidden', 'true');
        activeImage.classList.remove('is-active');
        [activeImage, inactiveImage] = [target, activeImage];
        caption.textContent = item.caption;
        counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
      });
    };
    target.onload = activateImage;
    target.src = item.src;
  };

  const stopRotation = () => {
    window.clearInterval(rotationTimer);
    rotationTimer = null;
  };
  const startRotation = () => {
    stopRotation();
    if (paused || document.hidden || reduceMotion.matches || gallery.contains(document.activeElement)) return;
    rotationTimer = window.setInterval(() => show(current + 1), 6000);
  };

  gallery.querySelector('[data-gallery-prev]')?.addEventListener('click', () => show(current - 1));
  gallery.querySelector('[data-gallery-next]')?.addEventListener('click', () => show(current + 1));
  gallery.addEventListener('focusin', () => { paused = true; stopRotation(); });
  gallery.addEventListener('focusout', (event) => {
    if (!gallery.contains(event.relatedTarget)) {
      paused = false;
      startRotation();
    }
  });
  document.addEventListener('visibilitychange', startRotation);
  reduceMotion.addEventListener('change', startRotation);
  startRotation();
})();
