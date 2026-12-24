/* ------------------------------------------------------------------
   Single source of company content for the inner pages.
   Every entry below is taken from content that already exists in this
   project (homepage components, Header/Footer, case-study pages,
   the contact form, the insights data and the original index.html).
   Nothing here is new company information.
   ------------------------------------------------------------------ */

export const company = {
  name: "After Concept",
  since: "Engineering Software Solutions Since 2016", // HeroComponent
  tagline: "If You Can Imagine It, We Can Build It", // Footer
  motto: "Concept is easy. After is the work.", // index.html
  mission:
    "At AfterConcept, we envision to create technology that delivers meaningful lasting value. We achieve this by helping organizations build better products through design-led thinking, open-source expertise, and AI-accelerated engineering.", // OriginSection
  embedded:
    "One embedded team follows your product from the first discovery call through the growth work that happens after launch — not a relay of subcontractors passing the baton.", // index.html
  email: "contact@afterconcept.io", // Footer
  office: {
    city: "Bahawalpur, Pakistan",
    address: "htc toop chowk, Bahawalpur Cantt, Bahawalpur, 63100",
    map: "https://www.google.com/maps/search/?api=1&query=htc+toop+chowk,+Bahawalpur+Cantt,+Bahawalpur,+63100",
  },
};

/* Homepage "Why AfterConcept" stats */
export const stats = [
  { num: "10+", label: "years of proven market experience" },
  { num: "750+", label: "experts in Engineering, Data, AI, Design & QA" },
  { num: "550+", label: "collaborations across six verticals" },
  { num: "80%", label: "clients rate us better than others" },
];

/* Homepage "Outcomes That Matter" */
export const outcomes = [
  { value: "40%", label: "Drop in onboarding drop-off after launch", source: "Bultra Bank" },
  { value: "10K+", label: "Daily transactions handled by a shipped fintech backend", source: "Client engagement" },
  { value: "10 Days", label: "Average, kickoff to first release", source: "Across projects" },
  { value: "98%", label: "Projects delivered on time and on budget", source: "Since founding" },
];

/* Header "How We Work" copy: the three pillars */
export const pillars = [
  {
    title: "We Lead With Design",
    body: "Information architecture, user flows, and interface decisions are locked before engineering starts — so what gets built is what users actually need.",
    icon: "pen",
  },
  {
    title: "We Leverage Open Source",
    body: "We move teams away from outdated and outmoded software to high-performance, open-source foundations, without operational downtime risk.",
    icon: "code",
  },
  {
    title: "We Accelerate With AI",
    body: "Our AI-accelerated development methodology shortens the path from idea to production, and we ship production AI — not demos.",
    icon: "bolt",
  },
] as const;

/* TimelineSection / index.html: Discover, design, build, scale */
export const process = [
  { num: "01", title: "Discover", desc: "We dig into your business context before touching the keyboard — user goals, technical constraints, timelines, and what success actually looks like." },
  { num: "02", title: "Design", desc: "Information architecture, user flows, and interface decisions are locked before engineering starts." },
  { num: "03", title: "Build", desc: "Focused two-week sprints with weekly demos, transparent progress tracking, and zero-surprise deliveries." },
  { num: "04", title: "Scale", desc: "We monitor, optimise, and keep iterating after launch — the work that matters most starts after the product ships." },
];

/* ContactSection: From Introduction to Proposal in Days */
export const proposalSteps = [
  { title: "Discovery Call", desc: "Our sales team reviews your message and asks for a discovery call to gather more information." },
  { title: "Expert Input", desc: "Our veterans go through your requirements to provide their take, backed by decades of experience." },
  { title: "Proposal", desc: "We provide a proposal specific to what you're building, for you to review at your own pace." },
];

