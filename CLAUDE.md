# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

Additional required checks are `npm run format:check`, `npm run typecheck`, and `npm test`. The repository currently has Vitest coverage for contact validation, API boundaries and server utilities.

## Architecture

Next.js 16 portfolio using the **App Router**. The homepage remains a composed landing page, with standalone About, Experience, Skills, Projects and Contact routes.

### Key structural points

- **`app/page.tsx`** — assembles the homepage sections in order
- **`app/api/contact/route.ts`** — single POST endpoint; sends email via **Resend** (`RESEND_API_KEY` env var required)
- **`app/layout.tsx`** — root layout with SEO metadata, theme provider, shared system font stack, and Open Graph/Twitter card tags
- **`features/`** — domain components and data for home, About, Experience, Skills, Projects and Contact
- **`components/ui/`** — shared Radix UI + CVA primitives; treat these as a design system and avoid modifying them for one-off page styling

### Styling

- Tailwind CSS v4 (via `@tailwindcss/postcss`); config in `tailwind.config.ts`
- Dark mode uses the `class` strategy via `next-themes`
- Custom color palettes: `brand`, `accent1`, `accent2`, `neutral`, `success`
- Use `clsx` + `tailwind-merge` (re-exported as `cn` from `lib/utils.ts`) for conditional class names
- Custom screen sizes: `xs` (480px) through `2xl` (1400px)
- Inner-page heroes (every `data-page-hero` except the homepage) share one spacing scale (3 December 2026): `pt-22 md:pt-28 lg:pt-32` and `pb-14 md:pb-16` (landing heroes with `lg:min-h-*` centring keep `lg:pb-12`). The breadcrumb sits 16px above the eyebrow (its own `mb-1 sm:mb-4`; on phones its 44px tap row supplies the rest), so do not add a top margin to the block after it. Inside the text column: eyebrow, then `type-hero mt-5`, `type-lead mt-6`, buttons `mt-8`.

### TypeScript

- Path alias `@/*` maps to the repo root
- Type errors block production builds, and `npm run typecheck` is part of the CI gate
- Image optimization is enabled generally. The homepage LCP portrait is the deliberate exception: `/public/anuj-profile-400.jpg` is a small, directly served, preloaded asset that avoids a cold transformation request.

### Forms

The contact API uses **Zod** as the authoritative validation boundary. Browser validation intentionally uses a lightweight equivalent so Zod is not shipped in the initial client bundle. The homepage defers the shared form until the visitor approaches the Contact section; the dedicated Contact page renders it immediately. Email delivery is via **Resend**.

### Animation

**Framer Motion** is used for section entrance animations and interactive effects. Animations are typically triggered on scroll via Intersection Observer inside individual section components.

Animation behaviour is part of the portfolio experience and must not be removed for synthetic performance gains:

- The technology strip continuously scrolls in both directions and pauses on hover. Visitors can also drag/flick it (mouse, touch, horizontal trackpad swipe) endlessly in either direction; it glides with momentum, then auto-scroll eases back in. It is driven by a requestAnimationFrame loop (physics in `features/portfolio/marquee-motion.ts`, tested) that runs only while the strip is on screen; touch uses `touch-action: pan-y` so vertical page scrolling is never trapped. Reduced motion disables auto-scroll and momentum but keeps dragging. All pills stay in the server HTML.
- “Building With Purpose” cards activate on hover, focus and click; the active overlapping card must use the top stacking layer.
- Experience timeline cards animate into view and retain their pulsing markers/background motion.
- Hero orbit/background effects and CTA motion must continue to respect reduced-motion preferences.
- Tab panels with meaningful text use `forceMount` plus `data-[state=inactive]:hidden` so inactive panels are server-rendered for search; the audit of 10 November 2026 found them empty in Google's rendered HTML.
- Never apply `content-visibility: auto` to a wrapper containing these marquees, `whileInView` elements or Intersection Observer consumers; it previously froze the technology strip and timeline.
- The hero “Download Resume” button must keep white text/icon in default, hover and focus states. The shared outline variant can otherwise override it with a dark foreground.
- The shared closing CTA (`components/shared/cta.tsx`) uses a solid white primary and a frosted “glass” secondary (translucent white fill, white outline, white text ≥5.3:1 on the gradient), both 44px with a white focus ring. Pages passing custom `actions` must use the exported `ctaPrimaryButtonClass` and `ctaSecondaryButtonClass`; do not reintroduce the dark `bg-purple-950` secondary.
- The global mobile bottom CTA bar (`components/layout/mobile-cta-bar.tsx`, rules and tests in `mobile-cta-visibility.ts`) shows "View resume" (`site.resumeHref`) and "Call Anuj" (`site.phoneHref`) below 768px only; on the eight hire pages (`/hire` plus the `config/hire-pages.ts` routes, `isHirePath`) "View resume" is replaced by "WhatsApp" (`site.whatsappHref`, same number, new tab, tracked as `whatsapp_anuj`; owner request 22 November 2026), with a prefilled message naming the page ("Hi Anuj, I found your <page label> page and would like to discuss working with you.", `hireWhatsappHref`); GA4 gets the bare wa.me link via `data-cta-destination`, never the message. WhatsApp also appears in the shared Contact details card (Contact page and homepage contact section, section `contact_details`) and beside the phone button in the mobile menu sheet (section `mobile_menu`, page-specific message on hire pages), both with the general message from `lib/whatsapp.ts`. On the blog (`/blog` and each post; owner request, 6 December 2026) "View resume" is also replaced by "WhatsApp" with a page-specific message, and one short centred line sits above the two buttons saying it is free to ask (`quickContact` in `features/blog/data/posts.ts`, rule `blogQuickContact` in `mobile-cta-visibility.ts`, tested): free means the conversation, never development work; this line is the only exception to the no-headline rule below, and the mobile menu's WhatsApp link uses the same message there. Do not add a floating WhatsApp bubble on phones (owner agreed 22 November 2026: it crowds the bottom bar and Back to top). It appears once the page's opening section, marked `data-page-hero`, is fully scrolled past, and hides back in that section, while the mobile menu is open (navbar sets `data-mobile-menu` on `<html>`), while a `data-mobile-cta-hide` region (the shared contact form) is on screen and during text entry; it stays put while one of its own links has focus. Pages without `data-page-hero` (404, errors) never show it, so give every new page hero that attribute. It reserves footer padding, scroll padding and lifts `data-floating-action` buttons (Back to top) using its measured height. Keep it to these two actions: no headline, badge, third button or pulsing. Clicks go through the delegated tracker as `view_resume` / `call_anuj` in section `mobile_sticky`; they are attempts, not calls made or resumes read.

For animation changes, verify behavior in a real browser by checking changing marquee transforms, About-card `z-index`/active state, and timeline opacity/transform after scrolling.

