import { hireOgImage, hireOgSize } from "@/features/hire-pages/og-image"

export const alt = "Blog by Anuj Dhanuka"
export const size = hireOgSize
export const contentType = "image/png"

export default function BlogImage() {
  return hireOgImage({
    kicker: "BLOG",
    title: "React, frontend and Shopify guides",
    subtitle: "Practical, source-linked guides by Anuj Dhanuka",
    path: "/blog",
    footerName: false,
  })
}
