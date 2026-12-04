import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { HeroBackground } from "@/components/shared/hero-background"
import { HeroBreadcrumb } from "@/components/shared/hero-breadcrumb"
import { blogPostPath, formatPostDate, type BlogPost } from "@/features/blog/data/posts"

export function BlogIndexHero() {
  return (
    <header
      data-page-hero
      className="relative isolate overflow-hidden pb-14 pt-22 text-white md:pb-16 md:pt-28 lg:pt-32"
    >
      <HeroBackground />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <HeroBreadcrumb current="Blog" />
        <p className="type-badge inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-950/60 px-3 py-1 font-medium text-brand-200">
          <span className="h-2 w-2 rounded-full bg-brand-300" aria-hidden="true" />
          Blog
        </p>
        <h1 className="type-hero mt-5 max-w-3xl text-white">
          Shopify and web development <span className="hero-gradient-text">guides</span>
        </h1>
        <p className="type-lead mt-6 max-w-2xl copy-inverse-body">
          Practical guides to the decisions behind storefronts and websites, written from my development work
          and linked to their sources.
        </p>
      </div>
    </header>
  )
}

// One post per card; the title link is stretched over the card so the whole card is one tap target.
export function BlogPostList({ posts }: { posts: readonly BlogPost[] }) {
  return (
    <section aria-labelledby="latest-posts-title" className="bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 id="latest-posts-title" className="type-label text-brand-700 dark:text-brand-300">
            Latest posts
          </h2>
          <ul className="mt-6 space-y-6">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="group relative rounded-lg border border-brand-100 bg-white p-6 shadow-sm transition duration-200 focus-within:ring-2 focus-within:ring-brand-500 focus-within:ring-offset-2 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/10 motion-reduce:transform-none dark:border-brand-900/50 dark:bg-gray-900/60 dark:focus-within:ring-offset-gray-950 dark:hover:border-brand-700 md:p-8">
                  <p className="type-caption font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
                    {post.category}
                  </p>
                  <h3 className="type-card-large copy-heading mt-2">
                    <Link
                      href={blogPostPath(post)}
                      className="after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:outline-none"
                    >
                      {post.headline}
                    </Link>
                  </h3>
                  <p className="type-body copy-body mt-3">{post.excerpt}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <p className="type-small text-gray-600 dark:text-gray-400">
                      <time dateTime={post.published}>{formatPostDate(post.published)}</time>
                      <span aria-hidden="true"> · </span>
                      {post.readingMinutes} min read
                    </p>
                    <span
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300"
                      aria-hidden="true"
                    >
                      Read the guide
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
