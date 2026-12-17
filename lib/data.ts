// ─────────────────────────────────────────────────────────────
// Website content — services, industries, technology, FAQs.
// ─────────────────────────────────────────────────────────────

export type Service = {
  slug: string;
  title: string;
  desc: string;
  intro: string;
  challenges: string[];
  deliverables: string[];
  stack: string[];
  applications: string[];
};

export const services: Service[] = [
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    desc: 'Tailor-made software built around your workflows, not the other way round.',
    intro:
      'Off-the-shelf tools rarely fit how your business actually runs. We design and build software that matches your processes, integrates with the systems you already use and grows with you.',
    challenges: [
      'Teams juggling spreadsheets and disconnected tools',
      'Manual processes that slow growth and cause errors',
      'Legacy systems that are hard to maintain or extend',
      'Generic software that does not fit your workflow',
    ],
    deliverables: [
      'Requirement analysis and solution architecture',
      'Full-stack development with clean, documented code',
      'Third-party and API integrations',
      'Testing, deployment and post-launch support',
    ],
    stack: ['TypeScript', 'Node.js', 'Python', 'Java', 'PostgreSQL', 'Docker'],
    applications: ['Workflow automation', 'Internal tools & admin panels', 'Customer portals', 'Legacy modernisation'],
  },
  {
    slug: 'web-application-development',
    title: 'Web Application Development',
    desc: 'Fast, secure and SEO-ready websites and web apps that convert visitors into customers.',
    intro:
      'From marketing websites to complex SaaS platforms, we build responsive web experiences that load fast, rank well and are easy for your team to manage.',
    challenges: [
      'Slow, outdated websites that lose visitors',
      'Poor mobile experience and low search visibility',
      'No way for customers to self-serve online',
      'Platforms that cannot handle growing traffic',
    ],
    deliverables: [
      'Responsive websites and progressive web apps',
      'SaaS products and multi-tenant platforms',
      'CMS integration so your team can edit content',
      'Performance, SEO and accessibility optimisation',
    ],
    stack: ['React', 'Next.js', 'Angular', 'Node.js', 'Tailwind CSS', 'Headless CMS'],
    applications: ['Corporate websites', 'SaaS platforms', 'E-commerce stores', 'Booking & portal systems'],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    desc: 'Native and cross-platform Android and iOS apps people enjoy using.',
    intro:
      'We build mobile apps with smooth performance, intuitive design and reliable back-ends, and we handle the full journey through to Play Store and App Store launch.',
    challenges: [
      'Customers expect to reach you from their phone',
      'Field teams need tools that work on the move',
      'Building separately for Android and iOS doubles cost',
      'Existing apps with poor ratings and frequent crashes',
    ],
    deliverables: [
      'Cross-platform apps with Flutter or React Native',
      'Native Android (Kotlin) and iOS (Swift) development',
      'Push notifications, payments, maps and offline mode',
      'Store publishing, analytics and ongoing updates',
    ],
    stack: ['Flutter', 'React Native', 'Kotlin', 'Swift', 'Firebase', 'REST & GraphQL'],
    applications: ['Customer apps', 'Delivery & logistics apps', 'Field-force apps', 'On-demand service apps'],
  },
  {
    slug: 'erp-enterprise-solutions',
    title: 'ERP & Enterprise Solutions',
    desc: 'Unified platforms for finance, inventory, HR, sales and operations.',
    intro:
      'We build and customise ERP, CRM and HRMS systems that bring every department onto one platform, giving leadership real-time visibility and removing duplicate work.',
    challenges: [
      'Data scattered across departments and tools',
      'No real-time view of stock, sales or cash flow',
      'Time-consuming manual reporting',
      'Expensive licences for features you never use',
    ],
    deliverables: [
      'Custom ERP, CRM and HRMS modules',
      'Inventory, procurement and billing (GST-ready)',
      'Role-based access, approvals and audit trails',
      'Data migration and staff training',
    ],
    stack: ['Java', '.NET', 'Python', 'PostgreSQL', 'Odoo', 'Power BI'],
    applications: ['Manufacturing ERP', 'Distribution & inventory', 'HR & payroll', 'Sales CRM'],
  },
  {
    slug: 'fintech-solutions',
    title: 'Fintech Solutions',
    desc: 'Secure payment, lending and wealth platforms engineered for compliance.',
    intro:
      'Financial products demand security, accuracy and regulatory awareness. We build fintech platforms with bank-grade security practices and robust payment integrations.',
    challenges: [
      'Strict security and compliance requirements',
      'Complex integrations with banks and payment gateways',
      'High transaction volumes with zero tolerance for errors',
      'Manual KYC and loan processing',
    ],
    deliverables: [
      'Payment gateway and UPI integrations',
      'Digital lending, wallet and loan management systems',
      'e-KYC, document verification and risk workflows',
      'Encryption, audit logging and secure architecture',
    ],
    stack: ['Java', 'Spring Boot', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    applications: ['Loan management systems', 'Payment platforms', 'Digital wallets', 'Investment dashboards'],
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud & DevOps',
    desc: 'Scalable cloud infrastructure, CI/CD and monitoring that keep you online.',
    intro:
      'We migrate, architect and manage cloud infrastructure so your applications stay fast, secure and cost-efficient, with automated pipelines that ship updates safely.',
    challenges: [
      'Downtime and slow performance under load',
      'Rising, unpredictable cloud bills',
      'Manual deployments that break production',
      'No monitoring or backups in place',
    ],
    deliverables: [
      'Cloud migration to AWS, Azure or Google Cloud',
      'CI/CD pipelines and infrastructure as code',
      'Containerisation with Docker and Kubernetes',
      'Monitoring, backups and cost optimisation',
    ],
    stack: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform'],
    applications: ['Cloud migration', 'Auto-scaling architecture', 'DevOps automation', 'Managed hosting'],
  },
  {
    slug: 'ai-data-solutions',
    title: 'AI & Data Solutions',
    desc: 'AI assistants, automation and analytics that turn data into decisions.',
    intro:
      'We help businesses put AI to practical use: chatbots and assistants trained on your content, document automation, predictive analytics and dashboards leadership actually uses.',
    challenges: [
      'Valuable data locked in documents and databases',
      'Support teams overloaded with repetitive queries',
      'Decisions made on gut feel instead of data',
      'Unsure where AI can deliver real returns',
    ],
    deliverables: [
      'AI chatbots and assistants using large language models',
      'Document processing and intelligent automation',
      'Predictive models and recommendation engines',
      'Data pipelines and BI dashboards',
    ],
    stack: ['Python', 'OpenAI & Claude APIs', 'LangChain', 'TensorFlow', 'Power BI', 'BigQuery'],
    applications: ['Customer support bots', 'Document & invoice AI', 'Sales forecasting', 'Business intelligence'],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    desc: 'Research-led product design that makes software simple to use.',
    intro:
      'Good design reduces training, support costs and drop-offs. We research your users, map their journeys and design interfaces that are clear, consistent and on-brand.',
    challenges: [
      'Users abandon sign-up or checkout flows',
      'Interfaces that need training to use',
      'Inconsistent look and feel across products',
      'Ideas that need validating before building',
    ],
    deliverables: [
      'User research, journeys and wireframes',
      'High-fidelity UI design and interactive prototypes',
      'Design systems and component libraries',
      'Usability testing and UX audits',
    ],
    stack: ['Figma', 'FigJam', 'Adobe CC', 'Prototyping', 'Design systems', 'Usability testing'],
    applications: ['App & web redesigns', 'MVP prototypes', 'Dashboard design', 'Brand-aligned design systems'],
  },
];

