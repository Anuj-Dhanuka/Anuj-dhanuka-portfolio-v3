import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { site } from "@/config/site"
import {
  articleSources,
  articleToc,
  CustomizeShopifyProductPageArticle,
} from "@/features/blog/articles/customize-shopify-product-page"
import { customizeShopifyProductPagePost as post } from "@/features/blog/data/posts"
import { blogPostJsonLd, blogPostMetadata, blogPostUrl } from "@/features/blog/seo"

const html = renderToStaticMarkup(<CustomizeShopifyProductPageArticle />)
const text = html
  .replace(/<[^>]+>/g, " ")
  .replace(/&[a-z#0-9]+;/gi, " ")
  .replace(/\s+/g, " ")
  .trim()
const everything = JSON.stringify([post, blogPostJsonLd(post), blogPostMetadata(post)]) + html

describe("Shopify product-page article", () => {
  it("keeps the jewellery-store example anonymous everywhere it is published", () => {
    // Project evidence (names, URLs, feature lists) belongs on /shopify-developer only.
    expect(everything).not.toMatch(/phoria|phoolkalaa|layer up|ring-stack/i)
  })

  it("makes no invented results, volumes, ratings or testimonials", () => {
    expect(text).not.toMatch(/\d+%|\bper month\b|\bsearch volume\b|testimonial|\brating\b|\bstars\b/i)
    // The one mention of conversions is the explicit disclaimer.
    expect(text).toMatch(/without claiming a measured sales or conversion improvement/)
  })

  it("has no H1 of its own, and every table-of-contents entry points at a section heading", () => {
    expect(html).not.toMatch(/<h1/)
    for (const item of articleToc) {
      expect(html).toContain(`<section id="${item.id}" aria-labelledby="${item.id}-title"`)
      expect(html).toContain(`<h2 id="${item.id}-title"`)
    }
    expect(html.match(/<h2 /g)).toHaveLength(articleToc.length)
  })

  it("links to the Shopify developer page and every cited source", () => {
    expect(html.match(/href="\/shopify-developer"/g)?.length).toBeGreaterThanOrEqual(2)
    for (const source of articleSources) {
      expect(source.href).toMatch(/^https:\/\//)
      expect(html).toContain(`href="${source.href}"`)
    }
  })

  it("renders the decision table as a semantic table with column and row headers", () => {
    expect(html).toContain("<caption")
    expect(html.match(/scope="col"/g)).toHaveLength(3)
    expect(html.match(/scope="row"/g)).toHaveLength(5)
  })

  it("states a reading time that matches the rendered article", () => {
    const words = text.split(" ").length
    expect(Math.ceil(words / 230)).toBe(post.readingMinutes)
  })

  it("uses one canonical URL across metadata and structured data, with the visible dates and author", () => {
    const url = `${site.url}/blog/${post.slug}`
    expect(blogPostUrl(post)).toBe(url)
    const metadata = blogPostMetadata(post)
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
