import {
  ArticleSection,
  ArticleTable,
  Blank,
  Callout,
  Code,
  H3,
  InternalLink,
  OL,
  P,
  SourceLink,
  Strong,
  UL,
  type ArticleTableRow,
  type TocItem,
} from "@/features/blog/components/article-elements"

// "Shopify Website Cost in India": the owner-approved article of 6 December 2026, from its public body. The
// publishing metadata lives in features/blog/data/posts.ts.
//
// Editorial boundary: the owner explicitly approved naming PhoolKalaa (developed end to end for a direct
// client) and Phoria Jewellery (a separate freelance engagement on focused storefront and Liquid features;
// never a direct client, never the complete store) in this article's body only. Neither name goes into
// metadata, schema, the social image or alt text, and the product-page article stays anonymous. No project
// prices, budgets, results, testimonials, response times or guarantees; the ₹50,000 development figure is a
// labelled hypothetical, never Anuj's rate.
//
// Time-sensitive facts were checked against the linked pages on 6 December 2026 (`pricingChecked`). Recheck
// them before release and after any Shopify or Razorpay pricing change; update the copy, `pricingChecked` and
// the post's lastModified together.

export const pricingChecked = { iso: "2026-12-06", label: "6 December 2026" } as const

// Shopify India list prices (INR), as shown on shopify.com/in/pricing on the check date.
export const shopifyPlans = [
  { name: "Basic", monthly: 1994, yearlyMonthly: 1499, thirdPartyRate: "2%" },
  { name: "Grow", monthly: 7447, yearlyMonthly: 5599, thirdPartyRate: "1%" },
  { name: "Advanced", monthly: 30164, yearlyMonthly: 22680, thirdPartyRate: "0.6%" },
] as const
export const introductoryMonthly = 20

// Worked example assumptions (stated as such in the copy; not Anuj's price or a market average).
export const workedExample = {
  months: 3,
  domainAllowance: 1500,
  hypotheticalDevelopmentQuote: 50000,
} as const

const rupees = (amount: number) => `₹${new Intl.NumberFormat("en-IN").format(amount)}`

const basic = shopifyPlans[0]
const regularPlanCost = basic.monthly * workedExample.months
const promotionalPlanCost = introductoryMonthly * workedExample.months
export const workedExampleTotals = {
  regular: regularPlanCost + workedExample.domainAllowance + workedExample.hypotheticalDevelopmentQuote,
  promotional:
    promotionalPlanCost + workedExample.domainAllowance + workedExample.hypotheticalDevelopmentQuote,
}

export const shopifyDeveloperPath = "/shopify-developer"
const serviceCta = "view_shopify_developer_page"
const contactCta = "contact"

const sources = {
  pricing: "https://www.shopify.com/in/pricing",
  freeTrial: "https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/free-trial",
  nightMarketer: "https://thenightmarketer.com/blog/shopify-development-cost-in-india",
  arham: "https://arhamtechnology.com/blog/shopify-store-development-cost-india",
  domains: "https://help.shopify.com/en/manual/domains/add-a-domain/buying-domains",
  themes: "https://themes.shopify.com/themes",
  appCharges:
    "https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/third-party-charges/app-charges",
  paymentsCountries: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries",
  thirdPartyFees:
    "https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/third-party-charges/third-party-transaction-fees",
  razorpay: "https://razorpay.com/pricing/",
} as const

// Project links (owner-approved for this article). Not repeated in the Sources list: they are examples of
// Anuj's work, not sources for a fact.
const projects = {
  phoolkalaa: "https://phoolkalaa.in/",
  phoria: "https://www.phoriajewellery.com/",
} as const

