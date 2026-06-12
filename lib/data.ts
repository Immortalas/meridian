/**
 * Central content source for the marketing site.
 * In production these would come from MongoDB / the CMS via the API layer.
 */

export const SITE = {
  name: 'Meridian',
  tagline: 'Strategy. Innovation. Momentum.',
  description:
    'Meridian is a premium strategy & innovation consultancy helping ambitious companies turn bold ideas into measurable growth.',
  email: 'hello@meridian.studio',
  phone: '+1 (415) 555-0142',
};

export const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/team' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
];

export const LOGOS = [
  'Northwind',
  'Lumen',
  'Vertex',
  'Quanta',
  'Aurora',
  'Helios',
  'Strata',
  'Nimbus',
  'Cobalt',
  'Vanta',
];

export const STATS = [
  { value: 1200, suffix: '+', label: 'Clients served' },
  { value: 98, suffix: '%', label: 'Success rate' },
  { value: 50, suffix: '+', label: 'Senior experts' },
  { value: 20, suffix: '+', label: 'Countries' },
];

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  icon: string; // lucide icon name
  overview: string;
  benefits: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: 'growth-strategy',
    title: 'Growth Strategy',
    tagline: 'From insight to compounding growth.',
    icon: 'TrendingUp',
    overview:
      'We build data-driven growth engines — positioning, pricing, GTM and channel strategy — that move the metrics that matter.',
    benefits: [
      'Clear, defensible market positioning',
      'Validated pricing & packaging',
      'Repeatable acquisition playbooks',
      'Board-ready growth model',
    ],
    process: [
      { step: 'Diagnose', detail: 'Audit funnel, unit economics & market.' },
      { step: 'Design', detail: 'Model scenarios and prioritize bets.' },
      { step: 'Deploy', detail: 'Launch experiments with tight feedback loops.' },
      { step: 'Scale', detail: 'Double down on what compounds.' },
    ],
    faqs: [
      { q: 'How long is a typical engagement?', a: '8–16 weeks depending on scope.' },
      { q: 'Do you work with early-stage teams?', a: 'Yes, from seed to growth stage.' },
    ],
  },
  {
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    tagline: 'Modernize operations end to end.',
    icon: 'Layers',
    overview:
      'We re-architect processes, data and platforms so your organization runs faster, leaner and more intelligently.',
    benefits: [
      'Unified data foundation',
      'Automated core workflows',
      'Reduced operational cost',
      'Future-proof platform stack',
    ],
    process: [
      { step: 'Map', detail: 'Document current-state systems & friction.' },
      { step: 'Architect', detail: 'Design the target operating model.' },
      { step: 'Implement', detail: 'Roll out in safe, measurable phases.' },
      { step: 'Enable', detail: 'Train teams and hand over ownership.' },
    ],
    faqs: [
      { q: 'Will this disrupt current operations?', a: 'We phase rollouts to minimize disruption.' },
      { q: 'Do you build software too?', a: 'Yes — our engineering pod ships production code.' },
    ],
  },
  {
    slug: 'brand-experience',
    title: 'Brand & Experience',
    tagline: 'Make the brand impossible to ignore.',
    icon: 'Sparkles',
    overview:
      'Identity, narrative and product experience crafted to earn attention and build durable trust.',
    benefits: [
      'Distinct, ownable identity',
      'Cohesive cross-channel story',
      'Higher conversion & retention',
      'Design system that scales',
    ],
    process: [
      { step: 'Discover', detail: 'Audience, tension and ambition.' },
      { step: 'Define', detail: 'Strategy, narrative and principles.' },
      { step: 'Design', detail: 'Identity, system and key experiences.' },
      { step: 'Deliver', detail: 'Guidelines and live rollout support.' },
    ],
    faqs: [
      { q: 'Can you refresh vs. rebuild?', a: 'Both — we scope to your appetite and risk.' },
      { q: 'Do you handle motion & 3D?', a: 'Yes, motion design is core to our craft.' },
    ],
  },
  {
    slug: 'data-ai',
    title: 'Data & AI',
    tagline: 'Turn data into decisions.',
    icon: 'BrainCircuit',
    overview:
      'From analytics foundations to applied AI, we help you ship intelligent products and sharper decisions.',
    benefits: [
      'Trustworthy analytics layer',
      'Production-grade ML pipelines',
      'AI features customers love',
      'Responsible, governed AI',
    ],
    process: [
      { step: 'Assess', detail: 'Data readiness & opportunity sizing.' },
      { step: 'Prototype', detail: 'Build and validate quickly.' },
      { step: 'Productionize', detail: 'Harden, monitor and scale.' },
      { step: 'Govern', detail: 'Quality, ethics and compliance.' },
    ],
    faqs: [
      { q: 'Do we need clean data first?', a: 'No — we improve data as part of the work.' },
      { q: 'Which models do you use?', a: 'Best fit per use case, open or proprietary.' },
    ],
  },
  {
    slug: 'venture-design',
    title: 'Venture Design',
    tagline: 'Launch new businesses, faster.',
    icon: 'Rocket',
    overview:
      'We co-create new ventures and products — from concept and validation to a launched, fundable business.',
    benefits: [
      'De-risked concept validation',
      'MVP in market in weeks',
      'Investor-ready narrative',
      'Built-to-scale foundations',
    ],
    process: [
      { step: 'Frame', detail: 'Opportunity, thesis and bets.' },
      { step: 'Validate', detail: 'Test desirability and viability.' },
      { step: 'Build', detail: 'Ship a credible MVP.' },
      { step: 'Launch', detail: 'Go to market and iterate.' },
    ],
    faqs: [
      { q: 'Do you take equity?', a: 'On select ventures, yes — let’s discuss.' },
      { q: 'Who owns the IP?', a: 'You do, fully, on client engagements.' },
    ],
  },
  {
    slug: 'operational-excellence',
    title: 'Operational Excellence',
    tagline: 'Run a tighter, sharper org.',
    icon: 'Gauge',
    overview:
      'Process, org and performance redesign that lifts margin and frees your teams to focus on what matters.',
    benefits: [
      'Streamlined operating rhythm',
      'Clear ownership & KPIs',
      'Lower cost to serve',
      'Stronger execution culture',
    ],
    process: [
      { step: 'Baseline', detail: 'Measure today honestly.' },
      { step: 'Redesign', detail: 'Remove waste, add leverage.' },
      { step: 'Embed', detail: 'Install rituals and tooling.' },
      { step: 'Sustain', detail: 'Continuous improvement loop.' },
    ],
    faqs: [
      { q: 'Is this only for large companies?', a: 'No — scale-ups benefit most, early.' },
      { q: 'How is success measured?', a: 'Agreed KPIs tied to margin & speed.' },
    ],
  },
];

