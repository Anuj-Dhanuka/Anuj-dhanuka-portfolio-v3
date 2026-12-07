import type { FaqItem } from "@/components/shared/faq-section"
import { contactHref } from "@/features/contact/enquiry"
import type {
  Capability,
  CapabilityIcon,
  HireFact,
  HireHeroContent,
  HirePageMeta,
  HirePageSections,
  PlatformChoices,
  WorkItem,
  WorkVisual,
} from "@/features/hire-pages/types"
import { projects, type Project } from "@/features/projects/data/projects"
import { phoriaUrl, selectedWork as shopifyWork } from "@/features/shopify-developer/data/shopify-developer"

// Website redesign SERVICE page, from the owner's brief of 7 December 2026: for a visitor who already has a
// website and wants its design and user experience improved (review, design direction, implementation of an
// agreed scope; selected pages or a wider redesign). Distinct from /figma-to-website (implementing a supplied
// design), /landing-page-development (a new campaign or service page) and /shopify-developer (the broader
// Shopify build and customization offer). The project enquiry is the only enquiry; there is no full-time path.
//
// Evidence boundaries:
// - Phoria Jewellery: selected parts of an existing Shopify store through a freelance intermediary; Phoria was
//   NOT a direct client and Anuj did not build the entire store. Confirmed custom Liquid areas only; no
//   measured sales or conversion result.
// - Rekha Maa Ki Rasoi: an independent family-business WordPress/Elementor NEW build on a customized premium
//   theme. Design and implementation evidence, never a redesign or before/after case study.
// - Mopedo: an independent responsive React frontend demo Anuj designed and built. Not a live transport
//   business, a client redesign or a measured outcome.
// - No PPCROY client work. No testimonials, before/after images, prices, delivery times, rankings, traffic or
//   revenue. A redesign can affect search performance: never promise unchanged rankings.
export const websiteRedesignPage = {
  path: "/website-redesign",
  breadcrumb: "Website Redesign",
  title: "Website Redesign Services | Design & Build | Anuj Dhanuka",
  description:
    "Website redesign services for existing Shopify, WordPress and React sites. Work directly with Anuj on clearer pages, responsive UI and scoped implementation.",
  // Implemented 7 December 2026; move both dates (the sitemap follows) to the real release day if it ships later.
  published: "2026-12-07",
  lastModified: "2026-12-07",
} as const satisfies HirePageMeta

export const websiteRedesignImageAlt =
  "Anuj Dhanuka, website redesign services for existing Shopify, WordPress and React sites."

// The project enquiry, preselected on the Contact page (the visitor can still change it).
export const freelanceContactHref = contactHref("freelance", "website-redesign")
// Required by the shared hero's signature; this page shows no full-time action.
export const fullTimeContactHref = contactHref("full-time", "website-redesign")

export const workSectionId = "work"

const projectById = (id: string): Project => {
  const project = projects.find((entry) => entry.id === id)
  if (!project?.caseStudy) throw new Error(`/website-redesign needs the published ${id} case study`)
  return project
}
const rekhaProject = projectById("rekha-maa-ki-rasoi")
const mopedoProject = projectById("mopedo")
export const rekhaCaseStudyPath = `/projects/${rekhaProject.caseStudy!.slug}`
export const mopedoCaseStudyPath = `/projects/${mopedoProject.caseStudy!.slug}`
export const phoriaShopifyWorkPath = "/shopify-developer#phoria-work"

// A canonical case-study screenshot (dimensions and alt text from the project record) in the shared browser
// frame, addressed with the live site's host.
function screenshotVisual(project: Project, src: string): WorkVisual {
  const screen = project.caseStudy?.screenshots.find((entry) => entry.src === src)
  if (!project.liveLink || !screen) throw new Error(`/website-redesign needs ${src} from ${project.id}`)
  return {
    type: "image",
    src: screen.src,
    alt: screen.alt,
    width: screen.width,
    height: screen.height,
    address: new URL(project.liveLink).host,
    live: true,
  }
}

// The approved Phoria storefront screenshot and its caption, as shown on /shopify-developer.
const phoriaVisual = shopifyWork.find((item) => item.id === "phoria")!.visual

export const heroFacts: readonly HireFact[] = [
  { label: "Existing Shopify redesign contribution", href: "#phoria-work" },
  { label: "WordPress/Elementor design and build", href: "#rekha-work" },
  { label: "React interface design and build", href: "#mopedo-work" },
]

