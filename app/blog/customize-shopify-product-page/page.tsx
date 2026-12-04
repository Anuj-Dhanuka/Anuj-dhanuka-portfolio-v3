import type { Metadata } from "next"
import Link from "next/link"
import { Code2, Mail } from "lucide-react"

import { CTA, ctaPrimaryButtonClass, ctaSecondaryButtonClass } from "@/components/shared/cta"
import { Button } from "@/components/ui/button"
import {
  articleToc,
  CustomizeShopifyProductPageArticle,
  shopifyDeveloperPath,
} from "@/features/blog/articles/customize-shopify-product-page"
import { ArticleHero } from "@/features/blog/components/article-hero"
import { ArticleLayout } from "@/features/blog/components/article-layout"
import { DecisionGuideIllustration } from "@/features/blog/components/decision-guide-illustration"
import { customizeShopifyProductPagePost as post } from "@/features/blog/data/posts"
import { blogPostJsonLd, blogPostMetadata } from "@/features/blog/seo"
import { serializeJsonLd } from "@/features/hire-pages/seo"

export const metadata: Metadata = blogPostMetadata(post)

export default function CustomizeShopifyProductPagePost() {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogPostJsonLd(post)) }}
      />
      <main id="main-content">
        <ArticleHero post={post} aside={<DecisionGuideIllustration alt={post.imageAlt} />} />
        <ArticleLayout toc={articleToc}>
          <CustomizeShopifyProductPageArticle />
        </ArticleLayout>
        {/* The informational article hands hiring intent to the Shopify service page. */}
        <CTA
          title="Planning a Shopify product-page change?"
          description="See the Shopify work I have delivered and how we can scope your change, or get in touch directly."
          actions={
            <>
              <Button asChild size="lg" className={ctaPrimaryButtonClass}>
                <Link
                  href={shopifyDeveloperPath}
                  data-cta="view_shopify_developer_page"
                  data-cta-section="closing_cta"
                >
                  <Code2 className="mr-2 h-5 w-5" aria-hidden="true" /> Explore Shopify development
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
