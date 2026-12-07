// Blog post metadata: one record per published article, newest first. The article body itself is a server
// component in features/blog/articles/; these records feed the listing page, metadata, JSON-LD and sitemap.
//
// Dates are content dates shown to readers, never build or request time. `published` is the day each article
// was implemented locally (4 and 6 December 2026; the React guide was released 7 December 2026, and the
// website cost guide was implemented the same day); move both dates to the real release day if it ships later,
// and change `lastModified` only after a substantive revision. A "pricing checked" date inside an article is a
// separate fact-review date, never the publication date.
export type BlogPost = {
  slug: string
  // The visible H1 and the BlogPosting headline.
  headline: string
  // The phrase of the headline shown in the hero gradient, like the homepage and hire-page H1s (owner request,
  // 7 December 2026). Must appear in the headline exactly once; the heading's words never change.
  headlineAccent: string
  // Short breadcrumb label.
  breadcrumb: string
  // <title>; the root layout has no title template, so it is used exactly as written.
  seoTitle: string
  description: string
  excerpt: string
  category: string
  published: `${number}-${number}-${number}`
  lastModified: `${number}-${number}-${number}`
  // Estimated at about 230 words a minute over the rendered article (checked in the article test).
  readingMinutes: number
  imageAlt: string
  // Phones only: the line above the mobile bottom bar's WhatsApp and Call buttons, and the WhatsApp message.
  // "Ask me, it’s free" means the conversation, never free development work (owner request, 6 December 2026).
  quickContact: BlogQuickContact
}

export type BlogQuickContact = { prompt: string; whatsappMessage: string }

export const customizeShopifyProductPagePost = {
  slug: "customize-shopify-product-page",
  headline: "How to Customize a Shopify Product Page",
  headlineAccent: "Shopify Product Page",
  breadcrumb: "Shopify Product Page Guide",
  seoTitle: "How to Customize a Shopify Product Page: Editor, Liquid or App?",
  description:
    "Customize your Shopify product page with the theme editor, product templates, Liquid or an app. Learn what each option can do, with real storefront examples.",
  excerpt:
    "Some product-page changes take a few clicks in Shopify’s theme editor. Others need custom theme work or an app. Here is how to choose, make the change and test that shoppers can buy the right item.",
  category: "Shopify development",
  published: "2026-12-04",
  lastModified: "2026-12-04",
  readingMinutes: 9,
  imageAlt:
    "Decision guide for customizing a Shopify product page with the theme editor, theme code or an app.",
  quickContact: {
    prompt: "Need Shopify store help? Ask me, it’s free.",
    whatsappMessage:
      "Hi Anuj, I read your guide on customizing a Shopify product page and would like help with my store.",
  },
} as const satisfies BlogPost

// The owner-approved pricing article of 6 December 2026. Unlike the product-page guide, its body names
// PhoolKalaa (built end to end for a direct client) and Phoria Jewellery (a separate freelance engagement, never
// a direct client) at the owner's explicit approval; neither name appears in this record, the metadata, the
// schema or the social image.
export const shopifyWebsiteCostIndiaPost = {
  slug: "shopify-website-cost-india",
  headline: "Shopify Website Cost in India: Plans, Development and Real Running Costs",
  headlineAccent: "Real Running Costs",
  breadcrumb: "Shopify Website Cost Guide",
  seoTitle: "Shopify Website Cost in India: Plans & Build Fees | Anuj Dhanuka",
  description:
    "Planning a Shopify store in India? See current plan prices, developer costs, payment fees and a practical budget worksheet before you launch.",
  excerpt:
    "What a Shopify store in India costs to build and to run: current plan prices, the ₹20 introductory offer, what changes development scope, domain, theme and app costs, and payment fees, with a worksheet for your own budget.",
  category: "Shopify development",
  published: "2026-12-06",
  lastModified: "2026-12-06",
  readingMinutes: 10,
  imageAlt:
    "Cost guide for a Shopify store in India: plan, domain, theme, apps, payment fees and development as separate budget lines.",
  quickContact: {
    prompt: "Pricing a Shopify store? Ask me, it’s free.",
    whatsappMessage:
      "Hi Anuj, I read your guide on Shopify website costs in India and would like to discuss my store.",
  },
} as const satisfies BlogPost

