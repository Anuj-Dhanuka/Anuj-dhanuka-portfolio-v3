import Link from "next/link"
import type { ReactNode } from "react"

import { HeroBackground } from "@/components/shared/hero-background"
import { HeroBreadcrumb } from "@/components/shared/hero-breadcrumb"
import { site } from "@/config/site"
import { blogIndex, formatPostDate, type BlogPost } from "@/features/blog/data/posts"

// Concise editorial hero on the shared dark hero background: breadcrumb, category pill, H1, excerpt and
// byline (no buttons; the reading starts right below). Inner-page hero spacing per CLAUDE.md. Marked
// data-page-hero so the mobile bottom bar appears only once the reader has scrolled past it.
export function ArticleHero({ post, aside }: { post: BlogPost; aside?: ReactNode }) {
  return (
    <header
      data-page-hero
      className="relative isolate overflow-hidden pb-14 pt-22 text-white md:pb-16 md:pt-28 lg:pt-32"
    >
      <HeroBackground />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <HeroBreadcrumb current={post.breadcrumb} parents={[{ label: "Blog", href: blogIndex.path }]} />

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="type-badge inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-950/60 px-3 py-1 font-medium text-brand-200">
              <span className="h-2 w-2 rounded-full bg-brand-300" aria-hidden="true" />
              {post.category}
            </p>
            <h1 className="type-hero mt-5 max-w-3xl text-white">
              <HeadlineWithAccent headline={post.headline} accent={post.headlineAccent} />
            </h1>
            <p className="type-lead mt-6 max-w-2xl copy-inverse-body">{post.excerpt}</p>

            <p className="type-small mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-brand-100">
              <span>
                By{" "}
                <Link
                  href="/about"
                  rel="author"
                  className="font-semibold text-white underline decoration-brand-300/50 underline-offset-4 hover:decoration-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
                >
                  {site.author}
                </Link>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Published <time dateTime={post.published}>{formatPostDate(post.published)}</time>
              </span>
              {post.lastModified !== post.published && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated <time dateTime={post.lastModified}>{formatPostDate(post.lastModified)}</time>
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
            </p>
          </div>

          {aside && <div className="hidden lg:block">{aside}</div>}
        </div>
      </div>
    </header>
  )
}

// The headline with its accent phrase in the hero gradient (the homepage and hire-page H1 treatment). The
// text is unchanged, so the H1 still reads exactly as the BlogPosting headline.
function HeadlineWithAccent({ headline, accent }: { headline: string; accent: string }) {
  const start = headline.indexOf(accent)
  if (start === -1) return headline
  return (
    <>
      {headline.slice(0, start)}
      <span className="hero-gradient-text">{accent}</span>
      {headline.slice(start + accent.length)}
    </>
  )
}
