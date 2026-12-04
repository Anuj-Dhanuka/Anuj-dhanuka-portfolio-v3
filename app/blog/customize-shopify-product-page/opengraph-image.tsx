import { customizeShopifyProductPagePost as post } from "@/features/blog/data/posts"
import { hireOgImage, hireOgSize } from "@/features/hire-pages/og-image"

export const alt = post.imageAlt
export const size = hireOgSize
export const contentType = "image/png"

// The article's representative image (also the BlogPosting image): its headline and the three routes the
// decision guide compares, the same idea as the hero illustration. No store, client or Shopify interface.
export default function CustomizeShopifyProductPageImage() {
  return hireOgImage({
    kicker: "SHOPIFY DEVELOPMENT GUIDE",
    title: post.headline,
    subtitle: "Theme editor · Theme code · App",
    path: "/blog/customize-shopify-product-page",
  })
}
