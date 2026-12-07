# Portfolio engineering guidelines

These instructions apply to the entire repository. Read this file before changing the portfolio.

## Product and brand

- This is Anuj Dhanuka’s portfolio, positioned as **Software Engineer | Frontend Developer** with React.js and React Native experience.
- Keep public claims, dates, employment details, links and project descriptions factual and consistent across visible copy, metadata, Open Graph images and structured data.
- Preserve the established purple-to-pink visual identity. Shared colors, typography and spacing belong in `styles/tokens.css` and `styles/typography.css`.
- Reuse the global navbar and footer from `app/layout.tsx`. Reuse shared buttons, CTA sections, project cards and headings before creating another variant.
- Match the existing homepage and projects-page spacing, responsive behaviour and content hierarchy. Check small mobile, tablet, desktop and large desktop layouts.

## Architecture

- Use the Next.js App Router and Server Components by default.
- Add `"use client"` only to the smallest component that needs state, effects, event handlers or browser APIs.
- Keep route files focused on route composition and metadata.
- Put reusable layout in `components/layout`, generic controls in `components/ui`, cross-feature sections in `components/shared`, and domain code in `features/<feature>`.
- Keep feature data, schemas, services and presentation separate when complexity warrants it.
- Do not add duplicate helpers, validation, API calls, analytics calls, design tokens or hardcoded contact/site values.
- Avoid components approaching 500 lines. Split them by responsibility before they become difficult to review.
- Do not keep unused components, packages, assets, commented implementations or alternative lockfiles.

See `docs/design-system.md` and `docs/production-readiness.md` for the current folder model, design roles, runtime flow and trust boundaries.

## TypeScript and code quality

- Keep TypeScript strict. Do not add `any`, suppress type errors or enable `ignoreBuildErrors`.
- Validate untrusted runtime values instead of relying on TypeScript assertions.
- Prefer `unknown` for uncertain values and explicit unions for meaningful states.
- Keep functions focused, use clear names and clean up browser subscriptions.
- Do not add premature abstractions. Extract code when responsibilities or behaviour are genuinely shared.
- Use npm and commit only `package-lock.json`. Do not add another package manager lockfile.
- Use maintained dependencies with bounded versions. Remove packages when their final consumer is removed.

## SEO and content

- Every public route needs a unique title, description, canonical URL, Open Graph data and appropriate Twitter metadata.
- Maintain one descriptive H1 per page and a logical H2/H3 hierarchy.
- Keep important copy and links server rendered.
- Add new indexable routes to `app/sitemap.ts`; keep API routes blocked in `app/robots.ts`.
- Use only Next.js native `app/sitemap.ts` and `app/robots.ts`; do not add a second implementation or `next-sitemap`.
- Sitemap entries must be canonical, indexable production pages only: currently `/`, `/about`, `/experience`, `/skills`, `/projects`, `/certifications`, `/contact`, `/react-developer`, `/react-native-developer`, `/frontend-developer`, `/shopify-developer`, `/wordpress-developer`, `/landing-page-development`, `/figma-to-website`, `/website-redesign`, `/hire`, `/blog`, published `/blog/<slug>` posts from `features/blog/data/posts.ts` and reviewed `/projects/[slug]` case studies derived from project data. Exclude API, preview, localhost, redirect, noindex, debug and missing-page URLs.
- Keep sitemap, canonical, Open Graph and page-schema URLs equivalent after URL normalization. `site.url` is the production origin without a trailing slash; `site.homeUrl` is the homepage canonical with `/`. Other public page URLs have no trailing slash. Next.js serializes root canonical/OG tags without `/`; this is the same normalized homepage URL. Do not change global trailing-slash routing solely for that serialization difference.
- Do not add sitemap `priority` or `changefreq`. Maintain explicit `lastModified` date strings for meaningful page content, structured-data or link changes in `app/sitemap.ts` (reviewed case-study dates come from their project records); never derive them from request/build time or file modification times.
- When adding or updating a public page, review its sitemap entry/date, confirm `/robots.txt` still references `${site.url}/sitemap.xml`, and verify the generated XML and metadata with a production build.
- Reuse `config/site.ts` for the canonical origin, contact details and social links.
- Keep structured data consistent with visible content and escape serialized JSON-LD with `.replace(/</g, "\\u003c")`.
- Use `ProfilePage` structured data with a `Person` as `mainEntity` for the dedicated About page; use the most specific schema type that matches each route.
- Use semantic HTML and descriptive link text. Do not add keyword-stuffed or unsupported SEO claims.
- Give long editorial pages a concise in-page navigation with real anchor links, descriptive labels and enough scroll offset for the fixed header.
- Treat `docs/about-story.md` as the canonical source for Anuj's personal history, career chronology, credentials and future direction. Preserve its facts when updating public copy or structured data.

