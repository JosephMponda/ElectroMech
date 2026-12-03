export const profileUrl = "/Electromech-Company-Profile-2026.pdf";

// Single source for the public email address. The site owner confirmed (2 Dec 2026) that the
// legacy address is the live one. Edit only this line; every page reads it from here.
export const adminEmail = "admin@electromech.com";

export const company = {
  name: "ElectroMech Solutions Limited",
  siteUrl: "https://electromechmw.com",
  phones: [
    { label: "+265 999 858 218", tel: "+265999858218" },
    { label: "+265 991 398 317", tel: "+265991398317" },
  ],
  whatsapp: "265999858218",
  emails: [adminEmail],
  address: "Shop A2, Guoji Shopping Complex, Area 49, P.O. Box 20017, Kawale, Lilongwe",
  hours: "Mon–Fri, 9:30–16:30",
};

export const whatsappLink = (text = "Hello ElectroMech, I would like to make an engineering enquiry.") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

// Client-logo strip. The site owner confirmed permission was obtained (2 Dec 2026). Keep a copy of each
// permission (see the checklist in README.md). Set to false to hide the strip at any time.
export const showClientLogos = true;

// Finding 3: proof. Nothing renders until an entry has verified: true. Supply only facts the
// company has confirmed (for example { value: "N", label: "years in operation", verified: true }).
export const proofPoints = [
  // { value: "", label: "", verified: false },
];
export const credentials = [
  // { name: "", detail: "", verified: false }, // registrations, accreditations, standards
];

// Finding 2: image slots. These are STOCK photos used for atmosphere only: never on project or
// case-study pages and never described as ElectroMech's own work. Replace with real photos when
// available (sizes in REVIEW.md) and record sources in public/images/CREDITS.md.
export const siteImages = {
  hero: {
    src: "/images/site/hero-pylons-sunset.webp",
    alt: "Electricity pylons silhouetted against a sunset sky (stock photo)",
  },
  about: {
    src: "/images/site/about-technician-panel.webp",
    alt: "Technician in a yellow hard hat working at an electrical panel (stock photo)",
  },
  // Decorative page-header banners (empty alt), one unique image per page. Set a slot to null to
  // restore the plain navy header.
  headers: {
    about: { src: "/images/site/header-about-pylons.webp" },
    services: { src: "/images/site/header-services-gears.webp" },
    contact: { src: "/images/site/header-contact-blueprint.webp" },
    privacy: { src: "/images/site/header-privacy-circuit.webp" },
    projects: { src: "/images/site/header-projects-silhouette.webp" },
    insights: { src: "/images/site/header-insights-drawing.webp" },
    notFound: { src: "/images/site/header-notfound-voltage.webp" },
  },
  // Header banner for each service page, keyed by service slug.
  serviceHeaders: {
    "design-development": { src: "/images/site/header-service-design.webp" },
    "project-management": { src: "/images/site/header-service-project.webp" },
    "asset-management": { src: "/images/site/header-service-asset.webp" },
    advisory: { src: "/images/site/header-service-advisory.webp" },
  },
};

// Finding 4: About page. Photo is { src, alt }; bio is plain text. Both render only if provided.
export const leadership = [
  { name: "Eng. Eugenio Tebulo", role: "Managing Director", photo: null, bio: null },
];
// Optional company facts for the About page. Render only when filled with confirmed content.
export const aboutDetails = { foundedYear: null, story: null };

// Finding 8: industries served. Renders only entries with confirmed: true.
export const sectors = [
  // { name: "", description: "", confirmed: false },
];

export const reasons = [
  {
    title: "Electrical and mechanical under one roof",
    text: "One consultancy covers both disciplines, so design, delivery and maintenance decisions are coordinated instead of handed between firms.",
  },
  {
    title: "Practical, cost-effective solutions",
    text: "Our mission is engineering that is specifically designed for the job, innovative where it helps and sensible on cost.",
  },
  {
    title: "Independent technical advice",
    text: "Advisory support on systems, compliance and claims, so your decisions rest on a clear engineering opinion.",
  },
  {
    title: "Based in Lilongwe, serving Malawi",
    text: "A local team and office in Area 49, Kawale, reachable by phone, WhatsApp or in person.",
  },
];

export const faqs = [
  {
    q: "What does ElectroMech do?",
    a: "ElectroMech Solutions Limited is a consulting firm providing mechanical and electrical engineering services to industry: design and development, project management, asset management and advisory.",
  },
  {
    q: "How do I request a quote?",
    a: `Use the quote form, call or WhatsApp us, or email ${adminEmail}. Describe what needs to be designed, managed, assessed or clarified and we will respond with the right next step.`,
  },
  {
    q: "Where are you based?",
    a: "Our office is at Shop A2, Guoji Shopping Complex, Area 49, Kawale, Lilongwe. We serve clients across Malawi.",
  },
  {
    q: "When can I reach you?",
    a: "Our office hours are Monday to Friday, 9:30 to 16:30. WhatsApp messages and emails sent outside those hours are answered on the next working day.",
  },
];
export const services = [
  {
    slug: "design-development",
    title: "Design & Development",
    image: "/images/site/service-design-cad.webp",
    imageAlt: "Engineer working on a CAD drawing on a computer monitor (stock photo)",
    summary:
      "Engineering concepts developed into practical, efficient solutions built for the work ahead.",
    scope: [
      "Electrical and mechanical concept development",
      "Technical studies and site assessments",
      "System design and engineering documentation",
      "Design coordination for implementation",
    ],
    deliverables: [
      "Design basis and technical scope",
      "Drawings, schedules and specifications",
      "Equipment and system recommendations",
      "Implementation-ready documentation",
    ],
  },
  {
    slug: "project-management",
    title: "Project Management",
    image: "/images/site/service-project-hardhat.webp",
    imageAlt: "Red safety helmet resting on a site surface (stock photo)",
    summary:
      "Technical direction that keeps engineering delivery focused on scope, quality, programme and cost.",
    scope: [
      "Project planning and technical coordination",
      "Site monitoring and progress reporting",
      "Quality-focused delivery oversight",
      "Stakeholder and contractor coordination",
    ],
    deliverables: [
      "Project execution plan",
      "Programme and progress reports",
      "Meeting records and action registers",
      "Completion and handover support",
    ],
  },
  {
    slug: "asset-management",
    title: "Asset Management",
    image: "/images/site/service-asset-substation.webp",
    imageAlt: "Electrical substation equipment against a blue sky (stock photo)",
    summary:
      "A structured view of electrical infrastructure performance, reliability and working life.",
    scope: [
      "Asset condition assessment",
      "Maintenance planning support",
      "Reliability and lifecycle review",
      "Infrastructure performance improvement",
    ],
    deliverables: [
      "Asset register support",
      "Condition assessment findings",
      "Maintenance recommendations",
      "Prioritised improvement plan",
    ],
  },
  {
    slug: "advisory",
    title: "Advisory",
    image: "/images/site/service-advisory-gauges.webp",
    imageAlt: "Pressure gauges and indicator lights on an industrial control panel (stock photo)",
    summary:
      "Independent technical advice for decisions around systems, compliance, claims and performance.",
    scope: [
      "Advice on design, build, operation and maintenance",
      "Electrical and mechanical inspection support",
      "Compliance and technical risk review",
      "Electrical and mechanical claims assessments",
    ],
    deliverables: [
      "Technical opinion or report",
      "Inspection findings",
      "Risk and compliance observations",
      "Clear practical recommendations",
    ],
  },
];
export const serviceBySlug = (slug) =>
  services.find((service) => service.slug === slug);
