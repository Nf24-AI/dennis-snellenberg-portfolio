export const sections = [
  ['/about', 'About', 'عني'],
  ['/work', 'Work', 'الأعمال'],
  ['/experience', 'Experience', 'الخبرات'],
  ['/certificates', 'Certificates', 'الشهادات'],
  ['/courses', 'Courses', 'الدورات'],
  ['/contact', 'Contact', 'التواصل'],
];

export const arabicProjects = {
  khatwa: {
    name: 'خطوة',
    category: 'تصوّر منتج · منصة تعلّم موجّه',
    summary: 'تصوّر لمنصة ثنائية اللغة تساعد المتعلّمين على تطبيق مهام إدارة المشاريع وتحليل الأعمال.',
    role: 'حدّدت متطلبات المنتج، ووثّقت رحلات المستخدم وخصائص متابعة التقدّم.',
    approach: 'قسّمت المهام إلى خطوات قابلة للتنفيذ مع قوائم تحقق وأمثلة ومعايير واضحة للإتمام.',
  },
  waf: {
    category: 'تصوّر منتج · تطبيق إنتاجية شخصية',
    summary: 'تصوّر لتطبيق يجمع ترتيب الأولويات وتخصيص الوقت وجلسات التركيز وتنظيم الاجتماعات.',
    role: 'حدّدت وظائف المنتج، ووثّقت تدفقات الاستخدام ومتطلبات إدارة المهام.',
    approach: 'شملت المتطلبات جدولة المهام وفق الأولوية، وتنظيم جلسات التركيز، والنسخ الاحتياطي ومزامنة البيانات.',
  },
  wordloop: {
    category: 'منتج رقمي · تعلّم اللغات',
    summary: 'تطبيق لممارسة المفردات ومراجعتها بمرور الوقت.',
    problem: 'تسجيل مفردات جديدة أسهل من معرفة الوقت الأنسب لمراجعتها.',
    approach: 'ينظّم WordLoop المفردات في مجموعات ويجدول مراجعتها بالتكرار المتباعد. تساعد تمارين القراءة والاستماع على مراجعة المفردات في سياقها.',
  },
  atlas: {
    name: 'أطلس للشركات الافتراضية',
    category: 'نموذج أولي · تعاون في بيئة افتراضية',
    summary: 'نموذج تفاعلي لمكتب افتراضي يمكن استكشافه في المتصفح.',
    problem: 'قائمة المحادثات وحدها تعطي الفريق إحساسًا محدودًا بمكان عمل مشترك.',
    approach: 'يستكشف أطلس فكرة مكتب افتراضي بخريطة وغرف يمكن التنقل بينها. يتضمن النموذج حدودًا للحركة وتكبيرًا باللمس.',
    technologies: 'واجهة ثنائية الأبعاد تعمل في المتصفح',
  },
};

