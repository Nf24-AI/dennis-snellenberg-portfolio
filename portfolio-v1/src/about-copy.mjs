import { experience } from './copy.mjs';

export const introduction = {
  headline: ['Exploring technology. Connecting ideas. Building meaningful solutions.', 'أستكشف التقنية، وأربط الأفكار، وأبني حلولًا ذات قيمة.'],
  summary: ['A Computer Science graduate working at the intersection of technology, business, product, and project management. My journey combines technical knowledge, practical experience, and a strong interest in artificial intelligence, driven by continuous learning and a curiosity for turning ideas into meaningful solutions.', 'خريج علوم الحاسب، أعمل عند تقاطع التقنية والأعمال وإدارة المنتجات والمشاريع. تجمع رحلتي بين المعرفة التقنية والتجارب العملية والاهتمام بالذكاء الاصطناعي، مع شغف مستمر بالتعلم واستكشاف الأفكار وتحويلها إلى حلول قابلة للتطبيق.'],
};

export const identity = [
  [['Computer Science', 'علوم الحاسب'], ['A foundation in systems, software, and computational thinking that shapes how I break down problems.', 'أساس علمي في الأنظمة والبرمجيات والمنطق الحاسوبي يساعدني على تحليل المشكلات.']],
  [['Information Technology', 'تقنية المعلومات'], ['I’m interested in infrastructure, systems, and integrations, and in how they support day-to-day business needs.', 'أهتم بفهم الأنظمة والبنية التحتية والتكاملات الرقمية، وكيف تخدم التقنية احتياجات الأعمال.']],
  [['Product & Project Management', 'إدارة المنتجات والمشاريع'], ['I connect business needs, users, and technical teams to make ideas and requirements actionable.', 'أربط بين احتياجات الأعمال والمستخدمين والفرق التقنية لتحويل الأفكار والمتطلبات إلى عمل قابل للتنفيذ.']],
  [['Artificial Intelligence', 'الذكاء الاصطناعي'], ['I explore intelligent models and their practical uses in products and operations.', 'أستكشف النماذج الذكية وتطبيقاتها العملية في تطوير المنتجات وتحسين العمليات.']],
];

const [amn, sawtak, ministry] = experience;
export const journey = [
  {
    organization: amn.employer, type: ['Current role', 'الدور الحالي'],
    title: ['Medical Product Management', 'إدارة منتج التأمين الطبي'],
    role: amn.role, period: amn.period, summary: amn.overview,
    details: [
      ['Analyze business needs and translate them into product requirements.', 'أحلّل احتياجات الأعمال وأحوّلها إلى متطلبات للمنتج.'],
      ['Coordinate API integrations and user acceptance testing with insurers and technical teams.', 'أنسّق تكامل واجهات API واختبارات قبول المستخدم مع شركات التأمين والفرق التقنية.'],
      ['Follow up on delivery, stakeholders, and opportunities to improve how work is done.', 'أتابع التنفيذ والتنسيق مع أصحاب المصلحة وفرص تحسين سير العمل.'],
    ],
  },
  {
    organization: ['Tuwaiq Academy', 'أكاديمية طويق'], logo: '/about-logo-tuwaiq.webp', type: ['Professional training', 'تدريب مهني'],
    title: ['Agile & Scrum', 'أجايل وسكرم'],
    summary: ['The Agile Scrum Master program deepened my interest in managing products and projects and helped me understand how teams prioritize, collaborate, and adapt.', 'عمّق برنامج Agile Scrum Master اهتمامي بإدارة المنتجات والمشاريع، وساعدني على فهم كيف ترتّب الفرق أولوياتها وتتعاون وتكيّف خططها.'],
    details: [
      ['Learned how to organize work in short cycles, reviewing progress, and adapting plans as teams learn.', 'تعلّمت تنظيم العمل في دورات قصيرة ومراجعة التقدّم وتكييف الخطة وفق ما يتعلّمه الفريق.'],
      ['Certificate of attendance from Tuwaiq Academy.', 'شهادة حضور من أكاديمية طويق.'],
    ],
  },
  {
    organization: ['Sawtak Project · SDAIA', 'مشروع «صوتك» التابع لسدايا'], logo: '/about-logo-sdaia.webp',
    type: ['Project experience', 'تجربة ضمن مشروع'], title: ['Artificial Intelligence Experience', 'تجربة في الذكاء الاصطناعي'],
    role: sawtak.role, period: sawtak.period, summary: sawtak.overview, details: sawtak.details,
  },
  {
    organization: ministry.employer, logo: '/about-logo-moe.svg', type: ['Professional experience', 'خبرة مهنية'],
    title: ['Information Technology Experience', 'تجربة في تقنية المعلومات'],
    role: ministry.role, period: ministry.period, summary: ministry.overview, details: ministry.details,
  },
];

