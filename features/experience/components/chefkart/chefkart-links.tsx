import { ArrowRight, ArrowUpRight } from "lucide-react"

import { LinkButton } from "@/components/ui/link-button"
import { site } from "@/config/site"
import { chefkartCaseStudyLinks, chefkartFullTimeHref } from "@/features/experience/data/chefkart"

// A quiet repeat of the main ask at the end of the last case study, where desktop readers otherwise have
// no action until the closing band (phones already have the sticky bar). Two line links, no buttons.
export function ChefkartCaseStudyLinks() {
  return (
    <div className="flex flex-col items-center justify-center gap-x-10 gap-y-3 sm:flex-row">
      <LinkButton
        href={chefkartFullTimeHref}
        variant="line"
        data-cta="discuss_full_time_role"
        data-cta-section="after_case_studies"
        icon={<ArrowRight className="h-4 w-4" />}
      >
        {chefkartCaseStudyLinks.contactLabel}
      </LinkButton>
      <LinkButton
        href={site.resumeHref}
        target="_blank"
        rel="noopener noreferrer"
        variant="line"
        // Hidden on phones, where the sticky bottom bar already offers "View resume".
        className="hidden sm:inline-flex"
        data-cta="view_resume"
        data-cta-section="after_case_studies"
        icon={<ArrowUpRight className="h-4 w-4" />}
      >
        {chefkartCaseStudyLinks.resumeLabel}
        <span className="sr-only"> (opens in a new tab)</span>
      </LinkButton>
    </div>
  )
}
