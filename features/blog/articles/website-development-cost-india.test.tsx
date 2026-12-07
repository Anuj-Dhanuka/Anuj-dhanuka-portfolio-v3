import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { site } from "@/config/site"
import {
  articleSources,
  articleToc,
  pricingChecked,
  rekhaCaseStudyPath,
  WebsiteDevelopmentCostIndiaArticle,
  worksheetQuestions,
} from "@/features/blog/articles/website-development-cost-india"
import { blogPosts, websiteDevelopmentCostIndiaPost as post } from "@/features/blog/data/posts"
import { blogPostJsonLd, blogPostMetadata, blogPostUrl } from "@/features/blog/seo"

const html = renderToStaticMarkup(<WebsiteDevelopmentCostIndiaArticle />)
// Visible reading text: without the phone-only table labels and screen-reader-only notes.
const text = html
  .replace(/<span[^>]*aria-hidden="true"[^>]*>[^<]*<\/span>/g, " ")
  .replace(/<span class="sr-only">[^<]*<\/span>/g, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&[a-z#0-9]+;/gi, " ")
  .replace(/\s+/g, " ")
  .trim()
const published = JSON.stringify([post, blogPostJsonLd(post), blogPostMetadata(post)])

describe("Website development cost article", () => {
  it("is listed first on the blog, newest first", () => {
    expect(blogPosts[0]).toBe(post)
    expect(post.headline).toContain(post.headlineAccent)
    expect(post.headline.split(post.headlineAccent)).toHaveLength(2)
  })

  it("presents provider prices as their own published examples, never a market average or Anuj's price", () => {
    expect(text).toContain("Makos Digital lists a five-page package at ₹9,999")
    expect(text).toContain("STRUXA says India website implementation starts at ₹19,900 before GST")
    expect(text).toContain("from ₹25,000 template installs to ₹15 lakh custom builds")
    expect(text).toContain("not a national average")
    expect(text).toContain("or my own pricing")
    expect(text).toContain("scope examples, not price quotations or descriptions of paid client budgets")
    expect(text).not.toMatch(/my (?:rate|fee|price) (?:is|starts)|starting at ₹/i)
  })

  it("keeps the pricing-check date separate from the publication date", () => {
    expect(text).toContain(`Pricing checked: ${pricingChecked.label}`)
    expect(html).toContain(`<time dateTime="${pricingChecked.iso}">`)
    expect(post.published).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it("describes Rekha Maa Ki Rasoi as an independent family-business project with no budget or result", () => {
    expect(rekhaCaseStudyPath).toBe("/projects/rekha-maa-ki-rasoi")
    expect(html).toContain(`href="${rekhaCaseStudyPath}"`)
    expect(text).toContain("an independent family-business WordPress/Elementor project")
    expect(text).toContain("I have not published the project’s budget")
    expect(text).not.toMatch(/Rekha[^.]{0,80}\b(?:client|paid)\b/)
    expect(published).not.toMatch(/rekha/i)
  })

  it("makes no invented results, testimonials, ranking guarantees or PPCROY claims", () => {
    expect(text).not.toMatch(/testimonial|\brating\b|\bstars\b|PPCROY|within \d+ hours/i)
    expect(text).not.toMatch(/(?:we|I) guarantee|guaranteed (?:results|sales|ranking|traffic)/i)
    expect(text).toContain("No developer can guarantee a Google ranking")
  })

  it("has no H1 of its own, and every table-of-contents entry points at a section heading", () => {
    expect(html).not.toMatch(/<h1/)
    for (const item of articleToc) {
      expect(html).toContain(`<section id="${item.id}" aria-labelledby="${item.id}-title"`)
      expect(html).toContain(`<h2 id="${item.id}-title"`)
    }
    expect(html.match(/<h2 /g)).toHaveLength(articleToc.length)
    // H3s only ever follow an H2 (no skipped levels).
    expect(html.indexOf("<h3")).toBeGreaterThan(html.indexOf("<h2"))
  })

  it("renders three semantic tables with captions, column headers and row headers", () => {
    expect(html.match(/<table/g)).toHaveLength(3)
    expect(html.match(/<caption/g)).toHaveLength(3)
    expect(html.match(/scope="col"/g)).toHaveLength(3 + 3 + 2)
    expect(html.match(/scope="row"/g)).toHaveLength(5 + 4 + worksheetQuestions.length)
    expect(html.match(/your answer/g)).toHaveLength(worksheetQuestions.length)
  })

  it("links every cited source and the relevant internal pages", () => {
    for (const source of articleSources) {
      expect(source.href).toMatch(/^https:\/\//)
      expect(html).toContain(`href="${source.href}"`)
    }
    for (const path of [
      "/blog/shopify-website-cost-india",
      "/wordpress-developer",
      "/frontend-developer",
      "/shopify-developer",
      "/website-redesign",
      "/contact",
      "/hire",
    ]) {
      expect(html).toContain(`href="${path}"`)
    }
  })

  it("states a reading time that matches the rendered article", () => {
    const words = text.split(" ").length
    expect(Math.ceil(words / 230)).toBe(post.readingMinutes)
  })

  it("uses one canonical URL across metadata and structured data, with the visible dates and author", () => {
    const url = `${site.url}/blog/${post.slug}`
    expect(blogPostUrl(post)).toBe(url)
    const metadata = blogPostMetadata(post)
    expect(metadata.title).toBe("Website Development Cost in India (2026): Full Budget Guide")
    expect(metadata.description).toBe(
      "See realistic website development costs in India, what changes a quote, yearly domain and hosting costs, and a worksheet to compare proposals.",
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
    expect(published).not.toMatch(/review|rating/i)
  })
})
