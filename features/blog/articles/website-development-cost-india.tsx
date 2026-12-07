import {
  ArticleSection,
  ArticleTable,
  Callout,
  H3,
  InternalLink,
  OL,
  P,
  ReviewNote,
  SourceLink,
  Strong,
  UL,
  type ArticleTableRow,
  type TocItem,
} from "@/features/blog/components/article-elements"
import { getCaseStudyProject, projectPath } from "@/features/projects/project-details"

// "Website Development Cost in India": the owner's article of 7 December 2026, for Indian business owners
// comparing website quotes. The publishing metadata lives in features/blog/data/posts.ts. It stays distinct
// from the Shopify cost guide, which it links for online stores.
//
// Editorial boundary: the provider figures are those providers' own published offers or estimates, never an
// independent market average, a band a project will fit or Anuj's price list. Rekha Maa Ki Rasoi is an
// independent family-business WordPress/Elementor project, never a paid external client, with no budget or
// outcome. No rates, client budgets, leads, sales, revenue, testimonials or ranking guarantees.
//
// Time-sensitive facts were checked against the linked pages on 7 December 2026 (`pricingChecked`). Recheck
// them before release and at each substantive update; change the copy, `pricingChecked` and the post's
// lastModified together.

export const pricingChecked = { iso: "2026-12-07", label: "7 December 2026" } as const

const sources = {
  makos: "https://www.makosdigital.in/website-development-pricing",
  struxa: "https://struxa.in/pricing/?region=india",
  brightcode: "https://withbrightcode.com/insights/website-development-cost-india",
  namecheap:
    "https://www.namecheap.com/support/knowledgebase/article.aspx/10840/2201/com-price-change-november-1-2026/",
  wordpress:
    "https://wordpress.org/documentation/article/difference-between-wordpress-org-and-wordpress-com/",
  seoStarter: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  siteMove: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
} as const

export const articleSources: readonly { href: string; title: string; publisher: string }[] = [
  { href: sources.makos, title: "Website development pricing", publisher: "Makos Digital" },
  { href: sources.struxa, title: "Pricing (India)", publisher: "STRUXA" },
  {
    href: sources.brightcode,
    title: "What website development actually costs in India",
    publisher: "Brightcode",
  },
  { href: sources.namecheap, title: ".com price change, 1 November 2026", publisher: "Namecheap" },
  {
    href: sources.wordpress,
    title: "WordPress.com vs. WordPress.org",
    publisher: "WordPress.org Documentation",
  },
  { href: sources.seoStarter, title: "SEO Starter Guide", publisher: "Google Search Central" },
  {
    href: sources.siteMove,
    title: "Site moves with URL changes",
    publisher: "Google Search Central",
  },
]

const rekhaProject = getCaseStudyProject("rekha-maa-ki-rasoi")
if (!rekhaProject) throw new Error("The website cost guide needs the published Rekha Maa Ki Rasoi case study")
export const rekhaCaseStudyPath = projectPath(rekhaProject)

export const shopifyCostGuidePath = "/blog/shopify-website-cost-india"
const contactCta = "contact"

export const articleToc: readonly TocItem[] = [
  { id: "how-much-it-costs", label: "How much it costs" },
  { id: "cost-at-a-glance", label: "Website cost at a glance" },
  { id: "what-a-quote-covers", label: "What a quote covers" },
  { id: "main-costs", label: "The main costs, separated" },
  { id: "platform-cost-models", label: "WordPress, custom code or Shopify" },
  { id: "example-briefs", label: "Three example briefs" },
  { id: "real-example", label: "A real example of scope" },
  { id: "quote-worksheet", label: "Quote comparison worksheet" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "next-step", label: "The practical next step" },
  { id: "sources", label: "Sources" },
]

