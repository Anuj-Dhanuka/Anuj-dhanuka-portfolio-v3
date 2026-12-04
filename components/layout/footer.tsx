import Link from "next/link"
import { BsInstagram } from "react-icons/bs"
import { FiGithub } from "react-icons/fi"
import { LuLinkedin } from "react-icons/lu"
import { footerHireLinks } from "@/config/hire-pages"
import { site } from "@/config/site"

export function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 pointer-events-auto">
          <div className="sm:col-span-3 lg:col-span-2">
            <Link
              href="/"
              className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-600 hover:to-purple-600 transition-all duration-300 pointer-events-auto"
              aria-label="Portfolio, go to home"
            >
              Portfolio
            </Link>
            <p className="type-body mt-4 copy-body max-w-md">
              Software Engineer and Frontend Developer working with React.js and React Native to build
              polished, responsive and product-focused web and mobile experiences.
            </p>
            <div className="flex space-x-4 mt-6">
              <Link
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors hover:scale-110 transform"
                aria-label="GitHub profile"
              >
                <FiGithub className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link
                href={site.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors hover:scale-110 transform"
                aria-label="LinkedIn profile"
              >
                <LuLinkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors hover:scale-110 transform"
                aria-label="Instagram profile"
              >
                <BsInstagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>

          <div>
            <h2 className="type-nav-heading mb-4">Quick Links</h2>
            <ul className="space-y-2">
              {[
                { name: "Home", href: "/#home" },
                { name: "About", href: "/about" },
                { name: "Skills", href: "/skills" },
                { name: "Experience", href: "/experience" },
                { name: "Projects", href: "/projects" },
                { name: "Certifications", href: "/certifications" },
                { name: "Blog", href: "/blog" },
                { name: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors hover:translate-x-1 transform inline-block"
                    aria-label={`Go to ${link.name}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="type-nav-heading mb-4">Expertise</h2>
            <ul className="space-y-2">
              {[
                { name: "Frontend Development", href: "/skills#frontend-engineering" },
                { name: "React Native", href: "/skills#mobile-development" },
                { name: "Responsive UI", href: "/skills#design-to-code" },
                { name: "AI-Assisted Development", href: "/skills#ai-assisted-workflow" },
              ].map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors hover:translate-x-1 transform inline-block"
                    aria-label={`Learn about ${service.name}`}
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* The Hire Me overview (/hire) as the column heading's link, then the five role pages and a link to
              the overview (config/hire-pages.ts). The heading stays an h2; only its text is the link. */}
          {footerHireLinks.length > 0 && (
            <div>
              <h2 className="type-nav-heading mb-4">
                <Link
                  href="/hire"
                  className="rounded-sm underline decoration-transparent underline-offset-4 transition-colors hover:text-purple-600 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:hover:text-purple-400 dark:focus-visible:ring-offset-gray-950"
                >
                  Hire Me
                </Link>
              </h2>
              <ul className="space-y-2">
                {footerHireLinks.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors hover:translate-x-1 transform inline-block"
                    >
                      {/* The visible text is the accessible name (no aria-label), per WCAG label-in-name. */}
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 flex justify-center text-center">
          <p className="type-caption text-gray-600 dark:text-gray-400">
            © 2026 Anuj Dhanuka. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
