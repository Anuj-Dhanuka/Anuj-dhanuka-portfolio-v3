import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { HeroBackground } from "@/components/shared/hero-background"
import { SectionBackdrop } from "@/components/shared/centered-section-header"
import { HeroBreadcrumb } from "@/components/shared/hero-breadcrumb"
import { BlogIndexIllustration } from "@/features/blog/components/blog-index-illustration"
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
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
          <div className="min-w-0 lg:self-start">
            <p className="type-badge inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-950/60 px-3 py-1 font-medium text-brand-200">
              <span className="h-2 w-2 rounded-full bg-brand-300" aria-hidden="true" />
              Blog
            </p>
            <h1 className="type-hero mt-5 max-w-3xl text-white">
              React, frontend and Shopify <span className="hero-gradient-text">guides</span>
            </h1>
            <p className="type-lead mt-6 max-w-2xl copy-inverse-body">
              Practical guides to building React interfaces, preparing for frontend interviews and planning
              Shopify stores, written from my development work and linked to their sources.
            </p>
          </div>
          <div className="hidden lg:block">
            <BlogIndexIllustration alt="Illustration of three stacked guide cards: React code, a Shopify cost sheet and a product page." />
          </div>
        </div>
      </div>
    </header>
  )
}

// One post per card; each card is a single link to the post. Styled like the homepage sections (owner request,
// 7 December 2026): the soft glow-and-grid backdrop, skill-group-style lift cards
// with the brand gradient rule on hover, and a staggered fade-up entrance. The entrance is pure CSS (no
// scroll trigger or client JavaScript), so every card is readable without JavaScript, and reduced-motion
// visitors see it without movement.
const entrance =
  "animate-in fade-in-0 slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none"

export function BlogPostList({ posts }: { posts: readonly BlogPost[] }) {
  return (
    <section
      aria-labelledby="latest-posts-title"
      className="relative isolate overflow-hidden bg-white py-16 dark:bg-gray-900 md:py-24"
    >
      <SectionBackdrop />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cards only (owner request, 7 December 2026); the heading stays for screen readers and the outline. */}
        <h2 id="latest-posts-title" className="sr-only">
          Latest posts
        </h2>
        {/* One card per row on phones and tablets; three side by side from lg, equal height per row. */}
        <ul className="grid gap-5 lg:grid-cols-3">
          {posts.map((post, index) => (
            <li key={post.slug} className={`flex ${entrance}`} style={{ animationDelay: `${index * 90}ms` }}>
              {/* The whole card is one real link (named by the post title), so every part of it, including
                  "Read the guide", is a genuine tap and click target rather than an overlay. */}
              <article className="flex w-full">
                <Link
                  href={blogPostPath(post)}
                  aria-labelledby={`post-${post.slug}-title`}
                  aria-describedby={`post-${post.slug}-excerpt`}
                  className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white p-6 shadow-[0_16px_45px_rgba(91,33,182,0.06)] transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[0_22px_55px_rgba(91,33,182,0.11)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none dark:border-brand-900/50 dark:bg-gray-950 dark:hover:border-brand-700 dark:focus-visible:ring-offset-gray-900 sm:p-7"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-600 to-accent1-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <p className="type-label font-semibold uppercase tracking-[0.18em] text-accent1-600 dark:text-accent1-300">
                      {post.category}
                    </p>
                    <span
                      className="type-caption font-bold text-brand-700 dark:text-brand-300"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    id={`post-${post.slug}-title`}
                    className="type-card copy-heading mt-4 transition-colors duration-300 group-hover:text-brand-700 dark:group-hover:text-brand-300"
                  >
                    {post.headline}
                  </h3>
                  <p id={`post-${post.slug}-excerpt`} className="type-small copy-body mb-6 mt-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-brand-100/80 pt-5 dark:border-brand-900/40">
                    <p className="type-small text-gray-600 dark:text-gray-400">
                      <time dateTime={post.published}>{formatPostDate(post.published)}</time>
                      <span aria-hidden="true"> · </span>
                      {post.readingMinutes} min read
                    </p>
                    <span
                      className="inline-flex items-center gap-1.5 border-b-2 border-brand-500 py-1 text-sm font-semibold text-brand-700 transition-colors duration-200 group-hover:border-accent1-600 group-hover:text-accent1-700 dark:text-brand-300 dark:group-hover:border-accent1-400 dark:group-hover:text-accent1-300"
                      aria-hidden="true"
                    >
                      Read the guide
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
                    </span>
                  </div>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
