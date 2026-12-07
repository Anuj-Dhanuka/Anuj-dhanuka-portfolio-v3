import { ArrowRight, ArrowUpRight } from "lucide-react"

import { HeroBackground } from "@/components/shared/hero-background"
import { LinkButton } from "@/components/ui/link-button"
import {
  amanRecommendation as rec,
  recommendationPlacements,
  type RecommendationPlacement,
} from "@/features/portfolio/data/recommendation"

// The two qualities the quote names; shown in the hero gradient. The words themselves are unchanged.
const highlighted = /(ownership|accountability)/

function withHighlights(text: string) {
  return text.split(highlighted).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="hero-gradient-text">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

// Team recommendation on the homepage (after the ChefKart product work) and the ChefKart case study (after
// "My role", whose ownership claim the quote answers). A dark "spotlight" band that reuses the hero background
// (its motion already stops for reduced-motion visitors), so it reads as a pull-quote between light sections.
// Server component, no scroll-reveal: the quote is in the initial HTML. Mobile order: header, quote, links;
// desktop puts the quote on the right. Only the links differ by page (see the data module): with an internal
// primary link, the original recommendation is the secondary link; without one, it is the primary button.
export function Recommendation({
  placement = "home",
  eyebrow,
}: {
  placement?: RecommendationPlacement
  // Optional eyebrow override, e.g. "ChefKart team recommendation" where the page is not about ChefKart.
  eyebrow?: string
}) {
  const { headingId, primary } = recommendationPlacements[placement]
  return (
    <section
      id="recommendation"
      aria-labelledby={headingId}
      className="relative isolate scroll-mt-24 overflow-hidden py-16 text-white md:py-24"
    >
      <HeroBackground />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-8">
          <div className="lg:col-span-5 lg:row-start-1 lg:self-end">
            <p className="type-badge inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-950/60 px-3 py-1 font-medium uppercase tracking-[0.14em] text-brand-200">
              <span className="h-2 w-2 rounded-full bg-brand-300" aria-hidden="true" />
              {eyebrow ?? rec.eyebrow}
            </p>
            <h2 id={headingId} className="type-section mt-5 text-white">
              {withHighlights(rec.title)}
            </h2>
            <p className="type-body mt-5 max-w-md copy-inverse-body">{rec.intro}</p>
          </div>

          <figure className="relative lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
            <div
              className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] sm:-inset-6 bg-gradient-to-br from-brand-600/25 via-transparent to-accent1-600/25 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-5 pb-5 pt-11 shadow-2xl shadow-purple-950/40 backdrop-blur-sm sm:px-10 sm:pb-10 sm:pt-20 lg:px-12">
              <span
                className="hero-gradient-text pointer-events-none absolute -top-1 left-4 select-none font-serif text-[5rem] leading-none sm:left-8 sm:top-0 sm:text-[9rem]"
                aria-hidden="true"
              >
                “
              </span>
              <blockquote cite={rec.sourceUrl}>
                <p className="text-pretty text-xl font-semibold leading-snug text-white sm:text-3xl lg:text-[2.125rem] lg:leading-[1.25]">
                  {withHighlights(rec.quote)}
                </p>
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4 sm:mt-8 sm:gap-4 sm:pt-6">
                <span
                  className="h-9 w-1 flex-none rounded-full sm:h-10 bg-gradient-to-b from-brand-400 to-accent1-500"
                  aria-hidden="true"
                />
                <span>
                  <cite className="block text-base font-bold not-italic text-white">{rec.author}</cite>
                  <span className="mt-0.5 block text-sm text-brand-100/80">{rec.role}</span>
                </span>
              </figcaption>
            </div>
          </figure>

          <div className="flex flex-col items-stretch gap-4 sm:items-start lg:col-span-5 lg:row-start-2 lg:self-start">
            {primary ? (
              <>
                <LinkButton
                  href={primary.href}
                  data-cta={primary.cta}
                  className="min-h-12 px-6 py-3 text-base focus-visible:ring-offset-black"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  {primary.label}
                </LinkButton>
                <LinkButton
                  href={rec.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="line"
                  data-cta="read_original_recommendation"
                  // Phones: a full-width secondary button matching the primary above (hero outline style).
                  // From sm: the underlined line link beside the primary.
                  className="min-h-12 rounded-lg border-2 border-brand-300 bg-brand-950/30 px-3 py-3 text-sm text-white hover:border-accent1-400 hover:bg-brand-700 hover:text-white focus-visible:ring-brand-300 focus-visible:ring-offset-black dark:text-white dark:hover:text-white sm:min-h-0 sm:rounded-none sm:border-0 sm:border-b-2 sm:border-brand-400 sm:bg-transparent sm:px-0 sm:py-2 sm:text-sm sm:text-brand-100 sm:hover:bg-transparent sm:dark:text-brand-100"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  {rec.sourceLabel}
                  <span className="sr-only"> (opens in a new tab)</span>
                </LinkButton>
              </>
            ) : (
              <LinkButton
                href={rec.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="read_original_recommendation"
                className="min-h-12 px-6 py-3 text-base focus-visible:ring-offset-black"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                {rec.sourceLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </LinkButton>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