const glanceRows: readonly ArticleTableRow[] = [
  {
    cells: [
      "Single landing page",
      "One focused offer, mobile layout, enquiry action, testing",
      "A page built from a supplied design and copy is a different quote from strategy, design and copywriting.",
    ],
  },
  {
    cells: [
      "Starter business website",
      "A few service pages, contact details and a theme or template adapted to your brand",
      "Public package prices can start below ₹20,000, but compare inclusions and renewal terms.",
    ],
  },
  {
    cells: [
      "Custom business website",
      "Original visual direction, page structure, content work, responsive implementation, forms, analytics and handover",
      "Published agency estimates often move into the tens of thousands or lakhs as scope grows.",
    ],
  },
  {
    cells: [
      "Online store",
      "Catalogue, product pages, checkout, payments, shipping and order workflows",
      <>
        Add recurring platform, app and transaction charges; see the separate{" "}
        <InternalLink href={shopifyCostGuidePath}>Shopify website cost guide</InternalLink>.
      </>,
    ],
  },
  {
    cells: [
      "Web application",
      "Accounts, dashboards, custom workflows, databases or integrations",
      "Request a requirements-led estimate. A brochure-site package is not a comparable benchmark.",
    ],
  },
]

const platformRows: readonly ArticleTableRow[] = [
  {
    cells: [
      "WordPress / Elementor",
      "Your team needs to edit service pages, articles and images in a familiar CMS",
      "Hosting, theme or plugin licences, customisation, updates and backup responsibility",
    ],
  },
  {
    cells: [
      "React-based or other custom-coded frontend",
      "The design or interactions need more specific implementation, or the site connects to existing systems",
      "Design and build scope, CMS or editing workflow, deployment, forms, maintenance and integrations",
    ],
  },
  {
    cells: [
      "Shopify",
      "The primary job is selling products through a managed commerce platform",
      "Subscription, theme, apps, product setup, payment fees and custom storefront work",
    ],
  },
  {
    cells: [
      "Hosted site builder",
      "You need a simpler site and prefer a bundled editor and hosting plan",
      "Renewal pricing, design flexibility, migration and ownership/export options",
    ],
  },
]

export const worksheetQuestions = [
  "What should the site help visitors do?",
  "New website or redesign? Existing URL?",
  "Which pages and distinct page layouts?",
  "Who provides copy, photos, logo and brand direction?",
  "Template adaptation or original design? How many revisions?",
  "Do you need CMS editing, blog or multiple languages?",
  "Forms, booking, payments, CRM or other integrations?",
  "Existing content or URLs to migrate?",
  "Domain, hosting, licences and accounts owned by whom?",
  "What must be tested before launch?",
  "Who will maintain it, and at what fee?",
  "Target launch date and budget range?",
] as const

// A written-answer blank: a ruled line on screen, announced as an answer to fill in.
function AnswerBlank() {
  return (
    <>
      <span
        aria-hidden="true"
        className="inline-block h-4 w-32 border-b border-gray-400 dark:border-gray-600"
      />
      <span className="sr-only">your answer</span>
    </>
  )
}

const worksheetRows: readonly ArticleTableRow[] = worksheetQuestions.map((question) => ({
  cells: [question, <AnswerBlank key="answer" />],
}))

