import type { Metadata } from "next"
import Link from "next/link"
import { Code2, LayoutGrid } from "lucide-react"

import { CTA, ctaPrimaryButtonClass, ctaSecondaryButtonClass } from "@/components/shared/cta"
import { FaqSection } from "@/components/shared/faq-section"
import { PageSectionNav } from "@/components/shared/page-section-nav"
import { Button } from "@/components/ui/button"
import { HireHero } from "@/features/hire-pages/components/hire-hero"
import {
  Approach,
  Capabilities,
  ChoicesSection,
  SelectedWork,
} from "@/features/hire-pages/components/hire-page-sections"
import { hirePageJsonLd, hirePageMetadata, serializeJsonLd } from "@/features/hire-pages/seo"
import { RedesignSignals } from "@/features/website-redesign/components/redesign-signals"
import {
  freelanceContactHref,
  fullTimeContactHref,
  heroWorkLink,
  websiteRedesignClosing,
  websiteRedesignContent as content,
  websiteRedesignFaqTitle,
  websiteRedesignFaqs,
  websiteRedesignHero,
  websiteRedesignImageAlt,
  websiteRedesignPage,
} from "@/features/website-redesign/data/website-redesign"

export const metadata: Metadata = hirePageMetadata(websiteRedesignPage, websiteRedesignImageAlt)

// Service page composed from the shared hire-page sections in its own order: the project enquiry is the
// only enquiry (hero, section links and closing CTA); the hero's second action jumps to the work.
export default function WebsiteRedesignPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(hirePageJsonLd(websiteRedesignPage)) }}
      />
      <main id="main-content">
        <HireHero
          page={websiteRedesignPage}
          hero={websiteRedesignHero}
          fullTimeHref={fullTimeContactHref}
          freelanceHref={freelanceContactHref}
          primary="freelance"
          secondaryLink={heroWorkLink}
        />
        {/* Hidden on phones, where the page reads straight down; shown from sm up. */}
        <div className="hidden sm:block">
          <PageSectionNav items={content.nav} ariaLabel={content.navLabel} />
        </div>
        <RedesignSignals signals={content.signals} />
        <Capabilities capabilities={content.scope} freelanceContactHref={freelanceContactHref} />
        <SelectedWork work={content.work} />
        <ChoicesSection choices={content.platforms} freelanceContactHref={freelanceContactHref} />
        <Approach approach={content.process} freelanceContactHref={freelanceContactHref} />
        <FaqSection
          items={websiteRedesignFaqs}
          title={websiteRedesignFaqTitle}
          eyebrow="Questions"
          reveal={false}
          grid={false}
        />
        <CTA
          title={websiteRedesignClosing.title}
          description={websiteRedesignClosing.description}
          actions={
            <>
              <Button asChild size="lg" className={ctaPrimaryButtonClass}>
                <Link
                  href={freelanceContactHref}
                  data-cta="discuss_freelance_project"
                  data-cta-section="closing_cta"
                >
                  <Code2 className="mr-2 h-5 w-5" aria-hidden="true" /> {websiteRedesignHero.freelanceLabel}
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className={ctaSecondaryButtonClass}>
                <Link
                  href={websiteRedesignClosing.secondary.href}
                  data-cta="explore_all_development_services"
                  data-cta-section="closing_cta"
                >
                  <LayoutGrid className="mr-2 h-5 w-5" aria-hidden="true" />{" "}
                  {websiteRedesignClosing.secondary.label}
                </Link>
              </Button>
            </>
          }
        />
      </main>
    </div>
  )
}