export const experience = [
  {
    role: ['Health Insurance Product Owner', 'مالك منتج التأمين الطبي'],
    employer: ['National Insurance Brokers (AMN)', 'الشركة الوطنية لوساطة التأمين (أمّن)'],
    period: ['July 2026 – Present', 'يوليو 2026 – الآن'],
    current: true,
    overview: ['I own the business and technical sides of the product. I define requirements, coordinate integrations and testing with technical teams and insurers, and manage related projects through launch preparation.', 'أتولى مسؤولية المنتج من جانبَي الأعمال والتقنية. أحدّد متطلباته، وأنسّق الربط والاختبارات مع الفرق التقنية وشركات التأمين، وأتابع تنفيذ المشاريع المرتبطة به حتى الجاهزية للإطلاق.'],
    details: [
      ['Translate business needs into product requirements, customer journeys and implementation plans for digital insurance.', 'أحوّل احتياجات الأعمال إلى متطلبات للمنتج، ورحلات للعميل، وخطط تنفيذ لمبادرات التأمين الرقمي.'],
      ['Coordinate insurer integrations with business and technical teams through testing and launch preparation.', 'أنسّق أعمال الربط مع شركات التأمين ومع فرق الأعمال والتقنية خلال الاختبار والتحضير للإطلاق.'],
      ['Track milestones, dependencies and blockers and report progress and decisions needed to management.', 'أتابع مراحل المشاريع والاعتماديات والعوائق، وأرفع للإدارة تقدم العمل والقرارات المطلوبة.'],
      ['Develop business cases and evaluate partnership costs, commission margins and commercial viability.', 'أعدّ دراسات الجدوى وأقيّم تكاليف الشراكات وهوامش العمولات وجدواها التجارية.'],
    ],
  },
  {
    role: ['AI Engineer', 'مهندس ذكاء اصطناعي'],
    employer: ['Suatech project · SDAIA', 'مشروع «صوتك» التابع لسدايا'],
    period: ['September 2024 – January 2025', 'سبتمبر 2024 – يناير 2025'],
    overview: ['I analyzed data and explored speech AI applications. This work deepened my interest in applying AI to products and services.', 'حلّلت البيانات واستكشفت تطبيقات تقنيات الكلام. ومن هذه التجربة تعمّق اهتمامي بتطبيق الذكاء الاصطناعي في المنتجات والخدمات.'],
    details: [
      ['Explored speech AI technologies and their potential applications in services.', 'استكشفت تقنيات الذكاء الاصطناعي المرتبطة بالكلام وتطبيقاتها المحتملة في الخدمات.'],
      ['Analyzed data to identify improvements and worked with multidisciplinary teams to align technical work with user needs.', 'حلّلت البيانات لتحديد فرص التحسين، وتعاونت مع فرق متعددة التخصصات لمواءمة العمل التقني مع احتياجات المستخدمين.'],
    ],
  },
  {
    role: ['IT Specialist', 'أخصائي تقنية معلومات'],
    employer: ['Ministry of Education', 'وزارة التعليم'],
    period: ['May 2023 – August 2023', 'مايو 2023 – أغسطس 2023'],
    overview: ['I upgraded computer hardware, improved reporting with Excel, and supported systems integration with the Maintenance Department.', 'عملت على ترقية أجهزة الحاسب، وتحسين إعداد التقارير باستخدام Excel، ودعم ربط الأنظمة مع إدارة الصيانة.'],
    details: [
      ['Upgraded computer hardware and streamlined departmental reporting using Microsoft Excel.', 'طوّرت أجهزة الحاسب وحسّنت إعداد تقارير الإدارة باستخدام Microsoft Excel.'],
      ['Supported technical system integration with the Maintenance Department.', 'دعمت ربط الأنظمة التقنية مع إدارة الصيانة.'],
    ],
  },
];

export const skills = [
  ['Business analysis', 'تحليل الأعمال', 'Requirements, business cases, customer journeys and commercial analysis.', 'تحليل المتطلبات، ودراسات الجدوى، ورحلات العملاء، والتحليل التجاري.'],
  ['Product and project delivery', 'إدارة المنتجات وتسليم المشاريع', 'Project coordination, progress reporting, dependency tracking and stakeholder management.', 'تنسيق المشاريع، وإعداد تقارير التقدّم، ومتابعة الاعتماديات، وإدارة أصحاب المصلحة.'],
  ['Systems integration', 'تكامل الأنظمة', 'API and integration testing, Postman and launch preparation.', 'اختبار واجهات API وتكامل الأنظمة، واستخدام Postman، والتحضير للإطلاق.'],
  ['Programming and data', 'البرمجة والبيانات', 'Python fundamentals, SQL and database concepts.', 'أساسيات Python، ولغة SQL، ومفاهيم قواعد البيانات.'],
  ['Tools and frameworks', 'الأدوات وأطر العمل', 'Jira, Microsoft Excel, Agile and Scrum.', 'Jira وMicrosoft Excel وAgile وScrum.'],
];