export const articleSources: readonly { href: string; title: string; publisher: string }[] = [
  { href: sources.pricing, title: "Shopify pricing (India)", publisher: "Shopify" },
  { href: sources.freeTrial, title: "Free trial", publisher: "Shopify Help Center" },
  {
    href: sources.paymentsCountries,
    title: "Shopify Payments supported countries",
    publisher: "Shopify Help Center",
  },
  { href: sources.thirdPartyFees, title: "Third-party transaction fees", publisher: "Shopify Help Center" },
  { href: sources.domains, title: "Buying domains", publisher: "Shopify Help Center" },
  { href: sources.themes, title: "Theme Store", publisher: "Shopify" },
  { href: sources.appCharges, title: "App charges", publisher: "Shopify Help Center" },
  { href: sources.razorpay, title: "Pricing", publisher: "Razorpay" },
  {
    href: sources.nightMarketer,
    title: "Shopify development cost in India",
    publisher: "The Night Marketer",
  },
  { href: sources.arham, title: "Shopify store development cost in India", publisher: "Arham Technology" },
]

export const articleToc: readonly TocItem[] = [
  { id: "how-much-it-costs", label: "How much it costs" },
  { id: "plan-prices", label: "Shopify plan prices" },
  { id: "development-cost", label: "Development cost" },
  { id: "domain-theme-apps", label: "Domain, theme and apps" },
  { id: "payment-fees", label: "Payment fees" },
  { id: "launch-budget", label: "Launch budget worksheet" },
  { id: "diy-or-hire", label: "DIY or hire a developer" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "sources", label: "Sources" },
]

const costRows: readonly ArticleTableRow[] = [
  { cells: ["Shopify subscription", "Your chosen plan, billing term and any eligible introductory offer"] },
  { cells: ["Domain", "The actual registration and renewal price of your chosen name"] },
  { cells: ["Theme", "A free theme or the price of a paid theme"] },
  { cells: ["Design and development", "A written quote based on the work required"] },
  { cells: ["Apps", "Each app’s recurring, usage-based or one-time charge"] },
  { cells: ["Payments", "Shopify’s applicable third-party fee plus the payment provider’s fee"] },
]

const planRows: readonly ArticleTableRow[] = shopifyPlans.map((plan) => ({
  cells: [plan.name, rupees(plan.monthly), rupees(plan.yearlyMonthly), plan.thirdPartyRate],
}))

const worksheetRows: readonly ArticleTableRow[] = [
  {
    cells: [
      "Shopify plan",
      <>
        <Blank /> / month or year
      </>,
      "Use your actual offer and billing term",
    ],
  },
  {
    cells: [
      "Domain",
      <>
        <Blank /> / year
      </>,
      <>
        Check registration <Strong>and renewal</Strong>
      </>,
    ],
  },
  {
    cells: [
      "Theme",
      <>
        <Blank /> once
      </>,
      "Enter ₹0 if using a free theme",
    ],
  },
  {
    cells: [
      "Design and development",
      <>
        <Blank /> once
      </>,
      "Use a written, scoped estimate",
    ],
  },
  {
    cells: [
      "Apps",
      <>
        <Blank /> / month
      </>,
      "Include all recurring or usage charges",
    ],
  },
  {
    cells: [
      "Payment fees",
      <>
        <Blank /> / order or month
      </>,
      "Calculate from provider terms and eligible orders",
    ],
  },
  {
    cells: ["Website subtotal", <Blank key="blank" />, "Add these for the period you are budgeting"],
    total: true,
  },
]

const workedExampleRows: readonly ArticleTableRow[] = [
  {
    cells: [
      `Shopify Basic for ${workedExample.months} months`,
      `${rupees(basic.monthly)} × ${workedExample.months} = ${rupees(regularPlanCost)}`,
      `${rupees(introductoryMonthly)} × ${workedExample.months} = ${rupees(promotionalPlanCost)}`,
    ],
  },
  {
    cells: ["Domain allowance", rupees(workedExample.domainAllowance), rupees(workedExample.domainAllowance)],
  },
  { cells: ["Free theme and paid apps", "₹0", "₹0"] },
  {
    cells: [
      "Hypothetical development quote",
      rupees(workedExample.hypotheticalDevelopmentQuote),
      rupees(workedExample.hypotheticalDevelopmentQuote),
    ],
  },
  {
    cells: [
      "Three-month website subtotal",
      rupees(workedExampleTotals.regular),
      rupees(workedExampleTotals.promotional),
    ],
    total: true,
  },
]

