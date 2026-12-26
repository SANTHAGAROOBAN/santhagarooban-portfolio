const PORTFOLIO_DATA = {
  profile: {
    name: 'Santhagarooban D',
    role: 'Web & Automation Engineer',
    location: 'Chennai, INDIA',
    email: 'santhagarooban2608@gmail.com',
    phone: '+91-7604975922',
    phoneHref: '+917604975922',
    experienceLabel: '2+ Years',
    resumePath: 'assets/Santhagarooban_D_Resume.pdf',
    statusText: 'Chennai, India · Web & Automation Engineer',
    heroSummary:
      'Web & Automation Engineer on the ManageEngine Webmaster team at Zoho Corporation (via Pinakin InfoTech). I build and govern 5,000+ enterprise web pages, lead global localisation migrations, and engineer Python, OpenAI API, and Playwright automation pipelines.',
    aboutParagraphs: [
      'I am a Web & Automation Engineer with 2+ years of hands-on experience working on the ManageEngine Webmaster team at Zoho Corporation (via Pinakin InfoTech Pvt. Ltd.). My day-to-day focus sits at the intersection of enterprise web development, structural governance, and engineering automation.',
      'Across Drupal and OpenCms, I have developed, maintained, and deployed 5,000+ enterprise web pages using HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, and jQuery. I also lead regional migrations and website localisation across Arabic (RTL), Chinese, Vietnamese, and Indonesian markets—ensuring layout fidelity, RTL accuracy, and consistent messaging.',
      'Whenever repetitive workflows slow teams down, I build tooling to automate them. Notable examples include a Python + OpenAI API pipeline that translates webpages while preserving HTML/DOM structure, and a Playwright + pixelmatch visual regression testing tool with batch URL auditing and a standalone HTML diff report.'
    ],
    quickFacts: [
      { label: 'Location', value: 'Chennai, INDIA' },
      { label: 'Experience', value: '2+ Years (Nov 2024 – Present)' },
      { label: 'Current Role', value: 'Pinakin InfoTech (Zoho Corp.)' },
      { label: 'Education', value: 'B.E. CSE (2024)' },
      { label: 'Languages', value: 'English' }
    ],

    socialLinks: [
      { label: 'GitHub', url: '', icon: 'github' },
      { label: 'LinkedIn', url: '', icon: 'linkedin' }
    ],

    formEndpoint: 'https://formsubmit.co/ajax/3572a504f754898eca3ed4fd2542b4a4'
  },

  highlights: [
    { value: '5,000+', label: 'Enterprise pages built & maintained' },
    { value: '4 Locales', label: 'Arabic RTL, Chinese, Vietnamese & Indonesian' },
    { value: '2+ Years', label: 'Webmaster & automation experience' }
  ],

  skillGroups: [
    {
      title: 'Frontend & Web',
      description: 'Responsive interfaces, standards & interactive UI',
      icon: 'code',
      skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'jQuery', 'Web Development']
    },
    {
      title: 'Enterprise CMS',
      description: 'Large-scale governance & multi-locale migrations',
      icon: 'layers',
      skills: ['Drupal', 'OpenCms']
    },
    {
      title: 'Automation & Testing',
      description: 'AI workflows & programmatic visual QA',
      icon: 'cpu',
      skills: ['Python', 'Automation', 'Playwright', 'Regression Testing (pixelmatch)', 'OpenAI API']
    },
    {
      title: 'Backend & Operations',
      description: 'Server-side scripting & production support',
      icon: 'terminal',
      skills: ['Node.js', 'Shell / Bash', 'SSH', 'Server-Side Operations']
    }
  ],

  timeline: [
    {
      type: 'experience',
      badge: 'Experience',
      title: 'Web & Automation Engineer',
      organization: 'Pinakin InfoTech Pvt. Ltd.',
      subtext: 'Client: Zoho Corporation (ManageEngine Webmaster Team)',
      period: 'Nov 2024 – Present',
      highlights: [
        'Develop, maintain, and deploy 5,000+ enterprise web pages across ManageEngine products using Drupal, OpenCms, HTML5, CSS3, and JavaScript.',
        'Localise and migrate global web assets across Arabic (RTL), Chinese, Vietnamese, and Indonesian markets.',
        'Built a Python and OpenAI API pipeline to automate Chinese webpage translation while preserving DOM structure.',
        'Built a visual regression testing tool using Playwright, Node.js, and pixelmatch to audit page migrations.',
        'Manage backend server environments for automation scripts and support ManageEngine product teams on production web issues.'
      ],
      tags: ['Drupal', 'OpenCms', 'JavaScript', 'Python', 'Playwright', 'pixelmatch', 'OpenAI API', 'Bash / SSH']
    },
    {
      type: 'education',
      badge: 'Education',
      title: 'B.E. in Computer Science and Engineering',
      organization: 'IFET College of Engineering, Villupuram',
      subtext: 'Undergraduate Degree in Computer Science',
      period: '2024',
      highlights: [
        'Completed Bachelor of Engineering in Computer Science and Engineering, building strong foundations in web development, scripting, and software engineering.'
      ],
      tags: ['Computer Science', 'Web Engineering', 'Programming']
    }
  ],

  projectCategories: ['All', 'Enterprise Web', 'Automation & QA', 'AI & Localisation'],

  projects: [
    {
      id: 'manageengine-platform',
      title: 'ManageEngine Enterprise Web Platform & Global Localisation',
      category: 'Enterprise Web',
      scope: 'Zoho Corporation · Enterprise Scale',
      cover: 'assets/projects/enterprise-web.svg',
      coverAlt: 'Illustration of ManageEngine enterprise CMS web pages and global locale badges for Arabic RTL, Chinese, Vietnamese, and Indonesian',
      summary:
        'Developed, maintained, and deployed 5,000+ enterprise web pages across Drupal and OpenCms while leading multi-locale migrations including Arabic RTL, Chinese, Vietnamese, and Indonesian.',
      overview:
        'Operated inside the core ManageEngine Webmaster team governing structural integrity, centralised web standards, and reliable deployment workflows across multiple product web properties.',
      highlights: [
        'Developed, maintained, and deployed 5,000+ enterprise web pages across multiple ManageEngine products using Drupal and OpenCms.',
        'Led regional migrations and localisation across global markets, including Arabic (RTL), Chinese, Vietnamese, and Indonesian, ensuring layout accuracy and content consistency.',
        'Operated within the core webmaster team governing structural integrity, centralised web standards, and deployment workflows across ManageEngine web properties.',
        'Collaborated with multiple ManageEngine product teams to resolve production issues and deliver custom frontend solutions using HTML5, CSS3, JavaScript (ES6+), and jQuery.'
      ],
      techStack: ['Drupal', 'OpenCms', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'jQuery'],
      visibilityNote: 'Enterprise client project — source code and internal deployment dashboards are private.',
      liveUrl: '',
      repoUrl: ''
    },
    {
      id: 'visual-regression-tool',
      title: 'Automated Visual Regression Testing Tool',
      category: 'Automation & QA',
      scope: 'Node.js · Playwright · pixelmatch',
      cover: 'assets/projects/visual-regression.svg',
      coverAlt: 'Illustration of baseline screenshot, candidate screenshot, and pixelmatch diff report generated from a list.txt batch CLI run',
      summary:
        'Engineered a Playwright and pixelmatch tool with batch URL processing (list.txt) and a standalone HTML audit dashboard to catch CSS and layout regressions before release.',
      overview:
        'Large-scale webpage migrations make manual visual QA slow and error-prone. This tool programmatically captures before-and-after screenshots, highlights exact pixel diffs, and outputs a shareable standalone HTML report.',
      highlights: [
        'Engineered an automated visual regression testing tool using Playwright and pixelmatch to programmatically audit layout consistency across large-scale ManageEngine webpage migrations.',
        'Built batch URL processing (list.txt) and a standalone HTML audit dashboard to compare before-and-after screenshots and highlight visual diffs.',
        'Eliminated repetitive manual QA checks and caught CSS/layout regressions before production releases.'
      ],
      techStack: ['JavaScript (ES6+)', 'Node.js', 'Playwright', 'pixelmatch', 'HTML5', 'CSS3'],
      visibilityNote: 'Internal engineering tool built for migration audits — architecture details available upon discussion.',
      liveUrl: '',
      repoUrl: ''
    },
    {
      id: 'ai-translation-pipeline',
      title: 'AI-Driven Webpage Translation & Localisation Pipeline',
      category: 'AI & Localisation',
      scope: 'Python · OpenAI API · Server Ops',
      cover: 'assets/projects/ai-translation.svg',
      coverAlt: 'Illustration showing HTML/DOM source passing through a Python and OpenAI API pipeline to produce localised Chinese HTML with intact structure',
      summary:
        'Built a server-side Python and OpenAI API automation pipeline to translate enterprise webpages into Chinese while preserving HTML/DOM structure and cutting manual turnaround time.',
      overview:
        'Translating complex marketing and product pages manually risks broken tags, attributes, and layout regressions. This backend pipeline parses HTML, sends only translatable text segments through the OpenAI API, and reconstructs valid DOM output cleanly on managed server environments.',
      highlights: [
        'Engineered and deployed a server-side Python automation pipeline using the OpenAI API to automatically translate and localise global ManageEngine web assets into Chinese pages while preserving HTML/DOM structure.',
        'Managed backend server environments to host automation scripts, support dynamic page rendering, and optimise backend logic for ManageEngine web properties.',
        'Reduced manual localisation turnaround time and accelerated international market rollouts.'
      ],
      techStack: ['Python', 'OpenAI API', 'HTML Parsing', 'Bash', 'SSH', 'Server-Side Operations'],
      visibilityNote: 'Internal server-side automation pipeline — happy to walk through the parsing and prompt-safety design.',
      liveUrl: '',
      repoUrl: ''
    },
    {
      id: 'language-checker',
      title: 'Language Checker — Multi-Locale Content QA Scanner',
      category: 'AI & Localisation',
      scope: 'Python · Lingua · Localisation QA',
      cover: 'assets/projects/language-checker.svg',
      coverAlt: 'Illustration of Language Checker scanning 717 localised pages with Python and Lingua to flag wrong-language and foreign-script content with confidence scores',
      summary:
        'Built a Python web app powered by the Lingua language detection library to scan localised enterprise pages and catch wrong-language or foreign-script leaks across titles, meta tags, alt text, and body content.',
      overview:
        'Each regional locale (English variants, Arabic, French, German, Spanish, Italian, Traditional Chinese, and more) is only allowed to contain its own language plus English. Language Checker scans entire locale trees on demand, flags unexpected languages with confidence scores, and gives teams fast filtering, ignore triage, and CSV exports.',
      highlights: [
        'Built a multi-locale rules dashboard covering global regions (/en/, /uk/, /au/, /in/, /za/, /ca/, /eu/, /ar/, /fr/, /de/, /es/, /it/, /tw/) with per-locale allowed-language policies.',
        'Used Python and the Lingua library to scan hundreds of pages per locale (e.g., 717/717 pages) and flag both wrong-language and foreign-script leaks with confidence scores across title, meta, alt, and page text.',
        'Designed a triage workflow with filters for Severity, Type, Detected language, URL substring, New only, and Show ignored, alongside one-click Ignore actions and Export CSV reports.'
      ],
      techStack: ['Python', 'Lingua', 'HTML5', 'CSS3', 'JavaScript', 'CSV Export'],
      visibilityNote: 'Internal localisation QA web application — demo below uses synthetic sample rows.',
      liveUrl: '',
      repoUrl: ''
    },
    {
      id: 'redirect-rule-checker',
      title: 'Redirect Rule Checker — NGINX Rewrite Generator & Audit Suite',
      category: 'Automation & QA',
      scope: 'Python · NGINX · SQLite · CSV Export',
      cover: 'assets/projects/redirect-rule-checker.svg',
      coverAlt: 'Illustration of Redirect Rule Checker showing a 5/5 passing redirect audit run with 301 status badges, response times, and generated NGINX rewrite rules',
      summary:
        'Built a Python web application to convert spreadsheet/CSV URL pairs into exact-match NGINX rewrite rules (301/302), verify redirects across staging and production hosts, track saved run history, compare runs, and export CSV audit reports.',
      overview:
        'Large website migrations require generating and verifying dozens or hundreds of NGINX redirects without typos or missed chains. Redirect Rule Checker streamlines the entire lifecycle across four tabs—Generator, Checker, History, and Compare—with one-click retesting, status code and latency reporting, and failure-only exports.',
      highlights: [
        'Built a Generator tab that parses Excel / Google Sheets pastes (auto-ignoring extra columns like Delete Old URL), single rules, or bulk CSV files into exact-match 301 permanent or 302 redirect NGINX rewrite statements.',
        'Engineered a Checker workflow accepting raw nginx config, pasted lists, or uploaded files with quick target-domain switching (local, staging, production), live status-code verification (e.g., 301), final-destination tracking, and response time measurement (ms).',
        'Added persistent History & Compare views so teams can retest failures, inspect pass/fail deltas between baseline and post-deploy runs, filter by URL or reason, prune old runs, and export full or failure-only CSV reports.'
      ],
      techStack: ['Python', 'NGINX', 'SQLite', 'HTML5', 'CSS3', 'JavaScript', 'CSV Export'],
      visibilityNote: 'Internal migration QA tool — interactive demo below uses synthetic example.com URLs.',
      liveUrl: '',
      repoUrl: ''
    }
  ],

  posts: [
    {
      id: 'visual-regression-migrations',
      title: 'Automating Visual Regression Checks for Large-Scale Web Migrations',
      date: 'Technical Note',
      readTime: '4 min read',
      tags: ['Playwright', 'pixelmatch', 'Node.js'],
      excerpt:
        'How batch URL processing, deterministic screenshots, and a standalone HTML diff report replace tedious manual QA during enterprise migrations.',
      note: 'Engineering field note based on production web migration workflows.',
      url: '',
      sections: [
        {
          heading: 'Why manual visual checks break down at scale',
          body: 'When migrating hundreds or thousands of product pages, subtle CSS regressions—shifted buttons, collapsed spacing, broken responsive grids—easily slip past quick human spot checks. Automating screenshot diffs removes guesswork and frees reviewers to inspect only what actually changed.'
        },
        {
          heading: 'Batch URL auditing with a simple workflow',
          body: 'Feeding a plain list.txt manifest into a Node.js + Playwright script keeps adoption friction low. For every route, the tool captures a baseline and candidate viewport screenshot, waits for network/font stability, and runs pixelmatch to produce a highlighted diff image.'
        },
        {
          heading: 'Sample pipeline command',
          code: 'node audit.js --urls list.txt --threshold 0.1 --report report.html'
        },
        {
          heading: 'Making diffs actionable with an HTML audit dashboard',
          body: 'Generating a standalone HTML report lets product teams and webmasters review before, after, and diff views side-by-side in any browser—no extra infrastructure required—catching visual regressions before production releases.'
        }
      ]
    },
    {
      id: 'dom-preserving-ai-translation',
      title: 'Preserving HTML/DOM Structure in AI Webpage Translation Pipelines',
      date: 'Technical Note',
      readTime: '5 min read',
      tags: ['Python', 'OpenAI API', 'Localisation'],
      excerpt:
        'Lessons from isolating translatable text nodes from HTML markup so automated LLM translations accelerate rollouts without breaking page structure.',
      note: 'Engineering field note based on production web migration workflows.',
      url: '',
      sections: [
        {
          heading: 'The hidden risk of translating raw HTML',
          body: 'Passing full HTML files directly into an LLM often leads to altered class names, missing closing tags, or broken inline attributes. For enterprise product pages, even one mutated selector can disrupt CSS or JavaScript behavior.'
        },
        {
          heading: 'Parse first, translate text nodes only',
          body: 'A reliable Python pipeline parses the document tree, extracts only human-readable text segments (plus safe metadata like alt text or titles), sends structured batches to the OpenAI API, and maps translated strings right back into the original DOM nodes.'
        },
        {
          heading: 'Practical safeguards',
          body: 'Keeping script/style blocks untouched, validating tag balance after reconstruction, and running scripts on controlled server-side environments via Bash/SSH dramatically shortens localisation turnaround while keeping pages production-ready.'
        }
      ]
    },
    {
      id: 'rtl-enterprise-cms-migrations',
      title: 'Handling Arabic RTL & Multi-Locale Migrations in Enterprise CMS',
      date: 'Technical Note',
      readTime: '4 min read',
      tags: ['RTL', 'Drupal', 'OpenCms'],
      excerpt:
        'Key layout checks—directional CSS, icon mirroring, typography, and structural governance—for shipping Arabic, Chinese, Vietnamese, and Indonesian pages cleanly.',
      note: 'Engineering field note based on production web migration workflows.',
      url: '',
      sections: [
        {
          heading: 'RTL is more than dir="rtl"',
          body: 'Flipping document direction fixes base text flow, but directional icons, asymmetric margins, carousels, and breadcrumb arrows quickly expose hardcoded left/right styles. Preferring logical CSS properties (margin-inline-start, padding-inline-end) cuts RTL bugs drastically.'
        },
        {
          heading: 'Script-specific QA across CJK & Southeast Asian locales',
          body: 'Chinese, Vietnamese, and Indonesian pages vary significantly in word length and line height. Testing headers, navigation menus, and CTA buttons against expanded or compact copy ensures layouts stay balanced without clipping or wrapping awkwardly.'
        },
        {
          heading: 'Centralised governance keeps teams fast',
          body: 'Maintaining shared CMS templates, consistent web standards, and structured pre-release visual checks lets cross-functional product teams ship global updates faster while protecting brand and layout integrity.'
        }
      ]
    }
  ]
};