export const learning = [
  ['Agile Scrum Master', 'Agile Scrum Master', 'Tuwaiq Academy · Certificate of attendance', 'أكاديمية طويق · شهادة حضور'],
  ['Data Fundamentals', 'أساسيات البيانات', 'IBM', 'IBM'],
  ['Cybersecurity', 'الأمن السيبراني', 'Cisco · Fundamentals', 'Cisco · الأساسيات'],
  ['Technical Support', 'الدعم الفني', 'IBM', 'IBM'],
  ['Web3', 'Web3', 'IT GEEK · Introduction to blockchain and decentralized technologies', 'IT GEEK · مقدمة في البلوك تشين والتقنيات اللامركزية'],
  ['Get the most out of Jira', 'Get the most out of Jira', 'Atlassian · Learning path completion · November 18, 2026', 'Atlassian · شهادة إتمام المسار · 18 نوفمبر 2026'],
];

export const linkedinCredentials = [
  {
    name: ['Get the most out of Jira', 'Get the most out of Jira'],
    issuer: ['Atlassian', 'Atlassian'],
    detail: ['Learning path completed November 18, 2026 · Learning summary', 'إتمام المسار في 18 نوفمبر 2026 · ملخص التعلّم'],
    image: '/credential-jira.webp',
  },
  {
    name: ['Professional membership', 'العضوية المهنية'],
    issuer: ['Saudi Council of Engineers', 'الهيئة السعودية للمهندسين'],
    detail: ['Computer Science Specialist', 'أخصائي علوم حاسب'],
  },
  {
    name: ['Agile Scrum Master', 'Agile Scrum Master'],
    issuer: ['Tuwaiq Academy', 'أكاديمية طويق'],
    detail: ['Certificate of attendance · February 8–12, 2026', 'شهادة حضور · 8–12 فبراير 2026'],
    image: '/credential-tuwaiq.webp',
  },
  {
    name: ['Technical Support Basics', 'أساسيات الدعم الفني'],
    issuer: ['IBM · Coursera', 'IBM · Coursera'],
    detail: ['Issued December 2024', 'صدرت في ديسمبر 2024'],
    image: '/credential-ibm-support.webp',
    verify: 'https://www.coursera.org/account/accomplishments/verify/RDH2HA1OXY8R',
  },
  {
    name: ['Introduction to Cybersecurity', 'مقدمة في الأمن السيبراني'],
    issuer: ['Cisco Networking Academy', 'أكاديمية سيسكو للشبكات'],
    detail: ['Issued December 2024', 'صدرت في ديسمبر 2024'],
    image: '/credential-cisco.webp',
    verify: 'https://www.credly.com/badges/5a7a39a2-5c74-4c88-b3b0-9a21ac58a988',
  },
  {
    name: ['Data Fundamentals', 'أساسيات البيانات'],
    issuer: ['IBM SkillsBuild · Student Ambassador Program', 'IBM SkillsBuild · برنامج سفراء الطلاب'],
    detail: ['Issued November 2024', 'صدرت في نوفمبر 2024'],
    image: '/credential-ibm-data.webp',
    verify: 'https://www.credly.com/badges/cde355bd-5100-4659-b873-31e57a35bfcb',
  },
];

export const jiraCourses = [
  ['Get started quickly with Jira', 'Get started quickly with Jira', 'Atlassian · November 15, 2026', 'Atlassian · 15 نوفمبر 2026'],
  ['Track your work effectively in Jira', 'Track your work effectively in Jira', 'Atlassian · November 18, 2026', 'Atlassian · 18 نوفمبر 2026'],
  ['Personalize how you work in Jira', 'Personalize how you work in Jira', 'Atlassian · November 18, 2026', 'Atlassian · 18 نوفمبر 2026'],
];

export const githubProfile = 'https://github.com/Nf24-AI';

export const contactLinks = {
  primary: [
    { href: 'https://www.linkedin.com/in/nawaf-alshehri-pm', label: ['LinkedIn', 'LinkedIn'] },
    { href: 'mailto:nawaf2100aa@gmail.com', label: ['Email', 'البريد الإلكتروني'] },
  ],
  secondary: [
    { href: githubProfile, label: ['GitHub', 'GitHub'] },
    { href: '/nawaf-resume.pdf', label: ['Resume (PDF)', 'السيرة الذاتية (PDF)'] },
  ],
};
