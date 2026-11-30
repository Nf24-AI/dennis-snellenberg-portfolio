const profile = 'https://github.com/Nf24-AI';
const projects = [
  {
    slug: 'wordloop',
    name: 'WordLoop',
    category: 'Digital product · Language learning',
    summary: 'A vocabulary practice app for learning and revisiting words over time.',
    problem: 'Keeping track of new vocabulary is easier than deciding when to review it.',
    approach: 'WordLoop organizes vocabulary into decks and uses spaced repetition to schedule reviews. Reading and listening practice give learners another way to meet the words they study.',
    technologies: 'Next.js, Supabase, FSRS',
    link: 'https://github.com/Nf24-AI/wordloop',
    visual: `<div class="tile-mark wordloop-preview">
      <div class="wordloop-screen">
        <div class="screen-top"><strong>WordLoop</strong><span>English</span></div>
        <div class="wordloop-progress"><span></span></div>
        <div class="vocab-card"><small>Vocabulary review</small><strong>oversee</strong><span>Show meaning</span></div>
        <div class="study-controls"><span>Again</span><span>Hard</span><span>Good</span><span>Easy</span></div>
      </div>
    </div>`,
  },
  {
    slug: 'atlas',
    name: 'Atlas Virtual Company',
    category: 'Prototype · Spatial collaboration',
    summary: 'An interactive prototype of a virtual office you can explore in a browser.',
    problem: 'A conversation list alone gives collaborators little sense of a shared workplace.',
    approach: 'Atlas explores an office map with rooms, movement, and a sense of place. The prototype uses collision boundaries and touch zoom to make the space navigable.',
    technologies: 'Browser-based 2D interface',
    link: 'https://github.com/Nf24-AI/Atlas-company-',
    visual: `<div class="tile-mark atlas-preview">
      <div class="atlas-screen">
        <div class="screen-top"><strong>Atlas</strong><span>Virtual office</span></div>
        <div class="office-plan"><span>Meeting room</span><span>Project room</span><span>Lounge</span><span>Workstations</span><b></b></div>
      </div>
    </div>`,
  },
];

function projectList(heading = 'h3') {
  return '<div class="projects">' + projects.map(p => `
    <article class="project" data-reveal><a href="/work/${p.slug}" class="project-link">
      <div class="project-art ${p.slug}" aria-hidden="true">${p.visual}</div>
      <div class="project-caption"><div><${heading}>${p.name}</${heading}><p>${p.category}</p></div></div>
      <p class="project-description">${p.summary}</p>
    </a></article>`).join('') + '</div>';
}

function primaryLink(path, label) {
  return `<a class="action" href="${path}">${label}</a>`;
}

const pages = {
  '/': {
    title: 'Technology, product & delivery',
    description: 'Nawaf Alshehri’s portfolio of technology, digital products and project delivery.',
    body: `
      <section class="hero" aria-labelledby="hero-title">
        <picture class="hero-media">
          <source media="(max-width: 730px), (max-aspect-ratio: 1/1)" srcset="/portrait-mobile.webp" width="941" height="1672">
          <img src="/portrait-desktop.webp" alt="Portrait of Nawaf Alshehri in a Saudi shemagh and white thobe" width="1672" height="941" fetchpriority="high">
        </picture>
        <div class="hero-copy">
          <p class="hero-role">Technology · Product · Delivery</p>
          <h1 id="hero-title">Nawaf <span>Alshehri<span class="period">.</span></span></h1>
          <div class="hero-bottom"><p>Riyadh, Saudi Arabia</p>${primaryLink('#selected-work', 'Explore my work')}</div>
        </div>
        <div class="hero-marquee" aria-hidden="true">
          <div class="hero-name-track">
            <span>Nawaf Alshehri <i></i></span><span>Nawaf Alshehri <i></i></span><span>Nawaf Alshehri <i></i></span>
          </div>
        </div>
        <div class="hero-mobile-details">
          <div><p>Technology, Product &amp; Delivery</p><span>Riyadh, Saudi Arabia</span></div>
          <a class="hero-work-link" href="#selected-work" aria-label="Explore my work"><span aria-hidden="true">↓</span></a>
          <button class="hero-motion" type="button" aria-label="Pause name animation" hidden><span aria-hidden="true"></span></button>
        </div>
      </section>
      <section class="wrap intro" aria-labelledby="intro-heading" data-reveal>
        <h2 id="intro-heading">About me</h2><div><p>I work where business requirements, engineering decisions, and customer needs meet.</p>${primaryLink('/about', 'More about me')}</div>
      </section>
      <section class="wrap work-section" id="selected-work" aria-labelledby="selected"><div class="section-head" data-reveal><h2 id="selected">Selected work</h2><a href="/work">View all projects</a></div>${projectList()}</section>`,
  },
  '/about': {
    title: 'About',
    description: 'Nawaf Alshehri is based in Riyadh and works across technology, product delivery, business analysis and integrations.',
    body: `
      <section class="wrap inside"><p class="kicker">About / Nawaf Alshehri</p><h1>From requirements to delivery<span class="period">.</span></h1><p class="lede">I work where business requirements, engineering decisions, and customer needs meet.</p></section>
      <section class="wrap facts" aria-label="Professional background">
        <div><h2>How I work</h2><p>I translate business requirements into clear delivery decisions, coordinate API integrations, and validate that workflows behave as intended before launch.</p></div>
        <div><h2>Education</h2><p>Bachelor’s degree in Computer Science.</p></div>
        <div><h2>Focus areas</h2><ul><li>Technical project and product delivery</li><li>Business analysis and API integrations</li><li>Digital transformation and applied AI</li></ul></div>
      </section>`,
  },
  '/work': {
    title: 'Selected work',
    description: 'Explore WordLoop and Atlas Virtual Company, two digital projects by Nawaf Alshehri.',
    body: `<section class="wrap inside"><p class="kicker">Portfolio / Digital products</p><h1>Selected work<span class="period">.</span></h1><p class="lede">A vocabulary practice app and a prototype for exploring a virtual workplace.</p></section><section class="wrap work-section" aria-label="Projects">${projectList('h2')}</section>`,
  },
  '/contact': {
    title: 'Contact',
    description: 'Connect with Nawaf Alshehri in Riyadh about technology, product and project delivery.',
    body: `<section class="wrap inside contact"><p class="kicker">Contact / Riyadh</p><h1>Let’s talk<span class="period">.</span></h1><p class="lede">I’m interested in technical project delivery, product work, and collaborations that bring business and engineering teams together.</p>${primaryLink(profile, 'Find me on GitHub')}</section>`,
  },
};

