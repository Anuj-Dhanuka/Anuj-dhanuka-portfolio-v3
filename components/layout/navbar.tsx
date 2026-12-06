"use client"

import { useState, useEffect, useRef, type MouseEvent } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { FaWhatsapp } from "react-icons/fa"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"
import { smoothScroll } from "@/utils/smooth-scroll"
import { cn } from "@/lib/utils"
import { site } from "@/config/site"
import { blogQuickContact, hireWhatsappHref } from "@/components/layout/mobile-cta-visibility"
import { whatsappGeneralMessage, whatsappLink } from "@/lib/whatsapp"
import {
  DesktopProjectsMenu,
  MobileProjectsMenu,
  type ProjectNavItem,
} from "@/components/layout/projects-nav"

export function Navbar({
  projects,
  experience,
  hire,
}: {
  projects: ProjectNavItem[]
  experience: ProjectNavItem[]
  hire: ProjectNavItem[]
}) {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuPanelRef = useRef<HTMLDivElement>(null)
  const menuListRef = useRef<HTMLElement>(null)
  const [menuHasMoreBelow, setMenuHasMoreBelow] = useState(false)

  // Lock page scroll while the mobile menu is open. The lock goes on <html>: globals.css gives it
  // overflow-x: hidden, which makes it the page scroller, so overflow on <body> alone has no effect.
  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    root.style.overflow = "hidden"
    // Shared with the mobile bottom CTA bar, which hides while the menu is open.
    root.setAttribute("data-mobile-menu", "open")
    return () => {
      root.style.overflow = ""
      root.removeAttribute("data-mobile-menu")
    }
  }, [isOpen])

  // Show the fade above the call button only while more links sit below the fold, including after
  // the Experience/Projects lists expand. It clears at the end so the last link is never veiled.
  useEffect(() => {
    const list = menuListRef.current
    if (!isOpen || !list) return
    const update = () => setMenuHasMoreBelow(list.scrollHeight - list.scrollTop - list.clientHeight > 4)
    update()
    list.addEventListener("scroll", update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(list)
    if (list.firstElementChild) observer.observe(list.firstElementChild)
    return () => {
      list.removeEventListener("scroll", update)
      observer.disconnect()
    }
  }, [isOpen])

  useEffect(() => {
    let frame = 0

    const handleScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        setScrolled(window.scrollY > 10)
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
        setScrollProgress(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0)
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    // Initial call to set the active section on page load
    handleScroll()

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const panel = menuPanelRef.current
    const mediaQuery = window.matchMedia("(min-width: 1280px)")
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    // Re-queried on each Tab because the projects accordion adds and removes links.
    const getFocusables = () =>
      panel ? Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector)) : []
    const frame = requestAnimationFrame(() => getFocusables()[0]?.focus())

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      const focusables = getFocusables()
      if (event.key !== "Tab" || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const closeAtDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false)
    }

    document.addEventListener("keydown", handleKeyDown)
    mediaQuery.addEventListener("change", closeAtDesktop)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("keydown", handleKeyDown)
      mediaQuery.removeEventListener("change", closeAtDesktop)
    }
  }, [isOpen])

  // Updated nav links to match the new section order
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Experience", href: "/experience" },
    { name: "Projects", href: "/projects" },
    { name: "Certifications", href: "/certifications" },
    // Menu sheet only: the desktop row already needs about 1,060px of the 1,280px from xl.
    { name: "Blog", href: "/blog", mobileOnly: true },
    // The Hire Me overview, with the seven specialist pages in its dropdown.
    { name: "Hire Me", href: "/hire" },
    { name: "Contact", href: "/contact" },
  ]

  // Items that open a dropdown of their detail pages, keyed by the item's href.
  const navMenus: Record<string, { items: ProjectNavItem[]; allLabel: string }> = {
    "/experience": { items: experience, allLabel: "View all experience" },
    "/projects": { items: projects, allLabel: "View all projects" },
    "/hire": { items: hire, allLabel: "View all hiring options" },
  }

  const hasDarkHero =
    isHome ||
    pathname === "/about" ||
    pathname === "/experience" ||
    pathname === "/skills" ||
    pathname === "/projects" ||
    pathname === "/contact" ||
    pathname === "/certifications"
  const solidHeader = !hasDarkHero || scrolled
  const isActive = (href: string) => {
    const [route] = href.split("#")
    if (route === "/") return isHome
    // A dropdown item stays highlighted on its detail pages, including the hire pages outside /hire/.
    if (navMenus[route]?.items.some((item) => item.href === pathname)) return true
    return pathname === route || pathname.startsWith(`${route}/`)
  }

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    setIsOpen(false)
    if (isHome && href.includes("#")) {
      smoothScroll(event, href)
    }
  }

  return (
    <>
      {/* Accessibility announcer for screen readers */}
      <div id="scroll-announcer" className="sr-only" aria-live="polite"></div>

      <header
        className={cn(
          "fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300",
          solidHeader ? "py-2 md:py-3" : "py-3 md:py-5",
          "flex items-center justify-center",
          solidHeader && "bg-white/95 dark:bg-gray-950/95",
        )}
        style={{
          boxShadow: solidHeader ? "0px 4px 20px rgba(0,0,0,0.1)" : undefined,
          backdropFilter: solidHeader ? "blur(12px)" : undefined,
        }}
      >
        <div className="container px-4 md:px-6 flex items-center justify-between">
          <Link
            href="/"
            className="text-lg md:text-2xl font-bold gradient-text py-1 truncate max-w-[140px] sm:max-w-[180px] md:max-w-none"
            onClick={(e) => handleNavigation(e, "/#home")}
            aria-label="Anuj Dhanuka, go to home"
          >
            Anuj Dhanuka
          </Link>

          {/* Desktop Navigation */}
          {/* Desktop links from xl (1280px): with Hire Me the row needs about 1,060px, more than the 976px the
              container gives between 1024 and 1279px, so those widths use the menu sheet instead of
              wrapping or shortened labels. */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks
              .filter((link) => !link.mobileOnly)
              .map((link) =>
                navMenus[link.href] ? (
                  // Experience and Projects keep their page link and add a hover/disclosure dropdown of detail pages.
                  <div
                    key={link.name}
                    className={cn(
                      // The pill stays highlighted while the pointer is inside the dropdown, which is a descendant.
                      "flex items-center rounded-md pr-1 transition-colors",
                      isActive(link.href)
                        ? "text-white bg-purple-800 dark:bg-purple-600 shadow-md"
                        : solidHeader
                          ? "copy-heading hover:text-white hover:bg-purple-700 dark:hover:text-white dark:hover:bg-purple-700"
                          : "text-white hover:bg-purple-700/90 dark:hover:bg-purple-700",
                    )}
                  >
                    <DesktopProjectsMenu
                      items={navMenus[link.href].items}
                      label={link.name}
                      href={link.href}
                      allLabel={navMenus[link.href].allLabel}
                      pathname={pathname}
                      isActive={isActive(link.href)}
                      onNavigate={handleNavigation}
                      linkClassName="pl-2 xl:pl-3 py-2 rounded-md text-sm font-medium"
                    />
                  </div>
                ) : (
                  <div key={link.name} className="transition-transform hover:-translate-y-0.5">
                    <Link
                      href={link.href}
                      onClick={(e) => handleNavigation(e, link.href)}
                      className={cn(
                        "px-2 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors relative group",
                        isActive(link.href)
                          ? "text-white bg-purple-800 dark:bg-purple-600 shadow-md"
                          : solidHeader
                            ? "copy-heading hover:text-white hover:bg-purple-700 dark:hover:text-white dark:hover:bg-purple-700"
                            : "text-white hover:text-white hover:bg-purple-700/90 dark:text-white dark:hover:bg-purple-700",
                      )}
                      aria-current={isActive(link.href) ? "page" : undefined}
                    >
                      {link.name}

                      {/* Animated underline effect on hover */}
                      <span
                        className={`absolute bottom-0 left-0 h-0.5 bg-white rounded-full w-0 group-hover:w-full transition-all duration-300 ${
                          isActive(link.href) ? "opacity-0" : "opacity-100"
                        }`}
                      />
                    </Link>
                  </div>
                ),
              )}
            <div className="pl-1 transition-transform hover:scale-105">
              <Button
                asChild
                variant="outline"
                className={cn(
                  "border-2",
                  solidHeader
                    ? "border-purple-700 bg-white text-purple-900 hover:bg-purple-700 hover:text-white dark:border-purple-400 dark:bg-gray-800 dark:text-white dark:hover:bg-purple-600"
                    : "border-white bg-purple-800/90 text-white hover:bg-white hover:text-purple-800 dark:border-white dark:bg-purple-700 dark:text-white dark:hover:bg-white dark:hover:text-purple-800",
                  "px-4 py-1 h-9 rounded-lg group shadow-md transition-all duration-300",
                )}
              >
                <a
                  href={site.phoneHref}
                  aria-label={`Call ${site.phoneDisplay}`}
                  className="flex items-center font-semibold text-current"
                >
                  <Phone className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform" />
                  <span className="hidden sm:inline">{site.phoneDisplay}</span>
                  <span className="sm:hidden">Call</span>
                </a>
              </Button>
            </div>
          </nav>

          {/* Mobile Navigation Toggle */}
          <button
            ref={menuButtonRef}
            className={cn(
              "xl:hidden min-h-11 min-w-11 p-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500",
              solidHeader
                ? "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                : "text-white hover:bg-white/10 dark:text-white dark:hover:bg-gray-800/30",
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile navigation: a focused sheet above a blurred overlay that also covers the header. */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[55] touch-none bg-gray-950/50 backdrop-blur-[2px] xl:hidden"
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      )}

      {isOpen && (
        <div
          ref={menuPanelRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          className="animate-slide-in-right fixed bottom-0 right-0 top-0 z-[56] flex w-[88%] max-w-sm flex-col overscroll-contain rounded-l-3xl bg-white shadow-2xl motion-reduce:animate-none dark:bg-gray-950 xl:hidden"
        >
          <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-5">
            <Link
              href="/"
              className="flex min-w-0 items-center"
              onClick={(e) => handleNavigation(e, "/#home")}
              aria-label="Anuj Dhanuka, go to home"
            >
              <span className="block text-xl font-bold gradient-text">Anuj Dhanuka</span>
            </Link>
            <button
              className="-mr-2 flex h-11 w-11 flex-none items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 active:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white dark:active:bg-gray-800"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-5 h-px bg-gray-100 dark:bg-gray-800" />

          <nav
            ref={menuListRef}
            className="flex-1 overflow-y-auto overscroll-contain px-5 py-2"
            aria-label="Pages"
          >
            <ul className="divide-y divide-gray-100 dark:divide-gray-800">
              {navLinks.map((link) => {
                const active = isActive(link.href)
                const linkClassName = cn(
                  "flex min-h-12 flex-1 items-center text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500",
                  active
                    ? "text-brand-700 dark:text-brand-300"
                    : "text-gray-800 hover:text-brand-700 dark:text-gray-200 dark:hover:text-brand-300",
                )

                return (
                  <li key={link.name}>
                    {navMenus[link.href] ? (
                      <MobileProjectsMenu
                        items={navMenus[link.href].items}
                        label={link.name}
                        href={link.href}
                        allLabel={navMenus[link.href].allLabel}
                        pathname={pathname}
                        onNavigate={handleNavigation}
                        linkClassName={linkClassName}
                      />
                    ) : (
                      <Link
                        href={link.href}
                        onClick={(e) => handleNavigation(e, link.href)}
                        className={linkClassName}
                        aria-current={active ? "page" : undefined}
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="relative border-t border-gray-100 px-5 pb-6 pt-4 dark:border-gray-800">
            {/* Frosted fade over the last visible links: a soft blur under a white wash, both faded out upward. */}
            <div
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-full z-10 h-14 bg-gradient-to-t from-white via-white/70 to-white/0 backdrop-blur-[2px] transition-opacity duration-200 [mask-image:linear-gradient(to_top,black_35%,transparent)] motion-reduce:transition-none dark:from-gray-950 dark:via-gray-950/70 dark:to-gray-950/0",
                menuHasMoreBelow ? "opacity-100" : "opacity-0",
              )}
              aria-hidden="true"
            />
            {/* Call and WhatsApp side by side; they stack when the sheet is too narrow for both labels. */}
            <div className="grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-3">
              <a
                href={site.phoneHref}
                onClick={() => setIsOpen(false)}
                aria-label={`Call ${site.phoneDisplay}`}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-purple-700 text-base font-semibold text-purple-900 transition-colors hover:bg-purple-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-purple-400 dark:text-white dark:hover:bg-purple-600"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              {/* Prefilled message: page-specific on the hire pages, general elsewhere. */}
              <a
                href={
                  hireWhatsappHref(pathname) ??
                  blogQuickContact(pathname)?.whatsappHref ??
                  whatsappLink(whatsappGeneralMessage)
                }
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                data-cta="whatsapp_anuj"
                data-cta-section="mobile_menu"
                data-cta-destination={site.whatsappHref}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-purple-700 text-base font-semibold text-purple-900 transition-colors hover:bg-purple-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-purple-400 dark:text-white dark:hover:bg-purple-600"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                WhatsApp<span className="sr-only"> Anuj Dhanuka (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-600 z-[60] origin-left"
        style={{
          transform: `scaleX(${scrollProgress})`,
        }}
      />
    </>
  )
}
