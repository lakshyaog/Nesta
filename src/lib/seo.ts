import { EMAIL, INSTAGRAM_URL, PHONE_E164 } from "@/lib/contact";

export const SITE_URL = "https://thenestaliving.in";
export const SITE_NAME = "Nestaliving";
export const SITE_DESCRIPTION =
  "Nestaliving offers comfortable, fully furnished PG residences at Jagat Farm and Alpha, Greater Noida. Experience Home.";
export const LOGO_URL = `${SITE_URL}/assets/logo.png`;
export const OG_IMAGE = "/assets/og-image.png";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: LOGO_URL,
  email: EMAIL,
  telephone: PHONE_E164,
  slogan: "Experience Home",
  sameAs: [INSTAGRAM_URL],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}
