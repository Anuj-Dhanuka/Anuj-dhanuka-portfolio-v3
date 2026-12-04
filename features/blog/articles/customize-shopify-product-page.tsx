import {
  ArticleSection,
  Callout,
  DecisionTable,
  H3,
  InternalLink,
  OL,
  P,
  SourceLink,
  Strong,
  UL,
  type DecisionRow,
  type TocItem,
} from "@/features/blog/components/article-elements"

// "How to Customize a Shopify Product Page": the owner-approved article of 4 December 2026, from its public
// body (H1 onwards). The publishing metadata lives in features/blog/data/posts.ts; the package's editorial
// notes are implementation guidance and are not published.
//
// Editorial boundary: the jewellery-store example stays anonymous. Never add the store's or the client's
// name, URL, logo, screenshots, code or a project feature list here, in metadata, schema, the social image
// or alt text; project evidence belongs on /shopify-developer. No conversion results, client outcomes,
// keyword volumes, ratings or testimonials.

export const shopifyDeveloperPath = "/shopify-developer"
// Article-to-service clicks are reported through the existing cta_clicked tracker under this name.
const serviceCta = "view_shopify_developer_page"

const sources = {
  templates: "https://help.shopify.com/en/manual/online-store/themes/theme-structure/templates",
  themeEditor: "https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor",
  duplicating: "https://help.shopify.com/en/manual/online-store/themes/managing-themes/duplicating-themes",
  metafields:
    "https://help.shopify.com/en/manual/custom-data/metafields/displaying-metafields-on-your-online-store",
  variants: "https://shopify.dev/docs/storefronts/themes/product-merchandising/variants",
  bundles: "https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations",
  baymard: "https://baymard.com/research/product-page",
} as const

// Every source cited in the article, listed again at the end so readers and answer engines can check them.
export const articleSources: readonly { href: string; title: string; publisher: string }[] = [
  { href: sources.templates, title: "Templates", publisher: "Shopify Help Center" },
  { href: sources.themeEditor, title: "Theme editor", publisher: "Shopify Help Center" },
  { href: sources.duplicating, title: "Duplicating themes", publisher: "Shopify Help Center" },
  {
    href: sources.metafields,
    title: "Displaying metafields on your online store",
    publisher: "Shopify Help Center",
  },
  { href: sources.variants, title: "Support product variants", publisher: "Shopify.dev" },
  {
    href: sources.bundles,
    title: "Eligibility and considerations for using product bundles",
    publisher: "Shopify Help Center",
  },
  { href: sources.baymard, title: "Product details page UX research", publisher: "Baymard Institute" },
]

export const articleToc: readonly TocItem[] = [
  { id: "what-you-can-change", label: "What you can change" },
  { id: "define-the-change", label: "1. Define the change" },
  { id: "duplicate-and-inspect", label: "2. Duplicate and inspect" },
  { id: "templates-and-metafields", label: "3. Templates and metafields" },
  { id: "custom-theme-code", label: "4. Custom theme code" },
  { id: "jewellery-store-example", label: "A jewellery-store example" },
  { id: "combos-and-bundles", label: "Combos and bundles" },
  { id: "test-as-a-buyer", label: "Test as a buyer" },
  { id: "brief-a-developer", label: "Brief a Shopify developer" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "sources", label: "Sources" },
]

const decisionRows: readonly DecisionRow[] = [
  {
    goal: "Change copy, images, supported blocks or section order",
    start: "Theme editor",
    confirm: "The theme exposes the setting on the product template.",
  },
  {
    goal: "Give jewellery and clothing different page layouts",
    start: "Separate product templates",
    confirm: "The correct products use the correct template.",
  },
  {
    goal: "Show a unique size guide, material note or care instruction per product",
    start: "Product metafields connected to theme blocks",
    confirm: "The theme supports that dynamic source.",
  },
  {
    goal: "Build a selector that changes visible media, price or purchase state",
    start: "Theme code and, when needed, JavaScript",
    confirm: "The displayed selection matches the cart item.",
  },
  {
    goal: "Sell several items as an inventory-aware bundle",
    start: "Shopify Bundles or a suitable app/platform solution",
    confirm: "Cart, inventory, discounts and returns work as intended.",
  },
]

