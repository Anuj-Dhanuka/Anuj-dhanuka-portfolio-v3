"use client"

import { useEffect } from "react"

// Highlights the section being read in the desktop sidebar table of contents (owner request, 6 December 2026).
// Renders nothing: the links stay server-rendered in the sidebar nav, and this only sets aria-current and
// data-active on the matching link. Runs only while the sidebar is shown (xl), with a passive,
// requestAnimationFrame-throttled scroll listener.
//
// The current section is the last one whose top has passed the reading line (a third of the way down the
// viewport). At the bottom of the page the last section that is visible wins, so a short final section can
// still be reached.
const readingLine = () => Math.min(window.innerHeight / 3, 280)

export function TocScrollSpy({ navId, ids }: { navId: string; ids: readonly string[] }) {
  // A string key so a new array with the same ids never restarts the listener.
  const idKey = ids.join(" ")
  useEffect(() => {
    const sectionIds = idKey.split(" ")
    const media = window.matchMedia("(min-width: 1280px)")
    let frame = 0
    let current: string | null = null

    const links = () => document.querySelectorAll<HTMLAnchorElement>(`#${navId} a[href^="#"]`)

    const apply = (id: string | null) => {
      if (id === current) return
      current = id
      for (const link of links()) {
        const active = link.getAttribute("href") === `#${id}`
        if (active) {
          link.setAttribute("aria-current", "true")
          link.dataset.active = ""
        } else {
          link.removeAttribute("aria-current")
          delete link.dataset.active
        }
      }
    }

    const update = () => {
      frame = 0
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null)
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const line = atBottom ? window.innerHeight : readingLine()
      let active: string | null = null
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) active = section.id
        else break
      }
      apply(active)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    const start = () => {
      window.addEventListener("scroll", onScroll, { passive: true })
      window.addEventListener("resize", onScroll, { passive: true })
      update()
    }
    const stop = () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
    }
    const onMediaChange = () => (media.matches ? start() : stop())

    if (media.matches) start()
    media.addEventListener("change", onMediaChange)
    return () => {
      stop()
      media.removeEventListener("change", onMediaChange)
    }
  }, [navId, idKey])

  return null
}
