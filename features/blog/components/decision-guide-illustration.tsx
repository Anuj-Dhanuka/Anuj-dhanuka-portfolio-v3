// Original, token-drawn illustration for the Shopify product-page guide: an abstract product-page wireframe
// (no Shopify interface, no store, no client imagery) with the three routes the article compares. Pure markup
// and CSS, no image request; shown from lg up beside the hero copy. The social image repeats the same idea.
const routes = [
  { label: "Theme editor", detail: "Blocks and sections", tone: "bg-brand-300" },
  { label: "Theme code", detail: "Liquid, CSS, JavaScript", tone: "bg-accent1-300" },
  { label: "App", detail: "Bundles and inventory", tone: "bg-accent2-300" },
] as const

export function DecisionGuideIllustration({ alt }: { alt: string }) {
  return (
    <figure role="img" aria-label={alt} className="relative mx-auto w-full max-w-[22rem]">
      <div
        className="absolute inset-[-24px] rounded-[2rem] bg-gradient-to-br from-purple-600/30 to-pink-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-2xl shadow-purple-950/40 backdrop-blur-sm">
        {/* Product-page wireframe */}
        <div className="flex gap-4" aria-hidden="true">
          <div className="h-28 w-24 flex-none rounded-lg bg-gradient-to-br from-brand-400/40 to-accent1-400/30" />
          <div className="flex-1 space-y-2.5 pt-1">
            <div className="h-3 w-4/5 rounded-full bg-white/70" />
            <div className="h-2.5 w-1/3 rounded-full bg-white/40" />
            <div className="flex gap-1.5 pt-1">
              <span className="h-5 w-8 rounded-md border border-accent1-300/80" />
              <span className="h-5 w-8 rounded-md border border-white/30" />
              <span className="h-5 w-8 rounded-md border border-white/30" />
            </div>
            <div className="h-6 w-full rounded-md bg-gradient-to-r from-brand-500 to-accent1-500" />
          </div>
        </div>
        <div className="mt-4 space-y-1.5" aria-hidden="true">
          <div className="h-2 w-full rounded-full bg-white/20" />
          <div className="h-2 w-5/6 rounded-full bg-white/20" />
        </div>

        {/* The three routes */}
        <ul className="mt-5 space-y-2 border-t border-white/10 pt-4" aria-hidden="true">
          {routes.map((route) => (
            <li key={route.label} className="flex items-center gap-3">
              <span className={`h-2.5 w-2.5 flex-none rounded-full ${route.tone}`} />
              <span className="text-sm font-semibold text-white">{route.label}</span>
              <span className="ml-auto text-xs text-brand-100/80">{route.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}
