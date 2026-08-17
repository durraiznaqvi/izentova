export type Solution = {
  id: string;
  index: string;
  name: string;
  slug: string;
  tagline: string;
  copy: string;
  capabilities: string[];
  visual: "network" | "neural" | "infrastructure" | "security" | "strategy";
  heroHeadline: string;
  heroSub: string;
  pageCapabilities: string[];
  metaDescription: string;
};

export const solutions: Solution[] = [
  {
    id: "telecommunications",
    index: "01",
    name: "Telecommunications",
    slug: "/solutions/telecommunications",
    tagline: "Networks built for a hyper-connected world.",
    copy: "Design, modernize and optimize the infrastructure connecting businesses, communities and digital ecosystems.",
    capabilities: [
      "Network transformation",
      "OSS/BSS",
      "5G",
      "Telecom automation",
      "Infrastructure integration",
    ],
    visual: "network",
    heroHeadline: "Networks built for a hyper-connected world.",
    heroSub:
      "Design, modernize and optimize the infrastructure connecting businesses, communities and digital ecosystems.",
    pageCapabilities: [
      "Network transformation",
      "OSS/BSS solutions",
      "5G & connectivity",
      "Network automation",
      "Telecom infrastructure",
      "Cloud-native telecom",
      "Monitoring and observability",
      "Systems integration",
    ],
    metaDescription:
      "Telecommunications solutions from Izentova Solutions: network transformation, OSS/BSS, 5G, automation and infrastructure integration for operators.",
  },
  {
    id: "artificial-intelligence",
    index: "02",
    name: "Artificial Intelligence",
    slug: "/solutions/artificial-intelligence",
    tagline: "Turn intelligence into infrastructure.",
    copy: "Turn enterprise data and workflows into intelligent systems that reason, automate and accelerate decision-making.",
    capabilities: [
      "Generative AI",
      "Enterprise AI",
      "AI agents",
      "Machine learning",
      "Intelligent automation",
    ],
    visual: "neural",
    heroHeadline: "Turn intelligence into infrastructure.",
    heroSub:
      "Turn enterprise data and workflows into intelligent systems that reason, automate and accelerate decision-making.",
    pageCapabilities: [
      "AI strategy",
      "Generative AI",
      "AI agents",
      "Workflow automation",
      "Machine learning",
      "Computer vision",
      "Knowledge systems",
      "Enterprise copilots",
      "Data foundations",
      "Responsible AI",
    ],
    metaDescription:
      "Enterprise AI solutions from Izentova Solutions: AI strategy, generative AI, AI agents, machine learning and responsible AI foundations.",
  },
  {
    id: "it-solutions",
    index: "03",
    name: "IT Solutions",
    slug: "/solutions/it-solutions",
    tagline: "Infrastructure ready for what comes next.",
    copy: "Build resilient technology foundations capable of supporting complex, rapidly evolving organizations.",
    capabilities: [
      "Enterprise infrastructure",
      "Cloud",
      "Managed IT",
      "Application development",
      "Systems integration",
    ],
    visual: "infrastructure",
    heroHeadline: "Infrastructure ready for what comes next.",
    heroSub:
      "Build resilient technology foundations capable of supporting complex, rapidly evolving organizations.",
    pageCapabilities: [
      "Enterprise infrastructure",
      "Cloud infrastructure",
      "Managed services",
      "Application engineering",
      "DevOps",
      "Data platforms",
      "Systems integration",
      "Modern workplace",
      "Infrastructure modernization",
    ],
    metaDescription:
      "IT solutions from Izentova Solutions: enterprise infrastructure, cloud, managed services, application engineering and systems integration.",
  },
  {
    id: "cybersecurity",
    index: "04",
    name: "Cybersecurity",
    slug: "/solutions/cybersecurity",
    tagline: "Security engineered into every layer.",
    copy: "Protect critical systems, data and digital operations through security engineered into every layer.",
    capabilities: [
      "Security architecture",
      "SOC",
      "Monitoring",
      "Threat protection",
      "Cloud security",
      "Identity",
    ],
    visual: "security",
    heroHeadline: "Security engineered into every layer.",
    heroSub:
      "Protect critical systems, data and digital operations through security engineered into every layer.",
    pageCapabilities: [
      "Security strategy",
      "Security architecture",
      "Network security",
      "Cloud security",
      "SOC & monitoring",
      "Threat detection",
      "Identity & access management",
      "Vulnerability management",
      "Security assessments",
    ],
    metaDescription:
      "Cybersecurity solutions from Izentova Solutions: security architecture, SOC, cloud security, identity and access, and threat detection.",
  },
  {
    id: "consulting",
    index: "05",
    name: "Technology Consulting",
    slug: "/solutions/consulting",
    tagline: "Strategy for technology that actually transforms.",
    copy: "Connect technology investment to measurable business transformation.",
    capabilities: [
      "Technology strategy",
      "Transformation planning",
      "Architecture",
      "Advisory",
      "Optimization",
    ],
    visual: "strategy",
    heroHeadline: "Strategy for technology that actually transforms.",
    heroSub: "Connect technology investment to measurable business transformation.",
    pageCapabilities: [
      "Digital strategy",
      "Technology roadmap",
      "Enterprise architecture",
      "Transformation programs",
      "AI strategy",
      "Cloud strategy",
      "Security strategy",
      "Operating model design",
    ],
    metaDescription:
      "Technology consulting from Izentova Solutions: digital strategy, enterprise architecture, transformation roadmaps and operating model design.",
  },
];