export const solutions: { title: string; desc: string; service: string }[] = [
  { title: 'Business Websites', desc: 'Fast, SEO-ready company websites with lead capture and WhatsApp integration.', service: 'web-application-development' },
  { title: 'E-commerce Platforms', desc: 'Online stores with catalogues, payments, order tracking and admin dashboards.', service: 'web-application-development' },
  { title: 'CRM & Sales Automation', desc: 'Track leads, follow-ups and deals with automated reminders and reports.', service: 'erp-enterprise-solutions' },
  { title: 'ERP & Inventory Management', desc: 'Stock, purchase, billing and GST-ready accounting in one place.', service: 'erp-enterprise-solutions' },
  { title: 'HRMS & Payroll', desc: 'Attendance, leave, payroll and employee self-service portals.', service: 'erp-enterprise-solutions' },
  { title: 'School & Learning Management', desc: 'Admissions, fees, attendance, online classes and parent apps.', service: 'custom-software-development' },
  { title: 'Hospital & Clinic Management', desc: 'Appointments, patient records, billing and pharmacy modules.', service: 'custom-software-development' },
  { title: 'Loan & Payment Platforms', desc: 'Digital lending, EMI management, UPI and payment gateway integration.', service: 'fintech-solutions' },
  { title: 'On-demand & Delivery Apps', desc: 'Customer, partner and admin apps with live tracking and payments.', service: 'mobile-app-development' },
  { title: 'AI Chatbots & Assistants', desc: '24/7 assistants for websites and WhatsApp, trained on your business content.', service: 'ai-data-solutions' },
  { title: 'Dashboards & Business Intelligence', desc: 'Real-time KPIs and reports drawn from all your business data.', service: 'ai-data-solutions' },
  { title: 'Cloud Migration & Hosting', desc: 'Move to the cloud with zero-downtime migration and managed monitoring.', service: 'cloud-devops' },
];

