import { corporateEntity, fallbackSiteUrl } from "@/content/discoverability";
import { siteDescription, siteTitle } from "@/lib/site-data";

function getSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

const services = [
  {
    name: "Enterprise Knowledge & Context Architecture",
    description: "Design how relevant enterprise knowledge, meaning and evidence can be reused."
  },
  {
    name: "AI & Agentic Solution Architecture",
    description: "Design AI applications, tasks and workflows around business needs."
  },
  {
    name: "AI Governance & Quality Architecture",
    description: "Design appropriate quality, control, security and accountability responsibilities."
  }
] as const;

export function getStructuredData() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteTitle,
        url: siteUrl,
        description: siteDescription,
        address: {
          "@type": "PostalAddress",
          streetAddress: corporateEntity.address.street,
          postalCode: corporateEntity.address.postalCode,
          addressLocality: corporateEntity.address.country,
          addressCountry: corporateEntity.address.country
        },
        knowsAbout: [
          "Enterprise Understanding",
          "Enterprise Knowledge & AI Architecture Advisory",
          "Organizational Memory",
          "Bounded AI",
          "Human–AI Accountability",
          "Governance by Design"
        ],
        founder: {
          "@type": "Person",
          "@id": `${siteUrl}/#founder`,
          name: corporateEntity.founder.name,
          sameAs: corporateEntity.founder.linkedIn
        }
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteTitle,
        url: siteUrl,
        description: siteDescription,
        publisher: { "@id": `${siteUrl}/#organization` }
      },
      ...services.map((service, index) => ({
        "@type": "Service",
        "@id": `${siteUrl}/#service-${index + 1}`,
        name: service.name,
        description: service.description,
        provider: { "@id": `${siteUrl}/#organization` },
        url: `${siteUrl}/services`
      }))
    ]
  };
}