export const capabilities = [
  [['Product Development', 'تطوير المنتجات'], ['Translate user and business needs into requirements and opportunities to improve the experience.', 'أحلّل احتياجات المستخدم والأعمال وأحوّلها إلى متطلبات وفرص لتحسين التجربة.']],
  [['Project Management', 'إدارة المشاريع'], ['Coordinate teams, track milestones and dependencies, and clarify next decisions.', 'أنسّق بين الفرق وأتابع مراحل التنفيذ والاعتماديات وأوضّح القرارات المطلوبة.']],
  [['Business & Technology', 'الأعمال والتقنية'], ['Connect business requirements with technical decisions and digital integrations.', 'أربط متطلبات الأعمال بالقرارات التقنية والتكاملات الرقمية.']],
  [['Process Improvement', 'تحسين العمليات'], ['Review workflows and identify changes that make everyday work more effective.', 'أراجع سير العمل وأحدّد فرص التحسين لرفع كفاءته.']],
  [['AI & Innovation', 'الذكاء الاصطناعي والابتكار'], ['Explore AI applications and test ideas through personal digital projects.', 'أستكشف تطبيقات الذكاء الاصطناعي وأجرّب الأفكار عبر مشاريع رقمية شخصية.']],
];

export const mindset = [
  [['Understand', 'أفهم'], ['Understand the problem, its context, and the intended outcome.', 'أفهم المشكلة وسياقها والنتيجة المطلوبة.']],
  [['Analyze', 'أحلّل'], ['Examine evidence, needs, constraints, and possible causes.', 'أحلّل المعطيات والاحتياجات والقيود والأسباب المحتملة.']],
  [['Design', 'أصمّم'], ['Consider alternatives and design a solution that fits the context.', 'أقارن البدائل وأصمّم حلًا يناسب السياق.']],
  [['Execute', 'أنفّذ'], ['Turn ideas into clear, actionable steps.', 'أحوّل الأفكار إلى خطوات واضحة قابلة للتنفيذ.']],
  [['Validate', 'أتحقّق'], ['Test the result against the original objective.', 'أختبر النتيجة وأتحقّق من تحقيق الهدف.']],
  [['Improve', 'أحسّن'], ['Learn from the outcome and refine the solution.', 'أستفيد من النتائج وأحسّن الحل.']],
];

export const interests = [
  {
    key: 'ai',
    title: ['Artificial intelligence', 'الذكاء الاصطناعي'],
    question: ['When is AI actually useful to the user?', 'متى يكون الذكاء الاصطناعي مفيدًا فعلًا للمستخدم؟'],
    summary: ['I’m interested in how adding context to a request can turn a generic answer into something useful.', 'أهتم بكيف يمكن لإضافة السياق إلى الطلب أن تحوّل إجابة عامة إلى إجابة مفيدة.'],
  },
  {
    key: 'web',
    title: ['Web development', 'تطوير المواقع'],
    question: ['What makes a website easy to use?', 'وش اللي يخلي الموقع أسهل في الاستخدام؟'],
    summary: ['I pay attention to how layout, navigation, and transitions help users find their way on a phone or a laptop.', 'أتابع كيف يساعد ترتيب العناصر والتنقّل والانتقالات الزائر على الوصول لما يحتاجه في الجوال واللابتوب.'],
  },
];
