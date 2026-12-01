import { arabicProjects, profilePages, sections } from './copy.mjs';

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

const localized = (path, ar) => ar ? '/ar' + (path === '/' ? '' : path) : path;

function primaryLink(path, label) {
  return `<a class="action" href="${path}">${label}</a>`;
}

function makePages(ar) {
const t = (en, arabic) => ar ? arabic : en;
const entries = projects.map(project => ar ? { ...project, ...arabicProjects[project.slug] } : project);

function projectList(heading = 'h3') {
  return '<div class="projects">' + entries.map(p => `
    <article class="project" data-reveal><a href="${localized('/work/' + p.slug, ar)}" class="project-link">
      <div class="project-art ${p.slug}" data-project-art="${p.slug}" aria-hidden="true">${p.visual}</div>
      <div class="project-caption"><div><${heading}>${p.name}</${heading}><p>${p.category}</p></div></div>
      <p class="project-description">${p.summary}</p>
    </a></article>`).join('') + '</div>';
}

const pages = {
  '/': {
    title: t('Technology, product & delivery', 'التقنية والمنتجات وتسليم المشاريع'),
    description: t('Nawaf Alshehri’s portfolio of technology, digital products and project delivery.', 'ملف نواف الشهري المهني في التقنية والمنتجات الرقمية وتسليم المشاريع.'),
    body: `
      <section class="hero" aria-labelledby="hero-title">
        <picture class="hero-media">
          <source media="(min-width: 1024px) and (min-aspect-ratio: 6/5)" srcset="/portrait-cutout.webp">
          <img src="/portrait-mobile.webp" alt="${t('Portrait of Nawaf Alshehri in Saudi attire', 'صورة نواف الشهري بالثوب والشماغ السعودي')}" width="941" height="1672" fetchpriority="high">
        </picture>
        <div class="hero-copy">
          <h1 id="hero-title">${t('Nawaf Alshehri', 'نواف الشهري')}<span class="period">.</span></h1>
        </div>
        <div class="hero-marquee" aria-hidden="true">
          <div class="hero-name-track">
            ${Array.from({length: 3}, () => `<span>${t('Nawaf Alshehri','نواف الشهري')} <i></i></span>`).join('')}
          </div>
        </div>
        <div class="hero-details">
          <p class="hero-location">${t('Riyadh, Saudi Arabia', 'الرياض، السعودية')}</p>
          ${languageLink('/', ar, false)}
        </div>
      </section>
      <section class="wrap intro" aria-labelledby="intro-heading" data-reveal>
        <h2 id="intro-heading">${t('About me', 'نبذة عني')}</h2><div>
          <h3>${t('Technical project management and digital products', 'إدارة المشاريع التقنية والمنتجات الرقمية')}</h3>
          <p>${t('I connect business needs with technical teams, from requirements and API integration to acceptance testing and delivery.', 'أربط احتياجات الأعمال بالفرق التقنية، من تحليل المتطلبات وتكامل واجهات API إلى اختبارات القبول والتسليم.')}</p>
          ${primaryLink(localized('/about', ar), t('More about me', 'المزيد عني'))}
        </div>
      </section>
      <section class="wrap work-section" id="experience" aria-labelledby="experience-heading" data-reveal>
        <div class="section-head"><h2 id="experience-heading">${t('Professional experience', 'الخبرة المهنية')}</h2><a href="${localized('/experience', ar)}">${t('View experience', 'عرض الخبرة')}</a></div>
        <div class="profile-feature"><h3>${t('AMN · National Insurance Brokerage', 'أمّن · الشركة الوطنية لوساطة التأمين')}</h3><p>${t('Digital insurance product delivery, API integrations and user acceptance testing.', 'تسليم منتجات التأمين الرقمية، وتكامل واجهات API، واختبارات قبول المستخدم.')}</p></div>
      </section>
      <section class="wrap work-section" id="selected-work" aria-labelledby="selected"><div class="section-head" data-reveal><h2 id="selected">${t('Selected projects', 'مشاريع مختارة')}</h2><a href="${localized('/work', ar)}">${t('View all projects', 'عرض جميع المشاريع')}</a></div>${projectList()}</section>
      <section class="wrap work-section" id="qualifications" aria-labelledby="qualifications-heading" data-reveal>
        <div class="section-head"><h2 id="qualifications-heading">${t('Qualifications & learning', 'المؤهلات والتعلّم')}</h2><a href="${localized('/education', ar)}">${t('View qualifications', 'عرض المؤهلات')}</a></div>
        <div class="profile-feature"><h3>${t('Bachelor’s degree in Computer Science', 'بكالوريوس في علوم الحاسب')}</h3><p>${t('Professional learning in Jira, business analysis and web development.', 'تعلّم مهني في جيرا وتحليل الأعمال وتطوير الويب.')}</p></div>
      </section>`,
  },
  '/about': {
    title: t('About', 'نبذة عني'),
    description: t('Nawaf Alshehri is based in Riyadh and works across technology, product delivery, business analysis and integrations.', 'نواف الشهري، أعمل في الرياض على التقنية وتسليم المنتجات وتحليل الأعمال والتكاملات.'),
    body: `
      <section class="wrap inside"><p class="kicker">${t('About / Nawaf Alshehri', 'نبذة / نواف الشهري')}</p><h1>${t('From requirements to delivery', 'من المتطلبات إلى التسليم')}<span class="period">.</span></h1><p class="lede">${t('I work where business requirements, engineering decisions, and customer needs meet.', 'أعمل عند نقطة التقاء متطلبات الأعمال والقرارات التقنية واحتياجات العملاء.')}</p></section>
      <section class="wrap facts" aria-label="${t('Professional background', 'الخلفية المهنية')}">
        <div><h2>${t('How I work', 'كيف أعمل')}</h2><p>${t('I translate business requirements into clear delivery decisions, coordinate API integrations, and validate that workflows behave as intended before launch.', 'أحوّل متطلبات الأعمال إلى قرارات تنفيذ واضحة، وأنسّق ربط واجهات API، وأختبر سير العمل قبل الإطلاق.')}</p></div>
        <div><h2>${t('Education', 'التعليم')}</h2><p>${t('Bachelor’s degree in Computer Science.', 'بكالوريوس في علوم الحاسب.')}</p></div>
        <div><h2>${t('Focus areas', 'مجالات التركيز')}</h2><ul><li>${t('Technical project and product delivery', 'تسليم المشاريع والمنتجات التقنية')}</li><li>${t('Business analysis and API integrations', 'تحليل الأعمال وتكامل واجهات API')}</li><li>${t('Digital transformation and applied AI', 'التحول الرقمي وتطبيقات الذكاء الاصطناعي')}</li></ul></div>
      </section>`,
  },
  '/work': {
    title: t('Selected work', 'أعمال مختارة'),
    description: t('Explore WordLoop and Atlas Virtual Company, two digital projects by Nawaf Alshehri.', 'تعرّف على مشروعَي WordLoop وأطلس من نواف الشهري.'),
    body: `<section class="wrap inside"><p class="kicker">${t('Portfolio / Digital products', 'الأعمال / منتجات رقمية')}</p><h1>${t('Selected work', 'أعمال مختارة')}<span class="period">.</span></h1><p class="lede">${t('A vocabulary practice app and a prototype for exploring a virtual workplace.', 'تطبيق لممارسة المفردات ونموذج أولي لاستكشاف مكان عمل افتراضي.')}</p></section><section class="wrap work-section" aria-label="${t('Projects', 'المشاريع')}">${projectList('h2')}</section>`,
  },
  '/contact': {
    title: t('Contact', 'التواصل'),
    description: t('Connect with Nawaf Alshehri in Riyadh about technology, product and project delivery.', 'تواصل مع نواف الشهري في الرياض حول التقنية والمنتجات وتسليم المشاريع.'),
    body: `<section class="wrap inside contact"><p class="kicker">${t('Contact / Riyadh', 'التواصل / الرياض')}</p><h1>${t('Let’s talk', 'خلّنا نتواصل')}<span class="period">.</span></h1><p class="lede">${t('I’m interested in technical project delivery, product work, and collaborations that bring business and engineering teams together.', 'أهتم بتسليم المشاريع التقنية والعمل على المنتجات والتعاون الذي يجمع فرق الأعمال والهندسة.')}</p>${primaryLink(profile, t('Find me on GitHub', 'حسابي على GitHub'))}</section>`,
  },
};

for (const p of entries) {
  pages['/work/' + p.slug] = {
    title: p.name,
    description: p.summary,
    body: `<section class="wrap inside"><a class="kicker" href="${localized('/work', ar)}">${t('Selected work', 'أعمال مختارة')}</a><h1>${p.name}<span class="period">.</span></h1><p class="lede">${p.summary}</p></section>
      <div class="wrap project-detail"><div class="project-art ${p.slug}" data-project-art="${p.slug}" aria-hidden="true">${p.visual}</div></div>
      <section class="wrap facts" aria-label="${t('Project overview', 'نظرة على المشروع')}">
        <div><h2>${t('The problem', 'المشكلة')}</h2><p>${p.problem}</p></div>
        <div><h2>${t('The approach', 'النهج')}</h2><p>${p.approach}</p></div>
        <div><h2>${t('Technology', 'التقنيات')}</h2><p>${p.technologies}</p>${primaryLink(p.link, t('View source on GitHub', 'عرض الشيفرة على GitHub'))}</div>
      </section>`,
  };
}

for (const [path, profilePage] of Object.entries(profilePages)) {
  const title = t(...profilePage.title);
  const description = t(...profilePage.description);
  const detail = path === '/experience' ? `
    <section class="wrap profile-detail" aria-labelledby="tools-heading">
      <div class="section-head"><h2 id="tools-heading">${t('Tools I use at work', 'أدوات أستخدمها في العمل')}</h2></div>
      <div class="profile-feature"><h3>Jira</h3><p>${t('I use Jira to organize requests, assign work to the right team and follow up on acceptance-testing findings until retest.', 'أستخدم جيرا لتنظيم الطلبات وإسناد المهام للفريق المعني ومتابعة ملاحظات اختبار القبول حتى إعادة الاختبار.')}</p></div>
      <div class="profile-feature"><h3>${t('Acceptance-testing workflow', 'سير عمل اختبار القبول')}</h3><p>${t('Example: log the finding → assign it to the responsible team → retest the fix → confirm closure.', 'مثال: تسجيل الملاحظة، ثم إسنادها للفريق المسؤول، ثم إعادة اختبار التصحيح وتأكيد الإغلاق.')}</p></div>
    </section>` : path === '/education' ? `
    <section class="wrap profile-detail" aria-labelledby="certificates-heading">
      <div class="section-head"><h2 id="certificates-heading">${t('Certificates of completion', 'شهادات الإتمام')}</h2></div>
      <div class="profile-feature"><h3>Get the most out of Jira</h3><p>${t('Atlassian · Completed', 'Atlassian · مكتملة')}</p></div>
    </section>
    <section class="wrap profile-detail" id="courses" aria-labelledby="courses-heading">
      <div class="section-head"><h2 id="courses-heading">${t('Courses', 'الدورات')}</h2></div>
      ${profilePages['/courses'].items.filter(([name]) => name !== 'Get the most out of Jira').map(([en, ar, detailEn, detailAr]) =>
        `<div class="profile-feature"><h3>${t(en, ar)}</h3><p>${t(detailEn, detailAr)}</p></div>`).join('')}
    </section>` : '';
  pages[path] = { title, description, body: `
    <section class="wrap inside"><h1>${title}<span class="period">.</span></h1><p class="lede">${description}</p></section>
    <section class="wrap facts">${profilePage.items.map(([titleEn, titleAr, detailEn, detailAr]) =>
      `<div data-reveal><h2>${t(titleEn,titleAr)}</h2><p>${t(detailEn,detailAr)}</p></div>`).join('')}</section>${detail}` };
}
return pages;
}