export const BENTO = [
  {
    title: 'Deep Expertise',
    body: 'Senior operators and specialists — no junior hand-offs, ever.',
    icon: 'Award',
    span: 'md:col-span-2 md:row-span-1',
  },
  {
    title: 'Relentless Innovation',
    body: 'We pair strategy with craft to ship things that feel like the future.',
    icon: 'Lightbulb',
    span: 'md:col-span-1 md:row-span-2',
  },
  {
    title: 'Strategy First',
    body: 'Every pixel and process traces back to a measurable outcome.',
    icon: 'Compass',
    span: 'md:col-span-1',
  },
  {
    title: 'Modern Technology',
    body: 'A future-proof stack built for speed, scale and security.',
    icon: 'Cpu',
    span: 'md:col-span-1',
  },
  {
    title: 'True Partnership',
    body: 'Embedded support that lasts well beyond the engagement.',
    icon: 'HeartHandshake',
    span: 'md:col-span-2',
  },
  {
    title: 'Proven Results',
    body: '98% client success rate across 1,200+ engagements.',
    icon: 'BarChart3',
    span: 'md:col-span-1',
  },
];

export const PROCESS = [
  {
    title: 'Discovery',
    detail:
      'We immerse in your business — data, customers, competition — to find the highest-leverage opportunities.',
  },
  {
    title: 'Strategy',
    detail:
      'We translate insight into a sharp, prioritized plan with clear bets and success metrics.',
  },
  {
    title: 'Execution',
    detail:
      'Our embedded pods ship — design, engineering, growth — in tight, measurable sprints.',
  },
  {
    title: 'Optimization',
    detail:
      'We measure, learn and compound results, then hand over a durable, self-running engine.',
  },
];

export const CASE_STUDIES = [
  {
    slug: 'northwind-growth',
    client: 'Northwind',
    industry: 'Fintech',
    title: '3.4× revenue in 14 months',
    summary: 'Repositioning and a new growth engine unlocked a step change.',
    metrics: [
      { label: 'Revenue', value: '+240%' },
      { label: 'CAC', value: '-38%' },
      { label: 'NRR', value: '128%' },
    ],
    before: 42,
    after: 91,
  },
  {
    slug: 'lumen-transformation',
    client: 'Lumen',
    industry: 'Healthcare',
    title: 'Operations re-platformed end to end',
    summary: 'Automation cut cost-to-serve while lifting CSAT.',
    metrics: [
      { label: 'Cost', value: '-31%' },
      { label: 'CSAT', value: '+22pts' },
      { label: 'Cycle time', value: '-54%' },
    ],
    before: 35,
    after: 88,
  },
  {
    slug: 'vertex-brand',
    client: 'Vertex',
    industry: 'SaaS',
    title: 'Rebrand that doubled conversion',
    summary: 'A bold new identity and site experience moved the needle fast.',
    metrics: [
      { label: 'Conversion', value: '+108%' },
      { label: 'Demo reqs', value: '+76%' },
      { label: 'Bounce', value: '-29%' },
    ],
    before: 38,
    after: 84,
  },
];

