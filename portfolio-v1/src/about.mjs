import { introduction, identity, journey, capabilities, mindset, interests } from './about-copy.mjs';

export function aboutPage(t, local, profile) {
  const number = index => String(index + 1).padStart(2, '0');
  const heading = (id, label, title) => `<header class="about-heading" data-reveal>
    <p class="kicker">${t(...label)}</p>
    <h2 id="${id}">${t(...title)}</h2>
  </header>`;

  function rows(items, className) {
    return `<ol class="${className}" role="list">${items.map(([title, summary], index) => `
      <li${className === 'about-process' ? ' data-reveal' : ''}><span class="about-number" aria-hidden="true">${number(index)}</span><h3>${t(...title)}</h3><p>${t(...summary)}</p></li>
    `).join('')}</ol>`;
  }

  return `
    <section id="about-introduction" class="wrap about-section about-intro" aria-labelledby="about-title">
      <div class="about-intro-copy">
        <p class="kicker">${t('About me', 'عني')}</p>
        <p class="about-name">${t('Nawaf Alshahri', 'نواف الشهري')}</p>
        <h1 id="about-title">${t(...introduction.headline)}</h1>
        <p class="about-lede">${t(...introduction.summary)}</p>
      </div>
      <figure class="about-portrait">
        <img src="/about-portrait-720.webp" srcset="/about-portrait-360.webp 360w, /about-portrait-720.webp 706w"
          sizes="(min-width: 1440px) 480px, (min-width: 900px) 35vw, 90vw" width="706" height="1536"
          fetchpriority="high" decoding="async" alt="${t('Portrait of Nawaf Alshahri', 'صورة شخصية لنواف الشهري')}">
      </figure>
    </section>
    <section id="about-identity" class="wrap about-section about-identity" aria-labelledby="about-identity-title">
      ${heading('about-identity-title', ['My identity', 'هويتي'], ['Different disciplines. One connected perspective.', 'مجالات متعددة، برؤية مترابطة.'])}
      ${rows(identity, 'about-identity-grid')}
    </section>
    <section id="about-journey" class="wrap about-section about-journey" aria-labelledby="about-journey-title">
      ${heading('about-journey-title', ['My journey', 'رحلتي'], ['From knowledge to real-world experience.', 'رحلة من المعرفة إلى التطبيق.'])}
      <div class="about-degree">
        <p class="kicker">${t('Academic foundation', 'الأساس الأكاديمي')}</p>
        <h3>${t('Bachelor’s degree in Computer Science', 'بكالوريوس علوم الحاسب')}</h3>
        <p>${t('King Khalid University · 2024 · Graduated with honors · GPA 4.53/5', 'جامعة الملك خالد · 2024 · مرتبة الشرف · المعدل 4.53 من 5')}</p>
      </div>
      <ol class="about-timeline" role="list">${journey.map(({organization, type, title, role, period, summary, details, logo}, index) => `
        <li>
          <div class="about-station">
            <p class="about-station-meta${index === 0 ? ' about-current' : ''}">${t(...type)}${period ? ` · ${t(...period)}` : ''}</p>
            ${logo ? `<img src="${logo}" width="96" height="40" alt="" loading="lazy" decoding="async">` : ''}
            <h3>${t(...organization)}</h3>
          </div>
          <div class="about-station-content">
            <p class="about-station-title">${t(...title)}</p>
            <p>${t(...summary)}</p>
            <details>
              <summary><span>${t('More details', 'مزيد من التفاصيل')}</span><span class="about-sr-only"> · ${t(...organization)}</span></summary>
              <div class="about-station-details">
                ${role ? `<p><strong>${t(index === 0 ? 'CV role' : 'Role', index === 0 ? 'المسمى في السيرة' : 'الدور')}${t(' — ', ' — ')}</strong>${t(...role)}</p>` : ''}
                <ul>${details.map(item => `<li>${t(...item)}</li>`).join('')}</ul>
              </div>
            </details>
          </div>
        </li>`).join('')}</ol>
    </section>
    <section id="about-capabilities" class="wrap about-section" aria-labelledby="about-capabilities-title">
      ${heading('about-capabilities-title', ['What I do', 'ماذا أقدم؟'], ['Connecting ideas, technology, and execution.', 'أربط بين الأفكار والتقنية والتنفيذ.'])}
      ${rows(capabilities, 'about-capability-list')}
    </section>
    <section id="about-mindset" class="wrap about-section about-mindset" aria-labelledby="about-mindset-title">
      ${heading('about-mindset-title', ['My mindset', 'طريقة تفكيري'], ['Good solutions begin with understanding the problem.', 'الحلول الجيدة تبدأ بفهم المشكلة.'])}
      ${rows(mindset, 'about-process')}
    </section>
    <section id="about-interests" class="wrap about-section" aria-labelledby="about-interests-title">
      ${heading('about-interests-title', ['Beyond work', 'خارج إطار العمل'], ['Curiosity keeps me moving forward.', 'الفضول هو ما يدفعني إلى الاستمرار.'])}
      <div class="about-interests">
        <div class="about-interest-copy">
          ${interests.map(([title, summary]) => `<div><h3>${t(...title)}</h3><p>${t(...summary)}</p></div>`).join('')}
        </div>
        <div class="about-photo-grid">
          <figure class="about-interest-photo">
            <img src="/riyadh.webp" width="1200" height="1600" loading="lazy" decoding="async" alt="${t('Contemporary architecture in the King Abdullah Financial District in Riyadh', 'عمارة معاصرة في مركز الملك عبدالله المالي بالرياض')}">
            <figcaption>${t('King Abdullah Financial District, Riyadh', 'مركز الملك عبدالله المالي، الرياض')}</figcaption>
          </figure>
          <figure class="about-interest-photo about-pool">
            <img src="/about-swimming.webp" width="678" height="900" loading="lazy" decoding="async" alt="${t('An indoor swimming pool with lap lanes', 'مسبح داخلي بمسارات للسباحة')}">
            <figcaption><a href="https://commons.wikimedia.org/wiki/File:Joaquin_F._Enriquez_Memorial_Complex_Indoor_Pool.jpg">${t('Swimming · Photo by Nhrjmhll', 'السباحة · تصوير Nhrjmhll')}</a></figcaption>
          </figure>
        </div>
      </div>
      <ul class="about-side-projects" role="list">
        <li><a href="${local('/work/wordloop')}"><strong>WordLoop</strong><span>${t('A personal vocabulary and spaced-repetition project.', 'مشروع شخصي لتعلّم المفردات ومراجعتها بالتكرار المتباعد.')}</span></a></li>
        <li><a href="${local('/work/atlas')}"><strong>Atlas</strong><span>${t('An experimental prototype exploring virtual workspaces.', 'نموذج تجريبي لاستكشاف بيئات العمل الافتراضية.')}</span></a></li>
      </ul>
    </section>
    <section id="about-vision" class="about-section about-vision" aria-labelledby="about-vision-title">
      <div class="wrap">
        ${heading('about-vision-title', ['My vision', 'رؤيتي'], ['Building at the intersection of technology, business, and intelligence.', 'أبني عند تقاطع التقنية والأعمال والذكاء الاصطناعي.'])}
        <p>${t('I aspire to contribute to building meaningful products and technology-driven solutions that connect business understanding, technical capabilities, and artificial intelligence, while continuously learning, experimenting, and expanding my perspective.', 'أطمح إلى المساهمة في بناء منتجات وحلول تقنية ذات أثر حقيقي، تجمع بين فهم الأعمال والإمكانات التقنية والذكاء الاصطناعي، مع الاستمرار في التعلم والتجربة وتوسيع حدود معرفتي.')}</p>
        <p class="about-vision-line">${t('Technology. Innovation. Impact.', 'تقنية. ابتكار. أثر.')}</p>
      </div>
    </section>
    <section id="about-connect" class="wrap about-section about-connect" aria-labelledby="about-connect-title">
      <div>
        ${heading('about-connect-title', ['Get in touch', 'لنتواصل'], ['Let’s build something meaningful.', 'لنبنِ شيئًا ذا قيمة.'])}
        <p>${t('Open to professional opportunities, meaningful collaborations, and new ideas.', 'منفتح على الفرص المهنية والتعاون والمشاريع والأفكار الجديدة.')}</p>
        <div class="about-contact-links">
          <a class="about-text-link" href="mailto:nawaf2100aa@gmail.com">${t('Email', 'البريد الإلكتروني')}</a>
          <a class="about-text-link" href="https://www.linkedin.com/in/nawaf-alshehri-pm">LinkedIn</a>
          <a class="about-text-link" href="${profile}">GitHub</a>
          <a class="about-text-link" href="/nawaf-resume.pdf">${t('Resume (PDF)', 'السيرة الذاتية (PDF)')}</a>
        </div>
      </div>
      <a class="action about-round" href="${local('/contact')}">${t('Let’s connect', 'لنتواصل')}</a>
    </section>`;
}
