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

  function interestVisual(key) {
    if (key === 'ai') {
      return `<figure class="interest-visual interest-ai">
        <figcaption>${t('Illustrative AI comparison', 'مقارنة توضيحية بالذكاء الاصطناعي')}</figcaption>
        <div class="interest-ai-examples">
          <div>
            <p class="interest-example-label">${t('General request', 'طلب عام')}</p>
            <p>${t('Help me prepare for a meeting.', 'ساعدني أستعد لاجتماع.')}</p>
            <p class="interest-example-answer">${t('Set an agenda, review the materials, and note your questions.', 'حدّد جدول الأعمال، وراجع المواد، وسجّل أسئلتك.')}</p>
          </div>
          <div>
            <p class="interest-example-label">${t('Request with context', 'طلب مع سياق')}</p>
            <p>${t('Draft a 15-minute agenda to rank three feature requests.', 'اقترح جدولًا من 15 دقيقة لترتيب ثلاثة طلبات تطوير.')}</p>
            <p class="interest-example-answer">${t('3 min to state the goal, 7 to compare impact and effort, 5 to rank requests and record the decision.', '3 دقائق لتحديد الهدف، و7 لمقارنة الأثر والجهد، و5 لترتيب الطلبات وتوثيق القرار.')}</p>
          </div>
        </div>
      </figure>`;
    }
    return `<figure class="interest-visual interest-web">
      <div class="interest-screens">
        <img class="interest-wide-screen" src="/about-site-${t('en', 'ar')}-wide.webp" width="1000" height="628" loading="lazy" decoding="async" alt="${t('The portfolio About page on a laptop', 'صفحة عني في البورتفوليو على اللابتوب')}">
        <img class="interest-phone-screen" src="/about-site-${t('en', 'ar')}-phone.webp" width="390" height="780" loading="lazy" decoding="async" alt="${t('The same page with a single-column phone layout', 'الصفحة نفسها بتخطيط عمود واحد على الجوال')}">
      </div>
      <figcaption>${t('From the portfolio · Laptop and phone', 'من البورتفوليو · اللابتوب والجوال')}</figcaption>
    </figure>`;
  }

  return `
    <section id="about-introduction" class="wrap about-section about-intro" aria-labelledby="about-title">
      <div class="about-intro-copy">
        <p class="kicker">${t('About me', 'عني')}</p>
        <p class="about-name">${t('Nawaf Alshahri', 'نواف الشهري')}</p>
        <h1 id="about-title">${t(...introduction.headline)}</h1>
        <p class="about-lede">${t(...introduction.summary)}</p>
      </div>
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
      ${heading('about-interests-title', ['What I explore', 'اهتماماتي التقنية'], ['How can technology be easier and more useful?', 'كيف تصير التقنية أسهل وأكثر فائدة للناس؟'])}
      <div class="about-interests">
        <div class="interest-stories">
          ${interests.map(({key,title,question,summary}) => `<article class="interest-story" data-interest="${key}">
            <div class="interest-copy"><h3>${t(...title)}</h3><p class="interest-question">${t(...question)}</p><p>${t(...summary)}</p></div>
            <div class="interest-inline">${interestVisual(key)}</div>
          </article>`).join('')}
        </div>
        <div class="interest-stage" aria-hidden="true">
          ${interests.map(({key}, index) => `<div class="interest-slide" data-interest-slide="${key}"${index === 0 ? ' data-active' : ''}>${interestVisual(key)}</div>`).join('')}
        </div>
      </div>
    </section>
    <section id="about-vision" class="about-section about-vision" aria-labelledby="about-vision-title">
      <div class="wrap">
        ${heading('about-vision-title', ['My vision', 'رؤيتي'], ['Start with the user’s needs.', 'البداية من احتياج المستخدم.'])}
        <p>${t('I want to contribute to digital products shaped by users’ needs, business context, and technical execution. I’m interested in AI where it can solve a real problem or improve the user experience.', 'أطمح إلى المساهمة في تطوير منتجات رقمية تبدأ من فهم احتياج المستخدم، وتجمع بين فهم الأعمال والتنفيذ التقني. وأهتم بتوظيف الذكاء الاصطناعي حيث يساعد في حل مشكلة فعلية أو تحسين تجربة المستخدم.')}</p>
      </div>
    </section>
    <section id="about-connect" class="wrap about-section about-connect" aria-labelledby="about-connect-title">
      <div>
        ${heading('about-connect-title', ['Get in touch', 'لنتواصل'], ['Let’s talk about what’s next.', 'خلّنا نتواصل.'])}
        <p>${t('Open to professional opportunities and collaboration in product and project management, web development, and exploring AI applications.', 'منفتح على الفرص المهنية والتعاون في إدارة المنتجات والمشاريع الرقمية، وتطوير المواقع، واستكشاف تطبيقات الذكاء الاصطناعي.')}</p>
        <div class="about-contact-links">
          <a class="about-text-link" href="mailto:nawaf2100aa@gmail.com">${t('Email', 'البريد الإلكتروني')}</a>
          <a class="about-text-link" href="https://www.linkedin.com/in/nawaf-alshehri-pm">LinkedIn</a>
          <a class="about-text-link" href="${profile}">GitHub</a>
          <a class="about-text-link" href="/nawaf-resume.pdf">${t('Resume (PDF)', 'السيرة الذاتية (PDF)')}</a>
        </div>
      </div>
      <a class="action about-round" href="${local('/contact')}">${t('Contact me', 'تواصل معي')}</a>
    </section>`;
}