export function ShopifyWebsiteCostIndiaArticle() {
  return (
    <>
      <p className="type-small copy-body rounded-lg border border-gray-200 px-4 py-3 dark:border-gray-800">
        <Strong>
          Pricing checked: <time dateTime={pricingChecked.iso}>{pricingChecked.label}</time>.
        </Strong>{" "}
        Prices and offers may change; check the linked providers before purchasing.
      </p>

      <ArticleSection id="how-much-it-costs" title="How much does a Shopify website cost in India?">
        <P>
          A Shopify website has two main costs: <Strong>building the store</Strong> and{" "}
          <Strong>running it</Strong>. As checked on {pricingChecked.label},{" "}
          <SourceLink href={sources.pricing}>
            Shopify Basic costs {rupees(basic.monthly)} a month when paid monthly, or{" "}
            {rupees(basic.yearlyMonthly)} a month when billed yearly
          </SourceLink>
          . A custom domain, paid theme, apps, payment processing and developer work can add to that price.
        </P>
        <P>
          Shopify’s India page also advertises{" "}
          <Strong>3 days free, then {rupees(introductoryMonthly)} a month for the first 3 months</Strong> on
          most plans. This is an introductory subscription offer, not the full cost of launching a store or
          its permanent monthly price. Check the offer displayed for your account before budgeting around it.
        </P>
        <P>Here is the quickest way to think about your budget:</P>
        <Callout label="Budget formula">
          <p>
            <Strong>
              Website cost = one-time setup or development + Shopify plan + domain + theme + apps + payment
              fees.
            </Strong>{" "}
            Add advertising, shipping, packaging and inventory separately if they apply to your business.
          </p>
        </Callout>
        <ArticleTable
          caption="What makes up a Shopify website budget"
          columns={[{ label: "Cost" }, { label: "What to budget for" }]}
          rows={costRows}
        />
        <P>
          That separation matters. A {rupees(introductoryMonthly)} promotional plan does not make custom
          design, product setup or payment processing cost {rupees(introductoryMonthly)}.
        </P>
      </ArticleSection>

      <ArticleSection id="plan-prices" title="Shopify plan prices in India">
        <P>
          <SourceLink href={sources.pricing}>Shopify’s India pricing page</SourceLink> listed these standard
          rates when I checked it on {pricingChecked.label}:
        </P>
        <ArticleTable
          caption={`Shopify plan prices in India, checked ${pricingChecked.label}`}
          columns={[
            { label: "Plan" },
            { label: "Monthly billing", numeric: true },
            { label: "Monthly equivalent when billed yearly", numeric: true },
            { label: "Listed third-party payment rate", numeric: true },
          ]}
          rows={planRows}
        />
        <P>
          The yearly column is a <Strong>monthly equivalent for an annual billing commitment</Strong>. It is
          not the price of a one-month subscription. Taxes, promotions and your chosen billing terms can
          affect the final bill. Shopify includes standard storefront hosting and an SSL certificate in its
          plans; a separate web-hosting purchase is generally unnecessary for a standard Shopify store.
        </P>
        <P>
          For many new stores, Basic is a starting point worth evaluating. Choose Grow or Advanced when their
          features and your actual order volume justify the higher subscription. The lower third-party
          transaction rate alone should be checked against the difference in plan price, using your own
          eligible prepaid sales.
        </P>

        <H3>How does the {rupees(introductoryMonthly)} introductory offer work?</H3>
        <P>
          As of the pricing check, Shopify advertised a 3-day free trial followed by{" "}
          {rupees(introductoryMonthly)} per month for 3 months on most plans.{" "}
          <SourceLink href={sources.freeTrial}>
            Shopify says trial periods and promotional offers vary
          </SourceLink>
          , so verify the terms shown at signup. After the promotional period, the regular price of your
          selected plan applies. Domains, themes, apps, development and transaction fees remain separate.
        </P>
      </ArticleSection>

      <ArticleSection id="development-cost" title="What changes the development cost?">
        <P>
          Two stores can use the same Shopify plan and require very different amounts of work. One might use
          an existing theme and straightforward product catalogue. Another might require a branded design,
          custom product choices, collection layouts, integrations or migration from an older store.
        </P>
        <P>
          Published estimates from Indian providers illustrate the spread:{" "}
          <SourceLink href={sources.nightMarketer}>
            one provider describes basic freelancer setups around ₹15,000–₹60,000
          </SourceLink>
          , while{" "}
          <SourceLink href={sources.arham}>
            another describes customised theme projects around ₹80,000–₹2,50,000
          </SourceLink>
          . These are <Strong>self-published examples</Strong>, not an independent market average, a
          guaranteed price range or my rate card. Complex projects can exceed them. Get a scope-based quote
          for your own requirements.
        </P>
        <P>The biggest scope questions are:</P>
        <UL>
          <li>
            <Strong>Design:</Strong> Will an existing theme be configured, substantially redesigned or adapted
            from a supplied design?
          </li>
          <li>
            <Strong>Catalogue:</Strong> How many products, variants, collections, images and descriptions need
            preparation or entry?
          </li>
          <li>
            <Strong>Product experience:</Strong> Are there bundles, personalisation choices, linked products
            or custom buying interactions?
          </li>
          <li>
            <Strong>Integrations:</Strong> Which payment, shipping, inventory, reviews or email tools must
            work together?
          </li>
          <li>
            <Strong>Migration:</Strong> Are products, customers or content moving from another platform, and
            do old URLs need redirects?
          </li>
          <li>
            <Strong>Launch and handover:</Strong> Who tests mobile layouts and orders, configures analytics,
            trains the store owner and supports fixes?
          </li>
        </UL>

        <H3>Why I would quote two real Shopify projects differently</H3>
        <P>
          I developed the <SourceLink href={projects.phoolkalaa}>PhoolKalaa storefront</SourceLink>{" "}
          <Strong>end to end for a direct client</Strong>. That is a whole-store engagement. For{" "}
          <SourceLink href={projects.phoria}>Phoria Jewellery</SourceLink>, I worked through a{" "}
          <Strong>separate freelance engagement</Strong> on focused storefront and custom Liquid features:
          combo products, letter-charm selection, sticky product actions, collection layouts, a
          related-products carousel and product-page sections.
        </P>
        <P>
          Those are different scopes. A complete storefront requires planning and coordinating the store as a
          whole; a focused feature engagement requires careful changes to a specific shopping experience and
          its surrounding theme. Even two “product page changes” can differ if one is a layout adjustment and
          the other must keep product choices, images, titles and prices in sync. I would inspect the existing
          store and write the deliverables before estimating either job. These examples describe my work; they
          do not imply a particular client budget or sales result.
        </P>
        <P>
          If you have a similar brief, you can{" "}
          <InternalLink href={shopifyDeveloperPath} cta={serviceCta}>
            see my Shopify development work
          </InternalLink>{" "}
          or{" "}
          <InternalLink href="/contact" cta={contactCta}>
            send me your store requirements
          </InternalLink>{" "}
          for a scope-based discussion.
        </P>
      </ArticleSection>

      <ArticleSection id="domain-theme-apps" title="Domain, theme and app costs">
        <H3>Domain</H3>
        <P>
          A new Shopify store receives a <Code>myshopify.com</Code> address. A custom domain is a separate
          purchase, and renewal may cost more than an introductory registration price. For an ordinary{" "}
          <Code>.com</Code>, <Strong>₹1,000–₹2,000 a year can be a planning allowance</Strong>, but the actual
          name, registrar, extension, taxes and promotions determine the bill. Shopify explains that{" "}
          <SourceLink href={sources.domains}>domain renewals are billed separately</SourceLink>. Check both
          the first-year and renewal prices before buying; premium names can cost much more.
        </P>

        <H3>Theme</H3>
        <P>
          <SourceLink href={sources.themes}>Shopify has free and paid themes</SourceLink>. A free theme can be
          enough if it handles your real catalogue, mobile navigation and product information well. A paid
          theme is an additional purchase and can still need setup or custom work. Test the theme with your
          actual products and desired features before paying for it.
        </P>

        <H3>Apps or custom code</H3>
        <P>
          Apps may be free, subscription-based or usage-based. Their bills can follow a{" "}
          <SourceLink href={sources.appCharges}>different cycle from the Shopify plan</SourceLink>. List every
          proposed app, its purpose and its current price.
        </P>
        <P>
          For a narrow storefront requirement, compare an app’s recurring cost with the build and maintenance
          cost of a custom theme feature. An app can be the better choice when it solves a complex problem
          reliably; custom code can fit a specific design or interaction more closely. Both need an owner
          responsible for future changes.
        </P>
      </ArticleSection>

      <ArticleSection id="payment-fees" title="Payment fees for an India-based Shopify store">
        <P>
          India was <Strong>not listed</Strong> on{" "}
          <SourceLink href={sources.paymentsCountries}>Shopify Payments’ supported-country page</SourceLink>{" "}
          when checked on {pricingChecked.label}. An India-based merchant should confirm the current list and
          the payment providers available in their store admin.
        </P>
        <P>
          When a store uses a third-party payment provider, there can be <Strong>two separate charges</Strong>
          : Shopify’s plan-based third-party transaction fee and the provider’s processing fee.{" "}
          <SourceLink href={sources.thirdPartyFees}>
            Shopify explains the distinction and its fee calculation
          </SourceLink>
          . Its fee is calculated on the chargeable order amount, which can include products after discounts,
          taxes and shipping.
        </P>
        <P>
          For illustration, suppose a Basic-plan order has a{" "}
          <Strong>₹1,000 amount subject to Shopify’s 2% rate</Strong>. Shopify’s fee would be ₹20. If the
          payment provider charged a 2% processing fee on that same amount, that would add ₹20{" "}
          <Strong>plus any applicable tax on the provider’s fee</Strong>.{" "}
          <SourceLink href={sources.razorpay}>
            Razorpay currently publishes a standard domestic rate of 2% + GST
          </SourceLink>
          , though a merchant’s actual rate, payment method or promotion may differ. This example is for
          budgeting, not a quote for a particular transaction.
        </P>
        <P>
          Shopify says manual methods such as{" "}
          <Strong>cash on delivery and bank transfer do not incur its third-party transaction fee</Strong>.
          Courier collection, failed delivery and return costs may still apply. Check your full payment mix
          before choosing a plan or forecasting margins.
        </P>
      </ArticleSection>

      <ArticleSection id="launch-budget" title="A practical Shopify launch budget">
        <P>
          Use this worksheet with <Strong>your own quotes</Strong>, keeping website costs separate from the
          costs of selling products:
        </P>
        <ArticleTable
          caption="Shopify launch budget worksheet: fill in your own amounts"
          columns={[
            { label: "Website line" },
            { label: "Your amount", numeric: true },
            { label: "How to fill it in" },
          ]}
          rows={worksheetRows}
        />
        <P>
          Then calculate <Strong>separately</Strong> any advertising, creative work, product inventory,
          packaging, shipping, returns and support. These costs matter to the business, but combining them
          with a website quote makes it hard to compare developers or platforms.
        </P>

        <H3>Worked example: first three months</H3>
        <P>
          Assume a new store chooses Basic on <Strong>monthly billing</Strong>, a free theme, no paid apps, a{" "}
          {rupees(workedExample.domainAllowance)} domain allowance and a{" "}
          <Strong>hypothetical {rupees(workedExample.hypotheticalDevelopmentQuote)} development quote</Strong>
          . The quote is an example used to demonstrate the calculation; it is not my price or a market
          average.
        </P>
        <ArticleTable
          caption="Worked example: website costs for the first three months (hypothetical development quote)"
          columns={[
            { label: "Website item" },
            { label: "Regular plan pricing", numeric: true },
            { label: `Eligible ${rupees(introductoryMonthly)} promotion`, numeric: true },
          ]}
          rows={workedExampleRows}
        />
        <P>
          Both totals <Strong>exclude payment fees, applicable taxes and costs outside the website</Strong>.
          The promotional column applies only if the merchant is eligible and receives those terms at signup.
          Month four may return to the standard subscription price. The development quote and domain amount
          are assumptions; replace them before making a purchase decision.
        </P>
      </ArticleSection>

      <ArticleSection id="diy-or-hire" title="DIY or hire a Shopify developer?">
        <P>
          If a suitable theme handles your catalogue and you have time to prepare products, images, policies
          and store settings, setting up the store yourself can reduce upfront cash spending. Hiring a
          developer makes sense when you want someone to take responsibility for a complete build, implement a
          supplied design, adapt the theme or develop a shopping interaction that the standard theme does not
          cover.
        </P>
        <P>Before comparing quotes, ask each developer to specify:</P>
        <OL>
          <li>Which templates, pages and features are included.</li>
          <li>Who supplies product data, images, copy and policies.</li>
          <li>Which features use theme code and which require paid apps.</li>
          <li>Which payment, shipping and analytics tools will be configured.</li>
          <li>
            Whether the scope covers mobile testing, test orders, revisions, handover and post-launch support.
          </li>
          <li>Who owns the Shopify account, theme, domains and app subscriptions.</li>
        </OL>
        <P>
          A single “complete Shopify website” price tells you little until these responsibilities are clear.
        </P>
        <Callout>
          <p>
            If you want me to assess your project,{" "}
            <InternalLink href="/contact" cta={contactCta}>
              share the product count, any existing store URL, design references, required custom features,
              integrations, migration needs and desired launch window
            </InternalLink>
            . I can then discuss the work involved and a scope-based estimate. You can also explore my{" "}
            <InternalLink href={shopifyDeveloperPath} cta={serviceCta}>
              Shopify developer page
            </InternalLink>{" "}
            or read how I approach{" "}
            <InternalLink href="/blog/customize-shopify-product-page">
              customising a Shopify product page
            </InternalLink>
            .
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection id="faq" title="Frequently asked questions">
        <H3>Is Shopify {rupees(introductoryMonthly)} per month in India?</H3>
        <P>
          The {rupees(introductoryMonthly)} monthly price shown on Shopify’s India pricing page on{" "}
          {pricingChecked.label} was an{" "}
          <Strong>introductory offer for the first three months after a free trial</Strong>, on most plans. It
          is not the permanent plan price. Verify eligibility and the current terms at signup.
        </P>
        <H3>How much does a Shopify developer charge in India?</H3>
        <P>
          There is no dependable single fee for every store. A theme setup, an end-to-end build and a custom
          feature have different scopes. Published provider estimates are broad, self-reported examples.
          Request a quote that names the deliverables, integrations, product-entry work, testing and support.
        </P>
        <H3>Do I need to buy hosting for Shopify?</H3>
        <P>
          Shopify includes hosting for a standard storefront in its subscription. A custom domain and any paid
          theme or apps are separate costs.
        </P>
        <H3>Does Shopify charge payment fees on cash-on-delivery orders?</H3>
        <P>
          According to{" "}
          <SourceLink href={sources.thirdPartyFees}>Shopify’s third-party fee guidance</SourceLink>, manual
          payments such as cash on delivery do not incur that Shopify fee. Shipping and COD collection costs
          may still apply.
        </P>
        <H3>Should I choose Basic or Grow?</H3>
        <P>
          Compare the features you need and the total monthly cost at your real prepaid order volume. Grow has
          a higher subscription and a lower listed third-party transaction rate. Calculate both scenarios
          using your expected eligible sales and current provider terms.
        </P>
      </ArticleSection>

      <aside
        aria-label="About the author"
        className="mt-14 border-t border-gray-200 pt-8 dark:border-gray-800 md:mt-16"
      >
        <p className="type-body copy-body">
          <Strong>About the author:</Strong> Anuj Dhanuka develops Shopify storefronts and custom theme
          experiences. He built PhoolKalaa end to end for a direct client and contributed Liquid-based
          features to Phoria Jewellery through a separate freelance engagement.{" "}
          <InternalLink href={shopifyDeveloperPath} cta={serviceCta}>
            View his Shopify work
          </InternalLink>
          .
        </p>
      </aside>

      <ArticleSection id="sources" title="Sources">
        <P>The pricing pages, Shopify documentation and published estimates cited in this guide:</P>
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
