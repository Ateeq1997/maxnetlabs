import type { Faq } from "@/types/faqs";

/**
 * One plain-language definition per service page. Search engines and AI
 * assistants quote short, self-contained answers, so each one names its
 * subject in the first words and makes sense without the rest of the page.
 * It is shown as the first FAQ, and so is also in the FAQ structured data
 * and /llms-full.txt.
 */
const serviceDefinitions: Record<string, Faq> = {
  "mobile-app-development": {
    question: "What is mobile app development?",
    answer:
      "Mobile app development is the process of planning, designing, building and publishing software for iPhones and Android devices. It covers the app itself, the backend that stores its data, testing on real devices, and release through the App Store and Google Play.",
  },
  "web-app-development": {
    question: "What is a web application?",
    answer:
      "A web application is software that runs in a browser, with nothing to install. Unlike a standard website, which mainly presents information, a web app lets people log in and do things, such as manage orders, book appointments or view reports. Customer portals and dashboards are common examples.",
  },
  "custom-software-development": {
    question: "What is custom software development?",
    answer:
      "Custom software development means building a system around how one business works, instead of adapting the business to an off-the-shelf product. It usually makes sense when spreadsheets and disconnected tools are costing time, or when no existing product fits the process.",
  },
  "shopify-development": {
    question: "What is Shopify development?",
    answer:
      "Shopify development is the work of setting up, designing and extending an online store on the Shopify platform. It includes theme design, product and collection structure, payments, shipping, app integrations and custom features. Shopify handles the hosting and checkout security.",
  },
  "wordpress-development": {
    question: "What is WordPress development?",
    answer:
      "WordPress development is the design and building of websites on WordPress, an open-source content management system. It includes custom themes, plugins, page templates, speed and security work, so that a business can update its own pages without a developer.",
  },
  "woocommerce-development": {
    question: "What is WooCommerce?",
    answer:
      "WooCommerce is an open-source plugin that turns a WordPress website into an online store. It adds products, a cart, checkout, payments and shipping. The store owner controls the hosting, the code and the data, which gives more flexibility than a hosted platform but also needs regular maintenance.",
  },
  "ecommerce-store-migration": {
    question: "What is an ecommerce store migration?",
    answer:
      "An ecommerce store migration moves an online store from one platform to another, for example from WooCommerce to Shopify. Products, customers, orders and content are transferred, and old web addresses are redirected to the new ones so that search rankings and links are protected.",
  },
  "ecommerce-maintenance-support": {
    question: "What does ecommerce maintenance include?",
    answer:
      "Ecommerce maintenance is the regular work that keeps an online store secure, fast and selling. It typically includes software updates, backups, security checks, uptime and speed monitoring, checkout testing, bug fixes and small content or design changes.",
  },
  "ai-development": {
    question: "What is AI development?",
    answer:
      "AI development is the work of adding artificial intelligence to a product or process, such as a chat assistant, smart search, document reading or recommendations. In most business projects this means connecting proven AI models to a company's own data and systems, not training a new model from scratch.",
  },
  "ai-agents": {
    question: "What is an AI agent?",
    answer:
      "An AI agent is software that uses a language model to complete tasks, not just answer questions. It can read a request, decide on the steps, use tools such as a CRM, calendar or email, and hand over to a person when needed. A chatbot replies; an agent also takes action.",
  },
  "business-automation": {
    question: "What is business process automation?",
    answer:
      "Business process automation uses software to carry out repetitive work that people do by hand, such as copying data between apps, sending follow-ups, creating invoices or building reports. The tools are connected so that one event, like a new order, triggers the next steps automatically.",
  },
  "custom-ai-solutions": {
    question: "What is a custom AI solution?",
    answer:
      "A custom AI solution is an AI tool designed for one company's specific problem and data, rather than a general product used by everyone. Examples include a knowledge assistant trained on internal documents, automatic document processing, or a forecasting tool built on past sales.",
  },
  seo: {
    question: "What is SEO?",
    answer:
      "SEO, or search engine optimization, is the practice of improving a website so that it appears higher in unpaid search results. It combines technical work that helps search engines read the site, content that answers what people search for, and links and mentions that build authority.",
  },
  "gbp-optimization": {
    question: "What is Google Business Profile optimization?",
    answer:
      "Google Business Profile optimization is the work of completing and improving a company's free Google listing so that it appears more often in Google Maps and local search. It covers categories, services, photos, posts, reviews and keeping the name, address and phone number consistent everywhere.",
  },
  "google-search-console": {
    question: "What is Google Search Console?",
    answer:
      "Google Search Console is a free Google tool that shows how a website performs in Google Search. It reports which searches show the site, how many people click, which pages are indexed, and any technical problems Google has found.",
  },
  "website-indexing": {
    question: "What is website indexing?",
    answer:
      "Website indexing is the step where a search engine stores a page in its database so that the page can appear in search results. A page that is not indexed cannot rank. Common causes are blocked crawling, duplicate or thin content, weak internal links and slow or broken pages.",
  },
  aeo: {
    question: "What is answer engine optimization (AEO)?",
    answer:
      "Answer engine optimization, or AEO, is the practice of structuring content so that search engines and voice assistants can use it as a direct answer. It relies on clear questions, short factual answers, well-organized pages and structured data, and it targets featured snippets, People Also Ask and voice results.",
  },
  geo: {
    question: "What is generative engine optimization (GEO)?",
    answer:
      "Generative engine optimization, or GEO, is the practice of helping AI assistants such as ChatGPT, Gemini, Claude and Perplexity understand, cite and recommend a brand. It combines clear, factual content, consistent business information, mentions on trusted sites, and pages that AI crawlers are able to read.",
  },
  "digital-marketing": {
    question: "What is a digital marketing strategy?",
    answer:
      "A digital marketing strategy is a plan for how a business will reach and win customers online. It sets the goals, audience, message, budget and channels, such as search, social media, email and paid ads, and defines how results will be measured so that spending follows what works.",
  },
  "social-media-marketing": {
    question: "What is social media marketing?",
    answer:
      "Social media marketing is the use of platforms such as Instagram, Facebook, LinkedIn and TikTok to build awareness and win customers. It combines organic content and paid campaigns, and is measured by reach, engagement, leads and sales.",
  },
  "social-media-management": {
    question: "What is social media management?",
    answer:
      "Social media management is the day-to-day running of a company's social accounts. It includes planning a content calendar, creating and scheduling posts, replying to comments and messages, and reporting. Social media marketing sets the campaigns and growth goals; management keeps the channels active and consistent.",
  },
  "digital-advertising": {
    question: "What is digital advertising?",
    answer:
      "Digital advertising is paid promotion on online platforms such as Google, YouTube, Facebook, Instagram and LinkedIn. Businesses choose who sees the ads and usually pay per click or per view. Good campaigns are tracked to leads and sales, not only clicks.",
  },
  "logo-design": {
    question: "What does a professional logo design include?",
    answer:
      "A professional logo design includes research, original concepts, revisions and a final logo in several versions, such as full, icon-only and single-color. It should be supplied as vector files, which stay sharp at any size, along with formats for web, social media and print.",
  },
  "graphic-design": {
    question: "What is graphic design used for in business?",
    answer:
      "Graphic design turns a company's message into visuals that people understand quickly. Businesses use it for social media posts, brochures, presentations, ads, packaging and signage. Consistent design across all of them makes a brand easier to recognize and trust.",
  },
  "ui-ux-design": {
    question: "What is the difference between UI and UX design?",
    answer:
      "UX design, or user experience design, decides how a product works: the structure, steps and ease of completing a task. UI design, or user interface design, decides how it looks: the layout, colors, type and buttons. A good website or app needs both.",
  },
  "creative-design": {
    question: "What is creative campaign design?",
    answer:
      "Creative campaign design is the development of one central idea and its visuals for a marketing campaign. The concept, headlines, images and video are created together, then adapted for each channel, so that every ad, post and page feels like part of the same story.",
  },
};

/** The definition first, then the page's own questions. */
export function withDefinition(slug: string, faqs: Faq[]): Faq[] {
  const definition = serviceDefinitions[slug];
  return definition ? [definition, ...faqs] : faqs;
}
