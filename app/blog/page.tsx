import type { Metadata } from "next"

import { BlogIndexHero, BlogPostList } from "@/features/blog/components/blog-index"
import { blogPosts } from "@/features/blog/data/posts"
import { blogIndexJsonLd, blogIndexMetadata } from "@/features/blog/seo"
import { serializeJsonLd } from "@/features/hire-pages/seo"

export const metadata: Metadata = blogIndexMetadata

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogIndexJsonLd()) }}
      />
      <main id="main-content">
        <BlogIndexHero />
        <BlogPostList posts={blogPosts} />
      </main>
    </div>
  )
}