// The React interview guide of 6 December 2026: educational, with the React developer page as its restrained
// hiring path. No traffic, virality or hiring-outcome claims.
export const reactInterviewQuestionsPost = {
  slug: "react-interview-questions-coding-challenges",
  headline: "React Interview Questions and Coding Challenges: Practical Answers for Frontend Developers",
  headlineAccent: "Coding Challenges",
  breadcrumb: "React Interview Guide",
  seoTitle: "React Interview Questions & Coding Challenges | Anuj Dhanuka",
  description:
    "Prepare for React interviews with clear answers on state, Hooks, effects, keys and performance, plus practical coding tasks with working solutions.",
  excerpt:
    "Clear answers to common React interview questions on state, Hooks, effects, keys and performance, then two coding challenges with working solutions: a searchable task list and keyboard-accessible tabs.",
  category: "React development",
  published: "2026-12-07",
  lastModified: "2026-12-07",
  readingMinutes: 13,
  imageAlt:
    "React interview guide: state, Hooks, effects, keys and performance, with two coding challenges, a searchable task list and keyboard-accessible tabs.",
  quickContact: {
    prompt: "Need help with a React project? Ask me, it’s free.",
    whatsappMessage:
      "Hi Anuj, I read your guide on React interview questions and would like to discuss a React project.",
  },
} as const satisfies BlogPost

// The general website development cost guide of 7 December 2026, for Indian business owners comparing
// quotes. Distinct from the Shopify cost guide (which it links for stores). Provider prices in the body are
// those providers' own published offers, never a market average or Anuj's rate; Rekha Maa Ki Rasoi appears
// as an independent family-business project with no budget or outcome.
export const websiteDevelopmentCostIndiaPost = {
  slug: "website-development-cost-india",
  headline: "Website Development Cost in India: A Practical 2026 Budget Guide",
  headlineAccent: "2026 Budget Guide",
  breadcrumb: "Website Cost Guide",
  seoTitle: "Website Development Cost in India (2026): Full Budget Guide",
  description:
    "See realistic website development costs in India, what changes a quote, yearly domain and hosting costs, and a worksheet to compare proposals.",
  excerpt:
    "What a business website in India costs to build and to keep running: published price examples, what a quote should cover, domain, hosting and maintenance costs, and a worksheet to compare proposals fairly.",
  category: "Website development",
  published: "2026-12-07",
  lastModified: "2026-12-07",
  readingMinutes: 11,
  imageAlt:
    "Website development cost guide: design and build, domain, hosting, licences, maintenance and launch tasks as separate lines of a year-one budget.",
  quickContact: {
    prompt: "Planning a website? Ask me, it’s free.",
    whatsappMessage:
      "Hi Anuj, I read your guide on website development costs in India and would like to discuss my website brief.",
  },
} as const satisfies BlogPost

// Newest first.
export const blogPosts: readonly BlogPost[] = [
  websiteDevelopmentCostIndiaPost,
  reactInterviewQuestionsPost,
  shopifyWebsiteCostIndiaPost,
  customizeShopifyProductPagePost,
]

export const blogIndex = {
  path: "/blog",
  title: "Blog: React, Frontend and Shopify Development Guides | Anuj Dhanuka",
  description:
    "Practical guides by Anuj Dhanuka on React, frontend and Shopify development, from React interview questions and website development costs to customizing and budgeting a Shopify store.",
  // Changes when a post is added to or removed from the listing.
  lastModified: "2026-12-07",
  quickContact: {
    prompt: "Got a development question? Ask me, it’s free.",
    whatsappMessage: "Hi Anuj, I found your blog and have a question about my project.",
  },
} as const satisfies { quickContact: BlogQuickContact } & Record<string, unknown>

export const blogPostPath = (post: Pick<BlogPost, "slug">) => `${blogIndex.path}/${post.slug}` as const

// "4 December 2026", the site's date style, fixed to UTC so the server output never shifts by time zone.
export const formatPostDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`))