/* CoreCapabilities component + footer */
export const capabilities = [
  {
    id: "stack-modernization",
    num: "01",
    title: "Stack Modernization",
    content: "Our AI-accelerated development methodology allows us to rapidly transition away from outdated and outmoded software to the high-performance, open-source foundations without operational downtime risk.",
    image: "/core-capabilities-mini-1-v3.png",
  },
  {
    id: "new-product-development",
    num: "02",
    title: "New Product Development",
    content: "We build scalable web platforms, internal tools, and backend systems designed around your business logic, not a generic SaaS template.",
    image: "/core-capabilities-mini-2.png",
  },
  {
    id: "managed-services",
    num: "03",
    title: "Managed Services",
    content: "We provide ongoing support and maintenance to ensure your systems remain performant, secure, and up-to-date.",
    image: "/core-capabilities-test.png",
  },
  {
    id: "ai-gateways",
    num: "04",
    title: "AI Gateways",
    content: "Integrate large language models into your existing infrastructure safely and securely.",
    image: "/core-capabilities-test.png",
  },
  {
    id: "enterprise-ai",
    num: "05",
    title: "Enterprise AI",
    content: "Production AI, not demos. We build custom LLM assistants, RAG pipelines, and automation workflows that handle real user load.",
    image: "/core-capabilities-mini-5.png",
  },
];

/* index.html "Four practices, one embedded team" */
export const practices = [
  {
    title: "Custom Software",
    body: "Scalable web platforms, internal tools, and backend systems designed around your business logic — not a generic SaaS template. We've shipped fintech backends handling 10K+ daily transactions.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Cloud"],
  },
  {
    title: "AI Integrations",
    body: "Production AI — not demos. We build LLM assistants, RAG pipelines, and automation workflows that handle real user load and deliver measurable outcomes.",
    tags: ["LLMs", "RAG", "LangChain", "OpenAI"],
  },
  {
    title: "Product Design",
    body: "Interface and system design that earns user trust from first login. We work from information architecture to polished UI, building design systems that scale.",
    tags: ["Figma", "Design Systems", "UX Research"],
  },
  {
    title: "Growth Engineering",
    body: "After launch is where most agencies disappear. We stay embedded — instrumenting analytics, running A/B tests, and iterating so your product compounds.",
    tags: ["Analytics", "A/B Testing", "SEO", "DevOps"],
  },
];

/* ContactSection service selector */
export const serviceGroups = [
  {
    group: "Development & QA",
    icon: "code",
    items: [
      "UX, Product and Design", "Backend Development Services", "Frontend Development Services",
      "Custom Software Development", "QA and Software Testing", "SAAS Development Services",
      "MVP for Startups", "Prototype to MVP", "Software Consulting Services", "Salesforce Consulting",
      "Enterprise Software Development", "Web Scraping Services", "PoC Development",
      "Odoo ERP Solutions", "Databricks Services", "Accessibility Services",
    ],
  },
  { group: "IT Operations", icon: "shield", items: ["DevOps Solutions", "Infrastructure Design", "Cyber Security", "Technical Support"] },
  { group: "Mobility & Apps", icon: "phone", items: ["Android App Development", "iOS App Development", "Web App Development", "Mobile App Development"] },
  { group: "Engagement Models", icon: "users", items: ["Team Augmentation", "Dedicated Teams", "Project Outsourcing"] },
] as const;

/* CarouselSection featured builds */
export const featuredBuilds = [
  {
    title: "Built an Intelligent Quoting Engine for Construction & Renovation Projects",
    client: "MBC",
    stats: [{ value: "€17.2K", label: "Revenue Generated" }, { value: "7+", label: "Active Estimations" }],
    image: "/images/project-mbc-v3.jpg",
  },
  {
    title: "Unified Analytics Platform Connecting Cities, Projects, and Development Data",
    client: "LandDesign",
    stats: [{ value: "6+", label: "Active Jurisdictions" }, { value: "4,300+", label: "Projects Tracked" }],
    image: "/images/project-landdesign-v4.jpg",
    href: "/case-studies/landdesign",
  },
  {
    title: "Built a Price Intelligence Engine Tracking 120K+ Products Across 9 Retailers",
    client: "PriceWatch",
    stats: [{ value: "120K+", label: "Products Monitored" }, { value: "9+", label: "Competitor Retailers Tracked" }],
    image: "/images/project-pricewatch-v4.jpg",
  },
];

