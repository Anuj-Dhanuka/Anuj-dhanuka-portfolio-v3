// Owner-approved copy (3 December 2026) for the team recommendation, from Aman Gupta's public LinkedIn
// post. Keep the quote word for word; it says nothing about specific technologies, freelance services or
// results, so the surrounding copy must not imply that it does. Shown on the homepage, the ChefKart case
// study and the eight hire pages only, and never marked up as Review/AggregateRating structured data.
export const amanRecommendation = {
  eyebrow: "Team recommendation",
  title: "Trusted to take ownership.",
  intro:
    "At ChefKart, I worked across customer-facing and internal products. Aman Gupta, ChefKart’s co-founder and CTO, shared this recommendation about working with me.",
  quote: "He operates with ownership and accountability. He will be an asset in any team.",
  author: "Aman Gupta",
  role: "Co-founder & CTO, ChefKart",
  sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7516464698293121024/",
  sourceLabel: "Read the original recommendation",
} as const

// Where the section appears and what its primary link does there. The homepage and hire pages send visitors
// to the ChefKart case study. On that page (after "My role") there is no internal link: the original
// recommendation is the only, primary button (owner request, 3 December 2026).
export const recommendationPlacements = {
  home: {
    headingId: "home-recommendation-heading",
    primary: {
      href: "/experience/chefkart",
      label: "Explore my ChefKart work",
      cta: "explore_chefkart_work",
    },
  },
  chefkart: {
    headingId: "chefkart-recommendation-heading",
    primary: null,
  },
  // All eight hire pages (/hire and the seven specialist pages): after Selected work.
  hire: {
    headingId: "hire-recommendation-heading",
    primary: {
      href: "/experience/chefkart",
      label: "Explore my ChefKart work",
      cta: "explore_chefkart_work",
    },
  },
} as const

export type RecommendationPlacement = keyof typeof recommendationPlacements
