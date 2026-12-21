import { hireOgImage, hireOgSize } from "@/features/hire-pages/og-image"

export const alt = "Blog by Anuj Dhanuka"
export const size = hireOgSize
export const contentType = "image/png"

export default function BlogImage() {
  return hireOgImage({
    kicker: "BLOG",
    title: "Insights on building digital products",
    subtitle: "Practical guides and firsthand notes by Anuj Dhanuka",
    path: "/blog",
    footerName: false,
  })
}
