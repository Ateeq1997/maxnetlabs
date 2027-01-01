/**
 * REAL DATA NEEDED. Every value here comes from the owner's content plan and
 * must be a real, verified fact. While a value is `null` (or missing) the
 * matching section stays off the site, so no placeholder is ever published.
 * Team names live in `company.ts` (the "Who's Behind This" section).
 */

type HeroResult = {
  /** e.g. "a regional retail chain" */
  client: string;
  /** e.g. "35%" */
  increase: string;
  /** e.g. "90 days" */
  timeframe: string;
};

type ProofStory = {
  /** Full story: who the client is, the problem, the work and the result. */
  story: string;
  /** Page or link that tells the whole story. */
  href: string;
};

/** Home, first slide: "We helped [client] turn website traffic into [X] more checkout sales in [X days]." */
export const heroResult: HeroResult | null = null as HeroResult | null;

/** Home, "Don't take our word for it." slide. Also enables "See our real results" on the last slide. */
export const proofStory: ProofStory | null = null as ProofStory | null;

/** About, "Where We Come From": the new closing paragraph about an early client. */
export const aboutClientStory: string | null = null as string | null;

/** Starting prices, e.g. "$5,000 to $12,000". Each one switches on its pricing FAQ. */
export const startingPrices: {
  app: string | null;
  storeBuild: string | null;
  storeMigration: string | null;
  aiAgent: string | null;
  seoMonthly: string | null;
  /** e.g. "3 to 6 months" */
  seoTimeframe: string | null;
  marketingMonthly: string | null;
  logo: string | null;
  brandPackage: string | null;
} = {
  app: null,
  storeBuild: null,
  storeMigration: null,
  aiAgent: null,
  seoMonthly: null,
  seoTimeframe: null,
  marketingMonthly: null,
  logo: null,
  brandPackage: null,
};

/**
 * One real example per service page, shown under "At a glance". Key = service
 * slug, e.g. "store-slug": "Migrated a [industry] store to [platform] ...".
 */
export const caseLines: Record<string, string> = {};
