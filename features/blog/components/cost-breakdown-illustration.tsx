// Original, token-drawn illustration for the Shopify website cost guide: an abstract budget sheet with the six
// website cost lines the article separates, and a subtotal. Deliberately no amounts (prices change; the article
// holds the checked figures), no Shopify interface, store or client imagery. Pure markup and CSS, shown from lg
// up beside the hero copy, in the same frame as the product-page guide's illustration. The website development
// cost guide reuses the frame with its own quote lines (`title`, `lines`, `totalLabel`).
type CostLine = { label: string; width: string; tone: string }

const shopifyLines: readonly CostLine[] = [
  { label: "Shopify plan", width: "w-1/3", tone: "bg-brand-300" },
  { label: "Domain", width: "w-1/6", tone: "bg-brand-300" },
  { label: "Theme", width: "w-1/4", tone: "bg-accent1-300" },
  { label: "Apps", width: "w-1/4", tone: "bg-accent1-300" },
  { label: "Payment fees", width: "w-1/5", tone: "bg-accent2-300" },
  { label: "Development", width: "w-3/4", tone: "bg-accent2-300" },
]

export function CostBreakdownIllustration({
  alt,
  title = "Website budget",
  lines = shopifyLines,
  totalLabel = "Subtotal",
}: {
  alt: string
  title?: string
  lines?: readonly CostLine[]
  totalLabel?: string
}) {
  return (
    <figure role="img" aria-label={alt} className="relative mx-auto w-full max-w-[22rem]">
      <div
        className="absolute inset-[-24px] rounded-[2rem] bg-gradient-to-br from-purple-600/30 to-pink-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-2xl shadow-purple-950/40 backdrop-blur-sm"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-100/80">{title}</span>
          <span className="h-2 w-12 rounded-full bg-white/25" />
        </div>
        <ul className="mt-4 space-y-3">
          {lines.map((line) => (
            <li key={line.label} className="grid grid-cols-[6.5rem_1fr] items-center gap-3">
              <span className="text-sm font-semibold text-white">{line.label}</span>
              <span className="h-2.5 rounded-full bg-white/10">
                <span className={`block h-2.5 rounded-full ${line.width} ${line.tone}`} />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 grid grid-cols-[6.5rem_1fr] items-center gap-3 border-t border-white/10 pt-4">
          <span className="text-sm font-semibold text-white">{totalLabel}</span>
          <span className="h-3 w-full rounded-full bg-gradient-to-r from-brand-500 to-accent1-500" />
        </div>
      </div>
    </figure>
  )
}
