// Original, token-drawn illustration for the blog listing hero: a fanned stack of three guide cards, one per
// topic the blog covers (React interview code, a Shopify cost sheet, a product page), on the same glass
// surface as the article illustrations. Pure markup and CSS, no image request, no logos or figures; shown from
// lg up beside the hero copy.
export function BlogIndexIllustration({ alt }: { alt: string }) {
  return (
    <figure role="img" aria-label={alt} className="relative mx-auto h-[19rem] w-full max-w-[24rem]">
      <div
        className="absolute inset-[-24px] rounded-[2rem] bg-gradient-to-br from-purple-600/30 to-pink-600/25 blur-3xl"
        aria-hidden="true"
      />

      {/* Back card: product page */}
      <div
        className="absolute right-0 top-2 w-[15rem] rotate-6 rounded-2xl border border-white/15 bg-white/[0.05] p-4 shadow-2xl shadow-purple-950/40 backdrop-blur-sm"
        aria-hidden="true"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent2-300">Product page</p>
        <div className="mt-3 flex gap-3">
          <div className="h-16 w-14 flex-none rounded-md bg-gradient-to-br from-brand-400/40 to-accent1-400/30" />
          <div className="flex-1 space-y-2 pt-1">
            <div className="h-2 w-4/5 rounded-full bg-white/60" />
            <div className="h-2 w-1/2 rounded-full bg-white/35" />
            <div className="h-4 w-full rounded-md bg-gradient-to-r from-brand-500/80 to-accent1-500/80" />
          </div>
        </div>
      </div>

      {/* Middle card: cost sheet */}
      <div
        className="absolute left-0 top-12 w-[15rem] -rotate-6 rounded-2xl border border-white/15 bg-white/[0.06] p-4 shadow-2xl shadow-purple-950/40 backdrop-blur-sm"
        aria-hidden="true"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent1-300">Cost sheet</p>
        <div className="mt-3 space-y-2">
          {["w-3/4", "w-1/2", "w-2/3"].map((width) => (
            <div key={width} className="flex items-center justify-between gap-3">
              <div className={`h-2 rounded-full bg-white/45 ${width}`} />
              <div className="h-2 w-8 rounded-full bg-accent1-300/70" />
            </div>
          ))}
          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-2">
            <div className="h-2 w-1/3 rounded-full bg-white/70" />
            <div className="h-2 w-10 rounded-full bg-gradient-to-r from-brand-300 to-accent1-300" />
          </div>
        </div>
      </div>

      {/* Front card: React code */}
      <div
        className="absolute bottom-0 left-1/2 w-[17rem] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/20 bg-gray-950/70 shadow-2xl shadow-purple-950/50 backdrop-blur-md"
        aria-hidden="true"
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 font-mono text-[11px] text-brand-100/80">Guide.jsx</span>
        </div>
        <div className="space-y-2 px-4 py-4">
          <div className="flex gap-1.5">
            <span className="h-2 w-10 rounded-full bg-accent1-300/90" />
            <span className="h-2 w-20 rounded-full bg-brand-200/90" />
          </div>
          <div className="flex gap-1.5 pl-4">
            <span className="h-2 w-12 rounded-full bg-accent1-300/90" />
            <span className="h-2 w-16 rounded-full bg-white/55" />
            <span className="h-2 w-8 rounded-full bg-accent2-300/90" />
          </div>
          <div className="flex gap-1.5 pl-8">
            <span className="h-2 w-20 rounded-full bg-brand-300/90" />
            <span className="h-2 w-10 rounded-full bg-white/45" />
          </div>
          <div className="flex gap-1.5 pl-4">
            <span className="h-2 w-6 rounded-full bg-white/45" />
          </div>
        </div>
        <div className="flex gap-1.5 border-t border-white/10 px-4 py-3">
          <span className="rounded-md bg-gradient-to-r from-brand-500 to-accent1-500 px-2.5 py-1 text-[11px] font-semibold text-white">
            React
          </span>
          <span className="rounded-md border border-white/15 px-2.5 py-1 text-[11px] text-brand-100/80">
            Frontend
          </span>
          <span className="rounded-md border border-white/15 px-2.5 py-1 text-[11px] text-brand-100/80">
            Shopify
          </span>
        </div>
      </div>
    </figure>
  )
}
