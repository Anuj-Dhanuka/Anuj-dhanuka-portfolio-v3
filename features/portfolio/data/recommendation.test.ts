import { describe, expect, it } from "vitest"

import { amanRecommendation, recommendationPlacements } from "@/features/portfolio/data/recommendation"

describe("homepage recommendation", () => {
  it("keeps the approved quote word for word", () => {
    expect(amanRecommendation.quote).toBe(
      "He operates with ownership and accountability. He will be an asset in any team.",
    )
    expect(amanRecommendation.author).toBe("Aman Gupta")
    expect(amanRecommendation.role).toBe("Co-founder & CTO, ChefKart")
  })

  it("links to the public source and the ChefKart case study", () => {
    expect(amanRecommendation.sourceUrl).toBe(
      "https://www.linkedin.com/feed/update/urn:li:activity:7516464698293121024/",
    )
    expect(recommendationPlacements.home.primary.href).toBe("/experience/chefkart")
  })

  it("keeps only the original recommendation on the ChefKart page", () => {
    // Without an internal link, the LinkedIn source becomes the section's single primary button.
    expect(recommendationPlacements.chefkart.primary).toBeNull()
    const ids = Object.values(recommendationPlacements).map((placement) => placement.headingId)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it("does not stretch the endorsement into technology, freelance or results claims", () => {
    const copy = [amanRecommendation.title, amanRecommendation.intro, amanRecommendation.quote].join(" ")
    expect(copy).not.toMatch(/react|freelance|hire|revenue|sales|conversion|rating|stars?\b/i)
  })
})