export const websiteRedesignHero = {
  eyebrow: "Existing websites · Thoughtful design · Working implementation",
  title: "Website Redesign Services",
  titleAccent: "for Existing Sites",
  intro:
    "Your website may still work while its layout, content or mobile experience no longer reflects what your business offers. I’m Anuj Dhanuka. I design and build responsive interfaces, and I can review the pages you have, identify what should change and implement an agreed redesign in Shopify, WordPress with Elementor, or a React frontend where the scope fits.",
  introMore:
    "My work on Phoria Jewellery includes selected product and collection-page redesign features on an existing Shopify store. My other projects show how I shape and build new responsive interfaces; I describe each project’s actual scope below.",
  facts: heroFacts,
  freelanceLabel: "Discuss your website redesign",
  // Not shown: the hero's second action is the in-page work link below.
  fullTimeLabel: "Discuss a full-time role",
} as const satisfies HireHeroContent

export const heroWorkLink = { label: "See relevant work", href: `#${workSectionId}` } as const

export const websiteRedesignSections = [
  { href: "#redesign-signals", label: "When to redesign" },
  { href: "#redesign-scope", label: "What’s included" },
  { href: `#${workSectionId}`, label: "Work" },
  { href: "#platforms", label: "Platforms" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "Questions" },
] as const satisfies HirePageSections["nav"]

// "When a redesign is worth discussing": the lead phrase is the card heading, the rest its text.
export const redesignSignals = {
  id: "redesign-signals",
  label: "Is it time?",
  title: "When a redesign is worth discussing",
  intro:
    "A redesign should begin with the problem visitors or your team face today. These are examples of requests we can scope:",
  items: [
    {
      title: "Your offer has changed.",
      body: "The navigation, page order or visual hierarchy still describes an older version of the business.",
      icon: "interface",
    },
    {
      title: "Important details are hard to find.",
      body: "Product options, service information, prices or the next step get lost in crowded pages.",
      icon: "product",
    },
    {
      title: "Mobile pages need attention.",
      body: "Content, controls or calls to action are difficult to use at smaller widths.",
      icon: "responsive",
    },
    {
      title: "The design feels inconsistent.",
      body: "Pages use different spacing, typography or presentation patterns, making the experience harder to follow.",
      icon: "consistency",
    },
    {
      title: "You need a focused improvement.",
      body: "One product page, collection, homepage or enquiry flow may need work without replacing the entire site.",
      icon: "edit",
    },
  ] satisfies readonly { title: string; body: string; icon: CapabilityIcon }[],
  closing:
    "We can decide whether a selected-page update or a wider redesign makes sense after reviewing the current website and your goals.",
}

export const redesignScope: readonly Capability[] = [
  {
    title: "Review the site you already have",
    body: "I start with your current URL and the pages that matter to the project. We can look at the content hierarchy, navigation, mobile layout, calls to action and any known visitor or editing problems. If you can provide Search Console or analytics access, those reports can inform priorities; they do not replace reviewing the pages themselves.",
    icon: "website",
  },
  {
    title: "Clarify the design direction",
    body: "We agree which content and visual elements should stay, which need refinement, and which pages need a different structure. I pay attention to typography, spacing, imagery, product or service information, and the path to an enquiry or purchase action. You can provide brand guidelines or an approved design; otherwise the design direction becomes part of the agreed scope.",
    icon: "typography",
  },
  {
    title: "Implement the agreed pages",
    body: "I can implement relevant storefront and page changes in Shopify, WordPress with Elementor, or a React frontend. The platform and deliverables depend on your existing site. A redesign of the visible interface does not automatically include backend systems, a custom Shopify app or a platform migration.",
    icon: "theme",
  },
  {
    title: "Review before release",
    body: "The proposed pages or theme changes should be reviewed across relevant desktop and mobile widths, with key links, forms and product states checked for the agreed scope. If page URLs, content or platform are changing, we need a separate plan for redirects, metadata and post-launch search checks. No one can guarantee that search rankings remain unchanged after a major site change.",
    icon: "handover",
  },
]

