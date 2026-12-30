import type { ShapeName } from "@/components/field/shapes";

import { heroResult, proofStory } from "./pending-content";
import { serviceCategories } from "./services";
import { siteConfig } from "./site";

export type SceneAction =
  | { kind: "link"; label: string; href: string }
  | { kind: "apply"; label: string }
  | { kind: "chat"; label: string; message?: string };

export type Scene = {
  id: string;
  /** "split": drawing left, copy right. "center": drawing above, copy below. */
  layout: "split" | "center";
  shape: ShapeName;
  kicker: string;
  /** Upright part of the headline. */
  title: string;
  /** Italic gradient part of the headline (optional). */
  accent?: string;
  /** Large single-name title (service scenes). */
  display?: boolean;
  body?: string;
  /** Highlighted line under the body. */
  tagline?: string;
  /** Small mono line under the body. */
  note?: string;
  ladder?: { title: string; text: string; href: string }[];
  /** Buttons and links, most important first. */
  actions?: SceneAction[];
  /** Final scene: no auto-advance. */
  finale?: boolean;
  /** Seconds on screen. */
  duration?: number;
};

/** Who each service is for, in the visitor's words. */
const SERVICE_LINES: Record<string, string> = {
  development:
    "For businesses tired of a website that looks fine and does nothing. We build the one system your team will actually use.",
  ecommerce:
    "For stores getting traffic that isn't turning into sales. We find the three things costing you checkouts, and fix them.",
  "ai-solutions":
    "For teams drowning in repetitive questions, data entry or slow replies. We'll also tell you honestly when AI isn't the right fix yet.",
  "seo-search":
    "For businesses invisible on Google, Maps, or ChatGPT when customers are already looking for you.",
  "digital-marketing":
    "For every dollar spent on ads that nobody can explain the return on. We report cost per lead and sales, not just clicks.",
  "design-creative":
    "For a brand that doesn't yet look as good as the business actually is.",
};

const category = (slug: string) => serviceCategories.find((item) => item.slug === slug)!;

const serviceScene = (slug: string, index: number, shape: ShapeName): Scene => {
  const item = category(slug);
  return {
    id: `service-${slug}`,
    layout: "split",
    shape,
    kicker: `Service ${String(index).padStart(2, "0")}`,
    title: item.title,
    display: true,
    body: SERVICE_LINES[slug],
    note: item.subServices.map((sub) => sub.title).join(" · "),
    actions: [{ kind: "link", label: `Explore ${item.title}`, href: `/services/${item.slug}` }],
    duration: 7.5,
  };
};

/** Opening slide: the three old intro slides in one, or the real client result once it is set. */
const openingScene: Scene = {
  id: "opening",
  layout: "split",
  shape: "logo",
  ...(heroResult
    ? {
        kicker: "Real Results, Not Promises",
        title: `We helped ${heroResult.client} turn website traffic into`,
        accent: `${heroResult.increase} more checkout sales in ${heroResult.timeframe}.`,
        body: "Then we kept going — as their one team for the website, the store, the ads and the AI.",
      }
    : {
        kicker: "MaxNet Labs · Web, Ecommerce & AI",
        title: "One Team For The Website,",
        accent: "The Store, The Ads And The AI.",
        body: "Every business became a digital business. Then AI changed the rules again. We design, build and grow all of it, so you deal with one team.",
      }),
  tagline: "Bring us the problem and we will tell you honestly how we would solve it.",
  duration: 8,
};

/** "Proof" slide: hidden until there is a real client story. */
const proofScenes: Scene[] = proofStory
  ? [
      {
        id: "proof",
        layout: "split",
        shape: "growth",
        kicker: "Proof",
        title: "Don't take our",
        accent: "word for it.",
        body: proofStory.story,
        actions: [{ kind: "link", label: "See how we did it", href: proofStory.href }],
        duration: 9,
      },
    ]
  : [];

/** The home page story, in order. One progress segment per scene. */
export const homeScenes: Scene[] = [
  openingScene,
  serviceScene("development", 1, "code"),
  serviceScene("ecommerce", 2, "cart"),
  serviceScene("ai-solutions", 3, "sparkles"),
  serviceScene("seo-search", 4, "search"),
  serviceScene("digital-marketing", 5, "growth"),
  serviceScene("design-creative", 6, "pencil"),
  ...proofScenes,
  {
    id: "ways",
    layout: "split",
    shape: "steps",
    kicker: "Three Ways To Work With Us",
    title: "At Whatever Stage",
    accent: "Your Business Is At.",
    ladder: [
      {
        title: "Launch",
        text: "A new website, app or online store, designed and built to convert.",
        href: "/services/development",
      },
      {
        title: "Launch + Grow",
        text: "We build it, then bring the traffic with SEO and marketing.",
        href: "/services/seo-search",
      },
      {
        title: "Growth Partnership",
        text: "An ongoing team for your web, AI and marketing roadmap.",
        href: "/contact",
      },
    ],
    duration: 9,
  },
  {
    id: "assistant",
    layout: "split",
    shape: "chat",
    kicker: "AI Built In",
    title: "Some Problems Need",
    accent: "More Than A Website.",
    body: "We add AI assistants, voice agents and automations to the tools you already use, so your team does more with less. Our own assistant is live on this site.",
    note: "AI chatbots · Voice agents · Workflow automation",
    actions: [{ kind: "chat", label: "Ask Our AI Assistant", message: "What can MaxNet Labs build for my business?" }],
    duration: 8,
  },
  {
    id: "finale",
    layout: "split",
    shape: "monogram",
    kicker: "MaxNet Labs · Web, Ecommerce & AI",
    title: "We don't just build websites and stores.",
    accent: "We prove they work.",
    body: "MaxNet Labs builds websites, Shopify and WordPress stores, apps and AI tools — then grows them with SEO and digital marketing, reporting the real numbers every month. Bring us the problem and we will tell you honestly how we would solve it.",
    actions: [
      { kind: "apply", label: "Get a free 20-minute site & store review" },
      ...(proofStory ? [{ kind: "link" as const, label: "See our real results", href: proofStory.href }] : []),
      { kind: "link", label: "Talk to us on WhatsApp", href: `https://wa.me/${siteConfig.whatsappNumber}` },
    ],
    finale: true,
  },
];
