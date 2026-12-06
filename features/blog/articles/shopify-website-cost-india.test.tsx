import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { site } from "@/config/site"
import {
  articleSources,
  articleToc,
  introductoryMonthly,
  pricingChecked,
  shopifyPlans,
  ShopifyWebsiteCostIndiaArticle,
  workedExample,
  workedExampleTotals,
} from "@/features/blog/articles/shopify-website-cost-india"
import { shopifyWebsiteCostIndiaPost as post } from "@/features/blog/data/posts"
import { blogPostJsonLd, blogPostMetadata, blogPostUrl } from "@/features/blog/seo"

const html = renderToStaticMarkup(<ShopifyWebsiteCostIndiaArticle />)
// Visible reading text: without the phone-only table labels (aria-hidden repeats of the column headers) and
// without the screen-reader "(opens in a new tab)" notes.
const text = html
  .replace(/<span[^>]*aria-hidden="true"[^>]*>[^<]*<\/span>/g, (span) => (span.includes("₹___") ? span : " "))
  .replace(/<span class="sr-only">[^<]*<\/span>/g, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&[a-z#0-9]+;/gi, " ")
  .replace(/\s+/g, " ")
  .trim()
const published = JSON.stringify([post, blogPostJsonLd(post), blogPostMetadata(post)])

describe("Shopify website cost article", () => {
  it("states the checked Shopify India prices and the introductory offer", () => {
    expect(
      shopifyPlans.map((plan) => [plan.name, plan.monthly, plan.yearlyMonthly, plan.thirdPartyRate]),
    ).toEqual([
      ["Basic", 1994, 1499, "2%"],
      ["Grow", 7447, 5599, "1%"],
      ["Advanced", 30164, 22680, "0.6%"],
    ])
    for (const amount of ["₹1,994", "₹1,499", "₹7,447", "₹5,599", "₹30,164", "₹22,680"]) {
      expect(text).toContain(amount)
    }
    expect(introductoryMonthly).toBe(20)
    expect(text).toContain("3 days free, then ₹20 a month for the first 3 months")
  })

  it("adds up the worked example from its stated assumptions", () => {
    expect(workedExampleTotals).toEqual({ regular: 57482, promotional: 51560 })
    expect(text).toContain("₹1,994 × 3 = ₹5,982")
    expect(text).toContain("₹20 × 3 = ₹60")
    expect(text).toContain("₹57,482")
    expect(text).toContain("₹51,560")
    expect(workedExample.hypotheticalDevelopmentQuote).toBe(50000)
    // The development figure is always labelled a hypothetical, never Anuj's price.
    expect(text).toContain("hypothetical ₹50,000 development quote")
    expect(text).toContain("it is not my price or a market average")
  })

  it("keeps the pricing-check date separate from the publication date", () => {
    expect(text).toContain(`Pricing checked: ${pricingChecked.label}`)
    expect(html).toContain(`<time dateTime="${pricingChecked.iso}">`)
    expect(post.published).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it("names the two Shopify projects with their approved relationship and scope, in the body only", () => {
    expect(text).toMatch(/PhoolKalaa storefront end to end for a direct client/)
    expect(text).toMatch(/Phoria Jewellery ?, I worked through a separate freelance engagement/)
    expect(text).not.toMatch(/Phoria[^.]{0,80}direct client|direct client[^.]{0,40}Phoria/)
    expect(text).not.toMatch(/Phoria[^.]{0,60}(?:complete|whole|entire) (?:store|storefront)/)
    // Metadata, schema and the listing card stay free of client names.
    expect(published).not.toMatch(/phoria|phoolkalaa/i)
  })

  it("makes no invented results, rates, testimonials, response times or guarantees", () => {
    expect(text).not.toMatch(
      /testimonial|\brating\b|\bstars\b|within \d+ hours|guaranteed? (?:results|sales|ranking)/i,
    )
    expect(text).not.toMatch(/my (?:rate|fee|price) (?:is|starts)/i)
    expect(text).toContain("not an independent market average, a guaranteed price range or my rate card")
  })

  it("has no H1 of its own, and every table-of-contents entry points at a section heading", () => {
    expect(html).not.toMatch(/<h1/)
    for (const item of articleToc) {
      expect(html).toContain(`<section id="${item.id}" aria-labelledby="${item.id}-title"`)
      expect(html).toContain(`<h2 id="${item.id}-title"`)
    }
    expect(html.match(/<h2 /g)).toHaveLength(articleToc.length)
  })

  it("renders four semantic tables with captions, column headers and row headers", () => {
    expect(html.match(/<table/g)).toHaveLength(4)
    expect(html.match(/<caption/g)).toHaveLength(4)
    expect(html.match(/scope="col"/g)).toHaveLength(2 + 4 + 3 + 3)
    expect(html.match(/scope="row"/g)).toHaveLength(6 + 3 + 7 + 5)
    // Worksheet blanks are announced as amounts to fill in.
    expect(html.match(/your amount in rupees/g)).toHaveLength(7)
  })

  it("links every cited source, the Shopify developer page and the contact page", () => {
    for (const source of articleSources) {
      expect(source.href).toMatch(/^https:\/\//)
      expect(html).toContain(`href="${source.href}"`)
    }
    expect(html.match(/href="\/shopify-developer"/g)?.length).toBeGreaterThanOrEqual(2)
    expect(html).toContain('href="/contact"')
    expect(html).toContain('href="/blog/customize-shopify-product-page"')
  })

  it("states a reading time that matches the rendered article", () => {
    const words = text.split(" ").length
    expect(Math.ceil(words / 230)).toBe(post.readingMinutes)
  })

  it("uses one canonical URL across metadata and structured data, with the visible dates and author", () => {
    const url = `${site.url}/blog/${post.slug}`
    expect(blogPostUrl(post)).toBe(url)
    const metadata = blogPostMetadata(post)
    expect(metadata.title).toBe("Shopify Website Cost in India: Plans & Build Fees | Anuj Dhanuka")
    expect(metadata.description).toBe(
      "Planning a Shopify store in India? See current plan prices, developer costs, payment fees and a practical budget worksheet before you launch.",
    )
    expect(metadata.alternates?.canonical).toBe(url)
    expect(metadata.openGraph).toMatchObject({ url, publishedTime: post.published })

    const graph = blogPostJsonLd(post)["@graph"]
    const article = graph.find((node) => node["@type"] === "BlogPosting")!
    expect(article).toMatchObject({
      headline: post.headline,
      url,
      datePublished: post.published,
      dateModified: post.lastModified,
      image: `${url}/opengraph-image`,
      author: { "@id": `${site.url}/#person`, name: site.author },
    })
    expect(graph.some((node) => node["@type"] === "FAQPage")).toBe(false)
  })
})
