import type { FaqItem } from "@/components/shared/faq-section"
import { site } from "@/config/site"
import { contactHref } from "@/features/contact/enquiry"
import type {
  Capability,
  Engagement,
  HireFact,
  HireHeroContent,
  HirePageMeta,
  HirePageSections,
  TechItem,
  WorkItem,
} from "@/features/hire-pages/types"

// Hire-intent page for Shopify store development, theme customization, custom Liquid features and product-page
// work. Copy is the owner's revised brief of 7 December 2026 (replacing the 21 November 2026 brief): it leads
// with the project enquiry (primary="freelance") and the two real projects, and keeps the full-time path as
// the secondary enquiry. Same route; no other Shopify page.
//
// Evidence boundaries (owner statements, not an independent code audit):
// - PhoolKalaa: Shopify website developed end to end for a DIRECT client. Never infer a theme built from
//   scratch, custom checkout, particular apps/integrations, a Liquid scope or sales/conversion results.
// - Phoria Jewellery: a FREELANCE contribution to an existing store, NOT a direct client (intermediary
//   unnamed). Anuj wrote custom Liquid for six areas: combo/ring-stack products, letter-charm choices, sticky
//   product bar, collection layouts/cards/banners, the "Layer Up" carousel and product-page layouts/details.
//   Never a complete or end-to-end Phoria build, and Liquid alone does not run browser interactions.
// - Neither project is PPCROY work. Neither store's product reviews are testimonials about Anuj.
// - No certification, Partner status, Plus, custom apps, checkout extensions, migrations, ERP, headless/
//   Hydrogen, client counts, years, rates, delivery dates, speed gains or measured results. Availability from
//   config/site.ts applies to full-time roles only. The ChefKart recommendation is labelled a ChefKart team
//   recommendation, never a Shopify client testimonial.
export const shopifyDeveloperPage = {
  path: "/shopify-developer",
  breadcrumb: "Shopify Developer",
  title: "Hire a Shopify Developer | Stores & Liquid | Anuj Dhanuka",
  description:
    "Hire Anuj Dhanuka for Shopify store development, theme customization and custom Liquid features. See his PhoolKalaa build and Phoria Jewellery work.",
  published: "2026-11-21",
  // The revised content of 7 December 2026; move to the real release day if it ships later.
  lastModified: "2026-12-07",
} as const satisfies HirePageMeta

export const shopifyDeveloperImageAlt =
  "Anuj Dhanuka, Shopify developer for store development, theme customization and custom Liquid."

// Each button preselects its enquiry type on the Contact page; the visitor can still change it.
export const fullTimeContactHref = contactHref("full-time", "shopify-developer")
export const freelanceContactHref = contactHref("freelance", "shopify-developer")
export const workSectionId = "selected-shopify-work"

export const phoolkalaaUrl = "https://phoolkalaa.in/"
export const phoriaUrl = "https://www.phoriajewellery.com/"

export const productPageGuidePath = "/blog/customize-shopify-product-page"
export const costGuidePath = "/blog/shopify-website-cost-india"
export const themeArchitectureUrl = "https://shopify.dev/docs/storefronts/themes/architecture"

// "At a glance": the work link, both projects and the location. The site-wide location keeps its full form
// elsewhere; the brief's shorter wording is used here.
export const heroFacts: readonly HireFact[] = [
  { label: "See my Shopify work", href: `#${workSectionId}` },
  { label: "Direct-client store build: PhoolKalaa", href: "#phoolkalaa-work" },
  { label: "Custom Liquid and product features: Phoria Jewellery", href: "#phoria-work" },
  { label: "Based in Visakhapatnam, India" },
]

export const shopifyDeveloperHero = {
  eyebrow: "Shopify storefronts · Theme customization · Custom Liquid",
  title: "Hire a Shopify Developer",
  titleAccent: "for Your Store",
  intro:
    "I’m Anuj Dhanuka, a Shopify developer based in Visakhapatnam, India. I build Shopify websites and customize existing themes when a standard layout cannot present a product or brand well. I developed the PhoolKalaa store end to end for a direct client and contributed custom Liquid features to Phoria Jewellery through a freelance engagement.",
  introMore:
    "If you have a new-store brief, a product-page idea or a specific part of your theme to improve, tell me what you need. I’m open to remote project enquiries from India and other countries.",
  facts: heroFacts,
  fullTimeLabel: "Discuss a full-time role",
  freelanceLabel: "Discuss your Shopify project",
} as const satisfies HireHeroContent