export const selectedWork: readonly WorkItem[] = [
  {
    id: "phoria",
    anchor: "phoria-work",
    kind: "Existing-store freelance contribution; not a direct-client relationship",
    title: "Phoria Jewellery: selected Shopify storefront redesign work",
    summary:
      "I contributed custom Liquid work and visual changes to selected parts of Phoria Jewellery’s existing Shopify store. My confirmed scope includes collection layouts, product cards and banners; product-page layout and details sections; a sticky product action bar; the “Layer Up” related-products carousel; and combo/ring-stack and letter-charm product presentation.",
    highlights: [],
    note: "This is evidence of scoped storefront redesign and feature work. I did not build the entire Phoria store, and I do not claim a measured sales or conversion result from these changes.",
    stack: ["Shopify", "Liquid"],
    visual: phoriaVisual,
    primaryLink: { label: "View my Shopify work", href: phoriaShopifyWorkPath },
    secondaryLink: { label: "View Phoria Jewellery", href: phoriaUrl, external: true },
  },
  {
    id: "rekha",
    anchor: "rekha-work",
    kind: "Independent family-business website; new build, not a redesign",
    title: "Rekha Maa Ki Rasoi: visual direction and WordPress implementation",
    summary:
      "For Rekha Maa Ki Rasoi, I shaped the website’s content and visual direction and developed its responsive WordPress/Elementor pages. The project used a premium theme as its foundation, customized for the business. It demonstrates how I bring content, presentation and implementation together for a service business; it is not a before-and-after redesign example.",
    highlights: [],
    stack: ["WordPress", "Elementor"],
    visual: screenshotVisual(rekhaProject, "/project-case-studies/rekha/pricing-2026.webp"),
    primaryLink: { label: "Read the Rekha Maa Ki Rasoi case study", href: rekhaCaseStudyPath },
  },
  {
    id: "mopedo",
    anchor: "mopedo-work",
    kind: "Independent frontend demo; new build, not a client redesign",
    title: "Mopedo: responsive React interface design and development",
    summary:
      "I designed and built Mopedo as a responsive React frontend demo. Its pages use a shared visual approach across several service categories. It demonstrates my interface design and frontend implementation; it is not evidence of a live transport business or a measured redesign outcome.",
    highlights: [],
    stack: ["React"],
    visual: screenshotVisual(mopedoProject, "/Projects_images/Mopedo.webp"),
    primaryLink: { label: "Read the Mopedo case study", href: mopedoCaseStudyPath },
  },
]

export const platformChoices: PlatformChoices = {
  id: "platforms",
  label: "Platforms",
  title: "Which platform is your site on?",
  options: [
    {
      label: "Shopify",
      icon: "shopify",
      body: "For an existing Shopify store, I can discuss product-page, collection and theme presentation changes. My Phoria contribution is the relevant existing-site example. For store builds and Liquid features, see my Shopify developer page.",
    },
    {
      label: "WordPress with Elementor",
      icon: "wordpress",
      body: "For WordPress websites, I can discuss business-page structure, responsive layouts and Elementor implementation. Rekha Maa Ki Rasoi shows my WordPress design and build ability. The current theme, plugins and content-editing needs determine what can be changed safely. See my WordPress developer page.",
    },
    {
      label: "React frontend",
      icon: "react",
      body: "For React sites, I can discuss redesigning and implementing the frontend interface within an agreed codebase and feature scope. Mopedo demonstrates my independent responsive React design and build work. See my frontend developer page.",
    },
  ],
  closing:
    "A platform change is a separate decision. I would not recommend one merely because a new design is possible.",
  links: [
    { label: "Shopify developer page", shortLabel: "Shopify", href: "/shopify-developer" },
    { label: "WordPress developer page", shortLabel: "WordPress", href: "/wordpress-developer" },
    { label: "Frontend developer page", shortLabel: "Frontend", href: "/frontend-developer" },
  ],
}

// The proposed collaboration workflow, not a description of undocumented past processes.
export const processSteps = [
  {
    title: "Review the current site",
    body: "Share your URL, the pages causing problems, what you want visitors to do, and any existing brand or design assets. Tell me which parts of the current site are working well.",
  },
  {
    title: "Define the scope",
    body: "We agree whether the work covers selected pages or a wider redesign, the platform and content responsibilities, the deliverables, review points and budget range. If URLs or platform are changing, migration planning is identified separately.",
  },
  {
    title: "Design and implement",
    body: "We establish the agreed visual direction and build the pages or components in the existing platform where appropriate. You review the result before any approved release.",
  },
  {
    title: "Check and hand over",
    body: "We check the agreed layouts, links, forms and relevant interactions, then document the changes. Any post-launch work or additional pages can be scoped separately.",
  },
] as const

