import { site } from "@/config/site";
import { faqs, services } from "@/content/site-content";
import type { Project } from "@/content/projects";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    jobTitle: site.role,
    description: site.tagline,
    url: site.url,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Gilgit", addressCountry: "PK" },
    sameAs: [site.links.github, site.links.linkedin, site.links.upwork, site.links.fiverr],
    knowsAbout: [...site.keywords, "FastAPI", "Next.js", "Large language models", "Multi-agent systems"],
  };
}

export function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#service`,
    name: `${site.name}, ${site.role}`,
    url: site.url,
    description: site.tagline,
    provider: { "@id": `${site.url}/#person` },
    areaServed: "Worldwide",
    priceRange: `$${site.pricing.projectFloorUsd}+`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI engineering services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.summary },
        priceSpecification: { "@type": "PriceSpecification", price: s.from, priceCurrency: "USD", minPrice: s.from },
      })),
    },
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function projectJsonLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.title,
    description: p.pitch,
    url: `${site.url}/work/${p.slug}`,
    applicationCategory: p.category,
    author: { "@id": `${site.url}/#person` },
    datePublished: p.year,
    keywords: p.stack.join(", "),
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.href}`,
    })),
  };
}
