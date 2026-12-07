import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react"

import { HeroBackground } from "@/components/shared/hero-background"
import { HeroBreadcrumb } from "@/components/shared/hero-breadcrumb"
import { LinkButton } from "@/components/ui/link-button"
import { hireEnquiryActions } from "@/features/hire-pages/enquiry-actions"
import { hireBreadcrumbParents } from "@/config/hire-pages"
import type { HireEnquiryType, HireHeroContent, HirePageMeta } from "@/features/hire-pages/types"

// Inline so a wrapped label keeps its arrow on the last line instead of pinning it to the far edge.
const factLink =
  "py-2.5 underline decoration-brand-300/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 sm:py-0"

// Shared hero for hire-intent pages: breadcrumb, eyebrow pill, type-hero H1 with a gradient phrase, one
// intro paragraph, the two enquiry buttons, then linked facts. The desktop-only portrait is its own 300×300
// WebP (owner-supplied, 21 November 2026), served directly and not preloaded; the homepage portrait, its
// preload and cache rules are separate and unchanged.
// Shared by the seven specialist pages and /hire. The owner's 300×300 PNG converted once to WebP (sharp/libwebp,
// quality 90, alpha kept: 77.6 KB → 10.4 KB, visually identical) and served directly at its own size, as the
// homepage portrait is, so there is no image-optimizer request. Versioned name: replace under a new name.
export const hirePortrait = { src: "/anuj-hire-portrait-v1.webp", alt: "Anuj Dhanuka" } as const

export function HireHero({
  page,
  hero,
  fullTimeHref,
  freelanceHref,
  primary = "full-time",
  secondaryLink,
}: {
  // Breadcrumb source: the page's own name, after Hire Me for the specialist pages (same trail as the JSON-LD).
  page: Pick<HirePageMeta, "path" | "breadcrumb">
  hero: HireHeroContent
  fullTimeHref: string
  freelanceHref: string
  // Which enquiry leads (first and solid). Role pages keep the full-time default; a service page leads with
  // the project enquiry. Each button keeps its own destination and analytics identity either way.
  primary?: HireEnquiryType
  // Optional in-page link in place of the second enquiry button (a service page with no full-time path,
  // e.g. /website-redesign's "See relevant work").
  secondaryLink?: { label: string; href: `#${string}` }
}) {
  const enquiryButtons = hireEnquiryActions({
    fullTimeHref,
    freelanceHref,
    fullTimeLabel: hero.fullTimeLabel,
    freelanceLabel: hero.freelanceLabel,
    primary,
  })
  const buttons = secondaryLink ? enquiryButtons.slice(0, 1) : enquiryButtons

  return (
    <header
      data-page-hero
      className="relative isolate overflow-hidden pb-14 pt-22 text-white md:pb-16 md:pt-28 lg:pt-32"
    >
      <HeroBackground />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <HeroBreadcrumb current={page.breadcrumb} parents={hireBreadcrumbParents(page.path)} />

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="type-badge inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-950/60 px-3 py-1 font-medium text-brand-200">
              <span className="h-2 w-2 rounded-full bg-brand-300" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <h1 className="type-hero mt-5 text-white">
              {hero.title} <span className="hero-gradient-text">{hero.titleAccent}</span>
            </h1>
            <p className="type-lead mt-6 max-w-2xl copy-inverse-body">{hero.intro}</p>
            {hero.introMore && <p className="type-lead mt-4 max-w-2xl copy-inverse-body">{hero.introMore}</p>}

            {/* Enquiry buttons sit directly under the intro (owner request, 3 December 2026); the facts follow. */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {buttons.map((button, index) => (
                <LinkButton
                  key={button.type}
                  href={button.href}
                  variant={index === 0 ? "primary" : "outlineInverse"}
                  data-cta={button.cta}
                  data-cta-section="hero"
                  className="min-h-12 w-full px-6 py-3 text-base sm:w-auto"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  {button.label}
                </LinkButton>
              ))}
              {secondaryLink && (
                // LinkButton renders a plain anchor for a #hash and names the click from its text, like the
                // site's other section-jump buttons.
                <LinkButton
                  href={secondaryLink.href}
                  variant="outlineInverse"
                  data-cta-section="hero"
                  className="min-h-12 w-full px-6 py-3 text-base sm:w-auto"
                  icon={<ArrowDown className="h-4 w-4" />}
                >
                  {secondaryLink.label}
                </LinkButton>
              )}
            </div>

            <ul
              aria-label="At a glance"
              className="type-small mt-6 flex flex-col gap-x-6 gap-y-1 text-brand-100 sm:flex-row sm:flex-wrap sm:gap-y-2"
            >
              {hero.facts.map((fact) => (
                <li key={fact.label} className="flex min-h-11 items-center gap-1.5 sm:min-h-0">
                  {fact.href?.startsWith("#") ? (
                    // Same-page jump: a plain anchor, since next/link does not re-scroll to a repeated hash.
                    <a href={fact.href} className={factLink}>
                      {fact.label}
                      <ArrowDown className="ml-1 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
                    </a>
                  ) : fact.href ? (
                    <Link href={fact.href} className={factLink}>
                      {fact.label}
                      <ArrowUpRight className="ml-1 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
                    </Link>
                  ) : (
                    <>
                      <MapPin className="h-3.5 w-3.5 flex-none text-brand-300" aria-hidden="true" />
                      {fact.label}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto hidden lg:block">
            <div
              className="absolute inset-[-28px] rounded-full bg-gradient-to-br from-purple-600/35 to-pink-600/35 blur-3xl"
              aria-hidden="true"
            />
            {/* Fixed 300px frame (the supplied portrait's own size, never enlarged). The image already has a
                circular composition, so it is contained rather than cropped or zoomed. */}
            <div className="relative h-[300px] w-[300px] overflow-hidden rounded-full border-[3px] border-purple-300/30 shadow-2xl shadow-purple-950/40">
              <Image
                src={hirePortrait.src}
                alt={hirePortrait.alt}
                fill
                unoptimized
                // Lazy, not eager: eager makes React emit a <link rel="preload"> on every viewport, so phones would
                // download a portrait they never show. A lazy image inside the hidden (below lg) container is
                // not fetched; on desktop it is in view and loads straight away. It is not the LCP element.
                loading="lazy"
                sizes="300px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
