import type { Metadata } from "next"
import Link from "next/link"
import { Code2, Mail } from "lucide-react"

import { CTA, ctaPrimaryButtonClass, ctaSecondaryButtonClass } from "@/components/shared/cta"
import { Button } from "@/components/ui/button"
import {
  articleToc,
  reactDeveloperPath,
  ReactInterviewQuestionsArticle,
} from "@/features/blog/articles/react-interview-questions"
import { ArticleHero } from "@/features/blog/components/article-hero"
import { ArticleLayout } from "@/features/blog/components/article-layout"
import { ReactInterviewIllustration } from "@/features/blog/components/react-interview-illustration"
import { reactInterviewQuestionsPost as post } from "@/features/blog/data/posts"
import { blogPostJsonLd, blogPostMetadata } from "@/features/blog/seo"
import { serializeJsonLd } from "@/features/hire-pages/seo"

export const metadata: Metadata = blogPostMetadata(post)

export default function ReactInterviewQuestionsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogPostJsonLd(post)) }}
      />
      <main id="main-content">
        <ArticleHero post={post} aside={<ReactInterviewIllustration alt={post.imageAlt} />} />
        <ArticleLayout toc={articleToc}>
          <ReactInterviewQuestionsArticle />
        </ArticleLayout>
        {/* After the article only: the educational guide hands hiring intent to the React developer page. */}
        <CTA
          title="Building a React interface?"
          description="See my React development work, or tell me about the product you want to build or improve."
          actions={
            <>
              <Button asChild size="lg" className={ctaPrimaryButtonClass}>
                <Link
                  href={reactDeveloperPath}
                  data-cta="view_react_developer_page"
                  data-cta-section="closing_cta"
                >
                  <Code2 className="mr-2 h-5 w-5" aria-hidden="true" /> Explore React development
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className={ctaSecondaryButtonClass}>
                <Link href="/contact" data-cta="contact" data-cta-section="closing_cta">
                  <Mail className="mr-2 h-5 w-5" aria-hidden="true" /> Contact me
                </Link>
              </Button>
            </>
          }
        />
      </main>
    </div>
  )
}
