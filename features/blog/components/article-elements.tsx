import Link from "next/link"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

// Server-rendered building blocks for long-form articles: shared type roles and brand tokens, a comfortable
// reading measure and no client JavaScript. Section ids double as the table-of-contents anchors (the global
// [id] scroll margin keeps them clear of the fixed header) and as the CTA tracker's section names.

const linkClass =
  "font-medium text-brand-700 underline decoration-brand-300 underline-offset-4 transition-colors hover:text-accent1-700 hover:decoration-accent1-600 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:text-brand-300 dark:decoration-brand-500/60 dark:hover:text-accent1-300 dark:hover:decoration-accent1-400 dark:focus-visible:ring-offset-gray-950"

export function ArticleSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-14 first:mt-0 md:mt-16">
      <h2 id={`${id}-title`} className="type-section copy-heading">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="type-card copy-heading mt-8">{children}</h3>
}

export function P({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("type-body copy-body mt-4", className)}>{children}</p>
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-gray-900 dark:text-white">{children}</strong>
}

export function UL({ children }: { children: ReactNode }) {
  return (
    <ul className="type-body copy-body mt-4 list-disc space-y-2 pl-6 marker:text-brand-500">{children}</ul>
  )
}

export function OL({ children }: { children: ReactNode }) {
  return (
    <ol className="type-body copy-body mt-4 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-brand-600 dark:marker:text-brand-300">
      {children}
    </ol>
  )
}

// A cited source: opens in a new tab and says so to screen readers.
export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
      <ArrowUpRight className="ml-0.5 inline h-3.5 w-3.5 align-[-1px]" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

// An internal link. Pass `cta` to report the click through the site's delegated cta_clicked tracker
// (section = the enclosing article section's id).
export function InternalLink({ href, cta, children }: { href: string; cta?: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkClass} data-cta={cta}>
      {children}
    </Link>
  )
}

// A restrained aside: tinted surface, brand rule on the left, an optional small label.
export function Callout({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="mt-6 rounded-lg border border-brand-100 border-l-4 border-l-brand-500 bg-brand-50/60 px-5 py-4 dark:border-brand-900/50 dark:border-l-brand-400 dark:bg-brand-950/25">
      {label && <p className="type-label text-brand-700 dark:text-brand-300">{label}</p>}
      <div className={cn("type-body copy-body [&>p:first-child]:mt-0", label && "mt-1")}>{children}</div>
    </div>
  )
}

export type DecisionRow = { goal: string; start: string; confirm: string }

// A real <table> from md up. Below md each row becomes a stacked card so nothing is clipped and the page
// never scrolls sideways (320px included). Explicit table roles keep the semantics when the display changes,
// and the per-cell labels are hidden from assistive technology, which announces the column headers instead.
export function DecisionTable({
  caption,
  columns,
  rows,
}: {
  caption: string
  columns: readonly [string, string, string]
  rows: readonly DecisionRow[]
}) {
  const cell = "block px-4 pb-3 md:table-cell md:px-4 md:py-3 md:align-top"
  const mobileLabel =
    "type-caption block font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300 md:hidden"
  return (
    <div className="mt-6">
      <table role="table" className="block w-full border-collapse text-left md:table">
        <caption className="type-small copy-body mb-3 block text-left md:table-caption">{caption}</caption>
        <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
          <tr role="row" className="md:border-b-2 md:border-brand-200 dark:md:border-brand-800">
            {columns.map((column) => (
              <th
                key={column}
                role="columnheader"
                scope="col"
                className="type-small px-4 py-3 font-semibold text-gray-900 dark:text-white"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block space-y-3 md:table-row-group md:space-y-0">
          {rows.map((row) => (
            <tr
              key={row.goal}
              role="row"
              className="block rounded-lg border border-brand-100 bg-white dark:border-brand-900/50 dark:bg-gray-900/60 md:table-row md:rounded-none md:border-0 md:border-b md:border-gray-200 md:bg-transparent dark:md:border-gray-800 md:dark:bg-transparent"
            >
              <th
                role="rowheader"
                scope="row"
                className={cn(cell, "type-small pt-4 font-semibold text-gray-900 dark:text-white md:w-[36%]")}
              >
                {row.goal}
              </th>
              <td role="cell" className={cn(cell, "type-small copy-body md:w-[28%]")}>
                <span className={mobileLabel} aria-hidden="true">
                  {columns[1]}
                </span>
                {row.start}
              </td>
              <td role="cell" className={cn(cell, "type-small copy-body pb-4")}>
                <span className={mobileLabel} aria-hidden="true">
                  {columns[2]}
                </span>
                {row.confirm}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export type TocItem = { id: string; label: string }

function TocLinks({ items, columns = false }: { items: readonly TocItem[]; columns?: boolean }) {
  return (
    <ol className={columns ? "mt-3 columns-2 gap-x-6 [&>li]:break-inside-avoid" : "mt-3"}>
      {items.map((item) => (
        <li key={item.id}>
          {/* Plain anchor: next/link does not re-scroll when the URL already ends in this hash. */}
          <a
            href={`#${item.id}`}
            className="flex min-h-11 items-center py-1.5 text-sm text-gray-700 underline decoration-transparent underline-offset-4 transition-colors hover:text-brand-700 hover:decoration-current focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-gray-300 dark:hover:text-brand-300 lg:min-h-9"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  )
}

const tocBox =
  "mb-12 rounded-lg border border-brand-100 bg-brand-50/50 dark:border-brand-900/50 dark:bg-brand-950/20"

// Above the article: an open two-column panel from lg, a collapsed native disclosure below lg (keyboard
// operable without JavaScript, 44px rows).
export function TableOfContents({
  items,
  variant,
}: {
  items: readonly TocItem[]
  variant: "panel" | "disclosure"
}) {
  if (variant === "panel") {
    return (
      <nav aria-label="Table of contents" className={cn(tocBox, "px-6 py-5")}>
        <p className="type-label text-brand-700 dark:text-brand-300">On this page</p>
        <TocLinks items={items} columns />
      </nav>
    )
  }
  return (
    <details className={cn(tocBox, "group")}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-2 text-sm font-semibold text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-white [&::-webkit-details-marker]:hidden">
        On this page
        <ChevronDown
          className="h-4 w-4 flex-none text-brand-600 transition-transform group-open:rotate-180 motion-reduce:transition-none dark:text-brand-300"
          aria-hidden="true"
        />
      </summary>
      <nav aria-label="Table of contents" className="px-4 pb-3">
        <TocLinks items={items} />
      </nav>
    </details>
  )
}