export function CustomizeShopifyProductPageArticle() {
  return (
    <>
      <Callout label="Short answer">
        <p>
          You can customize a Shopify product page in the theme editor when your theme already supports the
          layout or content change you need. Use a separate product template and metafields when product
          groups need different layouts or details. Use Liquid, CSS and sometimes JavaScript for behavior the
          theme does not expose. If the change affects bundle inventory, subscriptions or another specialized
          commerce function, you may need a Shopify feature or an app.
        </p>
      </Callout>
      <P>
        That distinction saves a lot of trial and error. A page can look exactly right and still put the wrong
        variant in the cart. Start with the shopper’s decision, then choose the simplest implementation that
        handles both the visible page and the purchase.
      </P>

      <ArticleSection id="what-you-can-change" title="What can you change on a Shopify product page?">
        <P>
          Most product pages combine product information, media, options, purchase controls and supporting
          content. Depending on your theme, its editor may let you move or hide blocks, add sections, adjust
          styles, and change how product information is arranged. Shopify calls the reusable layout a{" "}
          <Strong>product template</Strong>. Products using the same template share its structure, while their
          own catalog data supplies details such as title, images and price.{" "}
          <SourceLink href={sources.templates}>Shopify explains how product templates work</SourceLink>.
        </P>
        <DecisionTable
          caption="Where to start for common product-page changes"
          columns={["Goal", "Best place to start", "What to confirm"]}
          rows={decisionRows}
        />
        <P>
          This is a decision guide, not a claim that every Shopify theme offers the same blocks or layout
          controls. Shopify’s <SourceLink href={sources.themeEditor}>theme editor guide</SourceLink> says the
          available sections and settings depend on the theme.
        </P>
      </ArticleSection>

      <ArticleSection id="define-the-change" title="Step 1: Define the change before opening the editor">
        <P>
          Write one sentence describing what the shopper should be able to do. “Let shoppers choose a letter
          charm and see the matching image, price and purchase option” is a useful brief. “Make the page more
          engaging” leaves too many decisions open.
        </P>
        <P>Then check three things:</P>
        <OL>
          <li>
            <Strong>Which products are affected?</Strong> One product, a collection, or every product using a
            template?
          </li>
          <li>
            <Strong>What data varies by product?</Strong> Images, materials, sizes, FAQs, compatibility or
            delivery notes?
          </li>
          <li>
            <Strong>What must happen after a choice?</Strong> Should the page update only its presentation,
            select a different variant, add another item, or create a bundle?
          </li>
        </OL>
        <P>
          The third answer determines whether a theme edit is enough. For example, showing a second ring
          beside the first is a presentation change. Selling two rings together with correct inventory is a
          commerce behavior.
        </P>
      </ArticleSection>

      <ArticleSection
        id="duplicate-and-inspect"
        title="Step 2: Duplicate your theme and inspect the product template"
      >
        <P>
          From Shopify admin, go to <Strong>Online Store → Themes</Strong>. Duplicate the theme you intend to
          change, then preview and edit the copy. Shopify recommends a duplicate as a backup before
          customization. <SourceLink href={sources.duplicating}>See Shopify’s duplication steps</SourceLink>.
        </P>
        <P>
          Open the theme editor and choose a product page from its page selector. Inspect the current template
          before moving anything. Find the media gallery, product information, option picker, quantity
          selector, purchase button and any sections below them. The exact names and controls depend on your
          theme.
        </P>
        <P>Try the built-in controls first:</P>
        <UL>
          <li>Rearrange supported blocks so key buying information is easy to find.</li>
          <li>Add or edit sections for genuinely useful information, such as materials or care.</li>
          <li>Preview a real product with long text, several images and multiple options.</li>
          <li>
            Check a narrow mobile viewport, where sticky bars and expanded sections can crowd the screen.
          </li>
        </UL>
        <P>
          Save the change in the duplicate and verify it with real products. A template edit can affect{" "}
          <Strong>every product assigned to that template</Strong>, so a quick preview of one item is not
          enough.
        </P>
      </ArticleSection>

      <ArticleSection
        id="templates-and-metafields"
        title="Step 3: Use separate templates and metafields when products differ"
      >
        <P>
          If one product category needs a different layout, create another product template based on an
          existing one and assign it to the relevant products. This keeps a special layout from appearing on
          unrelated items. Shopify’s <SourceLink href={sources.templates}>template documentation</SourceLink>{" "}
          explains how templates are created and assigned.
        </P>
        <P>
          For information that varies within the same layout, consider <Strong>metafields</Strong>. A candle
          may need a burn-time field; jewellery may need a material or care note. You can connect supported
          metafields to compatible sections or blocks in the theme editor. The data stays with the product, so
          you do not have to duplicate a whole layout to change one line of information. Shopify notes that{" "}
          <SourceLink href={sources.metafields}>dynamic-source support depends on the theme</SourceLink>.
        </P>
        <Callout label="A useful rule">
          <p>
            Put reusable presentation in the template and product-specific facts in product data. This also
            makes future edits easier for a store owner.
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection id="custom-theme-code" title="Step 4: Decide when custom theme code is justified">
        <P>
          The editor can only configure features your theme exposes. If you need a new interaction or a layout
          outside those settings, a developer may work with Liquid, CSS and JavaScript in the theme.
        </P>
        <UL>
          <li>
            <Strong>Liquid</Strong> renders Shopify product data and reusable theme sections.
          </li>
          <li>
            <Strong>CSS</Strong> controls the presentation across screen sizes.
          </li>
          <li>
            <Strong>JavaScript</Strong> can respond to selections and update the page after it loads.
          </li>
        </UL>
        <P>
          For a variant picker, the displayed media and price should update with the selected variant. The
          add-to-cart form must submit that same variant. Shopify’s{" "}
          <SourceLink href={sources.variants}>variant implementation guide</SourceLink> explicitly calls out
          media, price and selector updates.
        </P>
        <P>
          This is why visual QA alone is insufficient. Test the full path from selecting an option to seeing
          the right item in the cart. Also test a sold-out option and a direct link to a specific variant.
        </P>
      </ArticleSection>

      <ArticleSection id="jewellery-store-example" title="A practical jewellery-store example">
        <P>
          In jewellery storefront work, I have built product-selection and sticky purchase interfaces. The
          important check is that the image, displayed price, selected option and cart item all stay
          consistent. If a sticky bar appears after scrolling, it should represent the same selection as the
          main product form. If related products appear, shoppers should understand whether they are buying
          one item, adding another item or buying a defined bundle.
        </P>
        <P>
          The details of my Shopify projects and my own responsibilities belong on my{" "}
          <InternalLink href={shopifyDeveloperPath} cta={serviceCta}>
            Shopify developer page
          </InternalLink>
          . This guide focuses on the decisions a merchant needs to make, without claiming a measured sales or
          conversion improvement.
        </P>
      </ArticleSection>

      <ArticleSection id="combos-and-bundles" title="When a “combo” needs more than theme code">
        <P>
          A product-page design can show two items together without creating a true Shopify bundle. Bundles
          also involve the items sold, inventory, cart behavior and order details. Shopify’s{" "}
          <SourceLink href={sources.bundles}>bundle guidance</SourceLink> distinguishes fixed, multipack and
          mix-and-match bundles and explains that their eligibility and inventory rules differ.
        </P>
        <P>
          Before choosing a solution, write down what the shopper should receive and what the merchant should
          see after purchase:
        </P>
        <UL>
          <li>Is it one product with options, or several products sold together?</li>
          <li>Can the shopper choose the components?</li>
          <li>Must component inventory update automatically?</li>
          <li>How should the items appear in the cart and order?</li>
          <li>Do existing discount, shipping or subscription rules apply?</li>
        </UL>
        <P>
          For a simple presentation request, theme work may be enough. For an actual inventory-aware bundle,
          assess Shopify Bundles or a compatible app and test the whole buying flow. A visual “combo” section
          is not proof that bundle logic is complete.
        </P>
      </ArticleSection>

      <ArticleSection id="test-as-a-buyer" title="Test the page as a buyer would">
        <P>
          Before publishing a product-page change, use at least one product from each affected template and
          check:
        </P>
        <OL>
          <li>
            <Strong>Mobile and desktop:</Strong> Can you see the item, options, price and purchase action
            without awkward overlap?
          </li>
          <li>
            <Strong>Every option:</Strong> Do the image, price, availability and selected state stay
            consistent?
          </li>
          <li>
            <Strong>Cart:</Strong> Does the chosen variant or bundle arrive with the correct quantity and
            price?
          </li>
          <li>
            <Strong>Sold-out states:</Strong> Can a shopper understand why an option is unavailable?
          </li>
          <li>
            <Strong>Sticky controls:</Strong> Do they reflect the main form and leave room for the content on
            a small screen?
          </li>
          <li>
            <Strong>Keyboard use:</Strong> Can someone reach and operate each selector and purchase control?
          </li>
          <li>
            <Strong>Performance:</Strong> Did a new app, media asset or script slow the page or shift content
            while it loads?
          </li>
          <li>
            <Strong>Shared templates:</Strong> Did the change unintentionally affect other products?
          </li>
        </OL>
        <P>
          These checks are especially important because the product page sits close to the purchase decision.{" "}
          <SourceLink href={sources.baymard}>Baymard’s product-page UX research</SourceLink> examines how
          product information, images and page structure affect that experience. The goal is a page that helps
          a shopper choose correctly, not a more complicated page for its own sake.
        </P>
      </ArticleSection>

      <ArticleSection id="brief-a-developer" title="What should you send a Shopify developer?">
        <P>
          If the editor cannot handle your change, send a short brief with a product URL, theme name, affected
          products and the desired behavior on desktop and mobile. Include a screenshot or design reference if
          you have one. State what should happen in the cart, not only what should appear on the page.
        </P>
        <P>
          For example: “On these ring products, show a second ring choice. When a shopper selects it, update
          the displayed selection and add the correct items to the cart. Keep both selections visible in the
          mobile sticky bar.” That gives a developer something concrete to scope and test.
        </P>
        <Callout>
          <p>
            <Strong>Need help with a product page your theme editor cannot build?</Strong>{" "}
            <InternalLink href={shopifyDeveloperPath} cta={serviceCta}>
              Share your product URL, theme name and the change you need through my Shopify developer page
            </InternalLink>
            . I can help determine whether theme settings, custom theme work or an app is the right fit.
          </p>
        </Callout>
      </ArticleSection>

      <ArticleSection id="faq" title="Frequently asked questions">
        <H3>Can I customize a Shopify product page without coding?</H3>
        <P>
          Yes, if your theme provides the section, block or setting you need. Start in the theme editor and
          preview the actual product. More specific behavior may require theme code or an app. The available
          no-code controls depend on your theme.
        </P>
        <H3>What is the difference between a product template and a product metafield?</H3>
        <P>
          A template defines the shared arrangement of sections and blocks for products assigned to it. A
          metafield stores additional data, such as a material note, that can vary from product to product. A
          compatible theme block can display that data through a dynamic source.
        </P>
        <H3>Do I need an app for every custom product page?</H3>
        <P>
          No. Layout changes, extra content and some interactions can be built into the theme. An app or
          platform feature becomes relevant when the requirement includes specialized commerce behavior, such
          as inventory-aware bundles. Choose based on the required behavior and ongoing maintenance, not on
          appearance alone.
        </P>
        <H3>Can Liquid create a product bundle by itself?</H3>
        <P>
          Liquid can present product information and render a combo interface. A true bundle also requires
          correct cart, inventory and order behavior. Check Shopify’s bundle options before treating a visual
          combination as a functional bundle.
        </P>
        <H3>How do I know whether my customization worked?</H3>
        <P>
          Test the actual product on mobile and desktop, choose every relevant option, add it to the cart and
          confirm the item, quantity and price. Recheck other products that use the same template. For
          variants, the displayed media and price should track the selected option.
        </P>
      </ArticleSection>

      <ArticleSection id="sources" title="Sources">
        <P>The Shopify documentation and research cited in this guide:</P>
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
