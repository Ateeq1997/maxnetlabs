import type { Metadata } from "next";

import { CategoryDirectory } from "@/components/compact/category-directory";
import { CtaBand } from "@/components/compact/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/data/faqs";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  schemaIds,
  webPageSchema,
} from "@/lib/schema";

const description =
  "Explore MaxNet Labs' services: web and mobile development, Shopify and WordPress ecommerce, AI solutions, SEO, digital marketing and design.";

const title = "Web, Ecommerce, AI, SEO & Marketing Services";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/services",
  image: "/services/opengraph-image",
});

const pageUrl = `${siteConfig.url}/services`;

const servicesSchema = [
  webPageSchema({
    type: "CollectionPage",
    url: pageUrl,
    name: `${title} | ${siteConfig.name}`,
    description,
    image: "/services/opengraph-image",
    mainEntityId: schemaIds.itemList(pageUrl),
    speakable: true,
  }),
  breadcrumbSchema([
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: pageUrl },
  ]),
  itemListSchema(
    pageUrl,
    `${siteConfig.name} services`,
    serviceCategories.map((category) => ({
      name: category.title,
      url: `${siteConfig.url}/services/${category.slug}`,
      description: category.description,
    }))
  ),
  faqSchema(faqs, pageUrl),
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd nodes={servicesSchema} />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Our Services"
        title="Not sure which of these you actually need?"
        accent="Start here."
        statement
        subtitle="Is your problem: (a) no website or app yet, (b) a store that isn't converting, (c) nobody finding you online, or (d) too much manual work eating your week? Tell us and we'll point you to the right place — free."
        shape="network"
      />

      <CtaBand
        heading="Not sure where to start?"
        accent="Ask us."
        body="Tell us your goal and budget. We'll recommend the right starting point, free."
      />

      <CategoryDirectory />

      <FaqSection eyebrow="FAQ" title="Before you choose" />
    </>
  );
}