/* Client logos shown on the homepage */
export const clientLogos = [
  { name: "Samui Luxury Boats", src: "/images/samui-logo.png" },
  { name: "MBC", src: "/images/mbc-logo.png" },
  { name: "Kindred Mortgage Group", src: "/images/kindred-logo.png" },
  { name: "LandDesign", src: "/images/landdesign-logo.png" },
  { name: "Lake Effect", src: "/images/lake-effect-logo.png" },
  { name: "2U", src: "/images/two-u-logo.png" },
];

/* Case studies (from /case-studies index) */
export type CaseStudy = {
  id: string;
  name: string;
  category: string;
  description: string;
  href: string;
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  { id: "landdesign", name: "Land Design", category: "Real Estate Tech", description: "Automated contract data collection across six US jurisdictions, transforming awarded contract information into structured Excel sheets and a web dashboard for real estate business intelligence.", href: "/case-studies/landdesign", tags: ["Python", "Playwright", "FastAPI", "Next.js", "PostgreSQL"] },
  { id: "internal-angular-project", name: "Internal Angular Project", category: "Web Development", description: "Focused technical support ensuring project requirements were met without compromise by leveraging Angular's robust ecosystem.", href: "/success-stories/internal-angular-project", tags: ["Angular", "Web Development"] },
  { id: "healthcare-saas-project", name: "Healthcare SaaS Project", category: "Healthcare", description: "Dedicated support combining AI consulting with React + Node.js engineering for a scalable healthcare SaaS solution.", href: "/success-stories/healthcare-saas-project", tags: ["React", "Node.js", "Healthcare SaaS"] },
  { id: "angular-project-new-features", name: "Angular Project — New Features", category: "New Features", description: "Dedicated support for a single project, focused on delivering new features and maintaining clean, reusable code.", href: "/case-studies/angular-project-new-features", tags: ["Angular", "New Features"] },
  { id: "internal-angular-frontend-project", name: "Internal Angular Front-End Project", category: "Software Development", description: "Dedicated Angular front-end engagement focused on clean, reusable, and scalable UI with TypeScript and modern front-end architecture.", href: "/success-stories/internal-angular-frontend-project", tags: ["Angular", "TypeScript", "Front-End"] },
  { id: "connecting-apps-third-party-services-rest", name: "Connecting Apps to Third-Party Services via REST", category: "Third-Party Services", description: "Connecting existing applications to external services through RESTful APIs, troubleshooting integration issues, and improving system communication.", href: "/case-studies/connecting-apps-third-party-services-rest", tags: ["RESTful API integration", "Systems integration"] },
  { id: "data-download-transformation-stacking-bigquery", name: "Data Download, Transformation & Stacking for BigQuery", category: "Data Engineering", description: "Downloading source data, transforming individual files into a consistent structure, and stacking datasets into a unified table prepared for BigQuery upload.", href: "/case-studies/data-download-transformation-stacking-bigquery", tags: ["Data Transformation", "BigQuery Upload"] },
  { id: "ui-ux-screen-review-consultation", name: "UI/UX Consultation and Screen Review", category: "UX Design", description: "Screen review, usability analysis, and design consistency assessment to enhance user experience and interaction flows.", href: "/success-stories/ui-ux-screen-review-consultation", tags: ["UI/UX", "Usability", "Design Review"] },
  { id: "ui-angular-team-lead", name: "UI + Angular Team Lead", category: "Software Development", description: "Technical leadership keeping a product development team aligned, project goals on track, and user interfaces meeting business and user expectations.", href: "/success-stories/ui-angular-team-lead", tags: ["Angular Framework", "UI Development", "Team Leadership"] },
  { id: "healthcare-react-fastapi-consultation", name: "Healthcare React & FastAPI Consultation", category: "Healthcare", description: "Healthcare system project consultation across healthcare technology and software development.", href: "/success-stories/healthcare-react-fastapi-consultation", tags: ["React", "FastAPI", "Healthcare Systems"] },
  { id: "fliplet-event-app-script", name: "Fliplet Event App Script", category: "App Scripting", description: "Dedicated App Scripting support for the Fliplet Event App engagement, focused on the project's scripting requirements.", href: "/case-studies/fliplet-event-app-script", tags: ["App Scripting", "Fliplet"] },
  { id: "government-data-processing", name: "Government Data Processing Project", category: "Government Services", description: "Data extraction, data entry, and spreadsheet management for government services data.", href: "/success-stories/government-data-processing", tags: ["Data Extraction", "Data Entry", "Spreadsheet Management"] },
  { id: "cx-customer-service-architecture-consultant", name: "CX / Customer Service Architecture Consultant", category: "CX / Customer Service", description: "An Architecture Consultant engagement for customer service, documented through its project objective.", href: "/case-studies/cx-customer-service-architecture-consultant", tags: ["CX / Customer Service", "Architecture Consultant"] },
];

