import { websiteDevelopmentCostIndiaPost as post } from "@/features/blog/data/posts"
import { hireOgImage, hireOgSize } from "@/features/hire-pages/og-image"

export const alt = post.imageAlt
export const size = hireOgSize
export const contentType = "image/png"

// The article's representative image (also the BlogPosting image): the guide's subject and the cost lines it
// separates. No prices (they change), provider names or client imagery.
export default function WebsiteDevelopmentCostIndiaImage() {
  return hireOgImage({
    kicker: "WEBSITE DEVELOPMENT GUIDE",
    title: "Website Development Cost in India",
    subtitle: "Build · Domain · Hosting · Licences · Maintenance",
    path: "/blog/website-development-cost-india",
  })
}