export const TEAM = [
  { name: 'Ava Chen', role: 'Founder & CEO', skills: ['Strategy', 'Venture'], dept: 'Leadership' },
  { name: 'Marcus Hale', role: 'Partner, Growth', skills: ['Growth', 'GTM'], dept: 'Growth' },
  { name: 'Priya Nair', role: 'Head of Design', skills: ['Brand', 'Product'], dept: 'Design' },
  { name: 'Diego Santos', role: 'Head of Engineering', skills: ['Platform', 'AI'], dept: 'Engineering' },
  { name: 'Lena Petrova', role: 'Partner, Data & AI', skills: ['ML', 'Analytics'], dept: 'Data' },
  { name: 'Tom Okafor', role: 'Partner, Operations', skills: ['Ops', 'Finance'], dept: 'Operations' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Meridian rebuilt our growth model and the results spoke for themselves — a genuine inflection point.',
    name: 'Sarah Lindqvist',
    title: 'CEO, Northwind',
    rating: 5,
  },
  {
    quote:
      'The most senior, most committed partner we have worked with. They felt like part of our team.',
    name: 'David Mbeki',
    title: 'COO, Lumen',
    rating: 5,
  },
  {
    quote:
      'Strategy plus craft. Rare to find both at this level. Our brand has never been stronger.',
    name: 'Yuki Tanaka',
    title: 'CMO, Vertex',
    rating: 5,
  },
  {
    quote:
      'They shipped an AI feature our customers actually love — and it moved retention measurably.',
    name: 'Elena Rossi',
    title: 'CPO, Quanta',
    rating: 5,
  },
];

export const POSTS = [
  {
    slug: 'the-2026-growth-playbook',
    title: 'The 2026 Growth Playbook',
    category: 'Growth',
    excerpt:
      'How the best operators are compounding growth in a tougher market.',
    date: '2026-05-28',
    featured: true,
    body: 'A deep dive into the strategies separating breakout companies from the pack in 2026. '.repeat(40),
  },
  {
    slug: 'designing-trust',
    title: 'Designing for Trust',
    category: 'Design',
    excerpt: 'Why the experience is now the brand — and how to craft it.',
    date: '2026-05-12',
    featured: false,
    body: 'Trust is the new conversion lever. '.repeat(40),
  },
  {
    slug: 'applied-ai-that-ships',
    title: 'Applied AI That Actually Ships',
    category: 'Data & AI',
    excerpt: 'Cutting through hype to ship AI features customers love.',
    date: '2026-04-30',
    featured: false,
    body: 'Most AI projects stall before production. '.repeat(40),
  },
  {
    slug: 'operating-rhythm',
    title: 'The Operating Rhythm of Great Teams',
    category: 'Operations',
    excerpt: 'The rituals that keep fast companies aligned and shipping.',
    date: '2026-04-15',
    featured: false,
    body: 'Cadence beats chaos. '.repeat(40),
  },
];

export const BLOG_CATEGORIES = ['All', 'Growth', 'Design', 'Data & AI', 'Operations'];

export const JOBS = [
  { title: 'Senior Strategy Consultant', dept: 'Strategy', location: 'Remote / NYC', type: 'Full-time' },
  { title: 'Principal Product Designer', dept: 'Design', location: 'Remote / London', type: 'Full-time' },
  { title: 'Staff Software Engineer', dept: 'Engineering', location: 'Remote', type: 'Full-time' },
  { title: 'Data Scientist', dept: 'Data & AI', location: 'Remote / Berlin', type: 'Full-time' },
  { title: 'Growth Marketing Lead', dept: 'Growth', location: 'Remote / SF', type: 'Full-time' },
  { title: 'Design Intern', dept: 'Design', location: 'Remote', type: 'Internship' },
];

export const OFFICES = [
  { city: 'San Francisco', address: '535 Mission St, CA 94105', tz: 'PST' },
  { city: 'London', address: '1 Finsbury Ave, EC2M 2PP', tz: 'GMT' },
  { city: 'Singapore', address: '8 Marina Blvd, 018981', tz: 'SGT' },
];

export const VALUES = [
  { title: 'Outcomes over output', body: 'We are measured by the results we create, not the decks we deliver.' },
  { title: 'Craft is non-negotiable', body: 'The details are the difference. We sweat them.' },
  { title: 'Senior, always', body: 'You work with the people who do the work.' },
  { title: 'Radical candor', body: 'We tell you what you need to hear, kindly.' },
  { title: 'Build to hand over', body: 'We leave you stronger and self-sufficient.' },
  { title: 'Move with intent', body: 'Speed with judgment beats motion without it.' },
];

export const TIMELINE = [
  { year: '2016', title: 'Founded in San Francisco', body: 'Three operators with a shared belief in craft.' },
  { year: '2019', title: 'Opened London', body: 'Expanded across Europe with a growing partner team.' },
  { year: '2022', title: 'Launched Data & AI practice', body: 'Applied AI moved from experiment to core offering.' },
  { year: '2024', title: 'Crossed 1,000 engagements', body: 'A milestone built on repeat partnerships.' },
  { year: '2026', title: 'Global, 20+ countries', body: 'A senior team operating worldwide.' },
];

export const AWARDS = [
  'Webby Awards — Best Agency Site',
  'Fast Company — Most Innovative',
  'Clutch — Top B2B Consultancy',
  'ISO 27001 Certified',
  'SOC 2 Type II',
  'Great Place to Work',
];
