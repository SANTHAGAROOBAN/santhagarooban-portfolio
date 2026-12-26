(function () {
  'use strict';

  const FLAGS = {
    en: '<svg viewBox="0 0 24 16" width="22" height="15" aria-hidden="true"><rect width="24" height="16" fill="#012169"/><path d="M0 0L24 16M24 0L0 16" stroke="#fff" stroke-width="3"/><path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.5"/><path d="M12 0V16M0 8H24" stroke="#fff" stroke-width="5"/><path d="M12 0V16M0 8H24" stroke="#C8102E" stroke-width="3"/></svg>',
    ar: '<svg viewBox="0 0 24 16" width="22" height="15" aria-hidden="true"><rect width="24" height="5.33" fill="#00732F"/><rect y="5.33" width="24" height="5.33" fill="#FFFFFF"/><rect y="10.66" width="24" height="5.34" fill="#000000"/><rect width="6.5" height="16" fill="#FF0000"/></svg>',
    zh: '<svg viewBox="0 0 24 16" width="22" height="15" aria-hidden="true"><rect width="24" height="16" fill="#DE2910"/><polygon points="5,2.5 5.9,5.2 8.7,5.2 6.4,6.8 7.3,9.5 5,7.9 2.7,9.5 3.6,6.8 1.3,5.2 4.1,5.2" fill="#FFDE00"/><circle cx="10.5" cy="2.6" r="0.8" fill="#FFDE00"/><circle cx="12" cy="4.8" r="0.8" fill="#FFDE00"/><circle cx="12" cy="7.5" r="0.8" fill="#FFDE00"/><circle cx="10.5" cy="9.4" r="0.8" fill="#FFDE00"/></svg>',
    vi: '<svg viewBox="0 0 24 16" width="22" height="15" aria-hidden="true"><rect width="24" height="16" fill="#DA251D"/><polygon points="12,3 13.7,8.2 19.2,8.2 14.7,11.4 16.4,16.5 12,13.3 7.6,16.5 9.3,11.4 4.8,8.2 10.3,8.2" transform="scale(0.82) translate(2.6,1.1)" fill="#FFFF00"/></svg>',
    id: '<svg viewBox="0 0 24 16" width="22" height="15" aria-hidden="true"><rect width="24" height="8" fill="#CE1126"/><rect y="8" width="24" height="8" fill="#FFFFFF"/></svg>',
    ta: '<svg viewBox="0 0 24 16" width="22" height="15" aria-hidden="true"><rect width="24" height="5.33" fill="#FF9933"/><rect y="5.33" width="24" height="5.33" fill="#FFFFFF"/><rect y="10.66" width="24" height="5.34" fill="#138808"/><circle cx="12" cy="8" r="2.2" fill="none" stroke="#000080" stroke-width="0.9"/></svg>'
  };

  const CHECK_SVG = '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8.5 6.5 12 13 4.5"/></svg>';

  const LANGUAGES = [
    { code: 'en', short: 'En', name: 'English', dir: 'ltr' },
    { code: 'ar', short: 'Ar', name: 'العربية', dir: 'rtl' },
    { code: 'zh', short: 'Zh', name: '中文', dir: 'ltr' },
    { code: 'vi', short: 'Vi', name: 'Tiếng Việt', dir: 'ltr' },
    { code: 'id', short: 'Id', name: 'Bahasa Indonesia', dir: 'ltr' },
    { code: 'ta', short: 'Ta', name: 'தமிழ்', dir: 'ltr' }
  ];

  const UI = {
    en: {
      nav: { about: 'About', skills: 'Skills', experience: 'Experience', projects: 'Projects', writing: 'Writing', contact: 'Contact', bento: 'Bento', os: 'OS', resume: 'Resume', downloadResume: 'Download Resume', previewResume: 'Preview Resume PDF', top: 'Top' },
      hero: { greet: 'Hi, I’m', viewProjects: 'View Projects', downloadResume: 'Download Resume', getInTouch: 'Get in Touch' },
      eyebrow: { about: '01 // About Me', skills: '02 // Skills & Stack', experience: '03 // Experience & Education', projects: '04 // Featured Projects', writing: '05 // Writing & Notes', contact: '06 // Contact' },
      heading: { about: 'Enterprise web craft meets pragmatic automation', skills: 'Tools I work with every day', experience: 'Career timeline', projects: 'Selected engineering work', writing: 'Technical articles & field notes', contact: 'Let’s build something reliable together' },
      sub: {
        skills: 'Bridging frontend engineering, enterprise CMS governance, automated visual QA, and server-side operations.',
        projects: 'Real-world platforms, testing tools, and automation pipelines built for enterprise web scale.',
        writing: 'Practical lessons from enterprise migrations, DOM-safe AI localisation, and automated visual regression QA.',
        contact: 'Open to discussing Web Engineering, Automation Tooling, CMS Architecture, or new opportunities.'
      },
      contact: { email: 'Email', phone: 'Phone', location: 'Location', copy: 'Copy', name: 'Full Name', emailField: 'Email Address', subject: 'Subject', message: 'Message', verify: 'Quick Human Check', slide: 'Slide to verify →', send: 'Send Message', pName: 'Your name', pEmail: 'you@example.com', pSubject: 'What would you like to discuss?', pMessage: 'Tell me about your project, role, or question...' },
      footer: 'All rights reserved.',
      cats: { All: 'All', 'Enterprise Web': 'Enterprise Web', 'Automation & QA': 'Automation & QA', 'AI & Localisation': 'AI & Localisation' }
    },
    ar: {
      nav: { about: 'نبذة عني', skills: 'المهارات', experience: 'الخبرات', projects: 'المشاريع', writing: 'المقالات', contact: 'تواصل', bento: 'بينتو', os: 'النظام', resume: 'السيرة', downloadResume: 'تحميل السيرة الذاتية', previewResume: 'معاينة السيرة الذاتية', top: 'أعلى' },
      hero: { greet: 'مرحباً، أنا', viewProjects: 'عرض المشاريع', downloadResume: 'تحميل السيرة الذاتية', getInTouch: 'تواصل معي' },
      eyebrow: { about: '01 // نبذة عني', skills: '02 // المهارات والتقنيات', experience: '03 // الخبرة والتعليم', projects: '04 // مشاريع مميزة', writing: '05 // مقالات وملاحظات', contact: '06 // تواصل معي' },
      heading: { about: 'هندسة ويب للمؤسسات مع أتمتة عملية', skills: 'الأدوات التي أعمل بها يومياً', experience: 'المسيرة المهنية', projects: 'أعمال هندسية مختارة', writing: 'مقالات تقنية وملاحظات ميدانية', contact: 'لنبنِ معاً حلولاً موثوقة' },
      sub: {
        skills: 'الربط بين تطوير الواجهات الأمامية، وحوكمة أنظمة CMS، واختبار التراجع البصري الآلي، وعمليات الخوادم.',
        projects: 'منصات حقيقية وأدوات اختبار ومسارات أتمتة مبنية لنطاق الويب المؤسسي.',
        writing: 'دروس عملية من عمليات ترحيل المواقع، والترجمة الآمنة للـ DOM، واختبار الانحدار البصري.',
        contact: 'متاح لمناقشة هندسة الويب وأدوات الأتمتة وبنية أنظمة إدارة المحتوى أو الفرص الجديدة.'
      },
      contact: { email: 'البريد الإلكتروني', phone: 'الهاتف', location: 'الموقع', copy: 'نسخ', name: 'الاسم الكامل', emailField: 'البريد الإلكتروني', subject: 'الموضوع', message: 'الرسالة', verify: 'تحقق بشري سريع', slide: 'اسحب للتحقق ←', send: 'إرسال الرسالة', pName: 'اسمك', pEmail: 'you@example.com', pSubject: 'ما الذي ترغب في مناقشته؟', pMessage: 'أخبرني عن مشروعك أو دورك أو سؤالك...' },
      footer: 'جميع الحقوق محفوظة.',
      cats: { All: 'الكل', 'Enterprise Web': 'ويب مؤسسي', 'Automation & QA': 'أتمتة وجودة', 'AI & Localisation': 'ذكاء وتوطين' },
      profile: {
        role: 'مهندس ويب وأتمتة',
        statusText: 'تشيناي، الهند · مهندس ويب وأتمتة',
        heroSummary: 'مهندس ويب وأتمتة في فريق ManageEngine Webmaster لدى Zoho Corporation (عبر Pinakin InfoTech). أبني وأدير أكثر من 5,000 صفحة ويب مؤسسية، وأقود عمليات التوطين العالمية، وأطوّر مسارات أتمتة بـ Python وOpenAI API وPlaywright.',
        aboutParagraphs: [
          'أنا مهندس ويب وأتمتة بخبرة عملية تزيد عن عامين في فريق ManageEngine Webmaster لدى شركة Zoho Corporation (عبر Pinakin InfoTech Pvt. Ltd.). أركز يومياً على تقاطع تطوير الويب للمؤسسات والحوكمة الهيكلية والأتمتة الهندسية.',
          'عبر Drupal وOpenCms، قمت بتطوير وصيانة ونشر أكثر من 5,000 صفحة ويب مؤسسية باستخدام HTML5 وCSS3 وJavaScript (ES6+) وReact.js وNode.js وjQuery. كما أقود عمليات الترحيل والتوطين الإقليمية لأسواق العربية (RTL) والصينية والفيتنامية والإندونيسية.',
          'كلما أبطأت المهام المتكررة الفرق، أبني أدوات لأتمتتها؛ مثل مسار Python + OpenAI API لترجمة صفحات الويب مع الحفاظ على بنية HTML/DOM، وأداة اختبار الانحدار البصري بـ Playwright + pixelmatch مع تقارير HTML مستقلة.'
        ],
        facts: { Location: 'الموقع', Experience: 'الخبرة', 'Current Role': 'الدور الحالي', Education: 'التعليم', Languages: 'اللغات' },
        highlights: [
          { value: '5,000+', label: 'صفحة مؤسسية تم بناؤها وصيانتها' },
          { value: '4 لغات', label: 'العربية RTL والصينية والفيتنامية والإندونيسية' },
          { value: '+2 سنة', label: 'خبرة في إدارة الويب والأتمتة' }
        ]
      },
      skillGroups: [
        { title: 'الواجهات والويب', description: 'واجهات متجاوبة ومعايير ويب وتجربة تفاعلية' },
        { title: 'أنظمة CMS للمؤسسات', description: 'حوكمة واسعة النطاق وترحيل متعدد اللغات' },
        { title: 'الأتمتة والاختبار', description: 'سير عمل الذكاء الاصطناعي وضمان الجودة البصرية' },
        { title: 'الخلفيات والعمليات', description: 'برمجة الخوادم ودعم بيئة الإنتاج' }
      ],
      projects: {
        'manageengine-platform': {
          title: 'منصة ManageEngine المؤسسية والتوطين العالمي',
          summary: 'تطوير وصيانة ونشر أكثر من 5,000 صفحة ويب مؤسسية عبر Drupal وOpenCms مع قيادة التوطين لأسواق العربية RTL والصينية والفيتنامية والإندونيسية.'
        },
        'visual-regression-tool': {
          title: 'أداة اختبار الانحدار البصري الآلي',
          summary: 'أداة Playwright وpixelmatch مع معالجة دفعية للروابط (list.txt) ولوحة تدقيق HTML مستقلة لاكتشاف أخطاء CSS والتخطيط قبل الإطلاق.'
        },
        'ai-translation-pipeline': {
          title: 'مسار ترجمة وتوطين صفحات الويب بالذكاء الاصطناعي',
          summary: 'مسار أتمتة خادمي بـ Python وOpenAI API لترجمة الصفحات إلى الصينية مع الحفاظ الكامل على بنية HTML/DOM وتقليل زمن العمل اليدوي.'
        },
        'language-checker': {
          title: 'Language Checker — فاحص جودة المحتوى متعدد اللغات',
          summary: 'تطبيق ويب بـ Python ومكتبة Lingua لفحص الصفحات الموطّنة واكتشاف النصوص بلغات أو أبجديات خاطئة مع نسب الثقة وتصدير CSV.'
        },
        'redirect-rule-checker': {
          title: 'Redirect Rule Checker — مولّد وفاحص قواعد NGINX',
          summary: 'تطبيق ويب بـ Python لتحويل روابط الجداول وCSV إلى قواعد NGINX rewrite (301/302)، وفحص إعادة التوجيه، وحفظ سجل التشغيل، ومقارنة النتائج وتصدير CSV.'
        }
      },
      posts: {
        'visual-regression-migrations': { title: 'أتمتة فحوصات الانحدار البصري في عمليات الترحيل الكبرى', date: 'ملاحظة تقنية', readTime: '4 دقائق قراءة' },
        'dom-preserving-ai-translation': { title: 'الحفاظ على بنية HTML/DOM في مسارات الترجمة بالذكاء الاصطناعي', date: 'ملاحظة تقنية', readTime: '5 دقائق قراءة' },
        'rtl-enterprise-cms-migrations': { title: 'إدارة ترحيل العربية RTL وتعدد اللغات في أنظمة CMS', date: 'ملاحظة تقنية', readTime: '4 دقائق قراءة' }
      }
    },
    zh: {
      nav: { about: '关于我', skills: '技能', experience: '经历', projects: '项目', writing: '文章', contact: '联系', bento: '便当', os: '系统', resume: '简历', downloadResume: '下载简历', previewResume: '预览简历 PDF', top: '顶部' },
      hero: { greet: '你好，我是', viewProjects: '查看项目', downloadResume: '下载简历', getInTouch: '联系我' },
      eyebrow: { about: '01 // 关于我', skills: '02 // 技能与技术栈', experience: '03 // 工作与教育', projects: '04 // 精选项目', writing: '05 // 技术文章', contact: '06 // 联系方式' },
      heading: { about: '企业级 Web 工程与务实自动化', skills: '日常使用的技术工具', experience: '职业时间线', projects: '代表性工程项目', writing: '技术文章与实战笔记', contact: '一起打造可靠的 Web 产品' },
      sub: {
        skills: '连接前端工程、企业 CMS 治理、自动化视觉 QA 与服务端运维。',
        projects: '面向企业级规模打造的 Web 平台、测试工具与自动化流水线。',
        writing: '来自大规模迁移、DOM 安全 AI 本地化与视觉回归测试的实践经验。',
        contact: '欢迎交流 Web 工程、自动化工具、CMS 架构或新的工作机会。'
      },
      contact: { email: '邮箱', phone: '电话', location: '地点', copy: '复制', name: '姓名', emailField: '电子邮箱', subject: '主题', message: '消息内容', verify: '人机验证', slide: '向右滑动验证 →', send: '发送消息', pName: '您的姓名', pEmail: 'you@example.com', pSubject: '想聊些什么？', pMessage: '请介绍您的项目、职位或问题...' },
      footer: '保留所有权利。',
      cats: { All: '全部', 'Enterprise Web': '企业 Web', 'Automation & QA': '自动化测试', 'AI & Localisation': 'AI 与本地化' },
      profile: {
        role: 'Web 与自动化工程师',
        statusText: '印度钦奈 · Web 与自动化工程师',
        heroSummary: '就职于 Zoho Corporation 的 ManageEngine Webmaster 团队（通过 Pinakin InfoTech）。负责构建与治理 5,000+ 企业网页、主导多语言本地化迁移，并开发 Python、OpenAI API 与 Playwright 自动化流水线。',
        aboutParagraphs: [
          '我是一名拥有 2 年以上实战经验的 Web 与自动化工程师，服务于 Zoho Corporation 的 ManageEngine Webmaster 团队（Pinakin InfoTech Pvt. Ltd.），专注于企业级 Web 开发、结构治理与工程自动化。',
          '在 Drupal 与 OpenCms 平台上，我使用 HTML5、CSS3、JavaScript (ES6+)、React.js、Node.js 与 jQuery 开发、维护并部署了 5,000+ 企业网页，并主导阿拉伯语 (RTL)、中文、越南语与印尼语市场的区域迁移和本地化。',
          '针对重复性高的流程，我习惯构建自动化工具，例如保留 HTML/DOM 结构的 Python + OpenAI API 网页翻译流水线，以及支持批量 URL 与独立 HTML 报告的 Playwright + pixelmatch 视觉回归测试工具。'
        ],
        facts: { Location: '地点', Experience: '经验', 'Current Role': '当前职位', Education: '学历', Languages: '语言' },
        highlights: [
          { value: '5,000+', label: '已构建与维护的企业页面' },
          { value: '4 个地区', label: '阿拉伯语 RTL、中文、越南语与印尼语' },
          { value: '2+ 年', label: 'Web 管理与自动化经验' }
        ]
      },
      skillGroups: [
        { title: '前端与 Web', description: '响应式界面、Web 标准与交互体验' },
        { title: '企业 CMS', description: '大规模治理与多语言迁移' },
        { title: '自动化与测试', description: 'AI 工作流与自动化视觉 QA' },
        { title: '后端与运维', description: '服务端脚本与生产环境支持' }
      ],
      projects: {
        'manageengine-platform': {
          title: 'ManageEngine 企业 Web 平台与全球本地化',
          summary: '基于 Drupal 和 OpenCms 开发、维护并部署 5,000+ 企业网页，主导阿拉伯语 RTL、中文、越南语和印尼语多语言迁移。'
        },
        'visual-regression-tool': {
          title: '自动化视觉回归测试工具',
          summary: '基于 Playwright 和 pixelmatch 构建批量 URL 处理 (list.txt) 与独立 HTML 审计报告，在发布前捕获 CSS 与布局回归。'
        },
        'ai-translation-pipeline': {
          title: 'AI 驱动的网页翻译与本地化流水线',
          summary: '构建服务端 Python + OpenAI API 流水线，将企业网页自动翻译为中文并完整保留 HTML/DOM 结构，大幅缩短人工周期。'
        },
        'language-checker': {
          title: 'Language Checker — 多语言内容 QA 扫描器',
          summary: '基于 Python 和 Lingua 语言检测库构建 Web 应用，扫描本地化页面并精准标记标题、meta、alt 与正文中的错语种与异种文字。'
        },
        'redirect-rule-checker': {
          title: 'Redirect Rule Checker — NGINX 重定向规则生成与校验工具',
          summary: '基于 Python 构建 Web 应用，将表格或 CSV 链接批量生成精确匹配的 NGINX rewrite 规则 (301/302)，支持多环境检测、历史记录对比与 CSV 导出。'
        }
      },
      posts: {
        'visual-regression-migrations': { title: '在大规模 Web 迁移中自动化视觉回归检查', date: '技术笔记', readTime: '4 分钟阅读' },
        'dom-preserving-ai-translation': { title: '在 AI 网页翻译流水线中保持 HTML/DOM 结构完整', date: '技术笔记', readTime: '5 分钟阅读' },
        'rtl-enterprise-cms-migrations': { title: '企业 CMS 中阿拉伯语 RTL 与多语言迁移实践', date: '技术笔记', readTime: '4 分钟阅读' }
      }
    },
    vi: {
      nav: { about: 'Giới thiệu', skills: 'Kỹ năng', experience: 'Kinh nghiệm', projects: 'Dự án', writing: 'Bài viết', contact: 'Liên hệ', bento: 'Bento', os: 'OS', resume: 'CV', downloadResume: 'Tải CV', previewResume: 'Xem trước CV PDF', top: 'Đầu trang' },
      hero: { greet: 'Xin chào, tôi là', viewProjects: 'Xem dự án', downloadResume: 'Tải CV', getInTouch: 'Liên hệ' },
      eyebrow: { about: '01 // Giới thiệu', skills: '02 // Kỹ năng & Công nghệ', experience: '03 // Kinh nghiệm & Học vấn', projects: '04 // Dự án nổi bật', writing: '05 // Bài viết & Ghi chú', contact: '06 // Liên hệ' },
      heading: { about: 'Kỹ thuật web doanh nghiệp kết hợp tự động hóa thực tiễn', skills: 'Công cụ tôi sử dụng hằng ngày', experience: 'Hành trình sự nghiệp', projects: 'Các dự án kỹ thuật tiêu biểu', writing: 'Bài viết kỹ thuật & ghi chú thực tế', contact: 'Hãy cùng xây dựng sản phẩm đáng tin cậy' },
      sub: {
        skills: 'Kết nối phát triển frontend, quản trị CMS doanh nghiệp, QA hình ảnh tự động và vận hành máy chủ.',
        projects: 'Các nền tảng, công cụ kiểm thử và pipeline tự động hóa được xây dựng ở quy mô doanh nghiệp.',
        writing: 'Bài học thực tế từ di chuyển web quy mô lớn, bản địa hóa AI giữ nguyên DOM và kiểm thử hồi quy hình ảnh.',
        contact: 'Sẵn sàng trao đổi về Kỹ thuật Web, Tự động hóa, Kiến trúc CMS hoặc cơ hội hợp tác mới.'
      },
      contact: { email: 'Email', phone: 'Điện thoại', location: 'Địa điểm', copy: 'Sao chép', name: 'Họ và tên', emailField: 'Địa chỉ Email', subject: 'Tiêu đề', message: 'Tin nhắn', verify: 'Xác minh nhanh', slide: 'Trượt để xác minh →', send: 'Gửi tin nhắn', pName: 'Tên của bạn', pEmail: 'you@example.com', pSubject: 'Bạn muốn trao đổi điều gì?', pMessage: 'Hãy chia sẻ về dự án, vị trí hoặc câu hỏi...' },
      footer: 'Bảo lưu mọi quyền.',
      cats: { All: 'Tất cả', 'Enterprise Web': 'Web Doanh nghiệp', 'Automation & QA': 'Tự động hóa & QA', 'AI & Localisation': 'AI & Bản địa hóa' },
      profile: {
        role: 'Kỹ sư Web & Tự động hóa',
        statusText: 'Chennai, Ấn Độ · Kỹ sư Web & Tự động hóa',
        heroSummary: 'Kỹ sư Web & Tự động hóa trong đội ManageEngine Webmaster tại Zoho Corporation (qua Pinakin InfoTech). Xây dựng và quản trị hơn 5.000 trang web doanh nghiệp, dẫn dắt bản địa hóa toàn cầu và phát triển pipeline Python, OpenAI API, Playwright.',
        aboutParagraphs: [
          'Tôi là Kỹ sư Web & Tự động hóa với hơn 2 năm kinh nghiệm thực tế tại đội ManageEngine Webmaster thuộc Zoho Corporation (qua Pinakin InfoTech Pvt. Ltd.).',
          'Trên Drupal và OpenCms, tôi đã phát triển, duy trì và triển khai hơn 5.000 trang web doanh nghiệp bằng HTML5, CSS3, JavaScript (ES6+), React.js, Node.js và jQuery, đồng thời dẫn dắt bản địa hóa thị trường Ả Rập (RTL), Trung Quốc, Việt Nam và Indonesia.',
          'Tôi xây dựng các công cụ tự động hóa như pipeline dịch trang bằng Python + OpenAI API giữ nguyên HTML/DOM và công cụ kiểm thử hồi quy hình ảnh bằng Playwright + pixelmatch.'
        ],
        facts: { Location: 'Địa điểm', Experience: 'Kinh nghiệm', 'Current Role': 'Vai trò hiện tại', Education: 'Học vấn', Languages: 'Ngôn ngữ' },
        highlights: [
          { value: '5,000+', label: 'Trang web doanh nghiệp xây dựng & duy trì' },
          { value: '4 ngôn ngữ', label: 'Ả Rập RTL, Trung Quốc, Việt Nam & Indonesia' },
          { value: '2+ năm', label: 'Kinh nghiệm Webmaster & tự động hóa' }
        ]
      },
      skillGroups: [
        { title: 'Frontend & Web', description: 'Giao diện đáp ứng, chuẩn web & UI tương tác' },
        { title: 'CMS Doanh nghiệp', description: 'Quản trị quy mô lớn & di chuyển đa ngôn ngữ' },
        { title: 'Tự động hóa & Kiểm thử', description: 'Quy trình AI & QA hình ảnh tự động' },
        { title: 'Backend & Vận hành', description: 'Kịch bản máy chủ & hỗ trợ sản xuất' }
      ],
      projects: {
        'manageengine-platform': { title: 'Nền tảng Web ManageEngine & Bản địa hóa Toàn cầu', summary: 'Phát triển và triển khai hơn 5.000 trang web doanh nghiệp trên Drupal & OpenCms cho các thị trường Ả Rập RTL, Trung Quốc, Việt Nam và Indonesia.' },
        'visual-regression-tool': { title: 'Công cụ Kiểm thử Hồi quy Hình ảnh Tự động', summary: 'Công cụ Playwright và pixelmatch xử lý hàng loạt URL (list.txt) kèm báo cáo HTML độc lập giúp phát hiện lỗi CSS trước khi phát hành.' },
        'ai-translation-pipeline': { title: 'Pipeline Dịch & Bản địa hóa Trang Web bằng AI', summary: 'Pipeline Python + OpenAI API phía máy chủ giúp dịch trang web sang tiếng Trung mà vẫn giữ nguyên cấu trúc HTML/DOM.' },
        'language-checker': { title: 'Language Checker — Trình kiểm tra QA đa ngôn ngữ', summary: 'Ứng dụng web Python dùng thư viện Lingua để quét trang đã bản địa hóa, phát hiện nội dung sai ngôn ngữ kèm điểm tin cậy và xuất CSV.' },
        'redirect-rule-checker': { title: 'Redirect Rule Checker — Công cụ tạo & kiểm tra quy tắc NGINX', summary: 'Ứng dụng web Python chuyển bảng tính/CSV thành quy tắc NGINX rewrite (301/302), kiểm tra chuyển hướng, lưu lịch sử, so sánh và xuất CSV.' }
      },
      posts: {
        'visual-regression-migrations': { title: 'Tự động hóa kiểm tra hồi quy hình ảnh khi di chuyển web lớn', date: 'Ghi chú kỹ thuật', readTime: '4 phút đọc' },
        'dom-preserving-ai-translation': { title: 'Giữ nguyên cấu trúc HTML/DOM trong pipeline dịch AI', date: 'Ghi chú kỹ thuật', readTime: '5 phút đọc' },
        'rtl-enterprise-cms-migrations': { title: 'Xử lý RTL tiếng Ả Rập & đa ngôn ngữ trên CMS doanh nghiệp', date: 'Ghi chú kỹ thuật', readTime: '4 phút đọc' }
      }
    },
    id: {
      nav: { about: 'Tentang', skills: 'Keahlian', experience: 'Pengalaman', projects: 'Proyek', writing: 'Tulisan', contact: 'Kontak', bento: 'Bento', os: 'OS', resume: 'CV', downloadResume: 'Unduh CV', previewResume: 'Pratinjau CV PDF', top: 'Atas' },
      hero: { greet: 'Halo, saya', viewProjects: 'Lihat Proyek', downloadResume: 'Unduh CV', getInTouch: 'Hubungi Saya' },
      eyebrow: { about: '01 // Tentang Saya', skills: '02 // Keahlian & Stack', experience: '03 // Pengalaman & Pendidikan', projects: '04 // Proyek Unggulan', writing: '05 // Tulisan & Catatan', contact: '06 // Kontak' },
      heading: { about: 'Rekayasa web enterprise berpadu dengan otomasi praktis', skills: 'Alat yang saya gunakan setiap hari', experience: 'Linimasa karier', projects: 'Karya rekayasa pilihan', writing: 'Artikel teknis & catatan lapangan', contact: 'Mari bangun solusi yang andal bersama' },
      sub: {
        skills: 'Menjembatani pengembangan frontend, tata kelola CMS enterprise, QA visual otomatis, dan operasi server.',
        projects: 'Platform web, alat pengujian, dan pipeline otomasi untuk skala enterprise.',
        writing: 'Pelajaran praktis dari migrasi besar, lokalisasi AI aman-DOM, dan pengujian regresi visual otomatis.',
        contact: 'Terbuka untuk diskusi seputar Rekayasa Web, Alat Otomasi, Arsitektur CMS, atau peluang baru.'
      },
      contact: { email: 'Email', phone: 'Telepon', location: 'Lokasi', copy: 'Salin', name: 'Nama Lengkap', emailField: 'Alamat Email', subject: 'Subjek', message: 'Pesan', verify: 'Verifikasi Cepat', slide: 'Geser untuk verifikasi →', send: 'Kirim Pesan', pName: 'Nama Anda', pEmail: 'you@example.com', pSubject: 'Apa yang ingin Anda diskusikan?', pMessage: 'Ceritakan tentang proyek, peran, atau pertanyaan Anda...' },
      footer: 'Hak cipta dilindungi.',
      cats: { All: 'Semua', 'Enterprise Web': 'Web Enterprise', 'Automation & QA': 'Otomasi & QA', 'AI & Localisation': 'AI & Lokalisasi' },
      profile: {
        role: 'Insinyur Web & Otomasi',
        statusText: 'Chennai, India · Insinyur Web & Otomasi',
        heroSummary: 'Insinyur Web & Otomasi di tim ManageEngine Webmaster, Zoho Corporation (melalui Pinakin InfoTech). Mengelola 5.000+ halaman web enterprise, migrasi lokalisasi global, serta pipeline Python, OpenAI API, dan Playwright.',
        aboutParagraphs: [
          'Saya seorang Insinyur Web & Otomasi dengan pengalaman 2+ tahun di tim ManageEngine Webmaster di Zoho Corporation (melalui Pinakin InfoTech Pvt. Ltd.).',
          'Menggunakan Drupal dan OpenCms, saya membangun, memelihara, dan merilis 5.000+ halaman web enterprise dengan HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, dan jQuery serta memimpin lokalisasi pasar Arab (RTL), Mandarin, Vietnam, dan Indonesia.',
          'Untuk mempercepat alur kerja berulang, saya membangun pipeline terjemahan Python + OpenAI API yang menjaga struktur HTML/DOM dan alat regresi visual Playwright + pixelmatch.'
        ],
        facts: { Location: 'Lokasi', Experience: 'Pengalaman', 'Current Role': 'Peran Saat Ini', Education: 'Pendidikan', Languages: 'Bahasa' },
        highlights: [
          { value: '5,000+', label: 'Halaman enterprise dibangun & dikelola' },
          { value: '4 Bahasa', label: 'Arab RTL, Mandarin, Vietnam & Indonesia' },
          { value: '2+ Tahun', label: 'Pengalaman Webmaster & otomasi' }
        ]
      },
      skillGroups: [
        { title: 'Frontend & Web', description: 'Antarmuka responsif, standar web & UI interaktif' },
        { title: 'CMS Enterprise', description: 'Tata kelola skala besar & migrasi multibahasa' },
        { title: 'Otomasi & Pengujian', description: 'Alur kerja AI & QA visual otomatis' },
        { title: 'Backend & Operasi', description: 'Skrip server & dukungan produksi' }
      ],
      projects: {
        'manageengine-platform': { title: 'Platform Web ManageEngine & Lokalisasi Global', summary: 'Membangun dan merilis 5.000+ halaman enterprise di Drupal & OpenCms untuk pasar Arab RTL, Mandarin, Vietnam, dan Indonesia.' },
        'visual-regression-tool': { title: 'Alat Pengujian Regresi Visual Otomatis', summary: 'Alat Playwright dan pixelmatch dengan pemrosesan batch URL (list.txt) serta dasbor audit HTML mandiri.' },
        'ai-translation-pipeline': { title: 'Pipeline Terjemahan & Lokalisasi Web Berbasis AI', summary: 'Pipeline Python + OpenAI API di server untuk menerjemahkan halaman ke Bahasa Mandarin sambil menjaga struktur HTML/DOM.' },
        'language-checker': { title: 'Language Checker — Pemindai QA Multibahasa', summary: 'Aplikasi web Python dengan pustaka Lingua untuk mendeteksi teks salah bahasa atau aksara asing beserta skor keyakinan dan ekspor CSV.' },
        'redirect-rule-checker': { title: 'Redirect Rule Checker — Generator & Pemeriksa Aturan NGINX', summary: 'Aplikasi web Python untuk mengubah tabel/CSV menjadi aturan NGINX rewrite (301/302), memverifikasi redirect, menyimpan riwayat, membandingkan run, dan ekspor CSV.' }
      },
      posts: {
        'visual-regression-migrations': { title: 'Mengotomasi Pemeriksaan Regresi Visual untuk Migrasi Besar', date: 'Catatan Teknis', readTime: '4 mnt baca' },
        'dom-preserving-ai-translation': { title: 'Menjaga Struktur HTML/DOM pada Pipeline Terjemahan AI', date: 'Catatan Teknis', readTime: '5 mnt baca' },
        'rtl-enterprise-cms-migrations': { title: 'Menangani RTL Arab & Migrasi Multibahasa di CMS Enterprise', date: 'Catatan Teknis', readTime: '4 mnt baca' }
      }
    },
    ta: {
      nav: { about: 'அறிமுகம்', skills: 'திறன்கள்', experience: 'அனுபவம்', projects: 'திட்டங்கள்', writing: 'கட்டுரைகள்', contact: 'தொடர்பு', bento: 'பென்டோ', os: 'OS', resume: 'CV', downloadResume: 'சுயவிவரம் பதிவிறக்கு', previewResume: 'PDF முன்னோட்டம்', top: 'மேலே' },
      hero: { greet: 'வணக்கம், நான்', viewProjects: 'திட்டங்களைப் பார்க்க', downloadResume: 'சுயவிவரம் பதிவிறக்கு', getInTouch: 'தொடர்பு கொள்ள' },
      eyebrow: { about: '01 // என்னைப் பற்றி', skills: '02 // திறன்கள் & தொழில்நுட்பம்', experience: '03 // அனுபவம் & கல்வி', projects: '04 // முக்கிய திட்டங்கள்', writing: '05 // கட்டுரைகள் & குறிப்புகள்', contact: '06 // தொடர்பு' },
      heading: { about: 'நிறுவன வலைத்தளத் திறனும் நடைமுறை தானியக்கமும்', skills: 'நான் தினமும் பயன்படுத்தும் கருவிகள்', experience: 'பணிப் பயணம்', projects: 'தேர்ந்தெடுக்கப்பட்ட திட்டங்கள்', writing: 'தொழில்நுட்பக் கட்டுரைகள் & குறிப்புகள்', contact: 'நம்பகமானவற்றை ஒன்றாக உருவாக்குவோம்' },
      sub: {
        skills: 'Frontend உருவாக்கம், நிறுவன CMS நிர்வாகம், தானியங்கி காட்சி சோதனை மற்றும் சர்வர் செயல்பாடுகள்.',
        projects: 'நிறுவன அளவில் உருவாக்கப்பட்ட வலைத்தளங்கள், சோதனைக் கருவிகள் மற்றும் தானியக்க வழிகள்.',
        writing: 'பெரிய வலை இடமாற்றம், DOM பாதுகாப்பு கொண்ட AI மொழிபெயர்ப்பு மற்றும் காட்சி QA அனுபவங்கள்.',
        contact: 'Web Engineering, Automation Tooling, CMS Architecture அல்லது புதிய வாய்ப்புகள் பற்றி பேசலாம்.'
      },
      contact: { email: 'மின்னஞ்சல்', phone: 'தொலைபேசி', location: 'இடம்', copy: 'நகலெடு', name: 'முழுப் பெயர்', emailField: 'மின்னஞ்சல் முகவரி', subject: 'தலைப்பு', message: 'செய்தி', verify: 'விரைவு சரிபார்ப்பு', slide: 'சரிபார்க்க வலதுபுறம் இழுக்கவும் →', send: 'செய்தி அனுப்பு', pName: 'உங்கள் பெயர்', pEmail: 'you@example.com', pSubject: 'எதைப் பற்றி பேச விரும்புகிறீர்கள்?', pMessage: 'உங்கள் திட்டம் அல்லது கேள்வியைப் பற்றி எழுதுங்கள்...' },
      footer: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      cats: { All: 'அனைத்தும்', 'Enterprise Web': 'நிறுவன வலை', 'Automation & QA': 'தானியக்கம் & QA', 'AI & Localisation': 'AI & மொழிபெயர்ப்பு' },
      profile: {
        role: 'வலை & தானியக்கப் பொறியாளர்',
        statusText: 'சென்னை, இந்தியா · வலை & தானியக்கப் பொறியாளர்',
        heroSummary: 'Zoho Corporation-இன் ManageEngine Webmaster குழுவில் (Pinakin InfoTech வழியாக) வலை & தானியக்கப் பொறியாளர். 5,000+ நிறுவன வலைப்பக்கங்களை உருவாக்கி பராமரித்து, உலகளாவிய மொழிபெயர்ப்பு மற்றும் Python, OpenAI API, Playwright தானியக்கத்தைச் செயல்படுத்துகிறேன்.',
        aboutParagraphs: [
          'Zoho Corporation-இன் ManageEngine Webmaster குழுவில் (Pinakin InfoTech Pvt. Ltd. வழியாக) 2+ ஆண்டுகள் அனுபவம் கொண்ட வலை & தானியக்கப் பொறியாளர் நான்.',
          'Drupal மற்றும் OpenCms மூலம் HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, jQuery பயன்படுத்தி 5,000+ நிறுவனப் பக்கங்களை உருவாக்கி, அரபிக் (RTL), சீன, வியட்நாமிய, இந்தோனேசிய மொழி இடமாற்றங்களை முன்னின்று நடத்தினேன்.',
          'HTML/DOM அமைப்பைப் பாதுகாக்கும் Python + OpenAI API மொழிபெயர்ப்புக் குழாய் மற்றும் Playwright + pixelmatch காட்சிப் பிழைச் சோதனைக் கருவி ஆகியவற்றை உருவாக்கியுள்ளேன்.'
        ],
        facts: { Location: 'இடம்', Experience: 'அனுபவம்', 'Current Role': 'தற்போதைய பணி', Education: 'கல்வி', Languages: 'மொழிகள்' },
        highlights: [
          { value: '5,000+', label: 'உருவாக்கிய & பராமரித்த பக்கங்கள்' },
          { value: '4 மொழிகள்', label: 'அரபிக் RTL, சீனம், வியட்நாமிய, இந்தோனேசிய' },
          { value: '2+ ஆண்டு', label: 'Webmaster & தானியக்க அனுபவம்' }
        ]
      },
      skillGroups: [
        { title: 'Frontend & வலை', description: 'பதிலளிக்கும் இடைமுகங்கள் & வலைத் தரநிலைகள்' },
        { title: 'நிறுவன CMS', description: 'பெரிய அளவிலான நிர்வாகம் & மொழி இடமாற்றம்' },
        { title: 'தானியக்கம் & சோதனை', description: 'AI செயல்முறை & தானியங்கி காட்சி QA' },
        { title: 'Backend & செயல்பாடுகள்', description: 'சர்வர் ஸ்கிரிப்டிங் & தயாரிப்பு ஆதரவு' }
      ],
      projects: {
        'manageengine-platform': { title: 'ManageEngine நிறுவன வலைத்தளம் & உலகளாவிய மொழிபெயர்ப்பு', summary: 'Drupal மற்றும் OpenCms மூலம் 5,000+ நிறுவன வலைப்பக்கங்களை உருவாக்கி அரபிக் RTL, சீனம், வியட்நாமிய, இந்தோனேசிய மொழிகளில் இடமாற்றம்.' },
        'visual-regression-tool': { title: 'தானியங்கி காட்சிப் பிழைச் சோதனைக் கருவி', summary: 'Playwright மற்றும் pixelmatch கொண்டு list.txt தொகுப்பு URL சோதனை மற்றும் தனி HTML அறிக்கையை உருவாக்கும் கருவி.' },
        'ai-translation-pipeline': { title: 'AI அடிப்படையிலான வலைப்பக்க மொழிபெயர்ப்புக் குழாய்', summary: 'HTML/DOM அமைப்பைப் பாதுகாத்து சீன மொழிக்கு தானியங்கியாக மொழிபெயர்க்கும் Python + OpenAI API சர்வர் குழாய்.' },
        'language-checker': { title: 'Language Checker — பல மொழி QA ஸ்கேனர்', summary: 'Python மற்றும் Lingua கொண்டு தவறான மொழி அல்லது எழுத்துப் பிழைகளைத் துல்லிய மதிப்பீட்டுடன் கண்டறிந்து CSV ஏற்றுமதி செய்யும் கருவி.' },
        'redirect-rule-checker': { title: 'Redirect Rule Checker — NGINX வழிமாற்று விதி சரிபார்ப்பான்', summary: 'அட்டவணை/CSV URL-களை NGINX rewrite விதிகளாக (301/302) மாற்றி, சரிபார்த்து, வரலாறு ஒப்பிட்டு, CSV அறிக்கை ஏற்றுமதி செய்யும் Python வலைச் செயலி.' }
      },
      posts: {
        'visual-regression-migrations': { title: 'பெரிய வலை இடமாற்றங்களில் காட்சிப் பிழைச் சோதனையைத் தானியங்குபடுத்துதல்', date: 'தொழில்நுட்பக் குறிப்பு', readTime: '4 நிமிட வாசிப்பு' },
        'dom-preserving-ai-translation': { title: 'AI வலை மொழிபெயர்ப்பில் HTML/DOM அமைப்பைப் பாதுகாத்தல்', date: 'தொழில்நுட்பக் குறிப்பு', readTime: '5 நிமிட வாசிப்பு' },
        'rtl-enterprise-cms-migrations': { title: 'நிறுவன CMS-இல் அரபிக் RTL & பல மொழி இடமாற்றம்', date: 'தொழில்நுட்பக் குறிப்பு', readTime: '4 நிமிட வாசிப்பு' }
      }
    }
  };

  let originalData = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function applyDataTranslation(code) {
    const app = window.PortfolioAPI;
    if (!app || !app.data) return;
    if (!originalData) originalData = clone(app.data);

    const fresh = clone(originalData);
    const dict = UI[code] || UI.en;

    if (code !== 'en' && dict.profile) {
      fresh.profile.role = dict.profile.role;
      fresh.profile.statusText = dict.profile.statusText;
      fresh.profile.heroSummary = dict.profile.heroSummary;
      if (dict.profile.aboutParagraphs) fresh.profile.aboutParagraphs = dict.profile.aboutParagraphs;
      if (dict.profile.facts) {
        fresh.profile.quickFacts = fresh.profile.quickFacts.map((f) => ({
          label: dict.profile.facts[f.label] || f.label,
          value: f.value
        }));
      }
      if (dict.profile.highlights) fresh.highlights = dict.profile.highlights;
    }

    if (code !== 'en' && dict.skillGroups) {
      fresh.skillGroups = fresh.skillGroups.map((g, i) => ({
        ...g,
        title: (dict.skillGroups[i] && dict.skillGroups[i].title) || g.title,
        description: (dict.skillGroups[i] && dict.skillGroups[i].description) || g.description
      }));
    }

    if (code !== 'en' && dict.projects) {
      fresh.projects = fresh.projects.map((p) => {
        const tp = dict.projects[p.id];
        return tp ? { ...p, title: tp.title || p.title, summary: tp.summary || p.summary } : p;
      });
    }

    if (code !== 'en' && dict.posts) {
      fresh.posts = fresh.posts.map((post) => {
        const tp = dict.posts[post.id];
        return tp ? { ...post, title: tp.title || post.title, date: tp.date || post.date, readTime: tp.readTime || post.readTime } : post;
      });
    }

    Object.assign(app.data, fresh);
  }

  function applyStaticText(code) {
    const t = UI[code] || UI.en;
    const set = (selector, text) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.textContent = text;
      });
    };
    const setFirstTextNode = (el, text) => {
      if (!el) return;
      const span = el.querySelector('span');
      if (span) span.textContent = text;
      else el.textContent = text;
    };

    const navMap = [
      ['#about', t.nav.about],
      ['#skills', t.nav.skills],
      ['#experience', t.nav.experience],
      ['#projects', t.nav.projects],
      ['#writing', t.nav.writing],
      ['#contact', t.nav.contact]
    ];
    navMap.forEach(([href, text]) => {
      set(`.nav-link[href="${href}"], .mobile-nav-link[href="${href}"], .footer-links a[href="${href}"]`, text);
    });

    setFirstTextNode(document.getElementById('bento-mode-toggle'), t.nav.bento);
    setFirstTextNode(document.getElementById('os-mode-toggle'), t.nav.os);
    setFirstTextNode(document.getElementById('resume-preview-btn'), t.nav.resume);
    setFirstTextNode(document.querySelector('.mobile-resume-btn'), t.nav.downloadResume);
    const mobilePreview = document.getElementById('mobile-resume-preview-btn');
    if (mobilePreview) mobilePreview.textContent = t.nav.previewResume;
    const footerResume = document.querySelector('.footer-links a[download]');
    if (footerResume) footerResume.textContent = t.nav.resume;

    const heroTitle = document.querySelector('.hero-title');
    const heroName = document.getElementById('hero-name');
    if (heroTitle && heroName && heroTitle.firstChild) {
      heroTitle.firstChild.textContent = `${t.hero.greet} `;
    }
    setFirstTextNode(document.querySelector('.hero-cta .btn-primary'), t.hero.viewProjects);
    setFirstTextNode(document.querySelector('.hero-cta .btn-secondary'), t.hero.downloadResume);
    const ghostBtn = document.querySelector('.hero-cta .btn-ghost');
    if (ghostBtn) ghostBtn.textContent = t.hero.getInTouch;

    ['about', 'skills', 'experience', 'projects', 'writing', 'contact'].forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      const eb = sec.querySelector('.section-eyebrow');
      const hd = sec.querySelector('.section-title');
      const sb = sec.querySelector('.section-subtitle');
      if (eb && t.eyebrow[id]) eb.textContent = t.eyebrow[id];
      if (hd && t.heading[id]) hd.textContent = t.heading[id];
      if (sb && t.sub[id]) sb.textContent = t.sub[id];
    });

    const cards = document.querySelectorAll('.contact-card-label');
    if (cards[0]) cards[0].textContent = t.contact.email;
    if (cards[1]) cards[1].textContent = t.contact.phone;
    if (cards[2]) cards[2].textContent = t.contact.location;

    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn && copyBtn.textContent !== 'Copied!') copyBtn.textContent = t.contact.copy;

    const setLbl = (forId, txt) => {
      const el = document.querySelector(`label[for="${forId}"]`);
      if (el) el.textContent = txt;
    };
    const setPh = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('placeholder', txt);
    };
    setLbl('form-name', t.contact.name);
    setLbl('form-email', t.contact.emailField);
    setLbl('form-subject', t.contact.subject);
    setLbl('form-message', t.contact.message);
    setLbl('form-verify-range', t.contact.verify);
    setPh('form-name', t.contact.pName);
    setPh('form-email', t.contact.pEmail);
    setPh('form-subject', t.contact.pSubject);
    setPh('form-message', t.contact.pMessage);

    const verifyTrack = document.getElementById('form-verify-track');
    const verifyLbl = document.getElementById('form-verify-label');
    if (verifyLbl && (!verifyTrack || verifyTrack.getAttribute('data-verified') !== 'true')) {
      verifyLbl.textContent = t.contact.slide;
    }
    setFirstTextNode(document.getElementById('form-submit-btn'), t.contact.send);

    const footerCopy = document.querySelector('.footer-copy');
    const yearEl = document.getElementById('current-year');
    if (footerCopy && yearEl) {
      const year = yearEl.textContent || '2026';
      footerCopy.innerHTML = `© <span id="current-year">${year}</span> · ${t.footer}`;
    }

    document.querySelectorAll('#project-filters .filter-btn').forEach((btn) => {
      const cat = btn.getAttribute('data-category');
      if (cat && t.cats[cat]) btn.textContent = t.cats[cat];
    });
  }

  function applyLanguage(code, persist) {
    const lang = LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
    document.documentElement.setAttribute('lang', lang.code);
    document.documentElement.setAttribute('dir', lang.dir);

    applyDataTranslation(lang.code);
    if (window.PortfolioAPI && typeof window.PortfolioAPI.rerenderContent === 'function') {
      window.PortfolioAPI.rerenderContent();
    }
    if (window.PortfolioBento && typeof window.PortfolioBento.refresh === 'function') {
      window.PortfolioBento.refresh();
    }
    if (window.PortfolioOS && typeof window.PortfolioOS.refresh === 'function') {
      window.PortfolioOS.refresh();
    }
    applyStaticText(lang.code);

    const shortEl = document.getElementById('lang-code-label');
    if (shortEl) shortEl.textContent = lang.short;

    document.querySelectorAll('.lang-option, .mobile-lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang.code;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (persist) {
      try {
        localStorage.setItem('sd-lang', lang.code);
      } catch (err) {}
      const app = window.PortfolioAPI;
      if (app && app.showToast) {
        app.showToast(`Language switched to ${lang.name}`);
      }
    }
  }

  function initLanguageSwitcher() {
    const toggleBtn = document.getElementById('lang-toggle');
    const dropdown = document.getElementById('lang-dropdown');
    const mobileGrid = document.getElementById('mobile-lang-grid');
    if (!toggleBtn || !dropdown) return;

    dropdown.innerHTML = LANGUAGES.map(
      (l) => `
        <button type="button" class="lang-option" role="menuitemradio" data-lang="${l.code}" aria-pressed="false">
          <span class="lang-flag">${FLAGS[l.code]}</span>
          <span class="lang-name">${l.name}</span>
          <span class="lang-check" aria-hidden="true">${CHECK_SVG}</span>
        </button>`
    ).join('');

    if (mobileGrid) {
      mobileGrid.innerHTML = LANGUAGES.map(
        (l) => `
          <button type="button" class="mobile-lang-btn" data-lang="${l.code}" aria-pressed="false">
            <span class="lang-flag">${FLAGS[l.code]}</span>
            <span>${l.short}</span>
          </button>`
      ).join('');
    }

    const close = () => {
      dropdown.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
    };

    toggleBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = dropdown.hidden;
      dropdown.hidden = !willOpen;
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
    });

    dropdown.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'), true);
        close();
      });
    });

    if (mobileGrid) {
      mobileGrid.querySelectorAll('[data-lang]').forEach((btn) => {
        btn.addEventListener('click', () => {
          applyLanguage(btn.getAttribute('data-lang'), true);
        });
      });
    }

    document.addEventListener('click', (event) => {
      if (!dropdown.hidden && !dropdown.contains(event.target) && !toggleBtn.contains(event.target)) {
        close();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !dropdown.hidden) {
        close();
        toggleBtn.focus();
      }
    });

    let saved = 'en';
    try {
      const stored = localStorage.getItem('sd-lang');
      if (stored && LANGUAGES.some((l) => l.code === stored)) saved = stored;
    } catch (err) {}

    if (saved !== 'en') {
      applyLanguage(saved, false);
    } else {
      document.querySelectorAll('[data-lang="en"]').forEach((btn) => {
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
      });
    }
  }

  window.PortfolioI18n = {
    languages: LANGUAGES,
    setLanguage: (code) => applyLanguage(code, true)
  };

  document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
})();
