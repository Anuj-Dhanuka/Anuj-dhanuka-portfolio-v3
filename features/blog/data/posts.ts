// Blog post metadata: one record per published article, newest first. The article body itself is a server
// component in features/blog/articles/; these records feed the listing page, metadata, JSON-LD and sitemap.
//
// Dates are content dates shown to readers, never build or request time. `published` is the day each article
// was implemented locally (4 and 6 December 2026); move both dates to the real release day if it ships later,
// and change `lastModified` only after a substantive revision. A "pricing checked" date inside an article is a
// separate fact-review date, never the publication date.
export type BlogPost = {
  slug: string
  // The visible H1 and the BlogPosting headline.
  headline: string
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

// Newest first.
export const blogPosts: readonly BlogPost[] = [shopifyWebsiteCostIndiaPost, customizeShopifyProductPagePost]

export const blogIndex = {
  path: "/blog",
  title: "Blog: Shopify and Web Development Guides | Anuj Dhanuka",
  description:
    "Practical guides by Anuj Dhanuka on Shopify and web development decisions, from customizing a product page to budgeting a Shopify store in India.",
  // Changes when a post is added to or removed from the listing.
  lastModified: "2026-12-06",
  quickContact: {
    prompt: "Got a store question? Ask me, it’s free.",
    whatsappMessage: "Hi Anuj, I found your blog and have a question about my store or website.",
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
