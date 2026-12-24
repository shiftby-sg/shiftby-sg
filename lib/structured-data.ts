import { corporateEntity, fallbackSiteUrl } from "@/content/discoverability";
import { siteDescription, siteTitle } from "@/lib/site-data";

function getSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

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
      }
    ]
  };
}