## Accessibility and interaction

- Use native buttons for actions and links for navigation.
- Give form controls visible labels, accessible validation messages and useful pending/success/error states.
- Preserve keyboard navigation, visible focus styles, sensible focus order and focus containment for dialogs or menus.
- Images need meaningful alt text unless decorative; decorative elements must be hidden from assistive technology.
- Respect reduced-motion preferences through Framer Motion viewport behavior and `motion-reduce` styles.
- Maintain at least 44px touch targets for primary mobile controls and prevent fixed elements from covering content.
- The mobile bottom CTA bar (`components/layout/mobile-cta-bar.tsx`) depends on explicit markers: every page hero carries `data-page-hero`, the shared contact form wrapper carries `data-mobile-cta-hide`, and floating buttons carry `data-floating-action` so they move above the bar. Add `data-page-hero` to any new page's opening section, or the bar never appears there. See `CLAUDE.md` for the full display rules.
- Treat the homepage animations as product behaviour, not disposable decoration. Preserve the two-direction technology marquee, its hover pause, the interactive stacking in the “Building With Purpose” cards, and the Experience timeline entrance/pulse effects.
- The overlapping About cards must activate on pointer hover, keyboard focus and click. The active card must rise above its siblings as well as move visually.
- Do not place `content-visibility: auto` on wrappers containing Framer Motion `whileInView`, Intersection Observer logic or CSS marquees. Skipped subtrees previously prevented the technology strip and Experience timeline from starting reliably.
- When changing shared button variants or hero button classes, verify default, hover and keyboard-focus contrast. The hero “Download Resume” button must retain white text and icon against its purple background.

## Security and server boundaries

- Never expose server credentials through `NEXT_PUBLIC_*` variables or commit `.env` files.
- Document new environment variables in `.env.example` and validate server-only values in `config/env.ts`.
- Every mutation must validate server-side input and return safe, typed responses.
- Preserve contact-route content-type and size checks, rate limiting, honeypot handling, escaped email output, request IDs and generic provider errors.
- Do not log contact-form values, credentials, tokens or other sensitive information.
- Keep security headers in `next.config.mjs`. When adding an external script or API, update the Content Security Policy narrowly for its exact origin.
- Serialize JSON-LD only from trusted application data and keep the existing `<` escaping.

## Performance