export const websiteRedesignContent = {
  navLabel: "Website redesign page sections",
  nav: websiteRedesignSections,
  signals: redesignSignals,
  scope: {
    id: "redesign-scope",
    label: "Services",
    title: "What my website redesign work can include",
    ctaLabel: "Share your existing website",
    columns: 2,
    items: redesignScope,
  } satisfies HirePageSections["capabilities"],
  work: {
    id: workSectionId,
    title: "Work that shows my scope",
    items: selectedWork,
  } satisfies HirePageSections["work"],
  platforms: platformChoices,
  process: {
    id: "process",
    label: "Process",
    title: "How we would work together",
    ctaLabel: "Discuss your redesign",
    steps: processSteps,
  } satisfies HirePageSections["approach"],
}

export const googleSiteMoveUrl =
  "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes"

export const websiteRedesignFaqTitle = "Questions about website redesign"

// Plain-text answers (no FAQPage markup).
export const websiteRedesignFaqs: readonly FaqItem[] = [
  {
    question: "Do I need to redesign my entire website?",
    answer:
      "Not necessarily. If one product page, homepage or service section is the main problem, a focused update may be the better scope. A wider redesign may make sense when the navigation, page system or visual direction no longer supports the business. The first step is to review the current site.",
  },
  {
    question: "Can you redesign a Shopify store?",
    answer:
      "I can discuss scoped Shopify theme, product-page and collection-page changes. My Phoria work is an example of selected existing-store redesign contributions. A full-store redesign would need its own agreed scope, including product data, theme limitations and the pages to change.",
  },
  {
    question: "Can you redesign a WordPress or React website?",
    answer:
      "I can discuss WordPress/Elementor page changes or React frontend interface work within an agreed scope. Rekha Maa Ki Rasoi and Mopedo show my design and implementation ability on those platforms; they were new builds, not redesign case studies.",
  },
  {
    question: "Will a redesign affect my SEO?",
    answer:
      "It can, particularly when URLs, page content, internal links or the platform change. Where relevant, we should record important existing pages, retain useful URLs where possible, plan appropriate redirects for changed URLs and check the live site after release. Google notes that significant site changes can cause temporary ranking fluctuations. I cannot promise unchanged rankings.",
    links: [{ label: "Google’s site-move guidance", href: googleSiteMoveUrl }],
  },
  {
    question: "Do I need a Figma design first?",
    answer:
      "No. You can bring an approved design or discuss design direction as part of the project. If you already have a complete Figma file and mainly need it implemented, see my Figma to website service.",
    links: [{ label: "Figma to website service", href: "/figma-to-website" }],
  },
  {
    question: "How much does a website redesign cost?",
    answer:
      "The price depends on the current site, number of pages, content work, design detail, implementation platform and whether URLs or systems must change. Send your website, the pages in scope, a preferred timeline and budget range so we can discuss a defined project. I do not publish a fixed price for an undefined redesign.",
    links: [{ label: "Website development cost guide", href: "/blog/website-development-cost-india" }],
  },
  {
    question: "How long does it take?",
    answer:
      "A selected-page update and a wider site redesign have different schedules. Timing also depends on content readiness, review cycles, integrations and launch requirements. We would agree a timeline after defining the scope.",
  },
  {
    question: "Can you help with a new landing page instead?",
    answer:
      "Yes. A new campaign or service landing page has a different purpose from redesigning an existing website. See my landing-page development service.",
    links: [{ label: "Landing-page development service", href: "/landing-page-development" }],
  },
  {
    question: "What should I send you?",
    answer:
      "Send the current website URL, the pages you want improved, what feels wrong today, examples of the direction you like, your platform if known, timeline and budget range. Do not send passwords through the contact form.",
  },
]

export const websiteRedesignClosing = {
  title: "Ready to improve the website you already have?",
  description:
    "Send me your current URL and the pages you want to change. I can review the brief with you and discuss a focused update or a wider redesign that fits your site, platform and budget.",
  secondary: { label: "Explore all development services", href: "/hire" },
} as const