// In page order (process before the ways to work on this page).
export const shopifyDeveloperSections = [
  { href: `#${workSectionId}`, label: "Selected work" },
  { href: "#capabilities", label: "Services" },
  { href: "#approach", label: "How a project starts" },
  { href: "#work-with-me", label: "Work with me" },
  { href: "#faq", label: "Questions" },
] as const satisfies HirePageSections["nav"]

// Public storefront views captured 21 November 2026 from each store's published (main) theme, with no theme
// preview active, at 1440×900. Only the stores' own pages; no admin, account, cart or preview screens.
export const selectedWork: readonly WorkItem[] = [
  {
    id: "phoolkalaa",
    anchor: "phoolkalaa-work",
    kind: "Direct-client project",
    title: "PhoolKalaa: Shopify website developed end to end",
    summary:
      "I developed PhoolKalaa’s Shopify website end to end for a direct client. The storefront brings the floral-candle products, collection browsing and brand story together in one shopping experience.",
    highlights: [
      {
        label: "My scope",
        text: "End-to-end Shopify website development for the client, including the storefront structure and presentation of its products and brand content.",
      },
    ],
    stack: ["Shopify"],
    visual: {
      type: "image",
      src: "/project-case-studies/shopify/phoolkalaa-launch-collection-2026.webp",
      alt: "PhoolKalaa Shopify website showing its floral candle collection.",
      width: 1440,
      height: 900,
      address: new URL(phoolkalaaUrl).host,
      live: true,
      caption: "End-to-end Shopify website development for a direct client.",
    },
    liveSite: {
      id: "phoolkalaa",
      title: "PhoolKalaa",
      href: phoolkalaaUrl,
      label: "View the PhoolKalaa store",
    },
  },
  {
    id: "phoria",
    anchor: "phoria-work",
    kind: "Freelance contribution to an existing store",
    title: "Phoria Jewellery: custom Liquid and storefront features",
    summary:
      "I worked on selected parts of Phoria Jewellery’s existing Shopify store through a freelance engagement. Phoria was not my direct client. I wrote custom Liquid code for six areas:",
    highlights: [],
    list: [
      "Combo and ring-stack product presentation.",
      "Letter-charm choices with coordinated product title, image and price changes.",
      "A sticky product action bar.",
      "Collection layouts, product cards and banners.",
      "The “Layer Up” related-products carousel.",
      "Product-page layouts and details sections.",
    ],
    note: "This was focused work on an existing store, rather than an end-to-end Phoria build. The feature descriptions explain what visitors can see; the exact implementation for a new store depends on its theme, product data and requirements.",
    stack: ["Shopify", "Liquid"],
    visual: {
      type: "image",
      src: "/project-case-studies/shopify/phoria-ring-stack-product-page-2026.webp",
      alt: "Phoria Jewellery Shopify product page with jewellery options and product details.",
      width: 1440,
      height: 900,
      address: new URL(phoriaUrl).host,
      live: true,
      caption: "Custom Liquid features on an existing store, through a freelance engagement.",
    },
    liveSite: {
      id: "phoria-jewellery",
      title: "Phoria Jewellery",
      href: phoriaUrl,
      label: "View the Phoria Jewellery store",
    },
  },
]

export const workIntro =
  "My two examples show different types of involvement: ownership of a complete store build and delivery of selected features on an existing storefront. The live stores let you inspect the work, while the descriptions below identify my own scope."

export const capabilities: readonly Capability[] = [
  {
    title: "Shopify store development",
    body: "Need a storefront for a new brand or product range? I can develop a Shopify website around your products, content and visual direction. PhoolKalaa is my example of end-to-end delivery for a direct client. We would establish which pages, collections, product information and store settings are part of your brief before work starts.",
    icon: "store",
  },
  {
    title: "Shopify theme customization and Liquid development",
    body: "If you already have a Shopify store, a theme change may be enough. I work on theme sections, product and collection layouts, and the way store information appears on the page. Liquid generates storefront markup from Shopify data; styling and interactive behaviour can also involve CSS and JavaScript. The scope starts with the theme and the specific change you want.",
    icon: "theme",
  },
  {
    title: "Product pages, choices and combo presentation",
    body: "Products with options need a clear selection experience. My Phoria contributions include ring-stack combinations and letter-charm choices that update the displayed product information. I can discuss similar product-page needs, including imagery, details sections and a persistent product action. Product variants, inventory and cart rules must be reviewed for your store before an implementation is agreed.",
    icon: "product",
  },
  {
    title: "Storefront and collection-page redesign",
    body: "I can update selected storefront areas when the existing presentation no longer fits the brand or products. That may include collection cards and banners, product-page hierarchy, related-product browsing or responsive layouts. We would identify the pages and states to change before treating the work as a redesign.",
    icon: "interface",
  },
]

