import { readFileSync, existsSync } from "node:fs"
import { join } from "node:path"

import { describe, expect, it } from "vitest"

import sitemap from "@/app/sitemap"
import { hirePages } from "@/config/hire-pages"
import { site } from "@/config/site"
import { readEnquiryParams } from "@/features/contact/enquiry"
import { hirePageJsonLd, hirePageMetadata } from "@/features/hire-pages/seo"
import * as page from "@/features/website-redesign/data/website-redesign"
import { selectedWork as shopifyWork } from "@/features/shopify-developer/data/shopify-developer"

const serialized = JSON.stringify(page)

// Every internal link the page renders: section CTAs aside, the work links, platform links and FAQ links.
const internalLinks = [
  ...page.selectedWork.flatMap((item) => [item.primaryLink?.href, item.secondaryLink?.href]),
  ...page.platformChoices.links.map((link) => link.href),
  ...page.websiteRedesignFaqs.flatMap((faq) => faq.links ?? []).map((link) => link.href),
  page.websiteRedesignClosing.secondary.href,
].filter((href): href is string => Boolean(href?.startsWith("/")))

describe("Website redesign service page", () => {
  it("sends every enquiry as a freelance project from the allowlisted website-redesign source", () => {
    expect(readEnquiryParams(new URLSearchParams(page.freelanceContactHref.split("?")[1]))).toEqual({
      enquiryType: "freelance",
      source: "website-redesign",
    })
  })

  it("is registered as a published hire page, in the sitemap with the page's own date", () => {
    expect(hirePages.map((entry) => entry.href)).toContain("/website-redesign")
    const entry = sitemap().find((item) => item.url === `${site.url}/website-redesign`)
    expect(entry?.lastModified).toBe(page.websiteRedesignPage.lastModified)
    const metadata = hirePageMetadata(page.websiteRedesignPage, page.websiteRedesignImageAlt)
    expect(metadata.alternates?.canonical).toBe(entry?.url)
    expect(metadata.openGraph).toMatchObject({ url: entry?.url })
  })

  it("links only to published pages, and to anchors that exist on them", () => {
    const urls = new Set(sitemap().map((entry) => entry.url))
    for (const href of internalLinks) {
      const [path, hash] = href.split("#")
      expect(urls.has(path === "/" ? site.homeUrl : `${site.url}${path}`), href).toBe(true)
      if (hash === "phoria-work") {
        expect(shopifyWork.map((item) => item.anchor)).toContain("phoria-work")
      }
    }
    expect(internalLinks).toContain("/shopify-developer#phoria-work")
    // Hero facts jump to this page's own work items.
    const anchors = page.selectedWork.map((item) => `#${item.anchor}`)
    for (const fact of page.heroFacts) expect(anchors).toContain(fact.href)
    expect(page.heroWorkLink.href).toBe(`#${page.workSectionId}`)
  })

  it("reuses existing, local screenshots for the three examples", () => {
    for (const item of page.selectedWork) {
      if (item.visual.type !== "image") throw new Error(`${item.id} needs a screenshot`)
      expect(existsSync(join(process.cwd(), "public", item.visual.src))).toBe(true)
    }
  })

  it("keeps each example's real scope and makes no outcome, price or timing claims", () => {
    const [phoria, rekha, mopedo] = page.selectedWork
    expect(phoria.note).toMatch(/I did not build the entire Phoria store/)
    expect(phoria.kind).toMatch(/not a direct-client relationship/)
    expect(rekha.kind).toMatch(/new build, not a redesign/)
    expect(mopedo.kind).toMatch(/not a client redesign/)
    expect(serialized).not.toMatch(/testimonial|\brating|\d+%|₹|\$\d|per hour|within \d+|PPCROY/i)
    expect(serialized).not.toMatch(
      /guarantee(?:d|s)? (?:rankings|results|traffic)|increase(?:d|s)? (?:sales|conversions|traffic)/i,
    )
    // The SEO answer is honest about ranking risk.
    expect(serialized).toContain("I cannot promise unchanged rankings")
  })

  it("publishes only WebPage and breadcrumb structured data under Hire Me", () => {
    const types = JSON.stringify(hirePageJsonLd(page.websiteRedesignPage))
    expect(types).not.toMatch(/FAQPage|Review|Rating|Offer/)
    expect(hirePageJsonLd(page.websiteRedesignPage)["@graph"].map((node) => node["@type"])).toEqual([
      "WebPage",
      "BreadcrumbList",
    ])
  })

  it("keeps the route's page file free of a full-time enquiry", () => {
    const route = readFileSync(join(process.cwd(), "app/website-redesign/page.tsx"), "utf8")
    expect(route).not.toContain("discuss_full_time_role")
    expect(route).toContain('primary="freelance"')
  })
})