export const industries = [
  {
    name: "Telecommunications",
    challenge: "Legacy networks under pressure from 5G, IoT and rising subscriber expectations.",
    capability: "Network modernization, OSS/BSS transformation and automation for operators.",
  },
  {
    name: "Financial Services",
    challenge: "Regulatory complexity, legacy cores and rising cyber-risk exposure.",
    capability: "Secure infrastructure, resilient architecture and compliant cloud transformation.",
  },
  {
    name: "Government & Public Sector",
    challenge: "Aging systems, citizen-service expectations and stringent security mandates.",
    capability: "Modernization, systems integration and security architecture built for public trust.",
  },
  {
    name: "Healthcare",
    challenge: "Interoperability gaps and growing demand for secure, data-driven care.",
    capability: "Data platforms, secure infrastructure and intelligent automation for care delivery.",
  },
  {
    name: "Energy & Utilities",
    challenge: "Distributed infrastructure requiring resilient, always-on connectivity and control.",
    capability: "Network infrastructure, monitoring and automation across distributed operations.",
  },
  {
    name: "Retail",
    challenge: "Omnichannel complexity and the need for real-time, data-driven operations.",
    capability: "Cloud infrastructure, data platforms and intelligent automation at scale.",
  },
  {
    name: "Enterprise",
    challenge: "Fragmented systems slowing decision-making and operational agility.",
    capability: "Systems integration, enterprise architecture and AI-driven transformation.",
  },
  {
    name: "Technology & Startups",
    challenge: "Scaling infrastructure and security without slowing product velocity.",
    capability: "Cloud-native architecture, DevOps and security built in from day one.",
  },
];

export const techCategories = [
  "AI / ML",
  "Cloud",
  "Cybersecurity",
  "Networking",
  "Telecommunications",
  "Automation",
  "Data",
  "Enterprise Applications",
  "Infrastructure",
  "APIs",
  "DevOps",
  "Observability",
];

export const differentiators = [
  {
    index: "01",
    title: "End-to-End Thinking",
    copy: "We connect strategy, engineering, infrastructure and operations instead of solving problems in isolation.",
  },
  {
    index: "02",
    title: "Security by Design",
    copy: "Security is integrated into architecture rather than added after deployment.",
  },
  {
    index: "03",
    title: "Built to Scale",
    copy: "Architectures designed for reliability, expansion and long-term change.",
  },
  {
    index: "04",
    title: "Business First",
    copy: "Technology decisions begin with outcomes, not trends.",
  },
];

export const transformationLayers = [
  "CONNECT",
  "MODERNIZE",
  "SECURE",
  "AUTOMATE",
  "INTELLIGENCE",
];

export type CaseStudy = {
  title: string;
  category: string;
  summary: string;
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Enterprise AI Transformation",
    category: "AI / Automation",
    summary: "Case study details available upon request.",
  },
  {
    title: "Telecom Network Modernization",
    category: "Telecommunications / Infrastructure",
    summary: "Case study details available upon request.",
  },
  {
    title: "Security Architecture Transformation",
    category: "Cybersecurity",
    summary: "Case study details available upon request.",
  },
];