// Freelance first: the project enquiry leads on this page. The brief's freelance paragraph is split between
// the section intro and the freelance card (each sentence once); the full-time card carries the brief's
// "Looking for a full-time…" heading.
export const engagements: readonly Engagement[] = [
  {
    id: "freelance",
    icon: "project",
    label: "Freelance",
    title: "Send your Shopify project brief",
    summary: "I’ll use your brief to discuss fit, scope and availability.",
    share: {
      heading: "Include in your enquiry:",
      items: [
        "Current store URL or new-store brief",
        "The change you want",
        "Preferred timeline and budget range",
      ],
      note: "Please do not send passwords in the enquiry form.",
    },
    cta: {
      label: "Discuss a Shopify project",
      href: freelanceContactHref,
      analytics: "discuss_freelance_project",
    },
    facts: ["Store development", "Theme customization", "Product features"],
    factsLabel: "Freelance services",
    links: [],
    footnote:
      "Based in Visakhapatnam, India; open to remote project discussions with clients in India and abroad.",
  },
  {
    id: "full-time",
    icon: "role",
    label: "Full-time",
    title: "Looking for a full-time Shopify or frontend developer?",
    summary:
      "I’m also open to suitable full-time roles involving Shopify storefronts and frontend development.",
    share: {
      heading: "Share the opportunity:",
      items: ["Role responsibilities", "Team and location", "Working arrangement"],
      note: "You can review my experience and résumé for broader engineering context.",
    },
    cta: {
      label: "Discuss a full-time role",
      href: fullTimeContactHref,
      analytics: "discuss_full_time_role",
    },
    // Owner-approved facts from config/site.ts; they describe full-time availability only.
    facts: [site.availability, site.openTo],
    factsLabel: "Availability for full-time roles",
    links: [
      // The brief's shorter labels keep the page's existing analytics ids.
      { label: "View experience", shortLabel: "Experience", href: "/experience", cta: "view_my_experience" },
      {
        label: "View résumé",
        shortLabel: "Résumé",
        href: site.resumeHref,
        pdf: true,
        external: true,
        cta: "view_my_resume",
      },
    ],
  },
]

// The proposed collaboration workflow, not a description of undocumented past processes.
export const approachSteps = [
  {
    title: "Show me the store or brief",
    body: "Send your store URL and current theme, or describe the store you want to launch. Include the product pages, designs or reference examples that explain the request.",
  },
  {
    title: "Define the deliverables",
    body: "We identify the pages, product choices, content and review points in scope. If the work needs a paid theme or app, that cost should be identified separately from development.",
  },
  {
    title: "Build and review",
    body: "For theme changes, the work can be reviewed before an approved release. We check the relevant desktop and mobile layouts and the product states included in the scope.",
  },
  {
    title: "Handover",
    body: "We review the agreed changes and document what was changed. Any ongoing work or further requests can then be scoped separately.",
  },
] as const

// Owner-confirmed 21 November 2026: the core theme-development tools and the store-setup features he uses.
// `kind` describes the tool, not a project claim; none is attributed to PhoolKalaa or Phoria specifically.
export const technologyStack: readonly TechItem[] = [
  { name: "Shopify", kind: "Ecommerce platform", icon: "shopify" },
  { name: "Liquid", kind: "Theme templating language", icon: "liquid" },
  { name: "HTML", kind: "Theme markup", icon: "html" },
  { name: "CSS", kind: "Theme styling", icon: "css" },
  { name: "JavaScript", kind: "Storefront interactions", icon: "javascript" },
  { name: "JSON templates", kind: "Online Store 2.0 sections and schema", icon: "json" },
  { name: "Theme editor", kind: "Sections, blocks and templates", icon: "themeEditor" },
  { name: "Shopify CLI", kind: "Local theme development", icon: "cli" },
  { name: "Git", kind: "Version control", icon: "git" },
  { name: "GitHub", kind: "Theme repositories", icon: "github" },
  { name: "Metafields", kind: "Product data and variants", icon: "metafields" },
  { name: "Collections and filters", kind: "Catalogue and navigation", icon: "collections" },
  { name: "Shopify apps", kind: "App setup and configuration", icon: "apps" },
  { name: "Payments and shipping", kind: "Store settings", icon: "shipping" },
  { name: "SEO settings", kind: "Titles, descriptions and redirects", icon: "seo" },
]

