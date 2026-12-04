// Blog post metadata: one record per published article, newest first. The article body itself is a server
// component in features/blog/articles/; these records feed the listing page, metadata, JSON-LD and sitemap.
//
// Dates are content dates shown to readers, never build or request time. `published` is the day the article
// was implemented locally (4 December 2026); move both dates to the real release day if it ships later, and
// change `lastModified` only after a substantive revision.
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
}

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
} as const satisfies BlogPost

export const blogPosts: readonly BlogPost[] = [customizeShopifyProductPagePost]

export const blogIndex = {
  path: "/blog",
  title: "Blog: Shopify and Web Development Guides | Anuj Dhanuka",
  description:
    "Practical guides by Anuj Dhanuka on Shopify and web development decisions, starting with how to customize a Shopify product page.",
  // Changes when a post is added to or removed from the listing.
  lastModified: "2026-12-04",
} as const

export const blogPostPath = (post: Pick<BlogPost, "slug">) => `${blogIndex.path}/${post.slug}` as const

// "4 December 2026", the site's date style, fixed to UTC so the server output never shifts by time zone.
export const formatPostDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`))
