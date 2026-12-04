import type { ReactNode } from "react"

import { TableOfContents, type TocItem } from "@/features/blog/components/article-elements"

// Reading layout: one centred column of about 70 characters, with the table of contents above the article
// (an open two-column panel from lg, a collapsed disclosure below). Not a sticky sidebar: the global
// overflow-x rule on html/body (app/globals.css) makes body a scroll container, so position: sticky never
// engages on this site.
export function ArticleLayout({ toc, children }: { toc: readonly TocItem[]; children: ReactNode }) {
  return (
    <div className="bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto min-w-0 max-w-[44rem]">
          <div className="hidden lg:block">
            <TableOfContents items={toc} variant="panel" />
          </div>
          <div className="lg:hidden">
            <TableOfContents items={toc} variant="disclosure" />
          </div>
          <article>{children}</article>
        </div>
      </div>
    </div>
  )
}
