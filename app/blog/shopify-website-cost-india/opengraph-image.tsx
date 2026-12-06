import { shopifyWebsiteCostIndiaPost as post } from "@/features/blog/data/posts"
import { hireOgImage, hireOgSize } from "@/features/hire-pages/og-image"

export const alt = post.imageAlt
export const size = hireOgSize
export const contentType = "image/png"

// The article's representative image (also the BlogPosting image): the guide's subject and the cost lines it
// separates. No prices (they change), no store, client or Shopify interface.
export default function ShopifyWebsiteCostIndiaImage() {
  return hireOgImage({
    kicker: "SHOPIFY DEVELOPMENT GUIDE",
    title: "Shopify Website Cost in India",
    subtitle: "Plan · Domain · Theme · Apps · Payment fees · Development",
    path: "/blog/shopify-website-cost-india",
  })
}
