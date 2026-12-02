import { aboutPage } from './about.mjs';
import { arabicProjects, experience, learning, jiraCourses, linkedinCredentials, contactLinks, githubProfile, sections, skills } from './copy.mjs';

const projects = [
  {
    slug: 'khatwa',
    name: 'Khatwa',
    category: 'Product concept · Guided learning',
    summary: 'A bilingual platform concept for applying project management and business analysis through guided tasks.',
    role: 'Defined the product requirements and documented user journeys and progress-tracking features.',
    approach: 'Structured tasks around actionable checklists, examples and clear completion criteria.',
  },
  {
    slug: 'waf',
    name: 'WAF',
    category: 'Product concept · Personal productivity',
    summary: 'A productivity app concept combining task prioritization, time blocking, focus sessions and meeting organization.',
    role: 'Defined the application features and documented task-management requirements and workflows.',
    approach: 'Specified priority-based scheduling, focus sessions, data backup and synchronization.',
  },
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

function contactActions(t) {
  return `<div class="contact-primary">
    ${contactLinks.primary.map(({href, label}) => primaryLink(href, t(...label))).join('')}
  </div>
  <div class="contact-secondary">
    ${contactLinks.secondary.map(({href, label}) => `<a href="${href}">${t(...label)}</a>`).join('')}
  </div>`;
}

function makePages(ar) {
const t = (en, arabic) => ar ? arabic : en;
const entries = projects.map(project => ar ? { ...project, ...arabicProjects[project.slug] } : project);

function projectVisual(project) {
  return project.visual || `<div class="tile-mark concept-title" dir="auto">${project.name}</div>`;
}

function projectList(heading = 'h3', visibleProjects = entries) {
  return '<div class="projects">' + visibleProjects.map(p => `
    <article class="project" data-reveal><a href="${localized('/work/' + p.slug, ar)}" class="project-link">
      <div class="project-art ${p.slug}" data-project-art="${p.slug}" aria-hidden="true">${projectVisual(p)}</div>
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
      <section class="wrap intro" id="intro" aria-labelledby="intro-heading" data-reveal>
        <h2 id="intro-heading">${t('I manage digital products and projects with a background in computer science and experience in IT and AI.', 'أدير المنتجات والمشاريع الرقمية بخلفية في علوم الحاسب وخبرة في تقنية المعلومات والذكاء الاصطناعي.')}</h2>
        <div class="intro-detail">
          <p>${t('I currently lead a health insurance product at AMN, connecting business needs with technical delivery.', 'أتولى حاليًا مسؤولية منتج التأمين الطبي في «أمّن»، وأربط بين احتياجات الأعمال والتنفيذ التقني.')}</p>
          <a class="action intro-action" href="${localized('/about', ar)}">
            <span>${t('About Nawaf', 'عن نواف')}</span>
          </a>
        </div>
      </section>
      <section class="wrap work-section" id="experience" aria-labelledby="experience-heading" data-reveal>
        <div class="section-head"><h2 id="experience-heading">${t('Professional experience', 'الخبرة المهنية')}</h2><a href="${localized('/experience', ar)}">${t('View experience', 'عرض الخبرة')}</a></div>
        <div class="profile-feature"><h3>${t('Health Insurance Product Owner · National Insurance Brokers (AMN)', 'مالك منتج التأمين الطبي · الشركة الوطنية لوساطة التأمين (أمّن)')}</h3><p>${t('Since July 2026 · Product requirements, insurer integrations and launch preparation.', 'منذ يوليو 2026 · متطلبات المنتجات، والربط مع شركات التأمين، والتحضير للإطلاق.')}</p></div>
      </section>
      <section class="wrap work-section" id="selected-work" aria-labelledby="selected"><div class="section-head" data-reveal><h2 id="selected">${t('Selected projects', 'مشاريع مختارة')}</h2><a href="${localized('/work', ar)}">${t('View all projects', 'عرض جميع المشاريع')}</a></div>${projectList('h3', entries.filter(project => ['khatwa', 'wordloop'].includes(project.slug)))}</section>
      <section class="wrap work-section" id="qualifications" aria-labelledby="qualifications-heading" data-reveal>
        <div class="section-head"><h2 id="qualifications-heading">${t('Qualifications & learning', 'المؤهلات والتعلّم')}</h2><a href="${localized('/education', ar)}">${t('View qualifications', 'عرض المؤهلات')}</a></div>
        <div class="profile-feature"><h3>${t('Bachelor’s degree in Computer Science', 'بكالوريوس في علوم الحاسب')}</h3><p>${t('King Khalid University · 2024 · Graduated with honors.', 'جامعة الملك خالد · 2024 · تخرجت بمرتبة الشرف.')}</p></div>
      </section>`,
  },
  '/about': {
    title: t('About Nawaf', 'عن نواف'),
    description: t('Meet Nawaf Alshahri and explore his journey through computer science, IT, AI, and the work of connecting business and technology.', 'تعرّف على نواف الشهري ورحلته في علوم الحاسب وتقنية المعلومات والذكاء الاصطناعي وإدارة المنتجات والمشاريع.'),
    body: aboutPage(t, path => localized(path, ar), contactActions(t)),
  },
  '/work': {
    title: t('Selected work', 'أعمال مختارة'),
    description: t('Explore the Khatwa and WAF product concepts, WordLoop, and the Atlas virtual office prototype.', 'تعرّف على تصوّري خطوة وWAF، وتطبيق WordLoop، ونموذج المكتب الافتراضي أطلس.'),
    body: `<section class="wrap inside"><p class="kicker">${t('Portfolio / Digital products', 'الأعمال / منتجات رقمية')}</p><h1>${t('Selected work', 'أعمال مختارة')}<span class="period">.</span></h1><p class="lede">${t('Product concepts and prototypes in learning, productivity and virtual collaboration.', 'تصوّرات منتجات ونماذج أولية في التعلّم والإنتاجية والتعاون الافتراضي.')}</p></section><section class="wrap work-section" aria-label="${t('Projects', 'المشاريع')}">${projectList('h2')}</section>`,
  },
  '/contact': {
    title: t('Contact', 'التواصل'),
    description: t('Connect with Nawaf Alshehri in Riyadh about technology, product and project delivery.', 'تواصل مع نواف الشهري في الرياض حول التقنية والمنتجات وتسليم المشاريع.'),
    body: `<section class="wrap inside contact"><p class="kicker">${t('Contact / Riyadh', 'التواصل / الرياض')}</p><h1>${t('Let’s talk', 'خلّنا نتواصل')}<span class="period">.</span></h1><p class="lede">${t('I’m interested in technical project delivery, product work, and collaborations that bring business and engineering teams together.', 'أهتم بتسليم المشاريع التقنية والعمل على المنتجات والتعاون الذي يجمع فرق الأعمال والهندسة.')}</p>
      ${contactActions(t)}
    </section>`,
  },
};

for (const p of entries) {
  pages['/work/' + p.slug] = {
    title: p.name,
    description: p.summary,
    body: `<section class="wrap inside"><a class="kicker" href="${localized('/work', ar)}">${t('Selected work', 'أعمال مختارة')}</a><h1>${p.name}<span class="period">.</span></h1><p class="lede">${p.summary}</p></section>
      <div class="wrap project-detail"><div class="project-art ${p.slug}" data-project-art="${p.slug}" aria-hidden="true">${projectVisual(p)}</div></div>
      <section class="wrap facts" aria-label="${t('Project overview', 'نظرة على المشروع')}">
        <div><h2>${p.role ? t('My role', 'دوري') : t('The problem', 'المشكلة')}</h2><p>${p.role || p.problem}</p></div>
        <div><h2>${t('The approach', 'النهج')}</h2><p>${p.approach}</p></div>
        ${p.link ? `<div><h2>${t('Technology', 'التقنيات')}</h2><p>${p.technologies}</p>${primaryLink(p.link, t('View source on GitHub', 'عرض الشيفرة على GitHub'))}</div>` : ''}
      </section>`,
  };
}

function profileItems(items) {
  return items.map(([en, arabic, infoEn, infoAr]) =>
    `<div class="profile-feature"><h3>${t(en, arabic)}</h3><p>${t(infoEn, infoAr)}</p></div>`).join('');
}

function profileHeading(title, description) {
  return `<section class="wrap inside"><h1>${title}<span class="period">.</span></h1><p class="lede">${description}</p></section>`;
}

const courseSection = `<section class="wrap profile-detail" id="courses" aria-labelledby="courses-heading">
  <div class="section-head"><h2 id="courses-heading">${t('Training & course certificates', 'التدريب وشهادات الدورات')}</h2></div>
  ${profileItems(learning)}
</section>`;

pages['/experience'] = {
  title: t('Professional experience', 'الخبرة المهنية'),
  description: t('Product ownership, applied AI and IT support.', 'إدارة المنتجات والذكاء الاصطناعي التطبيقي والدعم التقني.'),
  body: profileHeading(t('Professional experience', 'الخبرة المهنية'), t('Product ownership, applied AI and IT support.', 'إدارة المنتجات والذكاء الاصطناعي التطبيقي والدعم التقني.')) + `
    <section class="wrap profile-detail" aria-label="${t('Work history', 'الخبرة العملية')}">
      ${experience.map(({role, employer, period, details}) => `<article class="profile-feature">
        <p class="kicker">${t(...period)}</p>
        <h2>${t(...role)}</h2>
        <p>${t(...employer)}</p>
        <ul>${details.map(item => `<li>${t(...item)}</li>`).join('')}</ul>
      </article>`).join('')}
    </section>`,
};

pages['/education'] = {
  title: t('Qualifications', 'المؤهلات'),
  description: t('Education, professional registration and training.', 'التعليم والتسجيل المهني والتدريب.'),
  body: profileHeading(t('Qualifications', 'المؤهلات'), t('Education, professional registration and training.', 'التعليم والتسجيل المهني والتدريب.')) + `
    <section class="wrap facts" aria-label="${t('Education and professional registration', 'التعليم والتسجيل المهني')}">
      <div><h2>${t('BSc in Computer Science', 'بكالوريوس علوم الحاسب')}</h2><p>${t('King Khalid University · 2024 · Graduated with honors', 'جامعة الملك خالد · 2024 · مرتبة الشرف')}</p><p>${t('GPA: 4.53 out of 5.00', 'المعدل 4.53 من 5.00')}</p></div>
      <div><h2>${t('Saudi Council of Engineers', 'الهيئة السعودية للمهندسين')}</h2><p>${t('Professional registration as a Computer Science Specialist.', 'تسجيل مهني بصفة أخصائي علوم حاسب.')}</p></div>
    </section>` + courseSection,
};

const credentialCards = `<section class="wrap work-section credential-grid" aria-label="${t('Certificates and professional learning', 'الشهادات والتعلّم المهني')}">
  ${linkedinCredentials.map(({name, issuer, detail, image, verify}, index) => `<article class="credential-card" data-pointer-preview data-reveal>
    <div class="project-art credential-art" data-credential-tone="${index % 3}" aria-hidden="true">
      ${image ? `<img class="tile-mark credential-image" src="${image}" alt="" loading="lazy" decoding="async">` : `<div class="tile-mark credential-cover">
        <span>${t(...issuer)}</span>
        <strong>${t(...name)}</strong>
      </div>`}
    </div>
    <div class="credential-caption">
      <h2>${t(...name)}</h2>
      <p>${t(...issuer)}</p>
      <p>${t(...detail)}</p>
      ${verify ? `<a class="credential-verify" href="${verify}">${t('View credential', 'عرض الاعتماد')}<span class="credential-link-context"> · ${t(...name)}</span></a>` : ''}
    </div>
  </article>`).join('')}
</section>
<section class="wrap profile-detail">
  ${primaryLink(localized('/education', ar), t('Academic and professional qualifications', 'المؤهلات الأكاديمية والمهنية'))}
</section>`;

pages['/certificates'] = {
  title: t('Certificates', 'الشهادات'),
  description: t('Selected training, course certificates, and completed learning paths.', 'مختارات من شهادات التدريب والدورات ومسارات التعلّم.'),
  body: profileHeading(t('Certificates', 'الشهادات'), t('Training and completed learning paths in product delivery, technology and data.', 'تدريب ومسارات تعلّم في تسليم المنتجات والتقنية والبيانات.')) + credentialCards,
};

pages['/courses'] = {
  title: t('Courses', 'الدورات'),
  description: t('Training and course certificates across project delivery, data and technology.', 'التدريب وشهادات الدورات في إدارة المشاريع والبيانات والتقنية.'),
  body: profileHeading(t('Courses', 'الدورات'), t('Training in project delivery, data and technology.', 'تدريب في إدارة المشاريع والبيانات والتقنية.')) + `
    <section class="wrap profile-detail" aria-labelledby="jira-courses-heading">
      <div class="section-head"><h2 id="jira-courses-heading">${t('Atlassian Jira courses', 'دورات Jira من Atlassian')}</h2></div>
      ${profileItems(jiraCourses)}
    </section>` + courseSection,
};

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
  const about = basePath === '/about';
  const canonicalOrigin = process.env.PORTFOLIO_CANONICAL_ORIGIN || 'https://personal-portfolio-staging.nf24-wordloop.workers.dev';
  const aboutEn = new URL('/about', canonicalOrigin).href;
  const aboutAr = new URL('/ar/about', canonicalOrigin).href;
  const home = basePath === '/';
  const language = languageLink(pages[path] ? basePath : '/', ar);
  const navLink = ([href, english, arabic]) => {
    const active = basePath === href || (href !== '/' && basePath.startsWith(href + '/')) || (href === '/certificates' && basePath === '/education');
    return `<a href="${localized(href, ar)}"${active ? ' aria-current="page"' : ''}>${t(english, arabic)}</a>`;
  };
  const nav = sections.map(navLink).join('');
  const menuNav = navLink(['/', 'Home', 'الرئيسية']) + nav;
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
  <link rel="stylesheet" href="/site.css">${about ? `
  <link rel="stylesheet" href="/about.css">
  <link rel="canonical" href="${ar ? aboutAr : aboutEn}">
  <link rel="alternate" hreflang="en" href="${aboutEn}">
  <link rel="alternate" hreflang="ar" href="${aboutAr}">
  <meta property="og:url" content="${ar ? aboutAr : aboutEn}">
  <meta property="og:locale" content="${t('en_US', 'ar_SA')}">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Nawaf Alshahri',alternateName:'نواف الشهري',url:aboutEn,alumniOf:{'@type':'CollegeOrUniversity',name:'King Khalid University'},sameAs:[githubProfile]}).replaceAll('<', '\\u003c')}</script>` : ''}
  <script src="/site.js" defer></script>${about ? '<script src="/about.js" defer></script>' : ''}
</head>
<body${home ? ' class="portrait-home"' : ''}>
  ${home ? welcome : ''}
  <div class="route-curtain" aria-hidden="true"><span>${home ? t('Home','الرئيسية') : page.title}</span></div>
  <a href="#main" class="skip">${t('Skip to content','انتقل إلى المحتوى')}</a>
  <header class="masthead">
    <a class="brand" href="${localized('/',ar)}" aria-label="${home ? t('NA. — Nawaf Alshehri home','الرئيسية — نواف الشهري') : t('Home','الرئيسية')}">NA<span>.</span>${home ? '' : `<small class="brand-home-label">${t('Home', 'الرئيسية')}</small>`}</a>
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
      <nav aria-label="${t('Main navigation','التنقل الرئيسي')}">${menuNav}</nav>
      <div class="menu-footer"><p>${t('Riyadh, Saudi Arabia','الرياض، السعودية')}</p>${language}</div>
    </div>
  </dialog>
  <main id="main" tabindex="-1">${page.body}</main>
  <footer class="footer" data-reveal>${about ? '' : `<div class="footer-cta"><p>${t('Have something in mind?','عندك فكرة؟')}</p><a href="${localized('/contact',ar)}">${t('Let’s talk','خلّنا نتواصل')}</a></div>`}<div><p>${t('Nawaf Alshehri · Riyadh','نواف الشهري · الرياض')}</p><a href="${githubProfile}">GitHub</a>${about ? `<a class="footer-home" href="${localized('/',ar)}">${t('Back to home', 'العودة إلى الرئيسية')}</a>` : ''}</div></footer>
</body>
</html>`;
}