## Performance baseline and protected optimizations

- Mobile PageSpeed reached 90 in September 2026. Keep 90+ as the regression floor, while accounting for Lighthouse and Netlify edge variance.
- Preserve the 400px/approximately 16 KB LCP portrait, direct high-priority preload, and the cache entries in `netlify.toml`.
- The seven specialist hire pages and `/hire` use a separate owner-supplied portrait, `/public/anuj-hire-portrait-v1.webp` (300×300, already circular, alt "Anuj Dhanuka"; the supplied PNG converted locally with sharp/libwebp at quality 90 with alpha, 77.6 KB → 10.4 KB), in the shared `HireHero`: desktop only (lg+), a fixed 300px frame (never enlarged), `object-contain`, served directly (`unoptimized`, no optimizer request) with `loading="lazy"` so no preload is emitted and phones, where it is hidden, never download it. It does not change the homepage portrait, its preload or cache rules, social images or the Person JSON-LD image. Replace it under a new versioned name.
- Preserve the requestAnimationFrame-throttled/passive navbar scroll handling; do not restore layout reads across every section on each scroll event.
- Preserve conditional analytics preconnects and production-only analytics loading.
- Do not add a root `app/loading.tsx`. Every route is static, and a root loading boundary streamed each page as a placeholder plus the footer, with the real content in a hidden block after the footer (removed 7 November 2026). Use a segment-level `loading.tsx` only for a genuinely slow dynamic route.
- Keep `components/layout/route-scroll-reset.tsx` in the root layout. With site-wide smooth scrolling, a link clicked while a smooth scroll is still running (a #section jump, Back to top, keyboard/wheel animation) made the new page land part-way down: the in-flight scroll applies one more step after Next.js resets to the top (reproduced 12 November 2026, 18 of 40 mid-scroll navigations). It re-checks two frames later; back/forward and #hash navigations are left alone. Same-page `#section` links must be plain `<a>` (`LinkButton` and `PageSectionNav` do this), because `next/link` does not re-scroll when the URL already ends in that hash.
- Keep visual interactions intact. Prefer CSS animations or the smallest client boundary, but do not silently replace interactive behavior with static markup.

### Deployment

Deployed via **Netlify** with the official Next.js plugin, which is auto-installed during deployment. The root `netlify.toml` contains secret-scanning configuration plus durable homepage caching and immutable caching for the versioned LCP portrait. Netlify watches `master` and rebuilds on every push.

The retired cPanel deployment file has been removed so the repository has one current deployment path.

## Environment Variables

| Variable                        | Purpose                                  |
| ------------------------------- | ---------------------------------------- |
| `RESEND_API_KEY`                | Required for contact form email delivery |
| `RESEND_FROM_EMAIL`             | Optional verified sender address         |
| `CONTACT_TO_EMAIL`              | Optional recipient address               |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics measurement ID |
| `NEXT_PUBLIC_MATOMO_URL`        | Optional Matomo installation URL         |
| `NEXT_PUBLIC_MATOMO_SITE_ID`    | Optional Matomo site ID                  |

## SEO & Metadata

The site is positioned as **"Software Engineer | Frontend Developer"** with React.js + React Native as the technologies surfaced in description copy. Keep all metadata, hero copy, OG card, and FAQ answers aligned with this positioning. Do NOT reintroduce "Full-Stack" or "Firebase Expert" framing in `app/layout.tsx` metadata.

- Canonical title pattern: `Anuj Dhanuka | Software Engineer | Frontend Developer`
- Canonical description anchors: _"Software Engineer and Frontend Developer with React.js and React Native experience"_, _"20+ client projects"_, _"ChefKart's customer app, internal dashboard and website"_
- JSON-LD `jobTitle` is **"Software Engineer"** (the formal title); the Frontend Developer + React.js/React Native specialty lives in `description` + `knowsAbout`
- `app/layout.tsx` exports `metadata` (title, description, openGraph, twitter, robots, alternates) and a separate `viewport` export — do not merge these back together
- The `generator: "v0.dev"` field was removed from metadata — do not re-add it (it leaks AI-scaffolded origin into the HTML source)

## Favicon stack

The site uses Next.js's **file-based metadata convention** for icons — Next auto-emits the correct `<link>` tags from these files. Do not manually re-add an `icons: {...}` block in `app/layout.tsx`; it overrides the convention.

| File                      | Size                              | Served at                | Purpose                                                         |
| ------------------------- | --------------------------------- | ------------------------ | --------------------------------------------------------------- |
| `app/icon.png`            | 512×512                           | `/icon.png?<hash>`       | Modern browsers, Google Search favicon                          |
| `app/apple-icon.png`      | 180×180                           | `/apple-icon.png?<hash>` | iOS / macOS Apple ecosystem, iMessage previews                  |
| `public/favicon.ico`      | 16/32/48 multi-size, PNG-embedded | `/favicon.ico`           | Legacy browsers, Google crawler default probe                   |
| `public/Anuj_favicon.png` | 1024×1024                         | `/Anuj_favicon.png`      | Original square PNG — kept as the master asset for regeneration |

### Regenerating the favicon stack from the source PNG

If the master PNG (`public/Anuj_favicon.png`) changes, regenerate the derived files using macOS `sips` (no extra tools needed):

```bash
# 1. Regenerate the modern browser icon (512×512)
sips --resampleHeightWidth 512 512 public/Anuj_favicon.png --out app/icon.png

# 2. Regenerate apple-icon.png (180×180)
sips --resampleHeightWidth 180 180 public/Anuj_favicon.png --out app/apple-icon.png

# 3. Regenerate favicon.ico (16/32/48 multi-size PNG-in-ICO)
sips --resampleHeightWidth 16 16 public/Anuj_favicon.png --out /tmp/fav-16.png
sips --resampleHeightWidth 32 32 public/Anuj_favicon.png --out /tmp/fav-32.png
sips --resampleHeightWidth 48 48 public/Anuj_favicon.png --out /tmp/fav-48.png
# Then run the build-ico.mjs script (Node.js, no deps) to wrap PNGs into ICO container.
```

Google's favicon requirements: at least **48×48**, served at a stable URL, valid PNG/JPG/SVG. After redeploying, request reindex in Google Search Console — favicon refresh cycle can take **days to weeks**.

## Search-engine plumbing

The site uses Next.js's file-based metadata convention for sitemap, robots, and structured data:

| File                                 | Served at                                    | Purpose                                                                                                                           |
| ------------------------------------ | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `app/sitemap.ts`                     | `/sitemap.xml`                               | Lists the homepage and public routes; submit this URL in Search Console → Sitemaps                                                |
| `app/robots.ts`                      | `/robots.txt`                                | Allows everything except `/api/`; declares sitemap location                                                                       |
| `app/layout.tsx` (`personJsonLd`)    | inline `<script type="application/ld+json">` | Schema.org Person markup — name, role, education, skills, social links (no current employer). Improves search snippet appearance. |
| `public/googlefcb50a119eef10da.html` | `/googlefcb50a119eef10da.html`               | Google Search Console ownership verification — never delete                                                                       |

The canonical site URL is defined once in `config/site.ts` and reused by metadata, sitemap, robots and JSON-LD.

### SEO and sitemap maintenance

- Production origin: `https://anujdhanuka.com` (`site.url`). Homepage canonical: `https://anujdhanuka.com/` (`site.homeUrl`); other content routes have no trailing slash.
- Next.js native `app/sitemap.ts` generates `/sitemap.xml`; `app/robots.ts` generates `/robots.txt`, allows public pages/assets, blocks `/api/`, and points to `https://anujdhanuka.com/sitemap.xml`. Do not create duplicate implementations or install `next-sitemap`.
- The sitemap contains `/`, `/about`, `/experience`, `/experience/chefkart`, `/experience/ppcroy`, `/experience/third-eye-lab`, `/skills`, `/projects`, `/certifications`, `/contact`, `/react-developer`, `/react-native-developer`, `/frontend-developer`, `/shopify-developer`, `/wordpress-developer`, `/landing-page-development`, `/figma-to-website`, `/hire`, `/blog`, each published blog post (`/blog/<slug>` from `features/blog/data/posts.ts`) and reviewed case-study routes derived from project data. Include only canonical, indexable production pages; exclude localhost/preview domains, APIs, redirects, debug/404 routes and noindex pages.
- Google ignores sitemap `priority` and `changefreq`; do not reintroduce them. Use the explicit `lastModified` date strings in `app/sitemap.ts`, updating only affected pages when meaningful content, structured data or links change. Do not use `new Date()` at build/request time or filesystem timestamps.
- Initial dates: About/Experience/Skills use the 23 September 2026 page-content commit; Home/Projects/Contact use reviewed 2 October 2026 FAQ/schema/artwork changes. These are content dates, not sitemap creation dates.
- Keep sitemap URLs equivalent to canonical, Open Graph and page-schema URLs after URL normalization. Next.js serializes root canonical/OG tags without `/` even when configured with `site.homeUrl`; both forms identify the same homepage. Keep existing slash-free routing for other pages. Add a sitemap entry and accurate content date when introducing an indexable page; reviewed project URLs are derived from `caseStudyProjects`.
- Run the required repository checks and inspect generated `/sitemap.xml`, `/robots.txt` and page metadata after SEO changes. See `docs/seo-audit.md` for verification scope and limitations.

## Search Console & Analytics — accounts, IDs, and what to do if anything migrates

Everything below is live and verified as of 2026-06-07. If domain, Google account, or hosting changes, this section is the migration checklist.

### Google Search Console

- **Property type:** URL prefix
- **Property URL:** `https://anujdhanuka.com/`
- **Ownership verified via:** HTML file at `public/googlefcb50a119eef10da.html` (must remain in repo permanently; Google re-checks periodically)
- **Sitemap:** `/sitemap.xml` — currently contains the homepage, About, Experience, Skills, Projects, Certifications, Contact and reviewed case-study pages; resubmit after deployment when routes change
- **Verification token (in the file):** `googlefcb50a119eef10da`

### Google Analytics 4

- **Measurement ID:** configure `NEXT_PUBLIC_GA_MEASUREMENT_ID` in the deployment environment
- **Property name:** `Anuj Dhanuka Portfolio`
- **Stream name:** `Portfolio Site`
- **Stream URL:** `https://anujdhanuka.com`
- **Enhanced measurement:** ON (auto-tracks page views, scrolls, outbound clicks, site search, form interactions, file downloads, video engagement)
- **Implementation:** `app/layout.tsx` — two `<Script>` tags via `next/script` with `strategy="afterInteractive"` (no LCP impact)
- **Production-only:** wrapped in `process.env.NODE_ENV === "production"` so localhost dev runs do not pollute analytics
- **Build-time ID:** `NEXT_PUBLIC_GA_MEASUREMENT_ID` (`G-Z31QZE55CS`) is inlined at build time. If it is missing from the Netlify environment, no GA4 tag ships at all; this silently stopped collection from late September to November 2026. After deploying, confirm `googletagmanager.com/gtag/js` appears in the live HTML.
- **Page views:** GA4 enhanced measurement records client-side navigations ("page changes based on browser history events"). Do not also send `gtag("config")` on route changes; that double-counted every in-site navigation. `NavigationAnalytics` sends route-change page views to Matomo only.
- **Verified live:** 2026-06-07 — Realtime report confirmed 1 active user from `anujdhanuka.com`

### Search Console ↔ GA4 association

- **Status:** Linked — Search Console property and GA4 property are associated
- Where to check: GA4 Admin → Product Links → Search Console links
- Search query data flows from Search Console into GA4 (Acquisition → Search Console reports)

### Google account that owns everything

- The Google account used to verify Search Console AND create the GA4 property MUST be the same account (or have admin access on both). Currently both are owned by the user's primary Google account.

### Migration scenarios

**If the canonical domain changes (e.g. `anujdhanuka.com` → `anuj.dev`):**

1. Update the canonical URL in `config/site.ts`
2. In Search Console: add the new property (URL prefix), verify ownership (drop a new verification file in `public/`), submit sitemap
3. In GA4: create a new data stream for the new domain (or update the existing stream's URL). Set its Measurement ID in `NEXT_PUBLIC_GA_MEASUREMENT_ID`
4. Re-link Search Console ↔ GA4 for the new properties
5. Set up 301 redirects from the old domain to the new one (Netlify `_redirects` file)
6. Update OG image base URL, JSON-LD `@id` URLs (they reference the SITE_URL constant — should auto-update), `metadataBase` in layout.tsx
7. Update LinkedIn Featured link, GitHub profile, Dev.to bio, etc.

**If the Google account changes:**

1. In Search Console: Admin → Users and Permissions → add the new account as Owner
2. In GA4: Admin → Property Access Management → add the new account as Admin
3. Old account can be removed afterwards
4. No code changes needed

**If you want to rotate the GA4 property** (e.g. create a fresh property and stop using the old one):

1. Create new GA4 property + stream, copy the new `G-XXXXXXXXXX`
2. Update `NEXT_PUBLIC_GA_MEASUREMENT_ID` in the deployment environment
3. Re-link to Search Console
4. Historical data in the old property is read-only; new data flows to the new one

**If hosting moves off Netlify** (e.g. to Vercel or self-hosted):

- The `next/script` GA4 setup works identically on any Next.js host
- Make sure `NODE_ENV === "production"` is set in the new environment (most hosts do this by default)
- Image optimization may need re-checking (Vercel handles `<Image>` natively; cPanel/static export breaks it)
- Re-verify Search Console ownership at the new host (the verification file at `/googlefcb50a119eef10da.html` must still be reachable)

**If you need to rotate the Search Console verification file:**

- Don't delete the existing `public/googlefcb50a119eef10da.html` until the new method is verified
- Add an alternate verification method first (DNS TXT record, or HTML meta tag in `app/layout.tsx` via `verification.google`) → verify → only then remove the old file

## HR / positioning audit history

This portfolio underwent a full HR-perspective audit. The following issues were **fixed** and should not regress:

1. **Title/meta vs hero mismatch** — fixed by aligning all metadata to "Frontend & React Native Developer"
2. **`v0.dev` generator leak** — removed
3. **Favicon missing from Google search** — added `app/icon.png` (512×512), `app/apple-icon.png` (180×180), `public/favicon.ico` (multi-size)

Open follow-ups noted for the candidate (not code changes — content/copy work):

- ~~LinkedIn recognition date alignment~~ — resolved 8 November 2026: the post ID in `site.recognitionUrl` decodes to 21 May 2026, matching the "May 2026" badge
- "20+ client projects" — only 3 visible in portfolio
- 4-year education gap (2015–2019) unexplained in `components/education.tsx`
- Mechanical → Software career pivot not narrated in `components/about.tsx`
- ~~PPCROY `companyUrl: "#"` broken link~~ — resolved: no `#` company link remains; PPCROY now links to `/experience/ppcroy`
- GitHub surface area thin (only 1 public repo linked)
- ~~No disclosure that ChefKart product work is proprietary~~ — done 7 November 2026: notes on the ChefKart case study (Contribution section) and the Projects page

## Project detail pages

Project display order is the order of the `projects` array in `features/projects/data/projects.ts`: QuizWar, Mopedo, Rekha Maa Ki Rasoi, Rama Technical College. The homepage, Projects page, its ItemList schema, Continue exploring and the sitemap all follow it; do not add separate hard-coded orders. Project buttons always appear as live project, case study, then GitHub repo (labelled "GitHub Repo" with the GitHub icon).

The header Projects item is a link to `/projects` plus a separate disclosure button (W3C link + disclosure pattern, no `role="menu"`) in `components/layout/projects-nav.tsx`. On desktop it opens on mouse hover (120ms open / 250ms close intent delays; touch and pen ignored), on click and by keyboard, and closes on Escape, an outside press or focus leaving. Its panel is a plain list of project names, one per line (no thumbnails or summaries), ending with a "View all projects" link to `/projects`. On mobile it is a plain, collapsed-by-default list under Projects with its own 44px chevron toggle, ending with the same "View all" link as desktop; keep the mobile sheet simple (text rows, brand-coloured current page, no filled highlights). The navbar receives only the slim `projectNavItems` from `features/projects/project-nav.ts`, built in `app/layout.tsx`; never import the full project data into the client navbar. The header Experience item uses the same menu components (label, href and "View all experience" passed as props) with `experienceNavItems` from `features/experience/experience-nav.ts`: ChefKart, PPCROY, then 3rd Eye Lab. The header Hire Me item (added 21 November 2026, owner request) uses the same components with `hireNavItems` from `features/hire/hire-nav.ts`, built from `config/hire-pages.ts`: the seven specialist pages by their exact H1, then "View all hiring options" to `/hire`; it stays highlighted on those pages although they are not under `/hire/`. With eight items the desktop row needs about 1,060px, so it starts at xl (1280px); below that the menu sheet is used (between 1024 and 1279px the container is only 976px wide).

`app/projects/[slug]/page.tsx` statically renders Mopedo V2 and the QuizWar V2. Their OG image route also generates static params. `features/projects/data/projects.ts` is the content source; its optional `caseStudy` controls publication. `project-details.ts` handles lookup, permanent slugs, paths and shared-tag related projects; `project-seo.ts` derives metadata and WebPage/CreativeWork/BreadcrumbList markup with references to the root Person/WebSite IDs. Reuse shared layout and controls; keep evidence and links in server HTML.

The native sitemap derives only reviewed case studies and their explicit `lastModified` dates. Unknown and listing-only projects return 404. New case studies require verified, public-safe context, personal contributions and concrete implementation evidence; never invent challenges, outcomes, metrics or employer internals. Rekha Maa Ki Rasoi is the reviewed UI/UX and WordPress/Elementor benchmark; Rama Technical College is the reviewed freelance homepage case study. See the project-case-study instructions in `AGENTS.md` and the addition workflow in `docs/design-system.md`.

Mopedo is the reference quality standard for project case studies. Future pages should explain project context, specific ownership, technical implementation and engineering reasoning; include challenge/solution and outcomes only when verified. Minimize repetition, never fabricate metrics, and keep evidence server rendered. Reuse architecture and content principles rather than copying Mopedo’s narrative.

Levels App was the 3rd Eye Lab internship assignment and was removed from public portfolio publication because of company ownership rights. Since 10 November 2026 `/projects/levels-app` permanently redirects to `/experience/third-eye-lab` (owner-approved, in `next.config.mjs`); never recreate the page or point the redirect at QuizWar. QuizWar is a separate independent React Native project at `/projects/quizwar`; its V2 evidence is pinned to public revision d5615500727afef56425fd358202074c2eed79ab. QuizWar V2 is frozen as the React Native/mobile benchmark, alongside Mopedo as the React/web benchmark. Do not repeatedly rewrite either case study for SEO. Reopen QuizWar only for new evidence, source changes, Search Console data, accessibility defects or substantive user feedback; put future React Native acquisition work on dedicated expertise and hire-intent pages that reference it. See `AGENTS.md` and `docs/project-case-studies.md`.

Rama Technical College of Education is a freelance project subcontracted through a friend, who managed the college relationship; Anuj did not work with the college directly, so never describe the college as his client. Scope is the homepage only. The college's content reached him through the friend; v0 was used for layout ideas only and ChatGPT only for formatting that content, and both are disclosed on the page. Never claim the complete website, plugins, hosting or other pages, and never repeat the college's own figures (students trained, employment rate) as outcomes. The only outcome is that the homepage was approved and is live.

Anuj's ChefKart employment ended on 31 October 2026 (December 2025 – October 2026). He is based in Visakhapatnam, Andhra Pradesh, India (`site.location`; spell it "Visakhapatnam", never "Vishakhapatnam", and claim no street address or office), and available to join immediately. "Vizianagaram" appears only in the historical About story (his family moved to Cheepurupalli in Vizianagaram district) and never as his current location; describe ChefKart work in the past tense and do not add `worksFor` back to the Person JSON-LD.

`/experience/chefkart` is the ChefKart professional case study (data in `features/experience/data/chefkart.ts`, content-boundary test beside it), built from the owner's case-study copy of 3 November 2026. The owner confirmed that Quick Buy and the payment architecture are his work; development-branch git attribution shows another author because of how it was merged, so keep the owner's wording. Never publish repository or internal product names (including the dashboard's), commit hashes, colleague names, endpoints, thresholds or internal screenshots. Contribution figures are owner-confirmed: #1 of 18 app contributors (35.05%), #1 of 13 website contributors (33.18%), 461 authored commits and 107,794 surviving lines across four repositories; keep "authored", not "merged". See `docs/superpowers/specs/2026-11-03-chefkart-experience-page-design.md`. Link plan (owner-approved 3 December 2026, research in `reports/ChefKart case study link strategy.md`, data in `chefkart.ts`, test beside it): one centred line link at the end of "My role", "Talk to me about a similar role" (same full-time link, `discuss_similar_role`); at the end of the last case study (Operations tools, inside its section, no heading or lead line) one row of two line links, "Discuss a React Native or React role" (`/contact?enquiry=full-time&source=chefkart`) and "View my résumé (PDF)" (hidden on phones, where the sticky bar already offers the résumé; owner request). The closing band's "Let’s talk" uses the same full-time link and keeps the résumé and the PPCROY cross-link. The owner removed the research's "On this page" section nav and "Continue exploring" list the same day; do not re-add them. Never add links inside the six case studies, links to the Shopify, WordPress, landing-page or Figma pages, or ChefKart's live website/app-store listing without the owner's request.

`/experience/ppcroy` is the PPCROY experience page (data in `features/experience/data/ppcroy.ts`, test beside it), built from the owner's copy of 7 November 2026. The role is Associate Full Stack Developer, matching the resume (updated 7 November 2026) and Experience page; "Full Stack" is a job title only and must not return to the site metadata positioning. Its Selected work section renders only when `ppcroyProjects` holds owner-verified projects; never invent client names, outcomes or metrics. Shared experience-page pieces live in `features/experience/components/experience-card-styles.tsx` and `step-chain.tsx`.

`/experience/third-eye-lab` is the public-safe internship experience page (data in `features/experience/data/third-eye-lab.ts`, test beside it), published 7 November 2026. It may explain the category-based React Native assignment, dynamic content, mobile UI/navigation, Firebase and Git fundamentals and early completion at a high level. The internship ran April–June 2024 (two months); the owner confirmed on 11 November 2026 that no additional features were delivered, so never claim them. He did finish early and used the remaining time to optimise the existing app, so the Delivery mindset copy ("then went further", "used to go further", improving the experience) is accurate and should stay. Do not expose source, internal screenshots, invented feature details or product metrics, and never imply that QuizWar is the company assignment or a renamed version of it.

`/react-developer` is the single hire-intent page for both full-time React roles and freelance React projects (published 20 November 2026, data in `features/react-developer/data/react-developer.ts`, content-boundary test beside it). Do not split it into near-identical React, React.js or freelance pages. Its copy keeps ChefKart as team contributions and Mopedo as an independent frontend demo, and makes no rate, tenure, testimonial or activity-metric claims in its own copy (no commit counts or contributor rank); the shared team recommendation (see the Team recommendation note) is the one exception, added at the owner's request on 3 December 2026. The owner-approved `site.availability`, `site.openTo` and `site.location` appear on the full-time path only; never imply immediate freelance capacity, hours, relocation or remote terms. Its text is not wrapped in scroll-reveal animations, so `CenteredSectionHeader` and `FaqSection` are used with `reveal={false}`. Inbound links come from `config/hire-pages.ts`, the single list of published hire-intent pages: it feeds the footer "Hire Me" column and the shared `HirePageLinks` sentence in the Skills and Experience intros. When a new hire page (for example React Native Developer or Frontend Developer) is published, add one entry there after its route and sitemap entry exist (`config/hire-pages.test.ts` enforces this); never list unpublished pages. Do not add links inside the frozen Mopedo/QuizWar case studies or edit the homepage body for these pages.

Enquiry context (`features/contact/enquiry.ts`): the page's buttons link to `/contact?enquiry=full-time|freelance&source=react-developer`. Only the dedicated Contact page shows the editable "What is this about?" selector (`ContactSection showEnquiryType`); the homepage form keeps its fields and submits the defaults. The selector is prefilled after hydration by a render-nothing `useSearchParams` child in its own Suspense boundary, so `/contact` stays static; it re-applies the full context (missing, unknown or repeated values fall back to general/direct) only when the `enquiry`/`source` params change. The Zod schema defaults absent fields and rejects values outside the allowlist. A successful send reports `contact_submitted` with `enquiry_type` and `entry_source` (an editable entry hint, not acquisition attribution) and the owner email labels both; never add form content or URLs to analytics.

`/react-native-developer` (React Native Developer for Hire) is the second hire-intent page (implemented 21 November 2026 from the owner's brief of that date, data in `features/react-native-developer/data/react-native-developer.ts`, content-boundary test beside it). One page serves full-time roles and freelance projects; do not add separate freelance, plural or city pages. Evidence is ChefKart's customer app (past employment, a team contribution, payments wireframe captioned as an illustration) and QuizWar (independent React Native CLI app, public source, no store release). Never claim rates, years, client counts, downloads, store releases, Expo/EAS, native Swift/Kotlin modules, backend ownership or verified Android/iOS release parity; this page is a mobile specialisation and does not change the Software Engineer / Frontend Developer identity. Its contact links use the `react-native-developer` enquiry source. Both hire pages render through the shared `features/hire-pages/` module (`HireHero`, `HirePageSectionsView`, `HirePageClosing`, `hirePageMetadata`/`hirePageJsonLd`, `hireOgImage`); keep page copy in each feature's data module and layout changes in the shared module, and regression-check both pages after changing it.

`/frontend-developer` (Frontend Developer for Hire) is the third hire-intent page (implemented 21 November 2026 from the owner's brief of that date, data in `features/frontend-developer/data/frontend-developer.ts`, content-boundary test beside it). Its purpose is responsive websites, design implementation, interface behaviour and scoped website improvements; React application/dashboard depth stays on `/react-developer` (linked from the third capability card and an FAQ) and mobile apps on `/react-native-developer`. Do not canonicalise it to the React page, remove frontend wording from other pages, or add separate freelance, spelling-variant or city pages. Evidence: ChefKart web interfaces (past employment, team contribution, city-page illustration), Rama Technical College (freelance WordPress/Elementor homepage arranged through a friend who managed the college relationship; never the college as his client, never other pages, portals, plugins or hosting) and Rekha Maa Ki Rasoi (independent family-business WordPress/Elementor website on a premium theme; no custom React/theme/PHP/CSS/JS claims, demo ratings and testimonials are never endorsements). The shared `WorkItem.kind` therefore also allows "Freelance homepage" and "Independent family-business website", and `Capability.link` puts one crawlable inline link inside a card body. Contact links use the `frontend-developer` enquiry source. With three entries in `config/hire-pages.ts`, the Skills/Experience sentence reads "…as a React developer, React Native developer or frontend developer for hire." All three hire pages share the global layout, so regression-check each after shared changes. Measurement plan: record the production release date, inspect indexing, then compare equal 28-day Search Console periods for relevant non-branded frontend hiring queries across `/frontend-developer`, `/`, `/about` and `/react-developer` (clicks moving from one page to another are not net growth); qualified enquiries by `entry_source` are the business outcome, call taps and resume clicks only supporting signals.

`/shopify-developer` (Shopify Developer for Hire) is the fourth hire-intent page (implemented 21 November 2026 from the owner's research-revised brief of that date, data in `features/shopify-developer/data/shopify-developer.ts`, content-boundary test beside it). It covers Shopify storefront development, Liquid/theme customization, product interactions, collection and product-page presentation and scoped storefront redesign; React, frontend and React Native work stay on their own pages, and the Software Engineer / Frontend Developer identity is unchanged. Do not add hire-Shopify, freelance-Shopify, Liquid-developer, city or keyword-variant pages. Evidence (owner statements, not an independent code audit): PhoolKalaa (https://phoolkalaa.in/), a Shopify website developed end to end for a direct client — never infer a theme built from scratch, custom checkout, apps/integrations, a Liquid scope or sales results; Phoria Jewellery (https://www.phoriajewellery.com/), a freelance engagement where Phoria was NOT a direct client (intermediary unnamed) — Liquid for combo/ring-stack products, letter-charm selection, sticky product bar, collection layouts/cards/banners, the "Layer Up" carousel and product-page layouts/details, never a complete store. Neither is PPCROY work; Liquid generates markup and is never said to run browser interactions alone; the stores' product reviews are not testimonials. Never claim certification, Partner status, Plus, custom apps, checkout extensions, migrations, ERP, headless/Hydrogen, client counts, years, rates or measured results. Its two screenshots (`public/project-case-studies/shopify/`) were captured 21 November 2026 from each store's published `main` theme with no preview, admin, account or cart views; recapture the same way if refreshed. Contact links use the `shopify-developer` enquiry source; the technologies section lists only owner-confirmed tools (21 November 2026): Shopify, Liquid, HTML, CSS, JavaScript, JSON templates, theme editor, Shopify CLI, Git and GitHub for theme work, plus metafields, collections and filters, Shopify apps, payments and shipping, and SEO settings for store setup; never add Storefront API/GraphQL, Hydrogen/headless, app development, checkout extensions/Functions or Plus without evidence. With 15 tiles the owner chose a short two-sentence Tools intro (main terms plus one mention per group) over naming every tool; the tiles keep each name as server-rendered text. With four entries in `config/hire-pages.ts`, the Skills/Experience sentence reads "…as a React developer, React Native developer, frontend developer or Shopify developer for hire." Measurement plan: `docs/seo-audit.md`.

`/wordpress-developer` (WordPress Developer for Hire) is the fifth hire-intent page (implemented 21 November 2026 from the owner's research-revised brief of that date, data in `features/wordpress-developer/data/wordpress-developer.ts`, content-boundary test beside it). It covers WordPress business websites, Elementor pages and landing pages, theme styling/page redesign after reviewing the existing setup, and enquiry forms/launch setup within an agreed scope; it is a Next.js page, never a WordPress build. Do not add Elementor, freelance-WordPress, hire-WordPress or city pages. Evidence reuses the canonical Rekha and Rama project records, screenshots and `ProjectLinks`: Rekha Maa Ki Rasoi is an independent family-business website from his mother's homemade-food idea (content, visual direction, WordPress/Elementor on a premium theme foundation, forms, plugins, domain, hosting, deployment; never a custom-coded theme, paid client engagement, results or its demo testimonials/ratings); Rama Technical College is a freelance homepage only, arranged through a friend who managed the college relationship (never a direct client, the whole site, portals or admissions). Never advertise custom PHP applications, bespoke plugins, custom Elementor widgets, ACF/Gutenberg engineering, headless WordPress, WooCommerce, malware removal, migrations or maintenance retainers, and add no rates, tenure, certifications, logos, testimonials, response times, support periods or metrics. Technologies list 15 owner-confirmed tools (21 November 2026): WordPress, Elementor, Elementor Pro, WordPress themes, WooCommerce, HTML, CSS, plugins, contact forms, SEO plugins, responsive settings, domain and hosting, Site Kit and Analytics, backups and performance, and Figma, with plugins and hosts named generically because no specific product was confirmed. WooCommerce is a known tool only: neither project is a store, so it never appears as a service, project or result. The freelance card ends with the quotable "Freelance WordPress developer in India for …" footnote. Its anchors follow the brief (`#work`, `#services`, `#work-together`, `#process`, `#technologies`, `#faqs`) through the optional shared `id`/`faqId` overrides; the process section has no line button. Contact links use the `wordpress-developer` enquiry source. With five entries in `config/hire-pages.ts`, the Skills/Experience sentence reads "…as a React developer, React Native developer, frontend developer, Shopify developer or WordPress developer for hire." Measurement plan: `docs/seo-audit.md`.

`/landing-page-development` (Landing Page Development Services, implemented locally 21 November 2026, same date rule) is a SERVICE page on the same shared layout, from the owner's research-revised brief of that date (data in `features/landing-page-development/data/landing-page-development.ts`, content-boundary test beside it). It offers React and WordPress/Elementor landing pages for launches, services and campaigns; do not add separate React, WordPress, Elementor or city variants. Deliberate differences: the H1 names the service, the project enquiry leads (`primary="freelance"` on `HireHero` and `HirePageClosing`, freelance card first), Services contains an accessible React/WordPress comparison table (`capabilities.comparison`), and Selected work ends with a ChefKart team-contribution sentence (`work.note`). Evidence is Mopedo (independent React frontend demo, never a working business or measured campaign) and Rekha Maa Ki Rasoi (independent family-business WordPress/Elementor site on a premium theme, never a paid client project or campaign result); WordPress work is never attributed to React. PPCROY has NOT cleared its agency client landing pages: never publish their names, URLs, logos, screenshots, Figma files, details or the owner-reported 10+ count (not even anonymised), and keep those names out of committed tests too. No advertising management, CRO experiments, CRM integrations, guaranteed scores, prices, turnaround, testimonials or totals; see `features/landing-page-development/data/landing-page-development.test.ts`. Its contact links use the `landing-page-development` enquiry source; both enquiry buttons keep their own analytics ids (`discuss_freelance_project`, `discuss_full_time_role`) whatever the order, via `features/hire-pages/enquiry-actions.ts` (tested; role pages keep the full-time-first default). Technologies are 15 tools already documented elsewhere on the site, chosen by the owner on 21 November 2026: React, Next.js, JavaScript, TypeScript, Tailwind CSS, HTML, CSS, Figma, Git, WordPress, Elementor, Elementor Pro, contact forms, responsive settings, and Site Kit and Analytics; REST APIs, Redux, WooCommerce and SEO/performance plugins are deliberately left off (integrations and guaranteed results are outside the standard service). A list of three to six tiles renders as rows of three. With six entries in `config/hire-pages.ts` (role "landing page developer"), the Skills/Experience sentence ends "…WordPress developer or landing page developer for hire." Measurement plan: `docs/seo-audit.md`.

`/figma-to-website` (Figma to Website Development Services, implemented locally 21 November 2026, same date rule) is a second SERVICE page on the shared layout, from the owner's research-revised brief of that date (data in `features/figma-to-website/data/figma-to-website.ts`, content-boundary test beside it). Its intent is implementing a supplied Figma design in React, HTML/CSS/JavaScript or WordPress with Elementor; it is not a converter, tutorial or platform directory, and there are no Figma-to-React, Figma-to-WordPress, city or keyword-variant routes. Like the landing-page service it leads with the project enquiry (`primary="freelance"`, freelance card first). It adds three optional shared pieces: `capabilities.choices` (rendered as its own "Platform choice" section after Services, `#platform-choice`: centred header, each platform described once in a full-width homepage card of three columns, the closing sentence, then the React/WordPress links and the project enquiry in one row, reported in section `platform_choice`; Services then has no line button, and its eyebrow is shortened to "Services" at the owner's request), `designDetails` (the text-led "Design details" section between Services and Engagement: a compact dark "design canvas" in the hero palette, black in both themes via the `dark` class: the shared centred header as on Process (heading with an optional `titleAccent` in the hero gradient, intro below), then the four details as Figma-like frames in one row (frame-name label, token-drawn visual on a dotted artboard, heading and text; selection handles and a violet outline on hover), 2×2 on tablets and a keyboard-scrollable snapping swipe row with a peek on phones, and the closing promise centred at the end; all copy server-rendered, no client JavaScript) and `closing.note` (one inline-link sentence under the closing buttons, here to `/landing-page-development`); `engagement.title` is also overridable. Seven or eight technology tiles render as centred rows. Its Technologies section lists ten tools chosen by the owner on 21 November 2026, all documented elsewhere on the site: Figma, React, JavaScript, Tailwind CSS, styled-components, HTML, CSS, WordPress, Elementor and Elementor Pro (two rows of five, intro naming each); Next.js (not a service target here), Webflow, store, integration, SEO and AI tools stay off. Evidence is Mopedo (independent React demo Anuj designed and built; never a business, a supplied-Figma client project or a result) and Rekha Maa Ki Rasoi (independent family-business WordPress/Elementor site on a premium theme; never custom-coded, a paying client or a verified conversion increase), with no invented Figma files or before/after comparisons. Design refinement is optional and agreed before implementation; no awards, UX research, usability testing, certifications, unlimited revisions, prices, turnaround, support or conversion claims, and visitors are never asked for Figma access tokens or passwords. The PPCROY agency boundary applies here too (no client names, URLs, logos, screenshots, design assets or the 10+ count, not even anonymised, and none in committed tests). Contact links use the `figma-to-website` enquiry source; its `config/hire-pages.ts` role is "Figma-to-website developer", so the Skills/Experience sentence ends "…landing page developer or Figma-to-website developer for hire." Measurement plan: `docs/seo-audit.md`.

`/hire` (Web & Mobile Developer for Hire, nav label "Hire Me", implemented locally 21 November 2026, same date rule) is the central overview, from the owner's brief of that date (data in `features/hire/data/hire.ts`, test beside it). It helps a visitor choose one of the seven specialist pages or enquire directly; detailed targeting stays on those pages, whose URLs keep their paths (never move them under `/hire` or add `/hire-me` or `/services` duplicates). Its service links come only from `config/hire-pages.ts`: `serviceSummaries` is keyed by registry route and `serviceEntry` throws for an unpublished route; `/hire` is NOT a registry entry, so it never lists itself (the footer "Hire Me" heading links to it instead). Sections: shared `HireHero` (`primary="freelance"`), section nav (hidden on phones), Expertise (all seven lift cards in one section at the owner's request: React, React Native, frontend, Shopify, WordPress, then landing page and Figma, as a 4 + 3 grid from lg with one stretched descriptive link each, then the direct project enquiry; the brief's separate Project services section was merged into it), Selected work (the case studies' "Continue exploring" section, `MoreProjects` with props, at the owner's request: QuizWar, Mopedo and Rekha (the site-wide project order) with visible scope labels and the shared project buttons, then the PhoolKalaa/Phoria sentence and a link to `/shopify-developer`), shared `WorkWithMe` and three-step `Approach`, then `HirePageClosing`. Anuj is one developer: no agency, team, marketplace, full-stack, backend, native Swift/Kotlin, prices, turnaround, response times, ratings, downloads or results; PPCROY client work stays out. Contact links use the `hire` enquiry source. OG/Twitter use the optional `HirePageMeta.social` wording ("Hire Anuj Dhanuka"). With the extra header item the desktop navigation starts at xl (1280px); between 1024 and 1279px the container is 976px, too narrow for the row, so those widths use the menu sheet. Measurement plan: `docs/seo-audit.md`.

Hire breadcrumbs (owner request, 21 November 2026): each of the seven specialist pages reads Home / Hire Me / page, visibly and in its `BreadcrumbList` JSON-LD, from one source (`hireBreadcrumbParents` in `config/hire-pages.ts`, used by `HireHero` through its `page` prop and by `hirePageJsonLd`). Google recommends breadcrumbs that reflect a typical user path rather than the URL, so the URLs stay flat; never move the pages under `/hire/`. `/hire` itself reads Home / Hire Me. Short page names only ("React Developer", "WordPress Developer", "Figma to Website").

Team recommendation (owner-approved copy, 3 December 2026): `features/portfolio/components/recommendation.tsx` (copy and per-page links in `features/portfolio/data/recommendation.ts`, test beside it) appears on the homepage, the ChefKart case study and all eight hire pages, and nowhere else. On the homepage it sits between Featured Product Work and Skills (primary link to `/experience/chefkart`, `explore_chefkart_work`). On the ChefKart case study (owner request, 3 December 2026) it sits after "My role", whose ownership claim the quote answers, and it has a single primary button, "Read the original recommendation" (owner request, 3 December 2026; `primary: null` in the data module), with no internal link. On every hire page (`/hire` and the seven specialist pages; React on 3 December 2026, the rest the same day at the owner's request) it sits right after Selected work, with the homepage's link to `/experience/chefkart`: `HirePageSectionsView` renders it for the seven specialist pages, and `app/hire/page.tsx` places it after its Selected work. This real, linked recommendation is the one exception to the hire pages' "no testimonials" rules; their own copy still makes no testimonial, rating or endorsement claims, and the quote must never be presented as endorsing React, React Native, Shopify, WordPress, landing-page or Figma work, or freelance services. It quotes Aman Gupta, ChefKart co-founder and CTO, word for word from his public LinkedIn post, linked as the source (new tab, `read_original_recommendation`). It is a server component with no scroll-reveal, designed as a dark spotlight band on the shared `HeroBackground`: story and links on the left, a glass quote card on the right, with "ownership" and "accountability" in the hero gradient (words unchanged). Never imply he endorsed a technology, freelance service or results, never add Review/AggregateRating structured data, a LinkedIn embed, screenshot, photo, rating or logo, and do not add it to any other page without the owner's request. Placement research (46 sources, 3 December 2026) is in `reports/Testimonial placement on portfolio homepage.md`.

## Blog

`/blog` lists posts and `/blog/customize-shopify-product-page` is the first article (implemented locally 4 December 2026 from the owner-approved article package; move `published`/`lastModified` in `features/blog/data/posts.ts` to the real release day if it ships later, and change `lastModified` only after a substantive revision). Post metadata lives in `features/blog/data/posts.ts`, the body is a server component in `features/blog/articles/`, reading elements (sections, links, callouts, the stacked-on-phones decision table, table of contents) in `features/blog/components/`, metadata and JSON-LD (WebPage + BlogPosting + BreadcrumbList referencing the root Person/WebSite; no FAQPage) in `features/blog/seo.ts`. No CMS. The product-page article's jewellery-store example stays anonymous: never add Phoria's (or any client's) name, URL, logo, screenshots, code or feature list to that article, its metadata, schema, social image or alt text; project evidence stays on `/shopify-developer`, which links back from its theme-customization FAQ. The second article, `/blog/shopify-website-cost-india` (implemented locally 6 December 2026, same date rule), is the one explicit exception (owner approval of that date): its body names PhoolKalaa (developed end to end for a direct client) and Phoria Jewellery (a separate freelance engagement on focused storefront and Liquid features; never a direct client or the complete store), and those names stay out of its metadata, schema, social image, alt text and listing card. Its Shopify plan prices, the ₹20 introductory offer, the Shopify Payments country list, the third-party fee rules and Razorpay's rate were checked on 6 December 2026 (`pricingChecked` and `shopifyPlans` in the article module; the worked-example totals are computed from them and tested); recheck them before release and after any provider price change, and update the copy, `pricingChecked` and `lastModified` together. Its ₹50,000 development figure is a labelled hypothetical, never Anuj's rate. Articles share `ArticleTable` (real table from md, stacked labelled cards on phones, numeric columns, total rows) for data tables. The article is informational; `/shopify-developer` is the hiring destination (in-article links and the closing button report `view_shopify_developer_page` through the existing CTA tracker). The footer Quick Links and the mobile menu sheet carry "Blog" (`mobileOnly` in `components/layout/navbar.tsx`); the desktop row (from xl) does not, because it is already full at 1280px. The listing card is one real link named by the post title (no stretched-link overlay); cards stack one per row on phones and tablets and sit two per row from lg across the full container width like other sections, equal height per row with the date and "Read the guide" pinned to the bottom (owner request, 6 December 2026). From xl the table of contents sits in the left column of a symmetric three-column grid so the article stays centred, and sticks below the header until the article ends, highlighting the section being read (`toc-scroll-spy.tsx`: a render-nothing client component that sets `aria-current` on the server-rendered sidebar link, passive rAF-throttled scroll listener, xl only) (owner request, 6 December 2026); between lg and xl it is a panel above the article, below lg a collapsed disclosure. Sticky normally fails site-wide because the global `overflow-x: hidden` on html/body makes body a scroll container (the reason `lg:sticky` on About does not stick); the article's `data-sticky-toc` aside switches body to `overflow-x: clip` from xl on that page only (`app/globals.css`). Do not change the global rule for this.

## Hire-intent page pattern

`/react-developer` (React Developer for Hire) is the approved reference for role pages aimed at recruiters and freelance clients; future pages (React Native Developer, Frontend Developer) follow it. Use the project skill `.claude/skills/hire-intent-page/SKILL.md` for the full recipe. Key rules:

- Confirm each new route with the owner first (`config/hire-pages.ts` assumes `/<role>-developer`; `docs/project-case-studies.md` lists older alternatives). Build section by section with desktop and phone screenshots and owner approval.
- Section order: hero (one intro paragraph, then the full-time and freelance buttons, then linked facts; no "Explore my work") → section nav (hidden on phones) → Selected work (editorial `01` dividers, 50/50, no cards or image frames, text no taller than image) → team recommendation (shared dark band, rendered automatically) → What I can help you build (centred homepage-Skills header, 4 lift cards) → Two ways to work with me (tinted, subgrid-aligned path cards) → How we can approach your project (desktop card with 4 columns; phone timeline with homepage Experience feel) → Technologies (quotable sentence + brand-icon tiles) → FAQ (`grid={false}`, intro line) → closing CTA (44px buttons).
- Homepage feel everywhere; never grid ("check") backgrounds; no scroll-reveal on text; no em dashes in headings; only documented claims; availability on the full-time path only.
- Inbound links: one entry in `config/hire-pages.ts` (label = exact H1) feeds the header Hire Me dropdown, the `/hire` overview and the Skills/Experience `HirePageLinks` sentence (the footer "Hire Me" column is a fixed short list, `footerHireLinks`: the five role pages by short name plus "View all hiring options" → `/hire`; add a future role page there by hand if it belongs in the footer); add it only after the route and sitemap entry exist.
- Before hand-off verify Googlebot/no-JavaScript readability and GA4 events with a dummy measurement ID and mocked contact API, plus the standard checks.

Rekha Maa Ki Rasoi is the UI/UX + WordPress/Elementor + small-business website benchmark. Its premium theme foundation, lack of custom code, owner-created visual direction/copy/food photography, end-to-end deployment ownership and unquantified inbound-enquiry outcome are deliberate evidence boundaries. Never treat its demo testimonials or 4.3-star display as real reviews, and never publish March 2026 as a verified launch month.