export const pages = {
  ...makePages(false),
  ...Object.fromEntries(Object.entries(makePages(true)).map(([path, page]) => [localized(path, true), page])),
};

export const missingArabic = {
  title: 'الصفحة غير موجودة',
  description: 'لم نتمكن من العثور على الصفحة المطلوبة.',
  body: `<section class="wrap inside contact"><p class="kicker">404</p><h1>الصفحة غير موجودة</h1>${primaryLink('/ar', 'العودة إلى الرئيسية')}</section>`,
};

export const missing = {
  title: 'Page not found',
  description: 'The page you requested could not be found.',
  body: `<section class="wrap inside contact"><p class="kicker">404 / Page not found</p><h1>Page not found<span class="period">.</span></h1>${primaryLink('/', 'Back to home')}</section>`,
};

export const welcomeInit = `(() => {
  const navigation = performance.getEntriesByType('navigation')[0];
  const fromThisSite = document.referrer.startsWith(location.origin + '/');
  if (location.hash || navigation?.type === 'back_forward' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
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

function languageLink(path, ar, showLabel = true) {
  return `<a class="language-link" href="${localized(path, !ar)}" hreflang="${ar ? 'en' : 'ar'}"
    aria-label="${ar ? 'عرض الموقع باللغة الإنجليزية' : 'View site in Arabic'}">
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4">
      <circle cx="12" cy="12" r="9"/>
      <ellipse class="globe-meridian" cx="12" cy="12" rx="4" ry="9" vector-effect="non-scaling-stroke"/>
      <path d="M3 12h18M5 7.5h14M5 16.5h14"/>
    </svg>${showLabel ? `<span lang="${ar ? 'en' : 'ar'}">${ar ? 'EN' : 'عربي'}</span>` : ''}</a>`;
}

export function layout(page, path) {
  const ar = path === '/ar' || path.startsWith('/ar/');
  const t = (en, arabic) => ar ? arabic : en;
  const basePath = (ar ? path.slice(3) : path) || '/';
  const home = basePath === '/';
  const language = languageLink(pages[path] ? basePath : '/', ar);
  const nav = sections.map(([href, english, arabic]) => {
    const active = basePath === href || (href !== '/' && basePath.startsWith(href + '/'));
    return `<a href="${localized(href, ar)}"${active ? ' aria-current="page"' : ''}>${t(english, arabic)}</a>`;
  }).join('');
  return `<!doctype html>