export function WebsiteDevelopmentCostIndiaArticle() {
  return (
    <>
      <ReviewNote>
        <Strong>
          Pricing checked: <time dateTime={pricingChecked.iso}>{pricingChecked.label}</time>.
        </Strong>{" "}
        Published prices are examples from the named providers and may change; check their pages before
        comparing quotes.
      </ReviewNote>

      <ArticleSection id="how-much-it-costs" title="How much does website development cost in India?">
        <P>
          For a small business in India, the honest answer is{" "}
          <Strong>the price depends on what the website must do and what the quote includes</Strong>. A
          five-page template setup and a five-page site with original design, copy, enquiry tracking and
          integrations are different projects, even though both have five pages.
        </P>
        <P>
          Current public examples show the spread.{" "}
          <SourceLink href={sources.makos}>Makos Digital lists a five-page package at ₹9,999</SourceLink>,
          with domain setup and first-year hosting listed as included.{" "}
          <SourceLink href={sources.struxa}>
            STRUXA says India website implementation starts at ₹19,900 before GST
          </SourceLink>
          , with third-party charges separate.{" "}
          <SourceLink href={sources.brightcode}>
            Brightcode says website quotes in India span from ₹25,000 template installs to ₹15 lakh custom
            builds
          </SourceLink>
          . These are each provider’s published offers or estimates; their deliverables differ. They are{" "}
          <Strong>not a national average</Strong>, a promise that your project will fit one band, or my own
          pricing.
        </P>
        <P>For a useful first budget, separate these three numbers:</P>
        <Callout label="Budget formula">
          <p>
            <Strong>
              Year-one cost = one-time design and development + first-year domain, hosting and software + any
              launch services.
            </Strong>
          </p>
          <p className="mt-2">
            <Strong>Year-two cost = renewals + maintenance and support + any new work.</Strong>
          </p>
        </Callout>
        <P>
          If you sell online, also add payment, platform and app fees. If you buy ads or ongoing SEO, budget
          those separately from the website build.
        </P>
      </ArticleSection>

      <ArticleSection id="cost-at-a-glance" title="Website cost at a glance">
        <ArticleTable
          caption="Website scopes and how to read published prices for each"
          columns={[
            { label: "Scope" },
            { label: "What you are buying" },
            { label: "How to read published prices" },
          ]}
          rows={glanceRows}
        />
        <P>
          <Strong>The quickest way to compare quotes:</Strong> give every provider the same brief, then ask
          each to separate build fees, third-party costs and post-launch support.
        </P>
      </ArticleSection>

      <ArticleSection id="what-a-quote-covers" title="What does the development quote actually cover?">
        <P>A website quote should name deliverables, not just a page count. Ask whether it includes:</P>
        <OL>
          <li>
            <Strong>Discovery and structure:</Strong> Who defines the site’s goals, audience, page map and
            calls to action?
          </li>
          <li>
            <Strong>Design:</Strong> Is this a supplied template, a customised theme or an original design?
            How many page types and revision rounds?
          </li>
          <li>
            <Strong>Content:</Strong> Who writes, edits and uploads copy? Who supplies photography, product
            information and legal text?
          </li>
          <li>
            <Strong>Development:</Strong> Which pages and interactions are included? Are mobile layouts,
            forms, CMS editing and integrations specified?
          </li>
          <li>
            <Strong>Technical setup:</Strong> Domain, hosting, SSL, email, analytics, Search Console, backups
            and redirects: who buys, configures and owns each account?
          </li>
          <li>
            <Strong>Testing and launch:</Strong> Which browsers and devices are checked? Who tests form
            delivery, links, tracking and the live site?
          </li>
          <li>
            <Strong>Handover and support:</Strong> What documentation or training is included? How long are
            defects fixed after launch, and what counts as new work?
          </li>
        </OL>
        <P>
          A cheap quote may be a good choice when the business needs a simple online presence and provides
          finished content. A more expensive quote may be reasonable when it includes original design, copy,
          migration, integration work and careful testing. Neither price tells you enough on its own.
        </P>
      </ArticleSection>

      <ArticleSection id="main-costs" title="The main costs, separated">
        <H3>1. Design and development: usually the largest variable</H3>
        <P>
          The main cost is the work needed to turn a brief into a working site. Scope changes the estimate
          more than a technology label alone. Reusing an appropriate theme can reduce design and build time. A
          custom layout, several page templates, animations or bespoke product interactions can increase it.
          So can content migration, CRM connections, multilingual content and complex forms.
        </P>
        <P>
          <Strong>Ask for a deliverables list:</Strong> number of distinct page templates, pages to populate,
          revision rounds, integrations, launch tasks and exclusions. This makes the quote testable. If the
          scope changes, ask for a written change estimate before work continues.
        </P>

        <H3>2. Domain: check renewal as well as registration</H3>
        <P>
          A domain is the address people type to reach your website. Registration and renewal are recurring
          costs. Introductory prices can differ from later renewals, and extensions or premium names can vary
          widely. For example,{" "}
          <SourceLink href={sources.namecheap}>
            Namecheap announced a regular .com price of US$15.98 for registration and US$19.98 for renewal
            from 1 November 2026, excluding its ICANN fee
          </SourceLink>
          . That is <Strong>one registrar’s USD example</Strong>, not a fixed price in rupees or a quote for
          your chosen name.
        </P>
        <P>
          Put the domain in an account your business controls. Confirm who will receive renewal reminders and
          what happens if the development relationship ends.
        </P>

        <H3>3. Hosting or platform subscription</H3>
        <P>
          Self-hosted WordPress needs hosting. A custom-coded site also needs a suitable deployment platform
          and may need additional services such as a CMS, forms or database. A hosted website builder or
          Shopify may bundle hosting into its subscription. Compare{" "}
          <Strong>the renewal price and billing term</Strong>, not only a first-year promotion.
        </P>
        <P>
          <SourceLink href={sources.wordpress}>WordPress software is free and open source</SourceLink>, but
          that does not make a professionally built WordPress site free. Hosting, premium themes or plugins,
          design, development and upkeep can still cost money. WordPress.com is a separate hosted service with
          its own plans.
        </P>

        <H3>4. Paid themes, plugins, apps and tools</H3>
        <P>
          A theme, form tool, scheduling system, email service or premium plugin may be a one-time purchase,
          annual licence, monthly subscription or usage charge. Ask for a line-item list with each vendor,
          licence holder, billing frequency and renewal price. Also ask whether a proposed feature needs a
          paid tool at all.
        </P>

        <H3>5. Maintenance and content changes</H3>
        <P>
          After launch, a site may need software updates, backups, security checks, content edits, support and
          periodic testing. For WordPress, clarify who updates the core, themes and plugins and who checks
          that those changes did not break the site. For a coded site, ask who maintains dependencies, hosting
          configuration and third-party integrations. These tasks differ from writing new pages or running a
          marketing campaign.
        </P>
        <P>
          A maintenance contract should say{" "}
          <Strong>what is included, response time, backup ownership and the cost of extra work</Strong>. Do
          not assume “one year support” includes unlimited redesigns.
        </P>

        <H3>6. Marketing and measurement</H3>
        <P>
          Basic technical setup can be part of a website build: readable page titles, clear navigation,
          accessible content, a sitemap where appropriate, and working analytics. Ongoing SEO research,
          content production, link earning and advertising are separate scopes.{" "}
          <SourceLink href={sources.seoStarter}>Google’s SEO Starter Guide</SourceLink> explains that
          easy-to-read, well-organised content and pages Google can access as visitors do help search engines
          understand a site, and it is clear that there is no secret that automatically ranks a site first. No
          developer can guarantee a Google ranking.
        </P>
        <P>
          Ask who configures GA4 and Search Console, what lead actions are tracked, and whether a test enquiry
          was verified after launch. A page view is not proof that the contact form works.
        </P>
      </ArticleSection>

      <ArticleSection
        id="platform-cost-models"
        title="WordPress, custom code or Shopify: which cost model fits?"
      >
        <ArticleTable
          caption="Website platforms, when each is often sensible and the main cost questions"
          columns={[{ label: "Option" }, { label: "Often sensible when" }, { label: "Main cost questions" }]}
          rows={platformRows}
        />
        <P>
          The best platform is the one that supports the business workflow and that someone can realistically
          maintain. A custom frontend is not automatically better for search. A WordPress site is not
          automatically cheap once design and ongoing work are included. Shopify is useful for a store, but a
          service business should not pay for commerce features it does not need.
        </P>
        <P>
          I work across{" "}
          <InternalLink href="/wordpress-developer" cta="view_wordpress_developer_page">
            WordPress development
          </InternalLink>
          ,{" "}
          <InternalLink href="/frontend-developer" cta="view_frontend_developer_page">
            frontend development
          </InternalLink>{" "}
          and{" "}
          <InternalLink href="/shopify-developer" cta="view_shopify_developer_page">
            Shopify development
          </InternalLink>
          . I would select the build approach after understanding the content, interactions and editing needs,
          not because one platform sounds more impressive.
        </P>
      </ArticleSection>

      <ArticleSection id="example-briefs" title="Three example briefs that change the price">
        <P>
          These are{" "}
          <Strong>scope examples, not price quotations or descriptions of paid client budgets</Strong>.
        </P>

        <H3>Example A: a local service business</H3>
        <P>
          Five core pages: home, about, services, work and contact. The owner supplies final copy, photos and
          brand assets. The project uses a suitable WordPress theme, adapts it for mobile, sets up a contact
          form and hands over editing access. There is no booking engine, migration or custom product logic.
        </P>
        <P>
          This is a clearer, lower-scope brief than “build me a professional website.” The quote should
          specify the theme, page population, form routing, domain and hosting ownership, and the first-year
          versus renewal costs.
        </P>

        <H3>Example B: the same business, but with a distinct design</H3>
        <P>
          The business needs original visual direction, several service-page layouts, a case-study template,
          content editing, photography selection, analytics events and a tested enquiry journey. Even with the
          same number of URLs, design, content, implementation and QA are larger pieces of work. Ask for
          separate milestones so you can approve the direction before every page is built.
        </P>

        <H3>Example C: an existing website redesign</H3>
        <P>
          The site already has pages that rank or receive referrals. The redesign needs an audit, content
          decisions, new layouts, URL mapping, redirects, form and analytics checks, and a launch plan. The
          initial design may resemble Example B, but migration adds risk and work.{" "}
          <SourceLink href={sources.siteMove}>Google’s site-move guidance</SourceLink> explains why URL
          changes and redirects require planning. See my{" "}
          <InternalLink href="/website-redesign" cta="view_website_redesign_page">
            website redesign service
          </InternalLink>{" "}
          for the scope I would review.
        </P>
      </ArticleSection>

      <ArticleSection id="real-example" title="A real example of scope, without a made-up budget">
        <P>
          For <InternalLink href={rekhaCaseStudyPath}>Rekha Maa Ki Rasoi</InternalLink>, an independent
          family-business WordPress/Elementor project, I worked on the site end to end: visual direction,
          copy, original photography, a customised premium theme, responsive pages, forms and plugins, domain
          and hosting setup, and deployment. That is more than installing a theme, even though the site serves
          a relatively straightforward business purpose. I have not published the project’s budget, and I
          cannot use it to claim a typical development price or a measured revenue result.
        </P>
        <P>
          This example shows why I would ask what the developer is responsible for before comparing prices. A
          ready-to-build design and final copy reduce one type of work; creating them as part of the
          engagement adds it.
        </P>
      </ArticleSection>

      <ArticleSection id="quote-worksheet" title="A worksheet to compare website quotes">
        <P>Copy this into a brief or spreadsheet. Give the same answers to each provider.</P>
        <ArticleTable
          caption="Website brief worksheet: fill in your own answers"
          columns={[{ label: "Question" }, { label: "Your answer" }]}
          rows={worksheetRows}
        />
        <P>
          Then request a quote with <Strong>four separate columns</Strong>: one-time build fee; first-year
          third-party costs; recurring costs after year one; optional work. This prevents a “₹X website”
          headline from hiding renewals or excluding content and support.
        </P>

        <H3>Five questions to ask before signing</H3>
        <OL>
          <li>What exactly will be delivered, and what is explicitly excluded?</li>
          <li>Who owns the domain, hosting account, source files, design files and administrator access?</li>
          <li>Which payments recur, when, and at what published renewal price?</li>
          <li>How are changes outside the agreed scope priced?</li>
          <li>What does the handover include, and how do we verify the site and enquiries work?</li>
        </OL>
      </ArticleSection>

      <ArticleSection id="faq" title="Frequently asked questions">
        <H3>How much does a five-page website cost in India?</H3>
        <P>
          There is no single five-page price. Public offers range from{" "}
          <SourceLink href={sources.makos}>₹9,999 for Makos Digital’s listed five-page package</SourceLink> to
          much higher scoped custom builds in{" "}
          <SourceLink href={sources.brightcode}>Brightcode’s published guide</SourceLink>. Compare the actual
          page designs, copy, forms, technical setup, testing and post-launch terms before treating those
          figures as comparable.
        </P>
        <H3>Is WordPress free for a business website?</H3>
        <P>
          The <SourceLink href={sources.wordpress}>self-hosted WordPress software is free</SourceLink>. A
          business still pays for appropriate hosting and domain registration, and may pay for design,
          development, premium tools and upkeep.
        </P>
        <H3>Is hosting included in website development?</H3>
        <P>
          Sometimes. A provider may include the first year, bill it separately or bundle it into a
          subscription. Ask for the host name, plan, renewal amount, account owner and backup arrangement. A
          first-year inclusion is not a lifetime cost.
        </P>
        <H3>Does React make a website more expensive?</H3>
        <P>
          The JavaScript library itself is not a development fee. A React-based build may need additional
          implementation, a CMS, deployment setup or maintenance depending on the brief. Compare the
          functionality, editing workflow and total cost over time rather than pricing by framework name
          alone.
        </P>
        <H3>What does website maintenance cost in India?</H3>
        <P>
          There is no reliable single market rate because “maintenance” can mean software updates and backups,
          content changes, technical support or ongoing marketing. Ask for the tasks, frequency, response time
          and limits in writing. Price new features separately.
        </P>
        <H3>Does a website price include SEO?</H3>
        <P>
          A build can include technical foundations such as titles, navigation and indexable pages. Keyword
          research, content strategy and ongoing SEO are separate work unless stated in the quote. No website
          package guarantees traffic or rankings.
        </P>
        <H3>Should I build a website before spending on ads?</H3>
        <P>
          You need a trustworthy destination that clearly explains the offer and lets people enquire or buy.
          That might be a focused landing page rather than a large website. Verify the enquiry path and
          measurement before spending heavily on acquisition.
        </P>
      </ArticleSection>

      <ArticleSection id="next-step" title="The practical next step">
        <Callout>
          <p>
            Write a one-page brief using the worksheet above. If you want me to assess a new business site or
            redesign,{" "}
            <InternalLink href="/contact" cta={contactCta}>
              share the brief through my contact page
            </InternalLink>{" "}
            and include the existing URL if you have one. I can discuss a scoped approach across WordPress or
            frontend development and identify the third-party costs separately. For an online store, start
            with my <InternalLink href={shopifyCostGuidePath}>Shopify cost breakdown</InternalLink>.
          </p>
        </Callout>
      </ArticleSection>

      <aside
        aria-label="About the author"
        className="mt-14 border-t border-gray-200 pt-8 dark:border-gray-800 md:mt-16"
      >
        <p className="type-body copy-body">
          <Strong>About the author:</Strong> Anuj Dhanuka is a frontend developer who builds websites with
          WordPress and Elementor, React and Shopify.{" "}
          <InternalLink href="/hire" cta="view_hire_page">
            See the development services he offers
          </InternalLink>
          .
        </p>
      </aside>

      <ArticleSection id="sources" title="Sources">
        <P>
          <Strong>Source and pricing note:</Strong> Provider offers and fees were checked on{" "}
          {pricingChecked.label}. Published development prices are examples from the named sellers, not
          audited transaction data. Taxes, promotions, location and project scope can change the final quote.
          The linked pricing pages are rechecked at each substantive update.
        </P>
        <UL>
          {articleSources.map((source) => (
            <li key={source.href}>
              <SourceLink href={source.href}>{source.title}</SourceLink>
              <span className="text-gray-600 dark:text-gray-400">, {source.publisher}</span>
            </li>
          ))}
        </UL>
      </ArticleSection>
    </>
  )
}