export const caseById = (id: string) => caseStudies.find((c) => c.id === id)!;

/* Insights (same data as FeaturedInsights / insights/[slug]) */
export type Insight = {
  slug: string;
  image: string;
  tagType: "Whitepaper" | "Executive Brief";
  title: string;
  description: string;
  tags: string[];
  hoverBg: string;
};

export const insights: Insight[] = [
  {
    slug: "article-1",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    tagType: "Whitepaper",
    title: "Intelligence Flow in Healthcare: Mapping the Next Wave",
    description: "Healthcare organizations must focus on Intelligence Flow: the seamless and governed movement of data, insight, and decisions across the entire healthcare spectrum.",
    tags: ["Data & AI", "Leadership & Governance", "Healthcare"],
    hoverBg: "#cd5b20",
  },
  {
    slug: "article-2",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    tagType: "Executive Brief",
    title: "Modernizing Legacy Systems Is Not a Technology Decision: It's a Business One",
    description: "This brief reframes modernization as a business portfolio decision: where to sequence investment, how to avoid the patterns that stall well-funded programs, and how to align technical upgrades with strategic objectives.",
    tags: ["Leadership & Governance", "Travel"],
    hoverBg: "#907100",
  },
  {
    slug: "article-3",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    tagType: "Executive Brief",
    title: "Critical Developments and Obstacles Technology Leaders Need to Tackle in 2026",
    description: "The challenges facing technology leaders in 2026 are not new, and that is precisely the problem. The question is no longer what to tackle, but why capable, well-funded organizations still struggle with these foundational issues.",
    tags: ["Leadership & Governance", "Data & AI", "Cybersecurity", "E-commerce", "Technology"],
    hoverBg: "#907100",
  },
];

/* Footer "Partners" column */
export const partners = [
  { id: "open-edx", name: "Open edX", category: "Learning Platform", openSource: true, service: null as string | null },
  { id: "totara", name: "Totara", category: "Learning Management", openSource: false, service: null as string | null },
  { id: "databricks", name: "Databricks", category: "Data & AI Platform", openSource: false, service: "Databricks Services" },
  { id: "odoo", name: "Odoo", category: "ERP", openSource: true, service: "Odoo ERP Solutions" },
  { id: "salesforce", name: "Salesforce", category: "CRM", openSource: false, service: "Salesforce Consulting" },
  { id: "oracle", name: "Oracle", category: "Enterprise Platform", openSource: false, service: null as string | null },
];

/* Technologies that appear in the delivered case studies */
export const techStack = [
  { group: "Front-End", items: ["Angular", "React", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"] },
  { group: "Back-End & APIs", items: ["Node.js", "FastAPI", "Python", "RESTful APIs"] },
  { group: "Data", items: ["PostgreSQL", "BigQuery", "Excel / openpyxl", "Playwright"] },
  { group: "AI", items: ["LLMs", "RAG", "LangChain", "OpenAI"] },
  { group: "Apps & Scripting", items: ["Fliplet"] },
];

/* Client quotes from the project's original index.html */
export const testimonials = [
  {
    quote: "They shipped a production-grade fintech product in weeks, and our onboarding drop-off rate fell 40% post-launch. Exceptional technical depth and clear communication throughout.",
    name: "Marco Visibelli",
    role: "Head of Engineering",
    company: "Bultra Bank",
    sector: "Fintech",
    initials: "MV",
  },
  {
    quote: "The team laid the foundations of an ambitious product with remarkable clarity. When our brief grew in scope, we restructured into a larger contract together — a sign of genuine mutual trust.",
    name: "Michael",
    role: "Founder",
    company: "EVT SaaS",
    sector: "AI",
    initials: "M",
  },
];
