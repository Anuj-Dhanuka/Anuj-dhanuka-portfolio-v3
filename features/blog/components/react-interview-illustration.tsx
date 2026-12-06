// Original, token-drawn illustration for the React interview guide: an abstract code editor (no product
// interface, no logos) with the guide's two coding challenges as file tabs, a small tab widget like the second
// challenge, and the topics an interview checks. Pure markup and CSS, no image request; shown from lg up beside
// the hero copy. The social image repeats the same idea.
const codeLines = [
  {
    indent: 0,
    bars: [
      ["w-10", "bg-accent1-300/90"],
      ["w-16", "bg-white/60"],
      ["w-12", "bg-brand-300/90"],
    ],
  },
  { indent: 0, bars: [] },
  {
    indent: 0,
    bars: [
      ["w-14", "bg-accent1-300/90"],
      ["w-20", "bg-brand-200/90"],
    ],
  },
  {
    indent: 1,
    bars: [
      ["w-10", "bg-accent1-300/90"],
      ["w-24", "bg-white/60"],
      ["w-10", "bg-accent2-300/90"],
    ],
  },
  {
    indent: 1,
    bars: [
      ["w-12", "bg-accent1-300/90"],
      ["w-14", "bg-white/60"],
    ],
  },
  {
    indent: 2,
    bars: [
      ["w-20", "bg-brand-300/90"],
      ["w-16", "bg-white/45"],
    ],
  },
  { indent: 1, bars: [["w-6", "bg-white/45"]] },
] as const

const indentClass = ["", "pl-4", "pl-8"] as const

const topics = [
  { label: "State and keys", tone: "bg-brand-300" },
  { label: "Effects and data", tone: "bg-accent1-300" },
  { label: "Accessible UI", tone: "bg-accent2-300" },
] as const

export function ReactInterviewIllustration({ alt }: { alt: string }) {
  return (
    <figure role="img" aria-label={alt} className="relative mx-auto w-full max-w-[22rem]">
      <div
        className="absolute inset-[-24px] rounded-[2rem] bg-gradient-to-br from-purple-600/30 to-pink-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] shadow-2xl shadow-purple-950/40 backdrop-blur-sm"
        aria-hidden="true"
      >
        {/* Editor title bar with the two challenge files */}
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white">
            TaskSearch.jsx
          </span>
          <span className="px-2 py-0.5 font-mono text-[11px] text-brand-100/70">ProjectTabs.jsx</span>
        </div>

        {/* Abstract code */}
        <div className="space-y-2 px-4 py-4">
          {codeLines.map((line, index) => (
            <div key={index} className="flex h-2 items-center gap-3">
              <span className="w-3 flex-none text-right font-mono text-[9px] leading-none text-white/30">
                {index + 1}
              </span>
              <span className={`flex items-center gap-1.5 ${indentClass[line.indent]}`}>
                {line.bars.map(([width, tone], barIndex) => (
                  <span key={barIndex} className={`h-2 rounded-full ${width} ${tone}`} />
                ))}
              </span>
            </div>
          ))}
        </div>

        {/* A tab widget, like the second challenge */}
        <div className="mx-4 rounded-lg border border-white/10 bg-gray-950/40 p-3">
          <div className="flex gap-1.5">
            <span className="rounded-md bg-gradient-to-r from-brand-500 to-accent1-500 px-2.5 py-1 text-[11px] font-semibold text-white">
              Overview
            </span>
            <span className="rounded-md border border-white/15 px-2.5 py-1 text-[11px] text-brand-100/80">
              Work
            </span>
            <span className="rounded-md border border-white/15 px-2.5 py-1 text-[11px] text-brand-100/80">
              Results
            </span>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-white/20" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/20" />
          </div>
        </div>

        {/* What an interview checks */}
        <ul className="mt-4 space-y-2 border-t border-white/10 px-4 py-4">
          {topics.map((topic) => (
            <li key={topic.label} className="flex items-center gap-3">
              <span className={`h-2.5 w-2.5 flex-none rounded-full ${topic.tone}`} />
              <span className="text-sm font-semibold text-white">{topic.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}