<html lang="${t('en','ar')}" dir="${t('ltr','rtl')}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="${page.description}">
  <meta property="og:title" content="${page.title} | ${t('Nawaf Alshehri','نواف الشهري')}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:type" content="website">
  <meta name="theme-color" content="${home ? '#1c1d20' : '#ffffff'}">
  <title>${page.title} | ${t('Nawaf Alshehri','نواف الشهري')}</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  ${home ? `<script>${welcomeInit}</script>` : ''}
  ${ar ? '<link rel="preload" href="/fonts/plex-arabic-500.woff2" as="font" type="font/woff2" crossorigin>' : ''}
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
</head>
<body${home ? ' class="portrait-home"' : ''}>
  ${home ? welcome : ''}
  <div class="route-curtain" aria-hidden="true"><span>${home ? t('Home','الرئيسية') : page.title}</span></div>
  <a href="#main" class="skip">${t('Skip to content','انتقل إلى المحتوى')}</a>
  <header class="masthead">
    <a class="brand" href="${localized('/',ar)}" aria-label="${t('NA. — Nawaf Alshehri home','الرئيسية — نواف الشهري')}">NA<span>.</span></a>
    <div class="masthead-actions">
      <nav class="masthead-links" aria-label="${t('Main navigation','التنقل الرئيسي')}">${nav}</nav>${home ? '' : language}
      <button class="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="site-menu" hidden><span class="menu-toggle-label">${t('Menu','القائمة')}</span><span class="menu-toggle-icon" aria-hidden="true"></span></button>
    </div>
    <noscript><nav aria-label="${t('Main navigation','التنقل الرئيسي')}">${nav}</nav></noscript>
  </header>
  <dialog class="site-menu" id="site-menu" aria-labelledby="menu-heading">
    <div class="menu-panel">
      <div class="menu-heading"><h2 id="menu-heading">${t('Portfolio','الملف المهني')}</h2>
        <button class="menu-close" type="button" aria-label="${t('Close menu','إغلاق القائمة')}" autofocus><span aria-hidden="true">×</span></button></div>
      <nav aria-label="${t('Main navigation','التنقل الرئيسي')}">${nav}</nav>
      <div class="menu-footer"><p>${t('Riyadh, Saudi Arabia','الرياض، السعودية')}</p>${language}</div>
    </div>
  </dialog>
  <main id="main" tabindex="-1">${page.body}</main>
  <footer class="footer" data-reveal><div class="footer-cta"><p>${t('Have something in mind?','عندك فكرة؟')}</p><a href="${localized('/contact',ar)}">${t('Let’s talk','خلّنا نتواصل')}</a></div><div><p>${t('Nawaf Alshehri · Riyadh','نواف الشهري · الرياض')}</p><a href="${profile}">GitHub</a></div></footer>
</body>
</html>`;
}
