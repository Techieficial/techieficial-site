import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import ogImages from "@/content/og-images.json";

/** Share image made by `npm run og`, or the default one for pages added since. */
function ogImage(path: string) {
  const key = path === "/" ? "home" : path.slice(1).replace(/\//g, "--");
  const file = (ogImages as string[]).includes(key) ? key : "default";
  return { url: `/og/${file}.jpg`, width: 1200, height: 630, type: "image/jpeg" };
}

type PageMeta = { title: string; description: string; path: string; type?: "website" | "article" };

/** Every title follows "Page | Techieficial"; titles from content that already end with the brand are kept as they are. */
export function brandTitle(title: string) {
  const suffix = ` | ${siteConfig.name}`;
  return title.endsWith(suffix) ? title : `${title}${suffix}`;
}

/** Builds page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({ title: pageTitle, description, path, type = "website" }: PageMeta): Metadata {
  const title = brandTitle(pageTitle);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      locale: "en_US",
      images: [{ ...ogImage(path), alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage(path).url] },
  };
}

export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).toString();

/* ---------- JSON-LD ---------- */

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    url: siteConfig.url,
    // Raster, square, over 112px: the format Google asks for in Organization logos.
    logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.logoPng), width: 512, height: 512 },
    description: siteConfig.mission,
    areaServed: siteConfig.countries,
    ...(siteConfig.socials.length ? { sameAs: siteConfig.socials.map((s) => s.href) } : {}),
    ...(siteConfig.contact.email
      ? { contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: siteConfig.contact.email } }
      : {}),
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    url: siteConfig.url,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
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

export function serviceLd(s: { name: string; description: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: absoluteUrl(s.url),
    serviceType: s.name,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: siteConfig.countries,
  };
}

/** Hub pages (/services, /ai-team, /offers): the services listed on the page, in order. */
export function serviceListLd(name: string, path: string, items: { name: string; description: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: absoluteUrl(path),
    numberOfItems: items.length,
    itemListElement: items.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.name,
        description: s.description,
        url: absoluteUrl(s.url),
        provider: { "@id": `${siteConfig.url}/#organization` },
      },
    })),
  };
}

export function articleLd(p: { title: string; description: string; url: string; date: string; updated?: string; author: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    url: absoluteUrl(p.url),
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    // Posts are signed by the team, not a named person, so the author is the organization.
    author: { "@type": "Organization", name: p.author, url: siteConfig.url },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: absoluteUrl(p.url),
    // Google recommends an image for Article rich results: the post's share image.
    image: absoluteUrl(ogImage(p.url).url),
    inLanguage: siteConfig.locale,
  };
}
