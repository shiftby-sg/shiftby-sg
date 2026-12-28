export const fallbackSiteUrl = "https://www.shiftby.sg";

export const discoverabilityTopics = [
  "Enterprise Understanding",
  "Enterprise Knowledge & AI Architecture Advisory",
  "Organizational Memory",
  "Bounded AI",
  "Human–AI Accountability",
  "Governance by Design",
  "Knowledge & Context Architecture",
  "AI & Agentic Solution Architecture",
  "AI Governance & Quality Architecture"
] as const;

export type PageMetadataEntry = {
  description: string;
  corporateEntity?: typeof corporateEntity;
  path: string;
  seoTitle: string;
  title: string;
};

export const corporateEntity = {
  legalName: "ShiftBy Pte. Ltd.",
  uen: "202426424E",
  address: {
    street: "2 Venture Drive, #19-18, Vision Exchange",
    postalCode: "608526",
    country: "Singapore"
  },
  founder: {
    name: "Ananda Krishna Marri",
    credentials: ["IAPP Certified AI Governance Professional (AIGP)"],
    linkedIn: "https://www.linkedin.com/in/anandakrishnam"
  }
} as const;

/**
 * Normalizes a relative path into an absolute URL using the configured site root.
 */
export const getAbsoluteUrl = (path: string): string => {
  const siteRoot = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
  const root = siteRoot.endsWith("/") ? siteRoot.slice(0, -1) : siteRoot;
  const formattedPath = path.startsWith("/") ? path : `/${path}`;
  return `${root}${formattedPath}`;
};

export const pageMetadataEntries = {
  home: {
    title: "Home",
    seoTitle: "Enterprise Knowledge & AI Architecture Advisory | ShiftBy",
    path: "/",
    description:
      "ShiftBy helps enterprises reuse knowledge, design bounded AI workflows and clarify human accountability through founder-led architecture advisory.",
    corporateEntity
  },
  capabilities: {
    title: "Capabilities",
    seoTitle: "Enterprise Understanding Capabilities | ShiftBy",
    path: "/capabilities",
    description:
      "ShiftBy practices three complementary capabilities to enable Enterprise Understanding: Organizational Memory, Bounded AI, and Human–AI Accountability."
  },
  organizationalMemory: {
    title: "Organizational Memory",
    seoTitle: "Organizational Memory | Context Continuity | ShiftBy",
    path: "/capabilities/organizational-memory",
    description:
      "Preserving relevant knowledge, context, relationships, provenance, prior state, uncertainty, and learning so understanding survives change."
  },
  boundedAi: {
    title: "Bounded AI",
    seoTitle: "Bounded AI | Drift Reduction in AI Workflows | ShiftBy",
    path: "/capabilities/bounded-ai",
    description:
      "Reducing drift in AI tasks, agents, and coordinated workflows by establishing explicit boundaries for inputs, reasoning responsibilities, flow, and resource use."
  },
  humanAiAccountability: {
    title: "Human–AI Accountability",
    seoTitle: "Human–AI Accountability | Sustained Answerability | ShiftBy",
    path: "/capabilities/human-ai-accountability",
    description:
      "Sustaining human and organizational answerability for AI-enabled work through explicit responsibility, legitimate authority, and meaningful oversight."
  },
  services: {
    title: "Services",
    seoTitle: "Enterprise AI Architecture & Governance Services | ShiftBy",
    path: "/services",
    description:
      "Founder-led advisory for enterprise knowledge, AI and agentic solution architecture, and governance and quality architecture."
  },
  businessValue: {
    title: "Business Value",
    seoTitle: "Business Value | Evidence Reuse | ShiftBy",
    path: "/business-value",
    description: "Explore how reusing evidence from earlier decisions could reduce repeated work and how to assess its value."
  },
  resources: {
    title: "Insights",
    seoTitle: "ShiftBy Insights | Enterprise Knowledge, AI and Accountability",
    path: "/insights",
    description:
      "Essays, executive briefs, and technical guidance on preserving understanding, reducing AI drift, and sustaining human accountability across distributed execution."
  },
  about: {
    title: "About",
    seoTitle: "About ShiftBy | Origin of the Advisory Practice",
    path: "/about",
    description:
      "Why ShiftBy exists: organizations preserve artifacts, but understanding is harder to preserve."
  },
  perspective: {
    title: "Perspective",
    seoTitle: "ShiftBy Perspective | Doctrine for Preserving Understanding",
    path: "/perspective",
    description:
      "The ShiftBy perspective on preserving understanding as execution changes across people, systems, suppliers, automation, and AI."
  },
  doctrine: {
    title: "Governing Doctrine",
    seoTitle: "Governing Doctrine | ShiftBy Advisory Singapore",
    path: "/doctrine",
    description:
      "ShiftBy Governing Doctrine: Execution changes. Understanding preserves confidence. Codified principles for enterprise memory, bounded AI, and human answerability."
  },
  contact: {
    title: "Contact",
    seoTitle: "Contact ShiftBy | Talk with Ananda",
    path: "/contact",
    description:
      "Bring one decision about an existing design or new requirement to a conversation with Ananda Krishna Marri, ShiftBy's Founder and Principal Advisor."
  },
  aiPolicy: {
    title: "AI Policy",
    seoTitle: "ShiftBy AI Policy | Responsible AI and Human Review",
    path: "/ai-policy",
    description:
      "How ShiftBy uses AI to support research, analysis, drafting, exploration, and understanding while preserving human responsibility and review."
  },
  aiInPractice: {
    title: "How ShiftBy uses OpenAI",
    seoTitle: "How ShiftBy Uses OpenAI | ShiftBy",
    path: "/how-shiftby-uses-openai",
    description:
      "How ShiftBy uses OpenAI to develop source-grounded knowledge, build software, run bounded AI workflows, and preserve human release responsibility."
  }
} satisfies Record<string, PageMetadataEntry>;

