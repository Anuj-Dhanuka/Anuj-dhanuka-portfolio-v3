import { afterEach, describe, expect, it, vi } from "vitest"

import sitemap from "@/app/sitemap"

afterEach(() => vi.useRealTimers())

describe("public sitemap", () => {
  it("contains only public pages and reviewed case studies without crawl-frequency hints", () => {
    const entries = sitemap()
    const urls = entries.map((entry) => entry.url)

    expect(urls).toEqual([
      "https://anujdhanuka.com/",
      "https://anujdhanuka.com/about",
      "https://anujdhanuka.com/experience",
      "https://anujdhanuka.com/experience/chefkart",
      "https://anujdhanuka.com/experience/ppcroy",
      "https://anujdhanuka.com/experience/third-eye-lab",
      "https://anujdhanuka.com/skills",
      "https://anujdhanuka.com/projects",
      "https://anujdhanuka.com/certifications",
      "https://anujdhanuka.com/contact",
      "https://anujdhanuka.com/hire",
      "https://anujdhanuka.com/react-developer",
      "https://anujdhanuka.com/react-native-developer",
      "https://anujdhanuka.com/frontend-developer",
      "https://anujdhanuka.com/shopify-developer",
      "https://anujdhanuka.com/wordpress-developer",
      "https://anujdhanuka.com/landing-page-development",
      "https://anujdhanuka.com/figma-to-website",
      "https://anujdhanuka.com/website-redesign",
      "https://anujdhanuka.com/blog",
      "https://anujdhanuka.com/blog/website-development-cost-india",
      "https://anujdhanuka.com/blog/react-interview-questions-coding-challenges",
      "https://anujdhanuka.com/blog/shopify-website-cost-india",
      "https://anujdhanuka.com/blog/customize-shopify-product-page",
      "https://anujdhanuka.com/projects/quizwar",
      "https://anujdhanuka.com/projects/mopedo",
      "https://anujdhanuka.com/projects/rekha-maa-ki-rasoi",
      "https://anujdhanuka.com/projects/rama-technical-college",
    ])
    expect(new Set(urls).size).toBe(entries.length)
    for (const entry of entries) {
      expect(entry).not.toHaveProperty("priority")
      expect(entry).not.toHaveProperty("changeFrequency")
      expect(entry.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isFinite(Date.parse(String(entry.lastModified)))).toBe(true)
    }
  })

  it("does not mark unchanged pages as updated when the build or request time changes", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2030-01-01T00:00:00Z"))
    const first = sitemap()
    vi.setSystemTime(new Date("2031-01-01T00:00:00Z"))

    expect(sitemap()).toEqual(first)
  })
})
