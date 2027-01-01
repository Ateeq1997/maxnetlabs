import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "MaxNet Labs",
  legalName: "MaxNet Labs",
  tagline: "Development, AI & Growth for Ambitious Brands",
  description:
    "MaxNet Labs is a technology and digital growth agency building web and mobile products, Shopify and WordPress ecommerce stores, AI solutions, and full-funnel marketing for ambitious brands.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://maxnetlabs.io",
  email: "info@maxnetlabs.io",
  phone: "+923110404882",
  phoneDisplay: "+92 311 0404882",
  // Digits only, international format (no + or leading 0).
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "923110404882",
  /*
   * REAL DATA NEEDED. While a value is null (or the list is empty) it stays
   * off the site, the structured data and /llms.txt, because a wrong address
   * or profile link harms local ranking more than a missing one. Fill these
   * in exactly as they appear on the Google Business Profile.
   */
  // e.g. "12 Example Road, Suite 3, City, Region 12345"
  address: null,
  // The same address in parts: streetAddress, addressLocality, addressRegion,
  // postalCode, addressCountry (two-letter code). Setting it also marks the
  // company up as a local business.
  postalAddress: null,
  // Google Maps > right-click the office > copy, e.g. { latitude: 0, longitude: 0 }.
  // Also written into photos by `npm run seo:images`.
  geo: null,
  // e.g. "Monday to Friday, 9:00 AM – 6:00 PM (PKT)"
  businessHours: null,
  // The same hours, e.g. { days: ["Monday"], opens: "09:00", closes: "18:00" }
  openingHours: null,
  // Google Business Profile share link.
  googleBusinessProfileUrl: "https://share.google/SRUiB4FTZFwhTMfMR",
  language: "en-US",
  locale: "en_US",
  // Bump this whenever page content changes meaningfully; it feeds the
  // sitemap's lastmod and each page's schema.org dateModified.
  lastUpdated: "2027-01-01",
  // Real profiles only.
  // Icons available: Linkedin, Facebook, Instagram, X.
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/maxnetlabz/", icon: "Linkedin" },
    { label: "Facebook", href: "https://www.facebook.com/Maxnetlabz/", icon: "Facebook" },
    { label: "Instagram", href: "https://www.instagram.com/upcomingaffairs/", icon: "Instagram" },
  ],
};
