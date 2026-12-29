import type { ServiceDetail } from "@/types/service-details";

import { aiServiceDetails } from "./service-details-ai";
import { designServiceDetails } from "./service-details-design";
import { developmentServiceDetails } from "./service-details-development";
import { ecommerceServiceDetails } from "./service-details-ecommerce";
import { marketingServiceDetails } from "./service-details-marketing";
import { seoServiceDetails } from "./service-details-seo";
import { withDefinition } from "./service-definitions";

const allDetails: Record<string, ServiceDetail> = {
  ...developmentServiceDetails,
  ...ecommerceServiceDetails,
  ...aiServiceDetails,
  ...seoServiceDetails,
  ...marketingServiceDetails,
  ...designServiceDetails,
};

/** Detail-page content for every sub-service, split by category file. */
export const serviceDetails: Record<string, ServiceDetail> = Object.fromEntries(
  Object.entries(allDetails).map(([slug, detail]) => [
    slug,
    { ...detail, faqs: withDefinition(slug, detail.faqs) },
  ])
);

export function getServiceDetail(slug: string) {
  return serviceDetails[slug];
}
