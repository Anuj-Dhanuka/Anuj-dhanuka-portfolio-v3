import { Compass } from "lucide-react"

import { CenteredSectionHeader } from "@/components/shared/centered-section-header"
import {
  AccentBar,
  homeCardLift,
  homeIconTile,
} from "@/features/experience/components/experience-card-styles"
import { capabilityIcons } from "@/features/hire-pages/components/hire-page-sections"
import type { redesignSignals } from "@/features/website-redesign/data/website-redesign"
import { cn } from "@/lib/utils"

// "When a redesign is worth discussing": the shared centred header, then the five signals as homepage lift
// cards (three, then two wider, from lg; the fifth spans the row on tablets), then the closing line. Server
// rendered with no scroll-reveal, like the other hire-page sections. The tinted band matches the ways-to-work
// section so it reads apart from the white Services section that follows.
const spans = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "sm:col-span-2 lg:col-span-3",
] as const

export function RedesignSignals({ signals }: { signals: typeof redesignSignals }) {
  return (
    <section
      id={signals.id}
      aria-labelledby={`${signals.id}-heading`}
      className="relative isolate scroll-mt-24 overflow-hidden border-y border-purple-100/70 bg-brand-50/50 py-16 dark:border-purple-800/30 dark:bg-gray-950 md:py-24"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <CenteredSectionHeader
          reveal={false}
          id={`${signals.id}-heading`}
          label={signals.label}
          title={signals.title}
          intro={signals.intro}
          icon={Compass}
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-6 lg:gap-5">
          {signals.items.map(({ title, body, icon }, index) => {
            const Icon = capabilityIcons[icon]
            return (
              <li
                key={title}
                className={cn("relative overflow-hidden p-5 sm:p-6", homeCardLift, spans[index])}
              >
                <AccentBar />
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className={homeIconTile}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className="text-xs font-bold tabular-nums text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                </div>
                <h3 className="type-card copy-heading">{title}</h3>
                <p className="type-small mt-3 copy-body">{body}</p>
              </li>
            )
          })}
        </ul>
        <p className="type-body mx-auto mt-10 max-w-2xl text-center copy-body md:mt-12">{signals.closing}</p>
      </div>
    </section>
  )
}
