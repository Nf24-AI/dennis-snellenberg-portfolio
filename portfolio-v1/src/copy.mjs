export const sections = [
  ['/', 'Home', 'الرئيسية'],
  ['/work', 'Work', 'أعمالي'],
  ['/experience', 'Experience', 'خبراتي'],
  ['/education', 'Education & certificates', 'مؤهلاتي وشهاداتي'],
  ['/courses', 'Courses', 'دوراتي'],
  ['/contact', 'Contact', 'التواصل'],
];

export const arabicProjects = {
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

export const profilePages = {
  '/experience': {
    title: ['Professional experience', 'الخبرة المهنية'],
    description: ['Digital products, API integrations and delivery in insurance brokerage.', 'المنتجات الرقمية وتكامل الأنظمة وتسليم المشاريع في وساطة التأمين.'],
    items: [
      ['Digital products and delivery', 'المنتجات الرقمية وتسليم المشاريع', 'Coordinate delivery and user acceptance testing for digital insurance products, including SME medical insurance.', 'أنسّق تسليم منتجات التأمين الرقمية واختبارات قبول المستخدم، ومنها التأمين الطبي للمنشآت الصغيرة والمتوسطة.'],
      ['Business analysis and integrations', 'تحليل الأعمال وتكامل الأنظمة', 'Translate business needs into requirements and coordinate API integrations with technical teams and partners.', 'أحوّل احتياجات الأعمال إلى متطلبات وأنسّق تكامل واجهات API مع الفرق التقنية والشركاء.'],
    ],
  },
  '/education': {
    title: ['Education & certificates', 'المؤهلات والشهادات'],
    description: ['Academic background and professional learning.', 'الخلفية الأكاديمية والتعلّم المهني.'],
    items: [
      ['Computer Science', 'علوم الحاسب', 'Bachelor’s degree in Computer Science.', 'درجة البكالوريوس في علوم الحاسب.'],
    ],
  },
  '/courses': {
    title: ['Courses', 'الدورات'],
    description: ['Learning in Jira, business analysis and web development.', 'التعلّم في جيرا وتحليل الأعمال وتطوير الويب.'],
    items: [
      ['Get the most out of Jira', 'الاستخدام الأمثل لجيرا', 'Atlassian learning series.', 'سلسلة دورات من Atlassian.'],
      ['Business Analysis', 'تحليل الأعمال', 'IBM SkillsBuild.', 'IBM SkillsBuild.'],
      ['My First Web Page', 'صفحتي الأولى على الويب', 'Holberton.', 'Holberton.'],
    ],
  },
};
