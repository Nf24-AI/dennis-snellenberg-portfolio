const canAnimatePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

for (const link of document.querySelectorAll('.action, .footer-cta > a')) {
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
  const firstFrameDuration = 900;
  const nextFrameDuration = 150;
  const finalFrameDuration = 350;
  const curtainDuration = 800;
  const content = [...document.querySelectorAll('body > :is(.skip, header, main, footer)')];
  const timers = [];
  let exitTimer;

  function finish() {
    if (welcome.hidden) return;
    timers.forEach(clearTimeout);
    clearTimeout(exitTimer);
    root.removeAttribute('data-welcome');
    welcome.hidden = true;
    for (const element of content) element.inert = false;
    window.removeEventListener('pagehide', finish);
    reduceMotion.removeEventListener('change', finish);
  }

  welcome.hidden = false;
  for (const element of content) element.inert = true;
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
    }, firstFrameDuration + index * nextFrameDuration));
  }

  timers.push(setTimeout(() => {
    root.removeAttribute('data-welcome');
    welcome.classList.add('is-leaving');
    exitTimer = setTimeout(finish, curtainDuration);
  }, firstFrameDuration + (frames.length - 1) * nextFrameDuration + finalFrameDuration));
}


const menu = document.querySelector('.site-menu');
const menuToggle = document.querySelector('.menu-toggle');
let menuCloseTimer;

function resetMenu() {
  clearTimeout(menuCloseTimer);
  menu.classList.remove('is-closing');
  menu.close();
}

function closeMenu() {
  if (!menu.open || menu.classList.contains('is-closing')) return;
  if (reduceMotion.matches) {
    resetMenu();
    return;
  }
  menu.classList.add('is-closing');
  menuCloseTimer = setTimeout(resetMenu, 360);
}

menuToggle.hidden = false;
if ('IntersectionObserver' in window) {
  const watchHeader = new IntersectionObserver(([header]) => {
    menuToggle.classList.toggle('is-floating', !header.isIntersecting);
  });
  watchHeader.observe(document.querySelector('.masthead'));
}
menuToggle.addEventListener('click', () => { menu.showModal(); });
menu.querySelector('.menu-close').addEventListener('click', closeMenu);
menu.addEventListener('cancel', event => {
  event.preventDefault();
  closeMenu();
});
menu.addEventListener('click', event => {
  if (event.target === menu) closeMenu();
});
window.addEventListener('pagehide', resetMenu);

const routeCurtain = document.querySelector('.route-curtain');
const navigation = performance.getEntriesByType('navigation')[0];
const isSiteNavigation = navigation?.type === 'back_forward' ||
  (navigation?.type === 'navigate' && document.referrer.startsWith(location.origin + '/'));

function showFallbackCurtain() {
  if (reduceMotion.matches) return;
  routeCurtain.classList.add('is-revealing');
}

function resetFallbackCurtain() {
  routeCurtain.classList.remove('is-revealing');
}

routeCurtain.addEventListener('animationend', resetFallbackCurtain);
reduceMotion.addEventListener('change', resetFallbackCurtain);
window.addEventListener('pagehide', resetFallbackCurtain);

if ('PageRevealEvent' in window && 'CSSViewTransitionRule' in window) {
  window.addEventListener('pagereveal', event => {
    if (reduceMotion.matches) return;
    const transition = event.viewTransition;
    if (!transition) {
      if (isSiteNavigation) showFallbackCurtain();
      return;
    }
    root.classList.add('route-has-label');
    const reset = () => root.classList.remove('route-has-label');
    transition.finished.then(reset, reset);
  });
} else {
  if (isSiteNavigation) showFallbackCurtain();
  window.addEventListener('pageshow', event => {
    if (event.persisted) showFallbackCurtain();
  });
}

const projectLinks = document.querySelectorAll('.project-link');
if (projectLinks.length) {
  const preview = document.createElement('div');
  preview.className = 'project-pointer-preview';
  preview.setAttribute('aria-hidden', 'true');
  preview.hidden = true;
  document.body.append(preview);

  let activeLink;

  function hidePreview() {
    preview.hidden = true;
    preview.classList.remove('is-leaving');
    activeLink = null;
  }

  function fadePreview() {
    if (preview.hidden || !canAnimatePointer.matches) return;
    preview.classList.add('is-leaving');
  }

  preview.addEventListener('animationend', event => {
    if (event.animationName === 'preview-out') hidePreview();
  });

  for (const link of projectLinks) {
    link.addEventListener('pointermove', event => {
      if (!canAnimatePointer.matches || event.pointerType !== 'mouse') return;
      if (activeLink !== link) {
        preview.replaceChildren(link.querySelector('.project-art').cloneNode(true));
        activeLink = link;
        preview.hidden = false;
      }
      preview.classList.remove('is-leaving');
      const gutter = 12;
      const x = Math.max(gutter, Math.min(event.clientX + 18, innerWidth - preview.offsetWidth - gutter));
      const y = Math.max(gutter, Math.min(event.clientY + 18, innerHeight - preview.offsetHeight - gutter));
      preview.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    link.addEventListener('pointerleave', fadePreview);
    link.addEventListener('click', hidePreview);
  }

  window.addEventListener('scroll', hidePreview, { passive: true });
  window.addEventListener('resize', hidePreview);
  window.addEventListener('pagehide', hidePreview);
  canAnimatePointer.addEventListener('change', hidePreview);
}

const hero = document.querySelector('.hero');
if (hero) {
  const canMoveName = matchMedia('(prefers-reduced-motion: no-preference)');
  const syncMotion = () => hero.classList.toggle('motion-ready', canMoveName.matches);
  canMoveName.addEventListener('change', syncMotion);
  syncMotion();
}