export const process: [string, string][] = [
  ['Discover', 'We understand your goals, users and constraints, then define scope, timelines and a clear estimate.'],
  ['Architect', 'We design the system, user experience and technology plan before a single line of code is written.'],
  ['Engineer', 'Agile sprints with regular demos, code reviews and testing, so you see progress every week.'],
  ['Evolve', 'Launch, monitoring, support and continuous improvement as your business grows.'],
];

export const industries: { title: string; desc: string; points: string[] }[] = [
  {
    title: 'Fintech & Banking',
    desc: 'Secure payment, lending and wealth platforms built for scale and compliance.',
    points: ['Loan origination & management', 'UPI and payment gateway integration', 'e-KYC and risk workflows', 'Investment and portfolio dashboards'],
  },
  {
    title: 'Education & EdTech',
    desc: 'Learning platforms and school systems for institutions, tutors and students.',
    points: ['Learning management systems', 'Admissions, fees & attendance', 'Live classes and assessments', 'Parent & student mobile apps'],
  },
  {
    title: 'Healthcare',
    desc: 'Patient-centred software that keeps clinics and hospitals running smoothly.',
    points: ['Hospital & clinic management', 'Online appointments & teleconsultation', 'Electronic health records', 'Pharmacy and lab billing'],
  },
  {
    title: 'Retail & E-commerce',
    desc: 'Omnichannel commerce, inventory and customer engagement solutions.',
    points: ['Online stores & marketplaces', 'POS and inventory sync', 'Loyalty and offers engines', 'Order tracking & delivery apps'],
  },
  {
    title: 'Enterprise Operations',
    desc: 'ERP, CRM and automation that connect every department on one platform.',
    points: ['Custom ERP & CRM', 'HRMS and payroll', 'Approval workflows & automation', 'Real-time reporting dashboards'],
  },
  {
    title: 'Agriculture & AgriTech',
    desc: 'Digital tools that connect farmers, suppliers and markets.',
    points: ['Farm management apps', 'Supply chain traceability', 'Market linkage platforms', 'Field data collection & analytics'],
  },
];

export const tech: [string, string[]][] = [
  ['Frontend', ['React', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS']],
  ['Mobile', ['Flutter', 'React Native', 'Kotlin', 'Swift', 'Firebase']],
  ['Backend', ['Node.js', 'Python', 'Java Spring', '.NET', 'GraphQL']],
  ['Data', ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Power BI']],
  ['Cloud & AI', ['AWS', 'Azure', 'Docker', 'Kubernetes', 'OpenAI / LLMs']],
];

export const why: string[] = [
  'Transparent, fixed-scope estimates',
  'Weekly demos and progress reports',
  'Clean, documented, maintainable code',
  'Secure-by-design development',
  'You own 100% of the source code',
  'Post-launch support and maintenance',
  'Direct access to engineers on WhatsApp',
  'NDA on request before discussions',
];

export const engagement: { title: string; desc: string }[] = [
  { title: 'Fixed Price', desc: 'Clearly defined scope, timeline and cost. Ideal for websites, MVPs and well-defined projects.' },
  { title: 'Dedicated Team', desc: 'A team of developers, designers and QA working as an extension of your company, billed monthly.' },
  { title: 'Time & Material', desc: 'Flexible engagement for evolving products where priorities change sprint by sprint.' },
];

export const faqs: [string, string][] = [
  ['How much does a software project cost?', 'Cost depends on scope, features and platforms. After a short discussion we share a detailed, itemised estimate at no charge, usually within 48 hours.'],
  ['How long does it take to build a website or app?', 'A business website typically takes 2–4 weeks. Web and mobile apps usually take 6–16 weeks depending on complexity. We share a milestone plan before starting.'],
  ['Will I own the source code?', 'Yes. On final payment, full ownership of the source code, designs and documentation is transferred to you.'],
  ['Do you provide support after launch?', 'Yes. Every project includes a free support period after launch, and we offer monthly maintenance plans for updates, monitoring and new features.'],
  ['Can you sign an NDA?', 'Absolutely. We are happy to sign a non-disclosure agreement before you share any details of your idea.'],
  ['Do you work with clients outside India?', 'Yes. We work with clients across time zones, with communication over WhatsApp, email and video calls.'],
];
