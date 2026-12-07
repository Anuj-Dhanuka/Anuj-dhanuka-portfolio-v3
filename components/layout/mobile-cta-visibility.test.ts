import { describe, expect, it } from "vitest"

import {
  blogQuickContact,
  isEditableElement,
  hireWhatsappHref,
  isHirePath,
  isMobileCtaVisible,
  isPastHero,
  type MobileCtaState,
} from "./mobile-cta-visibility"

const shown: MobileCtaState = {
  hasHero: true,
  pastHero: true,
  menuOpen: false,
  hideRegionVisible: false,
  editing: false,
  focusInBar: false,
}

describe("mobile CTA bar visibility", () => {
  it("shows only after the opening section on pages that have one", () => {
    expect(isMobileCtaVisible(shown)).toBe(true)
    expect(isMobileCtaVisible({ ...shown, pastHero: false })).toBe(false)
    // 404, error and other non-content routes have no marked opening section.
    expect(isMobileCtaVisible({ ...shown, hasHero: false })).toBe(false)
  })

  it("hides for the mobile menu, a visible contact form and text entry", () => {
    expect(isMobileCtaVisible({ ...shown, menuOpen: true })).toBe(false)
    expect(isMobileCtaVisible({ ...shown, hideRegionVisible: true })).toBe(false)
    expect(isMobileCtaVisible({ ...shown, editing: true })).toBe(false)
  })

  it("stays visible while one of its own links has keyboard focus", () => {
    expect(isMobileCtaVisible({ ...shown, focusInBar: true, hideRegionVisible: true })).toBe(true)
    expect(isMobileCtaVisible({ ...shown, focusInBar: true, pastHero: false })).toBe(true)
    // ...but never on a route that does not use the bar at all.
    expect(isMobileCtaVisible({ ...shown, focusInBar: true, hasHero: false })).toBe(false)
  })

  it("treats the opening section as passed only when it is fully above the viewport", () => {
    expect(isPastHero({ isIntersecting: false, boundingClientRect: { bottom: -1 } })).toBe(true)
    expect(isPastHero({ isIntersecting: true, boundingClientRect: { bottom: 40 } })).toBe(false)
    // Below the viewport (e.g. restored scroll position before layout) is not "passed".
    expect(isPastHero({ isIntersecting: false, boundingClientRect: { bottom: 900 } })).toBe(false)
  })

  it("recognises fields that open the on-screen keyboard", () => {
    const el = (tag: string, type?: string) =>
      ({ tagName: tag, getAttribute: () => type ?? null }) as unknown as Element
    expect(isEditableElement(el("INPUT", "email"))).toBe(true)
    expect(isEditableElement(el("INPUT"))).toBe(true)
    expect(isEditableElement(el("TEXTAREA"))).toBe(true)
    expect(isEditableElement(el("SELECT"))).toBe(true)
    expect(isEditableElement(el("INPUT", "submit"))).toBe(false)
    expect(isEditableElement(el("A"))).toBe(false)
    expect(isEditableElement(null)).toBe(false)
  })
})

describe("hire-page WhatsApp swap", () => {
  it("applies to /hire and all seven specialist hire pages only", () => {
    const hire = [
      "/hire",
      "/react-developer",
      "/react-native-developer",
      "/frontend-developer",
      "/shopify-developer",
      "/wordpress-developer",
      "/landing-page-development",
      "/figma-to-website",
    ]
    for (const path of hire) expect(isHirePath(path)).toBe(true)
    for (const path of ["/", "/about", "/contact", "/projects/mopedo", "/hire/extra", null]) {
      expect(isHirePath(path)).toBe(false)
    }
  })
})

describe("hire-page WhatsApp message", () => {
  const message = (path: string) => {
    const href = hireWhatsappHref(path)
    return href && new URL(href).searchParams.get("text")
  }

  it("prefills a message naming the page the visitor is on", () => {
    expect(hireWhatsappHref("/react-developer")).toMatch(/^https:\/\/wa\.me\/918978264705\?text=/)
    expect(message("/react-developer")).toBe(
      "Hi Anuj, I found your React Developer for Hire page and would like to discuss working with you.",
    )
    expect(message("/figma-to-website")).toContain("Figma to Website Development Services page")
    // A long H1 uses the registry's shorter message name.
    expect(message("/shopify-developer")).toBe(
      "Hi Anuj, I found your Shopify developer page and would like to discuss working with you.",
    )
    expect(message("/website-redesign")).toBe(
      "Hi Anuj, I found your website redesign page and would like to discuss working with you.",
    )
    expect(message("/hire")).toBe(
      "Hi Anuj, I found your Hire Me page and would like to discuss working with you.",
    )
  })

  it("returns nothing outside the hire pages", () => {
    for (const path of ["/", "/contact", "/projects/mopedo"]) expect(hireWhatsappHref(path)).toBeNull()
  })
})

describe("blog quick contact", () => {
  const message = (path: string) => {
    const contact = blogQuickContact(path)
    return contact && new URL(contact.whatsappHref).searchParams.get("text")
  }

  it("applies to the blog listing and each published post, with a page-specific WhatsApp message", () => {
    expect(blogQuickContact("/blog")?.whatsappHref).toMatch(/^https:\/\/wa\.me\/918978264705\?text=/)
    expect(message("/blog")).toBe("Hi Anuj, I found your blog and have a question about my project.")
    expect(message("/blog/customize-shopify-product-page")).toContain(
      "your guide on customizing a Shopify product page",
    )
    expect(message("/blog/shopify-website-cost-india")).toBe(
      "Hi Anuj, I read your guide on Shopify website costs in India and would like to discuss my store.",
    )
    expect(message("/blog/react-interview-questions-coding-challenges")).toBe(
      "Hi Anuj, I read your guide on React interview questions and would like to discuss a React project.",
    )
    expect(message("/blog/website-development-cost-india")).toBe(
      "Hi Anuj, I read your guide on website development costs in India and would like to discuss my website brief.",
    )
    expect(blogQuickContact("/blog/react-interview-questions-coding-challenges")?.prompt).toBe(
      "Need help with a React project? Ask me, it’s free.",
    )
  })

  it("says the conversation is free, never the development work", () => {
    for (const path of [
      "/blog",
      "/blog/customize-shopify-product-page",
      "/blog/shopify-website-cost-india",
      "/blog/react-interview-questions-coding-challenges",
      "/blog/website-development-cost-india",
    ]) {
      const prompt = blogQuickContact(path)!.prompt
      expect(prompt).toMatch(/Ask me, it’s free\.$/)
      expect(prompt).not.toMatch(/free (?:customi[sz]ation|development|work|fix)/i)
    }
  })

  it("returns nothing outside the blog, for unknown posts and on hire pages", () => {
    for (const path of ["/", "/contact", "/shopify-developer", "/blog/unknown-post", null]) {
      expect(blogQuickContact(path)).toBeNull()
    }
  })
})
