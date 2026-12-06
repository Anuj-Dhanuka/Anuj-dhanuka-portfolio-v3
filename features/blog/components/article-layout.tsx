import type { ReactNode } from "react"

import { TableOfContents, type TocItem } from "@/features/blog/components/article-elements"

// Reading layout: one centred column of about 70 characters. From xl the table of contents sits in the left
// column of a symmetric three-column grid, so the article stays centred (owner request, 6 December 2026);
// there it sticks below the fixed header while the article scrolls and stops at the article's end (owner
// request, 6 December 2026; data-sticky-toc switches body to overflow-x: clip from xl, see app/globals.css,
// because the global overflow-x: hidden otherwise stops sticky). Between lg and xl it is an open panel above
// the article, below lg a collapsed disclosure.
// The homepage fade-up, in CSS (tailwindcss-animate) so the article never waits on JavaScript; none under
// reduced motion.
const entrance =
  "animate-in fade-in-0 slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none"

export function ArticleLayout({ toc, children }: { toc: readonly TocItem[]; children: ReactNode }) {
  return (
    // The homepage section surface: soft violet and pink glows over a white-to-lavender wash (gray-900 to
    // slate in dark), painted as backgrounds rather than absolutely positioned layers, because an
    // overflow-hidden wrapper would stop the sticky contents. No grid behind long-form text.
    <div className="bg-white bg-[radial-gradient(48rem_28rem_at_8%_0%,rgba(124,58,237,0.075),transparent_70%),radial-gradient(40rem_26rem_at_96%_22rem,rgba(219,39,119,0.06),transparent_70%),linear-gradient(180deg,#ffffff_0%,#faf7ff_45%,#ffffff_100%)] dark:bg-gray-900 dark:bg-[radial-gradient(48rem_28rem_at_8%_0%,rgba(139,92,246,0.15),transparent_70%),radial-gradient(40rem_26rem_at_96%_22rem,rgba(236,72,153,0.11),transparent_70%),linear-gradient(180deg,#111827_0%,#0f172a_50%,#111827_100%)]">
      <div className="container mx-auto px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_44rem_minmax(0,1fr)] xl:gap-x-12">
          <aside className="hidden xl:block" data-sticky-toc>
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
              <div className={entrance}>
                <TableOfContents items={toc} variant="sidebar" />
              </div>
            </div>
          </aside>
          <div className={`mx-auto min-w-0 max-w-[44rem] xl:mx-0 xl:max-w-none ${entrance}`}>
            <div className="hidden lg:block xl:hidden">
              <TableOfContents items={toc} variant="panel" />
            </div>
            <div className="lg:hidden">
              <TableOfContents items={toc} variant="disclosure" />
            </div>
            <article>{children}</article>
          </div>
        </div>
      </div>
    </div>
  )
}
