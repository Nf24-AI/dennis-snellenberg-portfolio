const canAnimatePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

for (const link of document.querySelectorAll('.action')) {
  link.addEventListener('pointermove', event => {
    if (!canAnimatePointer.matches || event.pointerType !== 'mouse') return;
    const bounds = link.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.11;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.18;
    link.style.transform = `translate(${x}px, ${y}px)`;
  });
  for (const event of ['pointerleave', 'blur']) {
    link.addEventListener(event, () => { link.style.transform = ''; });
  }
  canAnimatePointer.addEventListener('change', () => { link.style.transform = ''; });
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('scroll-ready');
  const reveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-visible');
      reveal.unobserve(target);
    }
  }, { threshold: 0.15 });
  for (const section of document.querySelectorAll('[data-reveal]')) reveal.observe(section);
}

const welcome = document.querySelector('.welcome-screen');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;

if (reduceMotion.matches) root.removeAttribute('data-welcome');

if (welcome && root.hasAttribute('data-welcome')) {
  const frames = [
    { text: 'Hello', lang: 'en', dir: 'ltr' },
    { text: 'Bonjour', lang: 'fr', dir: 'ltr' },
    { text: 'Hola', lang: 'es', dir: 'ltr' },
    { text: 'Ciao', lang: 'it', dir: 'ltr' },
    { text: 'مرحبًا', lang: 'ar', dir: 'rtl' },
    { text: 'حيّاك', lang: 'ar', dir: 'rtl' },
  ];
  const frameDuration = 340;
  const content = [...document.querySelectorAll('body > :is(.skip, header, main, footer)')];
  const skip = welcome.querySelector('.welcome-skip');
  const timers = [];
  let exitTimer;

  function finish() {
    if (welcome.hidden) return;
    timers.forEach(clearTimeout);
    clearTimeout(exitTimer);
    const restoreFocus = welcome.contains(document.activeElement);
    root.removeAttribute('data-welcome');
    welcome.hidden = true;
    for (const element of content) element.inert = false;
    document.removeEventListener('keydown', escapeIntro);
    window.removeEventListener('pagehide', finish);
    reduceMotion.removeEventListener('change', finish);
    if (restoreFocus) document.querySelector('main').focus({ preventScroll: true });
  }

  function escapeIntro(event) {
    if (event.key === 'Escape') finish();
  }

  welcome.hidden = false;
  for (const element of content) element.inert = true;
  skip.addEventListener('click', finish, { once: true });
  document.addEventListener('keydown', escapeIntro);
  window.addEventListener('pagehide', finish, { once: true });
  reduceMotion.addEventListener('change', finish, { once: true });

  for (const [index, frame] of frames.entries()) {
    timers.push(setTimeout(() => {
      const word = welcome.querySelector('.welcome-word');
      const next = word.cloneNode();
      next.textContent = frame.text;
      next.lang = frame.lang;
      next.dir = frame.dir;
      word.replaceWith(next);
    }, (index + 1) * frameDuration));
  }

  timers.push(setTimeout(() => {
    root.removeAttribute('data-welcome');
    welcome.classList.add('is-leaving');
    exitTimer = setTimeout(finish, 400);
  }, (frames.length + 1) * frameDuration));
}