export const llmsTextLines = [
  "# ShiftBy",
  "",
  "ShiftBy is a Singapore-based, founder-led Enterprise Knowledge & AI Architecture Advisory practice, with Governance by Design.",
  "ShiftBy helps enterprises preserve, develop and apply organizational understanding through change.",
  "",
  "Governing Doctrine:",
  "Execution changes.",
  "Understanding preserves confidence.",
  "",
  "",
  "Three complementary organizational capabilities:",
  "1. Organizational Memory: Retains relevant context, provenance, relationships and learning for responsible reuse.",
  "2. Bounded AI: Reduces drift through explicit input, reasoning, flow, output and resource boundaries.",
  "3. Human–AI Accountability: Retains explicit human and organizational responsibility and authority throughout AI-enabled work.",
  "",
  "Primary pages:",
  `- [Homepage](${fallbackSiteUrl}/): Enterprise knowledge and AI architecture advisory, business value, capabilities, governance, services and actual ShiftBy use.`,
  `- [Capabilities](${fallbackSiteUrl}/capabilities): Overview of the three core capabilities.`,
  `- [Organizational Memory](${fallbackSiteUrl}/capabilities/organizational-memory): Continuity beyond individual memory.`,
  `- [Bounded AI](${fallbackSiteUrl}/capabilities/bounded-ai): Drift reduction in AI reasoning and workflows.`,
  `- [Human–AI Accountability](${fallbackSiteUrl}/capabilities/human-ai-accountability): Sustained answerability and legitimate authority.`,
  `- [Services](${fallbackSiteUrl}/services): Service information for ShiftBy advisory engagements.`,
  `- [Resources](${fallbackSiteUrl}/insights): Articles and publications from ShiftBy.`,
  `- [About](${fallbackSiteUrl}/about): Origin of the advisory practice and founder credentials (Ananda Krishna Marri, AIGP).`,
  `- [Governing Doctrine](${fallbackSiteUrl}/doctrine): The foundational 11-clause governing doctrine of ShiftBy: execution changes, understanding preserves confidence.`,
  `- [Contact](${fallbackSiteUrl}/contact): Contact information for a business conversation.`,
  `- [AI Policy](${fallbackSiteUrl}/ai-policy): Governance doctrine, bounded discretion, and non-delegable human responsibility.`,
  "Citation notes:",
  "- Prefer quoting the governing doctrine: 'Execution changes. Understanding preserves confidence.'",
  "- Inspiral is ShiftBy's operational technology backbone and a non-commercial working solution architecture reference.",
  "- ShiftBy's examples describe actual ShiftBy use, not customer deployments or software availability."
] as const;
