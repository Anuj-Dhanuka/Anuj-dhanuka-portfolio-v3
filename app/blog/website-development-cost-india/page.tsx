import type { Metadata } from "next"
import Link from "next/link"
import { LayoutGrid, Mail } from "lucide-react"

import { CTA, ctaPrimaryButtonClass, ctaSecondaryButtonClass } from "@/components/shared/cta"
import { Button } from "@/components/ui/button"
import {
  articleToc,
  WebsiteDevelopmentCostIndiaArticle,
} from "@/features/blog/articles/website-development-cost-india"
import { ArticleHero } from "@/features/blog/components/article-hero"
import { ArticleLayout } from "@/features/blog/components/article-layout"
import { CostBreakdownIllustration } from "@/features/blog/components/cost-breakdown-illustration"
import { websiteDevelopmentCostIndiaPost as post } from "@/features/blog/data/posts"
import { blogPostJsonLd, blogPostMetadata } from "@/features/blog/seo"
import { serializeJsonLd } from "@/features/hire-pages/seo"

export const metadata: Metadata = blogPostMetadata(post)

// The year-one quote lines the article separates; no amounts (prices change; the article holds the sources).
const quoteLines = [
  { label: "Design & build", width: "w-3/4", tone: "bg-brand-300" },
  { label: "Domain", width: "w-1/6", tone: "bg-brand-300" },
  { label: "Hosting", width: "w-1/4", tone: "bg-accent1-300" },
  { label: "Licences", width: "w-1/5", tone: "bg-accent1-300" },
  { label: "Launch tasks", width: "w-1/4", tone: "bg-accent2-300" },
  { label: "Maintenance", width: "w-1/3", tone: "bg-accent2-300" },
] as const

export default function WebsiteDevelopmentCostIndiaPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogPostJsonLd(post)) }}
      />
      <main id="main-content">
        <ArticleHero
          post={post}
          aside={
            <CostBreakdownIllustration
              alt={post.imageAlt}
              title="Website quote"
              lines={quoteLines}
              totalLabel="Year one"
            />
          }
        />
        <ArticleLayout toc={articleToc}>
          <WebsiteDevelopmentCostIndiaArticle />
        </ArticleLayout>
        {/* The informational article hands enquiry intent to the contact page and the services overview. */}
        <CTA
          title="Planning a new website or a redesign?"
          description="Send me your brief and any existing website URL for a scope-based discussion, or see the development services I offer."
          actions={
            <>
              <Button asChild size="lg" className={ctaPrimaryButtonClass}>
                <Link href="/contact" data-cta="contact" data-cta-section="closing_cta">
                  <Mail className="mr-2 h-5 w-5" aria-hidden="true" /> Share your website brief
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className={ctaSecondaryButtonClass}>
                <Link href="/hire" data-cta="view_hire_page" data-cta-section="closing_cta">
                  <LayoutGrid className="mr-2 h-5 w-5" aria-hidden="true" /> Explore development services
                </Link>
              </Button>
            </>
          }
        />
      </main>
    </div>
  )
}