export const shopifyDeveloperContent: HirePageSections = {
  navLabel: "Shopify developer page sections",
  nav: shopifyDeveloperSections,
  work: {
    id: workSectionId,
    title: "Shopify work you can inspect",
    intro: workIntro,
    items: selectedWork,
  },
  capabilities: {
    label: "Services",
    title: "Shopify development services",
    intro:
      "A new store and an existing-theme change require different work. I can review your current setup or a new-store brief, then define the pages, features and handover that the project needs.",
    ctaLabel: "Discuss your Shopify project",
    // Longer service descriptions read better two per row.
    columns: 2,
    items: capabilities,
  },
  engagement: {
    title: "Work directly with a freelance Shopify developer",
    intro: "You can contact me about a defined store build, theme customization or product feature.",
    items: engagements,
  },
  approach: {
    label: "Process",
    title: "How a project starts",
    ctaLabel: "Send your store brief",
    steps: approachSteps,
  },
  technologies: {
    label: "Tools",
    title: "Shopify tools and working scope",
    // Liquid generates markup; JavaScript handles storefront interactions. Every tool is also a tile below.
    intro:
      "My Shopify work uses Liquid, HTML, CSS and JavaScript, alongside JSON templates, the theme editor and Shopify CLI. I also work with store setup areas such as collections, metafields, apps, shipping and search settings when they are part of the agreed scope. The PhoolKalaa and Phoria examples above identify the specific work I am attributing to each project.",
    items: technologyStack,
  },
  freelanceContactHref,
  approachBeforeEngagement: true,
  recommendation: { afterEngagement: true, eyebrow: "ChefKart team recommendation" },
}

export const shopifyDeveloperFaqTitle = "Questions about hiring me for Shopify work"

// Genuine buying questions in plain text (no FAQPage markup). Availability is stated on the full-time path only.
export const shopifyDeveloperFaqs: readonly FaqItem[] = [
  {
    question: "Can you work on an existing Shopify store?",
    answer:
      "Yes. Theme customization can be a focused change to an existing storefront. Send the store URL, theme name if known, and the page or feature you want changed. We can then decide whether the current theme is suitable or whether a wider redesign needs discussion.",
    links: [{ label: "Read my guide to Shopify product-page customization", href: productPageGuidePath }],
  },
  {
    question: "Can you build a Shopify website from the beginning?",
    answer:
      "Yes. I developed PhoolKalaa’s website end to end for a direct client. A new project starts by agreeing the pages, product and brand content, store setup responsibilities, review points and launch scope.",
  },
  {
    question: "Can you build custom product options or combo features?",
    answer:
      "I can discuss those requirements. My Phoria work included combo/ring-stack products and letter-charm selection with changing product information. The right approach for another store depends on its variants, inventory rules, theme and cart behaviour.",
  },
  {
    question: "What does custom Liquid development cover?",
    answer:
      "Liquid is Shopify’s theme templating language. It helps render product, collection and other store data in theme sections and templates. Some changes also need HTML, CSS or JavaScript for layout and interaction.",
    links: [{ label: "Shopify theme architecture", href: themeArchitectureUrl }],
  },
  {
    question: "How much will my Shopify project cost?",
    answer:
      "A focused theme change and a complete store build have different scopes. Share your store or brief, the required pages or features, your timeline and a budget range. I can then discuss an estimate for the defined work. Shopify subscription, paid theme and app costs are separate where applicable.",
    links: [{ label: "Shopify website cost guide for India", href: costGuidePath }],
  },
  {
    question: "How long will it take?",
    answer:
      "The schedule depends on the existing theme, product data, supplied content, feature complexity and review process. We would agree a timeline after defining the deliverables.",
  },
  {
    question: "Do you take international projects?",
    answer:
      "I’m based in India and open to discussing remote Shopify projects with clients in other countries. Please share your location and preferred working arrangement along with the project brief.",
  },
  {
    question: "What should I send in my first message?",
    answer:
      "A store URL or new-store brief, the product pages or features involved, any designs, your preferred timeline and a budget range. Do not send account passwords through the contact form.",
  },
]

export const shopifyDeveloperClosing = {
  title: "Need a Shopify store or a better product experience?",
  description:
    "Tell me what you are building or what is difficult in your current theme. I can review the brief and discuss a clear scope for a new storefront, a Liquid customization or selected product and collection-page changes.",
} as const