- Use `next/image` with accurate dimensions or `fill`, responsive `sizes` and stable aspect ratios.
- Keep hero/LCP images intentional; lazy-load below-the-fold media through Next.js defaults.
- Avoid client-side fetching for static portfolio content and avoid converting full routes into Client Components.
- Do not introduce a large library for a small interaction already covered by the platform or existing dependencies.
- Keep builds independent of remote font downloads. The shared system font stack is defined in `styles/tokens.css`.
- The mobile PageSpeed baseline reached 90 in September 2026. Treat 90+ as a regression floor while recognizing that lab scores vary with Netlify edge latency and Lighthouse conditions.
- Preserve `/public/anuj-profile-400.jpg` as the homepage LCP asset unless replacing it with an equally small, correctly sized version. It is intentionally preloaded/high priority and served directly to avoid a cold image-transformation request.
- Preserve the Netlify durable homepage cache policy and immutable policy for the versioned LCP portrait in `netlify.toml`. Rename the portrait URL whenever its contents change.
- Keep the homepage contact form deferred until its section approaches the viewport, but keep contact copy and direct contact links server rendered. The dedicated Contact page should continue to render the shared form immediately.
- Keep Zod as the authoritative server/API boundary. Do not reintroduce Zod into the browser contact-form bundle; client validation is intentionally lightweight and the server validates again.
- Do not remove or weaken visible animations merely to improve a synthetic score. Optimize their implementation, client boundary and payload while preserving behaviour.

## Analytics and observability

- Use `lib/analytics.ts` and event names from `config/analytics.ts`; do not call GA or Matomo directly from feature components.
- Analytics must remain production-only and optional when environment variables are absent.
- Use structured server logs with request correlation and no personal form content.
- A production monitoring service requires an external account. If one is introduced, document ownership, environment variables, sampling and alert routing.

## Tests and required checks

- Add meaningful tests for validation, security boundaries, data transformations and failure behaviour.
- Do not add tests that only repeat implementation details or trivial markup.
- Before handing off any change, run:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

- Run `npm run test:coverage` when changing contact or server utilities.
- Run `npm audit --audit-level=moderate` after dependency changes.
- For UI work, verify keyboard behaviour and mobile, tablet and desktop layouts. For route work, verify metadata, status codes, sitemap entries, loading, error and 404 states.
- For animation or overlapping-card work, perform a real-browser verification: confirm marquee transforms change over time, About hover/focus changes the active stacking layer, and timeline items transition into view after scrolling.
- Do not bypass a failing check. Fix the underlying issue or document why an external operational step cannot run locally.

## Checklist scope

Authentication, authorization, databases, transactions, payments, uploads, search, pagination and user-specific caching currently do not apply to this public portfolio. Do not add infrastructure for them without a real product requirement. If the site gains one of these capabilities, apply the relevant security, data, authorization, failure and testing requirements before release.

## Current roadmap boundaries

- Implemented standalone pages: About, Experience, Skills, Projects, Certifications and Contact.
- Keep the homepage contact section and standalone Contact page on the same shared form, validation and contact-detail implementation.
- Project detail pages use `app/projects/[slug]/page.tsx`; only reviewed records with `caseStudy` in `features/projects/data/projects.ts` are published. Mopedo V2, QuizWar V2, Rekha Maa Ki Rasoi and Rama Technical College are published. Rama's scope is the homepage only, and its v0 (ideas only) and ChatGPT (content formatting) use is disclosed deliberately. ChefKart has a verified professional case study at `/experience/chefkart` (not a project route); keep its publication boundary in `CLAUDE.md`.
- Update this file, the README and relevant docs whenever architecture, deployment, environment variables or required checks change.

## Hire-intent page pattern

`/react-developer` (React Developer for Hire) is the approved reference for role pages aimed at recruiters and freelance clients; future pages (React Native Developer, Frontend Developer) follow it. Use the project skill `.claude/skills/hire-intent-page/SKILL.md` for the full recipe. Key rules:

- Confirm each new route with the owner first (`config/hire-pages.ts` assumes `/<role>-developer`; `docs/project-case-studies.md` lists older alternatives). Build section by section with desktop and phone screenshots and owner approval.
- Section order: hero (one intro paragraph, then the full-time and freelance buttons, then linked facts; no "Explore my work") → section nav (hidden on phones) → Selected work (editorial `01` dividers, 50/50, no cards or image frames, text no taller than image) → team recommendation (shared dark band, rendered automatically) → What I can help you build (centred homepage-Skills header, 4 lift cards) → Two ways to work with me (tinted, subgrid-aligned path cards) → How we can approach your project (desktop card with 4 columns; phone timeline with homepage Experience feel) → Technologies (quotable sentence + brand-icon tiles) → FAQ (`grid={false}`, intro line) → closing CTA (44px buttons).
- Homepage feel everywhere; never grid ("check") backgrounds; no scroll-reveal on text; no em dashes in headings; only documented claims; availability on the full-time path only.
- Inbound links: one entry in `config/hire-pages.ts` (label = exact H1) feeds the header Hire Me dropdown, the `/hire` overview and the Skills/Experience `HirePageLinks` sentence (the footer "Hire Me" column is a fixed short list, `footerHireLinks`: the five role pages by short name plus "View all hiring options" → `/hire`; add a future role page there by hand if it belongs in the footer); add it only after the route and sitemap entry exist.
- Before hand-off verify Googlebot/no-JavaScript readability and GA4 events with a dummy measurement ID and mocked contact API, plus the standard checks.
- Pages: `/react-developer`, `/react-native-developer` (21 November 2026) and `/frontend-developer` (implemented locally 21 November 2026; move its `published`/`lastModified` to the real release day if it ships later). All render through `features/hire-pages/` (shared hero, sections, FAQ + CTA closing, metadata/JSON-LD helpers and OG image); each page keeps its copy in `features/<role>-developer/data/`. A layout change in the shared module affects every hire page, so check all of them. The Frontend page keeps Rama a freelance WordPress/Elementor homepage (arranged through a friend; never the college as a client) and Rekha a WordPress/Elementor site on a premium theme (no custom-code claims); see `features/frontend-developer/data/frontend-developer.test.ts`. `/shopify-developer` (implemented locally 21 November 2026, same date rule) keeps PhoolKalaa an end-to-end Shopify website for a direct client (no inferred theme-from-scratch, apps, checkout, Liquid scope or results) and Phoria Jewellery a freelance contribution, never a direct client or a complete store, with six owner-confirmed Liquid contributions; Liquid is never said to run browser interactions alone, and neither project is PPCROY work. Its screenshots in `public/project-case-studies/shopify/` are public published-theme views (no preview, admin, account or cart); see `features/shopify-developer/data/shopify-developer.test.ts`. `/wordpress-developer` (implemented locally 21 November 2026, same date rule) reuses the Rekha and Rama project records and screenshots: Rekha an independent family-business website on a premium theme foundation (never custom-coded, a paid client engagement, a source of results or its demo ratings as endorsements) and Rama a freelance homepage only, arranged through a friend (never a direct client, the whole website, portals or admissions). It never advertises custom PHP, plugin or widget development, ACF/Gutenberg, headless, WooCommerce development, malware removal, migrations or maintenance retainers, and its technologies are the 15 owner-confirmed tools of 21 November 2026 (WooCommerce as a known tool, never a service or store project; plugins and hosts named generically); see `features/wordpress-developer/data/wordpress-developer.test.ts`. `/landing-page-development` (Landing Page Development Services, implemented locally 21 November 2026, same date rule) is a SERVICE page on the same shared layout, from the owner's research-revised brief of that date (data in `features/landing-page-development/data/landing-page-development.ts`, content-boundary test beside it). It offers React and WordPress/Elementor landing pages for launches, services and campaigns; do not add separate React, WordPress, Elementor or city variants. Deliberate differences: the H1 names the service, the project enquiry leads (`primary="freelance"` on `HireHero` and `HirePageClosing`, freelance card first), Services contains an accessible React/WordPress comparison table (`capabilities.comparison`), and Selected work ends with a ChefKart team-contribution sentence (`work.note`). Evidence is Mopedo (independent React frontend demo, never a working business or measured campaign) and Rekha Maa Ki Rasoi (independent family-business WordPress/Elementor site on a premium theme, never a paid client project or campaign result); WordPress work is never attributed to React. PPCROY has NOT cleared its agency client landing pages: never publish their names, URLs, logos, screenshots, Figma files, details or the owner-reported 10+ count (not even anonymised), and keep those names out of committed tests too. No advertising management, CRO experiments, CRM integrations, guaranteed scores, prices, turnaround, testimonials or totals; see `features/landing-page-development/data/landing-page-development.test.ts`. `/figma-to-website` (Figma to Website Development Services, implemented locally 21 November 2026, same date rule) is a second SERVICE page on the shared layout, from the owner's research-revised brief of that date (data in `features/figma-to-website/data/figma-to-website.ts`, content-boundary test beside it). Its intent is implementing a supplied Figma design in React, HTML/CSS/JavaScript or WordPress with Elementor; it is not a converter, tutorial or platform directory, and there are no Figma-to-React, Figma-to-WordPress, city or keyword-variant routes. Like the landing-page service it leads with the project enquiry (`primary="freelance"`, freelance card first). It adds three optional shared pieces: `capabilities.choices` (rendered as its own "Platform choice" section after Services, `#platform-choice`: centred header, each platform described once in a full-width homepage card of three columns, the closing sentence, then the React/WordPress links and the project enquiry in one row, reported in section `platform_choice`; Services then has no line button, and its eyebrow is shortened to "Services" at the owner's request), `designDetails` (the text-led "Design details" section between Services and Engagement: a compact dark "design canvas" in the hero palette, black in both themes via the `dark` class: the shared centred header as on Process (heading with an optional `titleAccent` in the hero gradient, intro below), then the four details as Figma-like frames in one row (frame-name label, token-drawn visual on a dotted artboard, heading and text; selection handles and a violet outline on hover), 2×2 on tablets and a keyboard-scrollable snapping swipe row with a peek on phones, and the closing promise centred at the end; all copy server-rendered, no client JavaScript) and `closing.note` (one inline-link sentence under the closing buttons, here to `/landing-page-development`); `engagement.title` is also overridable. Seven or eight technology tiles render as centred rows. Its Technologies section lists ten tools chosen by the owner on 21 November 2026, all documented elsewhere on the site: Figma, React, JavaScript, Tailwind CSS, styled-components, HTML, CSS, WordPress, Elementor and Elementor Pro (two rows of five, intro naming each); Next.js (not a service target here), Webflow, store, integration, SEO and AI tools stay off. Evidence is Mopedo (independent React demo Anuj designed and built; never a business, a supplied-Figma client project or a result) and Rekha Maa Ki Rasoi (independent family-business WordPress/Elementor site on a premium theme; never custom-coded, a paying client or a verified conversion increase), with no invented Figma files or before/after comparisons. Design refinement is optional and agreed before implementation; no awards, UX research, usability testing, certifications, unlimited revisions, prices, turnaround, support or conversion claims, and visitors are never asked for Figma access tokens or passwords. The PPCROY agency boundary applies here too (no client names, URLs, logos, screenshots, design assets or the 10+ count, not even anonymised, and none in committed tests). Contact links use the `figma-to-website` enquiry source; its `config/hire-pages.ts` role is "Figma-to-website developer", so the Skills/Experience sentence ends "…landing page developer or Figma-to-website developer for hire." See `features/figma-to-website/data/figma-to-website.test.ts`.
- `/hire` (Web & Mobile Developer for Hire, nav label "Hire Me", implemented locally 21 November 2026, same date rule) is the central overview, from the owner's brief of that date (data in `features/hire/data/hire.ts`, test beside it). It helps a visitor choose one of the seven specialist pages or enquire directly; detailed targeting stays on those pages, whose URLs keep their paths (never move them under `/hire` or add `/hire-me` or `/services` duplicates). Its service links come only from `config/hire-pages.ts`: `serviceSummaries` is keyed by registry route and `serviceEntry` throws for an unpublished route; `/hire` is NOT a registry entry, so it never lists itself (the footer "Hire Me" heading links to it instead). Sections: shared `HireHero` (`primary="freelance"`), section nav (hidden on phones), Expertise (all seven lift cards in one section at the owner's request: React, React Native, frontend, Shopify, WordPress, then landing page and Figma, as a 4 + 3 grid from lg with one stretched descriptive link each, then the direct project enquiry; the brief's separate Project services section was merged into it), Selected work (the case studies' "Continue exploring" section, `MoreProjects` with props, at the owner's request: QuizWar, Mopedo and Rekha (the site-wide project order) with visible scope labels and the shared project buttons, then the PhoolKalaa/Phoria sentence and a link to `/shopify-developer`), shared `WorkWithMe` and three-step `Approach`, then `HirePageClosing`. Anuj is one developer: no agency, team, marketplace, full-stack, backend, native Swift/Kotlin, prices, turnaround, response times, ratings, downloads or results; PPCROY client work stays out. Contact links use the `hire` enquiry source. OG/Twitter use the optional `HirePageMeta.social` wording ("Hire Anuj Dhanuka"). With the extra header item the desktop navigation starts at xl (1280px); between 1024 and 1279px the container is 976px, too narrow for the row, so those widths use the menu sheet. Measurement plan: `docs/seo-audit.md`.
- Hire breadcrumbs: the seven specialist pages read Home / Hire Me / page, visibly and in `BreadcrumbList`, from `hireBreadcrumbParents` (`config/hire-pages.ts`); URLs stay flat. The header Hire Me item is a dropdown of the seven pages (`features/hire/hire-nav.ts`) plus "View all hiring options"; the desktop row starts at xl (1280px).

## Project case-study architecture

- Project records in `features/projects/data/projects.ts` are the canonical source for cards and detail content. `features/projects/project-details.ts` selects reviewed case studies, resolves explicit stable slugs, builds paths and selects three other projects for the shared Continue exploring section. Listing-only projects retain external links and are never published as detail routes.
- Routes and their programmatic OG images use `generateStaticParams`; unknown or listing-only slugs return 404. Keep the page and content components server rendered. Reuse the global layout, hero background, breadcrumb, in-page navigation, link buttons, tracked outbound links and CTA.
- `features/projects/project-seo.ts` derives unique metadata and WebPage/CreativeWork/BreadcrumbList markup from each project. Reference the existing `/#person` and `/#website` entities through `config/site.ts`; do not duplicate Person definitions or hardcode another origin. Escape JSON-LD with the existing `<` replacement.
- Extend only native `app/sitemap.ts`, deriving detail entries and explicit content dates from reviewed records. Review dates for listing/Home/Experience/Skills when shared links change; never use build timestamps. Robots already allows public case studies and must retain its production sitemap declaration.
- To publish another project, first verify public-safe context, personal responsibility, concrete implementation and a deliverable or verification link. Add its optional `caseStudy` with a permanent lowercase slug, factual summary/context, implementation notes, outcomes, dimensioned screenshots and a meaningful content date. Missing challenge/decision/metric evidence is omitted, never invented. Do not add thin pages just to expose every card.
- Keep showcase screenshots below the fold with Next.js image defaults, accurate intrinsic dimensions and responsive sizes. QuizWar’s owner-requested three-phone hero loads its images eagerly and preloads the center category screen. Do not add galleries, client-side fetching, new fonts, dependencies or route-wide client boundaries without a real interaction requirement. Preserve homepage LCP/cache policies and animations.
- Mopedo uses the frozen V2 server presentation in `features/projects/components/mopedo-project-detail.tsx`. QuizWar uses the frozen V2 server presentation in `features/projects/components/quizwar-project-detail.tsx`, with the restored layered three-phone hero in `quizwar-project-hero.tsx` and shared `project-phone.tsx` frames. Both reuse the canonical project data, SEO pipeline and `more-projects.tsx` three-card Continue exploring section; exclude the current project. Do not reuse client-project source excerpts for QuizWar. The owner confirmed the three existing screenshots accurately show QuizWar and are publishable; reuse is authorized under QuizWar asset names.
- Levels App is no longer a public portfolio project because company/client ownership and publication rights are treated conservatively. Do not recreate `/projects/levels-app` without explicit owner approval. Since 10 November 2026 it permanently redirects to `/experience/third-eye-lab` (owner-approved: Levels App was the internship assignment); never redirect it to QuizWar. QuizWar is the independent React Native project at `/projects/quizwar`; the two are separate projects, never describe QuizWar as a renamed Levels project. Preserve high-level 3rd Eye Lab internship history without linking it to QuizWar source. QuizWar V2 is the reference React Native/mobile case study; technical claims require public-source verification and revision-pinned evidence.
- Validate publication boundaries, related-project filtering, URL/entity consistency, generated HTML, HTTP 404 behavior, social images, sitemap and responsive/keyboard behavior alongside the required checks.

- Mopedo V2 is the reference quality benchmark for project case studies. Future pages should explain factual project context, specific personal responsibility, source-backed technical implementation and engineering reasoning; include challenge/solution and outcomes only when verified. Minimize repetition and generic marketing copy, never fabricate metrics, and keep evidence server rendered. Add project-specific content through the existing `caseStudy` record and its project-specific server component, reusing architecture and content principles rather than copying Mopedo’s narrative.
- Mopedo’s owner-verified scope is independent visual/interface design, React frontend development, responsive implementation, and Netlify configuration/deployment. It is intentionally a frontend demo: its CTAs demonstrate interface hierarchy, and no backend or external API was part of the project. Do not add booking, ordering, authentication, payment, database, backend or API capabilities to its public copy without new evidence.
- The Mopedo case study is frozen after its 6 October 2026 owner-evidence refinement. Treat it as the React/web benchmark; do not make speculative SEO, AEO or GEO additions to Mopedo.

- QuizWar V2 verifies React Native CLI/JavaScript, native Android/iOS structure, OTP, auth-aware stack/tabs, six Redux slices with only auth/userPerformance persisted, Firebase utilities plus screen-level operations, local question-bank gameplay, scoring, ranking, profile media and preference-controlled feedback. Keep evidence pinned to the reviewed public revision. Do not add unsupported TypeScript, REST API, store releases, user counts or business impact. Mopedo is the React/web reference; QuizWar is the React Native/mobile reference. Future expertise/hire pages should link to these evidence pages.

- QuizWar V2 is frozen as the reference React Native/mobile case study. Do not repeatedly rewrite it for SEO or commercial positioning. Reopen it only for new factual evidence, a reviewed source change, Search Console findings, an accessibility defect or substantive user feedback. Build future React Native SEO and conversion work in dedicated expertise and hire-intent pages that link back to QuizWar as evidence. Mopedo remains the React/web benchmark, and Levels remains intentionally excluded.

- Rekha Maa Ki Rasoi is the reference UI/UX + WordPress/Elementor business-website case study. The business idea originated with Anuj's mother; they shaped the meal plans and pricing together, while Anuj owned the digital execution end to end: information architecture, visual direction, brand treatment, copy, original food photography, responsive layouts, WordPress/Elementor implementation, forms/plugins, domain, hosting and deployment. A premium WordPress theme was the foundation and was customized for the business; do not claim custom CSS, JavaScript, PHP or custom-theme development. The live site generated inbound enquiries, but no numeric lead, order, revenue or conversion claim is verified. Its testimonials and 4.3-star rating are placeholder/demo content and must never be presented as factual evidence. Use 2026 only if a project year is needed; March is unverified.

- Case-study benchmarks: Mopedo is the React/web engineering reference; QuizWar is the React Native/mobile engineering reference; Rekha Maa Ki Rasoi is the UI/UX + WordPress/Elementor + small-business website reference. Keep all three factual, server rendered and distinct in purpose.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
