import { hireOgImage, hireOgSize } from "@/features/hire-pages/og-image"
import { websiteRedesignImageAlt } from "@/features/website-redesign/data/website-redesign"

export const alt = websiteRedesignImageAlt
export const size = hireOgSize
export const contentType = "image/png"

// The shared branded card: the service and the platforms it covers. No client logos, screenshots or figures.
export default function WebsiteRedesignImage() {
  return hireOgImage({
    kicker: "ANUJ DHANUKA",
    title: "Website Redesign Services",
    subtitle: "Existing Shopify, WordPress and React sites",
    path: "/website-redesign",
    footerName: false,
  })
}