for (const p of projects) {
  pages['/work/' + p.slug] = {
    title: p.name,
    description: p.summary,
    body: `<section class="wrap inside"><a class="kicker" href="/work">Selected work</a><h1>${p.name}<span class="period">.</span></h1><p class="lede">${p.summary}</p></section>
      <div class="wrap project-detail"><div class="project-art ${p.slug}" aria-hidden="true">${p.visual}</div></div>
      <section class="wrap facts" aria-label="Project overview">
        <div><h2>The problem</h2><p>${p.problem}</p></div>
        <div><h2>The approach</h2><p>${p.approach}</p></div>
        <div><h2>Technology</h2><p>${p.technologies}</p>${primaryLink(p.link, 'View source on GitHub')}</div>
      </section>`,
  };
}

export { pages };

export const missing = {
  title: 'Page not found',
  description: 'The page you requested could not be found.',
  body: `<section class="wrap inside contact"><p class="kicker">404 / Page not found</p><h1>Page not found<span class="period">.</span></h1>${primaryLink('/', 'Back to home')}</section>`,
};

export const welcomeInit = `(() => {
  const navigation = performance.getEntriesByType('navigation')[0];
  const fromThisSite = document.referrer.startsWith(location.origin + '/');
  if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches ||
      (fromThisSite && navigation?.type !== 'reload')) return;

  const root = document.documentElement;
  root.setAttribute('data-welcome', '');
  setTimeout(() => {
    if (!document.querySelector('.welcome-screen:not([hidden])')) {
      root.removeAttribute('data-welcome');
    }
  }, 1400);
})();`;

const welcome = `
  <section class="welcome-screen" aria-label="Welcome" hidden>
    <p class="welcome-signature" aria-hidden="true">Nawaf Alshehri</p>
    <p class="welcome-word" aria-hidden="true" lang="ar" dir="rtl">أهلًا</p>
  </section>`;

export function layout(page, path) {
  const nav = [['/work','Work'], ['/about','About'], ['/contact','Contact']].map(([href,label]) => {
    const active = path === href || path.startsWith(href + '/');
    return `<a href="${href}"${active ? ' aria-current="page"' : ''}>${label}</a>`;
  }).join('');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="${page.description}">
  <meta property="og:title" content="${page.title} | Nawaf Alshehri">
  <meta property="og:description" content="${page.description}">
  <meta property="og:type" content="website">
  <meta name="theme-color" content="#ffffff">
  <title>${page.title} | Nawaf Alshehri</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  ${path === '/' ? `<script>${welcomeInit}</script>` : ''}
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
</head>
<body${path === '/' ? ' class="portrait-home"' : ''}>
  ${path === '/' ? welcome : ''}
  <div class="route-curtain" aria-hidden="true"></div>
  <a href="#main" class="skip">Skip to content</a>
  <header class="masthead"><a class="brand" href="/" aria-label="NA. — Nawaf Alshehri home">NA<span>.</span></a><nav class="desktop-nav" aria-label="Main navigation">${nav}</nav>
    <details class="mobile-menu">
      <summary>Menu</summary>
      <nav aria-label="Main navigation">${nav}</nav>
    </details>
  </header>
  <main id="main" tabindex="-1">${page.body}</main>
  <footer class="footer"><div class="footer-cta"><p>Have something in mind?</p><a href="/contact">Let’s talk</a></div><div><p>Nawaf Alshehri · Riyadh</p><a href="${profile}">GitHub</a></div></footer>
</body>
</html>`;
}
