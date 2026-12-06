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

// One post per card; each card is a single link to the post.
export function BlogPostList({ posts }: { posts: readonly BlogPost[] }) {
  return (
    <section aria-labelledby="latest-posts-title" className="bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div>
          <h2 id="latest-posts-title" className="type-label text-brand-700 dark:text-brand-300">
            Latest posts
          </h2>
          {/* One card per row on phones and tablets; two side by side from lg, equal height per row. */}
          <ul className="mt-6 grid gap-6 lg:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug} className="flex">
                {/* The whole card is one real link (named by the post title), so every part of it, including
                    "Read the guide", is a genuine tap and click target rather than an overlay. */}
                <article className="flex w-full">
                  <Link
                    href={blogPostPath(post)}
                    aria-labelledby={`post-${post.slug}-title`}
                    aria-describedby={`post-${post.slug}-excerpt`}
                    className="group flex w-full flex-col rounded-lg border border-brand-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 motion-reduce:transform-none dark:border-brand-900/50 dark:bg-gray-900/60 dark:hover:border-brand-700 dark:focus-visible:ring-offset-gray-950 md:p-8"
                  >
                    <p className="type-caption font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
                      {post.category}
                    </p>
                    <h3
                      id={`post-${post.slug}-title`}
                      className="type-card-large copy-heading mt-2 transition-colors group-hover:text-brand-700 dark:group-hover:text-brand-300"
                    >
                      {post.headline}
                    </h3>
                    <p id={`post-${post.slug}-excerpt`} className="type-body copy-body mt-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                      <p className="type-small text-gray-600 dark:text-gray-400">
                        <time dateTime={post.published}>{formatPostDate(post.published)}</time>
                        <span aria-hidden="true"> · </span>
                        {post.readingMinutes} min read
                      </p>
                      <span
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-700 underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current dark:text-brand-300"
                        aria-hidden="true"
                      >
                        Read the guide
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
                      </span>
                    </div>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
