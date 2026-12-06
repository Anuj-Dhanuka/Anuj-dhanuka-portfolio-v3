import type { ReactNode } from "react"

import { TableOfContents, type TocItem } from "@/features/blog/components/article-elements"

// Reading layout: one centred column of about 70 characters. From xl the table of contents sits in the left
// column of a symmetric three-column grid, so the article stays centred (owner request, 6 December 2026);
// there it sticks below the fixed header while the article scrolls and stops at the article's end (owner
// request, 6 December 2026; data-sticky-toc switches body to overflow-x: clip from xl, see app/globals.css,
// because the global overflow-x: hidden otherwise stops sticky). Between lg and xl it is an open panel above
// the article, below lg a collapsed disclosure.
export function ArticleLayout({ toc, children }: { toc: readonly TocItem[]; children: ReactNode }) {
  return (
    <div className="bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_44rem_minmax(0,1fr)] xl:gap-x-12">
          <aside className="hidden xl:block" data-sticky-toc>
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
              <TableOfContents items={toc} variant="sidebar" />
            </div>
          </aside>
          <div className="mx-auto min-w-0 max-w-[44rem] xl:mx-0 xl:max-w-none">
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
