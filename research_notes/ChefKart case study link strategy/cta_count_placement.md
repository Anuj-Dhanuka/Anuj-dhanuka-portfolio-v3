# CTA count, repetition and placement on long-form pages (evidence notes)

Scope: experiments and expert guidance on how many calls to action a long page should have, whether to repeat them, where to put them, how to rank primary against secondary actions, and whether mobile sticky CTAs help. The goal is to decide how many buttons and links a ~19,000px developer case-study page needs, and where (ChefKart experience page, personal portfolio).

Evidence-type labels: **[EXP]** = controlled A/B test or lab experiment; **[OBS]** = observational or eye-tracking study, or an aggregated test database; **[OPIN]** = expert guidance, design-system rule or vendor opinion. "Verified" means I read the claim on the original page. "Secondary" means I saw it only in search snippets or an aggregator.

Domain caveat for the whole file: almost every quantified CTA result comes from e-commerce, SaaS, insurance, nonprofit donation or paid-traffic landing pages with thousands of visitors and one monetised goal. A portfolio case study has low traffic, mostly arrives through referrals, search or a recruiter link, and serves several goals (contact, résumé, freelance enquiry). Visitors also come to evaluate competence, not to buy. Directional principles (repeat the action on long pages, ask after the proof, keep one primary action per decision point, label actions specifically) transfer well. Effect sizes do not. A portfolio will never reach statistical significance on its own tests.

---

## 1. Single vs multiple CTAs, and repeating a CTA down a long page

### Takeaway

The best-documented results favour **repeating the same core action** on long pages. This can be a bottom-of-page repeat, a mid-page repeat or a sticky button; reported lifts run from 8% to 41% in vendor tests. Adding **different competing actions** has weaker and more mixed support. The classic "choice overload" evidence (the jam study) is much shakier than CRO blogs suggest, so "fewer options" is a reasonable heuristic, not a law.

### Cited Findings

- **[EXP] Conversion Rate Experts (CRE), "sticky" CTA win report (undated; page shows a 2026 copyright).** The page was a long, persuasive product page for a high-priced manufacturer, with no CTA once the user scrolled past the sales form. The test added a fixed mobile bottom button, shown after the user scrolled past the form, that smooth-scrolled back to it. Every variant beat control by at least 8%, **including one that only repeated the control's own "Add to Cart" wording**. The winner, "Start Your Risk-Free Trial", raised sales 25% and revenue per visitor 22%. The lowest-commitment label ("Choose Size & Color") got the most clicks but fewer sales. Sample size and significance are not reported. Verified. — [CRE sticky CTA](https://conversion-rate-experts.com/sticky-cta-win-report/)
- **[EXP] CRE, "one button" win report (undated).** On a pet-insurance comparison page, mostly mobile traffic, a long breed-by-breed price list sat below the plans. A sticky footer button appeared after users scrolled past the plan listing and returned them to the plans. "Back Up To Plans" raised sales and revenue per visitor 30%, and both labels beat control. "View Plans" drew more than twice the clicks but fewer sales. CRE calls the pattern "a consistent winner" across clients. No sample size is given. Verified. — [CRE one-button](https://conversion-rate-experts.com/one-button-win-report/)
- **[EXP] Unbounce, Oli Gardner, 3 February 2013.** A PPC landing page had its CTAs below the fold. The treatment added a top "Pick your plan below" link that smooth-scrolled to the pricing grid and gave a **41% lift**. Sample size, significance and the metric definition are not reported. The same article's rules: "Use multiple CTAs on a long page to chunk it up into mini sections"; "Don't have multiple CTAs unless they all have the same core purpose"; "Don't place your CTA in a busy or cluttered area." Verified. — [Unbounce CTA placement](https://unbounce.com/conversion-rate-optimization/landing-page-cta-placement/)
- **[OBS/EXP database] GoodUI Pattern #60, "Repeated Bottom Call To Action".** Seven A/B tests ran from 2017 to 2021 with 1,416 to 108,360 visitors each (about 359,500 in total): Umbraco long-homepage trial signup, Backstage, Thomasnet, Mt.com lead forms and Hylokusa. The meta-analysed effect is behind a paywall, so I could not see its direction or size. The page itself notes the tests reach only "30.1% of 90% cumulative power target at 2% MDE", meaning even 360k visitors is underpowered for small effects. Verified (metadata only). — [GoodUI #60](https://goodui.org/patterns/60)
- **[EXP, secondary] Invesp.** On a shopping-cart page, adding a second CTA button gave a 20% conversion gain, attributed to the original button being pushed below the fold. Seen only in search snippets. — [Invesp](https://www.invespcro.com/blog/wp-json/wp/v2/posts/3187)
- **[OPIN/vendor claim, secondary] Act-On.** Its tests comparing single and multiple CTAs "routinely lifted engagement by a minimum of 20%". It still advises a single CTA when the goal is one specific action, such as a form submission. No data shown in the snippet. — [Act-On](https://act-on.com/blog/multiple-or-single-calls-to-action)
- **[EXP, secondary roundup] Neil Patel's 100 case-study roundup.** It includes a decluttered homepage with a single action that lifted conversions 225%, and a case where a long page lost to a short one. These are secondary summaries with no sample data. — [Neil Patel roundup](https://neilpatel.com/blog/100-conversion-optimization-case-studies/)
- **[EXP] Iyengar & Lepper (2000), the jam study.** 30% of shoppers offered 6 jams bought one, against 3% of those offered 24. — summarised in [Scheibehenne et al. 2010 PDF](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf) and [Psychology Today](https://www.psychologytoday.com/us/blog/pop-psych/201602/is-choice-overload-real-thing)
- **[EXP meta-analysis] Scheibehenne, Greifeneder & Todd (2010).** They analysed 50 published and unpublished choice-overload experiments. The **mean effect size was "virtually zero"**, with large variance between studies, signs of publication bias, and direct replications of the jam and chocolate studies that failed. People with prior preferences benefit from larger assortments. Scheibehenne, as quoted in 2012: "If you did one of these studies tomorrow, the most probable result would be no effect." — [Scheibehenne 2010 PDF](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf); [CS Monitor 2012](https://m.csmonitor.com/Business/Donald-Marron/2012/0719/The-Paradox-of-Choice-A-theory-loses-favor)
- **[EXP meta-analysis] Chernev, Böckenholt & Goodman (2015).** They contest the "zero" reading and argue the effect is real under specific moderators: choice-set complexity, decision-task difficulty, preference uncertainty and decision goal. Its relevance therefore "may heavily depend on context". — [Scheibehenne reply 2011](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.reply.2011.pdf); [arXiv "A Better Test of Choice Overload"](https://arxiv.org/pdf/2212.03931)
- **[OPIN] Hick's law (NN/g video, Katie Sherwin).** Decision time grows with the number of options. NN/g frames this for long menus, combined with grouping and other techniques, not as a ban on options. — [NN/g Hick's law video](https://www.nngroup.com/videos/hicks-law-long-menus/)

### Inferences

- The strongest pattern across CRE, Unbounce and GoodUI is that **once the original CTA has scrolled out of view, repeating the same action wins**. On a 19,000px page, the hero "Talk to me" disappears after roughly the first 1,000px. With no contact link through the long middle (case studies, FAQ), the page matches the "no CTA after you scroll past it" control that lost in both CRE tests.
- "One CTA" advice really means **one goal, repeated**, not one button. Unbounce explicitly allows multiple CTAs if they share "the same core purpose".
- Choice-overload evidence does not justify a hard limit of one link. It weakly supports keeping each decision point to a small number of clearly ranked options.

### Gaps

- I found no published experiment on **portfolio or personal-site** CTA count. All quantified tests are commercial.
- GoodUI #60's actual effect size and direction are paywalled.
- Most vendor win reports (CRE, Unbounce) omit sample sizes and significance, so their lifts carry an unknown false-positive risk.

---

## 2. Mid-content / inline CTAs vs end-of-page CTAs; "CTA after proof"

### Takeaway

Placement should follow the reader's **thought sequence**. Complex, high-consideration offers such as hiring a developer tend to do better with the ask **after** the persuasive content, or repeated at natural decision points. Attention data shows most viewing time is near the top, so an early, low-commitment entry point still matters. In-content text links carry most blog lead generation in HubSpot's reporting, but I could not verify those figures from the primary page.

### Cited Findings

- **[EXP] MarketingExperiments, 15 June 2012 (Heritage nonprofit donation page, Optimization Summit 2012).** The CTA moved from above the fold to below a "long, ugly page" of long-form copy. Donor conversion rose 74%, average gift 189% and revenue 274%. **Caveat:** the treatment also changed the headline, colours and other elements, and the author corrected "all of this" to "most of this", so the lift is not attributable to placement alone. No sample size. Michael Aagaard is quoted: "It has everything to do with providing the CTA in the correct place in the thought sequence," and he has seen both above-fold and below-fold CTAs win. Verified. — [MarketingExperiments CTA location](https://marketingexperiments.com/value-proposition/call-to-action-location)
- **[OBS] NN/g "Scrolling and Attention" (2018 eye-tracking).** 120 participants, more than 130,000 fixations, 1920×1080 screens. **57% of viewing time fell above the fold, 17% on the second screenful, 74% in the first two screenfuls (up to 2,160px)**, and the remaining 26% spread over the long tail. In 2010 the above-fold share was about 80%. — [NN/g scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/)
- **[OBS/OPIN] NN/g, "'Get Started' Stops Users", Harley & Flaherty, 20 August 2017.** This draws on eye-tracking and usability sessions (Splitwise, JustFab, T-Mobile, a meal-delivery site). Prominent generic CTAs pulled users into sign-up flows **before** they had the information they wanted. Some stopped scrolling because they assumed the page held nothing more, then left feeling misled. Recommendations: describe the exact next step instead of "Get Started" or "Learn More"; don't push new visitors into commitment flows before they understand the offer; give information before asking. NN/g also warns that conversion metrics can look good while users fail. Verified. — [NN/g Get Started](https://nngroup.com/articles/get-started/)
- **[OPIN] Unbounce, 2013.** Above the fold is "most of the time" a good idea. Its alternative is the AIDA model (Attention, Interest, Desire, Action): headline, then video, then features and benefits, then a bottom CTA. Directional cues help when the CTA sits below the fold. "Don't be afraid to go below the fold." — [Unbounce](https://unbounce.com/conversion-rate-optimization/landing-page-cta-placement/)
- **[OPIN] Smart Insights.** Complexity of the offer decides placement. Complex B2B offers may not suit an immediately visible CTA; simple offers benefit from a prominent early one. — [Smart Insights](https://www.smartinsights.com/conversion-optimisation/landing-page-optimisation/where-is-the-best-place-to-put-your-cta/)
- **[OPIN, secondary] CXL, "Mastering above the fold".** "It's okay to save the call to action until you've made some key points." The article echoes NN/g: users scroll only if the above-fold content is promising enough. The page returned 403, so this is from snippets. — [CXL above the fold](https://cxl.com/blog/above-the-fold/)
- **[OPIN] Zoho Academy.** "If the page copy is long and there are a few possible points at which your prospects will be ready to take action, scatter a few CTAs throughout the page." Secondary. — [Zoho](https://www.zoho.com/academy/cta-buttons/best-practices-for-cta-placement.html)
- **[OBS, secondary/unverified] HubSpot blog lead sources.** A SlideShare copy of HubSpot material says **83–93% of each post's leads came from anchor-text and internal-link CTAs**, which combines both types. A third-party site attributes a 121% increase to HubSpot adding anchor-text CTAs to 80 posts. I could not confirm either figure on HubSpot's current page. That page (AJ Beltis, updated 8 May 2025) says only that most posts carry "at least three CTAs – one anchor text, and two image". — [HubSpot blog CTA page](https://blog.hubspot.com/marketing/blog-anchor-text-call-to-action-study); [SlideShare copy](https://www.slideshare.net/josephgny/how-actually-the-hubspot); [SalesLion (unverified)](https://saleslion.io/sales-statistics/anchor-text-ctas-clickable-text-in-a-hyperlink-increase-conversion-rates-by-a-whooping-121)
- **[OPIN] Conversion Rate Experts, scrolling tips.** "Making it easier for your users to get what they want is as close to a safe bet as we know in CRO." This page appeared in search only. — [CRE scrolling tips](https://conversion-rate-experts.com/scrolling-tips)

### Inferences

- Hiring a developer is a high-consideration decision, like the complex B2B offer or the "long ugly" donation page. That argues the **main contact ask should follow the evidence**: after the case studies, contribution evidence and "What I bring", and at the close. A hero contact button is still useful for already-convinced visitors such as returning recruiters.
- NN/g's data means fewer than a quarter of viewing moments happen beyond 2,160px. Each additional CTA placed deep in the page reaches a smaller but more motivated audience. That suits a contextual text link after a proof-heavy section (for example "Discuss a similar role") rather than more large buttons.
- NN/g's "Get Started" warning applies to vague labels: use specific labels such as "Email Anuj about a role" or "View résumé (PDF)" rather than generic "Talk to me" or "Learn more", and don't make an early CTA so dominant that visitors stop reading.

### Gaps

- I found no rigorous experiment isolating **mid-content vs end-of-page** placement with all else held equal. The donation test changed several variables.
- The ContentVerve "304% below-fold" figure circulates on aggregators, but I could not find the original. Do not cite it.
- I could not verify HubSpot's anchor-text percentages on a primary page.

---

## 3. Primary vs secondary CTA hierarchy and cannibalisation

### Takeaway

Design systems and CRO guidance agree on **one visually primary action per decision area**, with others styled as secondary. Tests show that extra or softer options can **draw clicks away from the action that produces the outcome**. Removing competing exits, such as navigation, has helped conversion on dedicated landing pages, but that rarely applies to a portfolio page, where browsing is part of the evaluation.

### Cited Findings

- **[EXP] CRE (both reports above).** The label with the most clicks was not the one with the most sales ("Choose Size & Color"; "View Plans" with more than twice the clicks but fewer sales). Clicks and outcomes diverge, so a low-commitment link can cannibalise the high-value one. — [CRE sticky](https://conversion-rate-experts.com/sticky-cta-win-report/); [CRE one-button](https://conversion-rate-experts.com/one-button-win-report/)
- **[OPIN] NICE Design System (UK government health body).** "Don't use more than one CTA button on a page. Having more than one main call to action reduces their impact, and makes it harder for users to know what to do next." Secondary buttons are for lower-priority actions. — [NICE buttons](https://design-system.nice.org.uk/foundations/buttons/)
- **[OPIN] Basis design system:** one primary button per page. **Primer (GitHub):** button groups pair a primary with a "related, less important" secondary. **Balsamiq:** keep the secondary visually distinct, for example white. These are from search snippets. — [Basis](https://design.basis.com/components/buttons); [Primer](https://primer.style/brand/components/ButtonGroup/); [Balsamiq](https://balsamiq.com/learn/buttons/)
- **[OPIN] Unbounce:** cluttered CTA placement is an anti-pattern, because too many CTAs make the intended action unclear. — [Unbounce](https://unbounce.com/conversion-rate-optimization/landing-page-cta-placement/)
- **[EXP, secondary] HubSpot via Crazy Egg case page:** removing the nav bar lifted landing-page conversions 16–28%. This is the page title only; I did not fetch it. — [Crazy Egg / HubSpot](https://www.crazyegg.com/case-study/hubspot)
- **[OPIN] RevenueHero, "What we learned from 1,000 B2B website CTA tests".** A vendor claim, from snippets: CTAs near moments of intent, such as after a case study, worked best, and timing matters more than exact location. Also from snippets: one source advises a single action on top-of-funnel pages unless a second is validated. — [RevenueHero](https://revenuehero.io/blog/what-we-learned-from-1-000-b2b-website-cta-tests); [LowCode Agency CTA strategy](https://www.lowcode.agency/blog/b2b-website-cta-strategy-what-works-and-what-doesnt)

### Inferences

- For the closing section, make one primary action ("Let's talk" → contact), with résumé as secondary and the next experience page as a tertiary text link. That matches the design-system consensus. On a portfolio, though, a résumé view is itself a legitimate goal, not a distraction; the hierarchy should reflect the owner's priority rather than imply cannibalisation.
- The hero currently offers "Explore the work" (in-page), "Talk to me" and a LinkedIn recognition link. Three options are acceptable if only one is visually primary. An external LinkedIn link early is a potential exit that pulls visitors off-site before they reach the evidence; CRE's click/outcome divergence is a warning here.
- Do not remove global navigation. The nav-removal tests are for paid single-goal landing pages, and recruiters often need to move to other pages.

### Gaps

- I found no study quantifying the right "number of CTAs per screen". Design systems give rules, not effect sizes.
- I found no evidence on whether **external outbound links** (LinkedIn) on a portfolio reduce contact rate.

---

## 4. Case-study-specific guidance (B2B / agency / portfolio)

### Takeaway

Guidance consistently puts the main CTA **at the end of the case study, right after the proof**, worded to the outcome just shown ("let's do this for you"). It also stresses linking case studies **to and from** related pages. This evidence is agency and vendor opinion; I found no controlled experiments specific to case-study pages.

### Cited Findings

- **[OPIN] RevenueHero (vendor, 1,000+ B2B CTA tests, methodology not shown in snippet):** placing CTAs near moments of intent, such as after a case study, worked best. — [RevenueHero](https://revenuehero.io/blog/what-we-learned-from-1-000-b2b-website-cta-tests)
- **[OPIN] LowCode Agency, B2B case-study best practices:** CTAs tied to the case study's own result beat generic "get in touch". Descriptive labels such as "Read the full case study" help. A case-study library reachable only from the main nav and never referenced from service pages wastes its value. From snippets. — [LowCode case study page](https://www.lowcode.agency/blog/b2b-website-case-study-page-best-practices)
- **[OPIN] Martech / Webstacks / Articulate Marketing:** B2B case-study writing and CTA guidance. A CTA referencing the visitor's problem converted better than a generic "Book a demo" (snippet-level). — [Martech.org](https://martech.org/how-to-create-case-studies-that-sway-b2b-decision-makers/); [Webstacks](https://webstacks.com/blog/b2b-case-study); [Articulate](https://www.articulatemarketing.com/blog/how-to-write-and-test-better-b2b-website-ctas)
- **[OPIN] Martech, "soft calls to action":** in B2B, lower-commitment asks can suit early-stage readers. — [Martech soft CTAs](https://martech.org/soft-call-actions-will-save-b2b-campaigns/)

### Inferences

- The ChefKart page's six long case studies and FAQ have no links. Case-study guidance suggests that **at least one contextual, outcome-worded CTA after the case-study block or the contribution evidence** is consistent with practice ("Hiring for similar React / React Native product work? Let's talk."). One inline link per case study would be heavier than the evidence supports.
- Cross-linking to related pages (next experience page, relevant hire page, projects) is recommended. This aligns with the closing "other experience page" link and is low-risk as a tertiary action.

### Gaps

- I found no source on recruiter behaviour specifically on developer portfolio case studies (scroll depth, preference for résumé vs contact). An adjacent researcher may cover recruiter-reading studies.

---

## 5. Sticky / persistent CTAs on mobile

### Takeaway

Sticky mobile CTAs that appear after the original CTA has scrolled away have the strongest vendor evidence in this set (CRE: +8% to +30% across two tests, "consistent winner"). Results are not universal: one e-commerce test saw add-to-cart rise while purchase conversion fell. The site already has a mobile sticky bar ("View resume / Call Anuj"), which covers persistent access on phones.

### Cited Findings

- **[EXP] CRE sticky CTA:** mobile bottom button shown after scrolling past the form. All variants at least +8%, best +25% sales and +22% revenue per visitor. No sample size. — [CRE sticky](https://conversion-rate-experts.com/sticky-cta-win-report/)
- **[EXP] CRE pet insurance:** sticky footer "Back Up To Plans" gave +30% sales and revenue per visitor. It appears only after the user scrolls past the plans, "so it wouldn't confuse first-time visitors". — [CRE one-button](https://conversion-rate-experts.com/one-button-win-report/)
- **[EXP, secondary] Cleancommit:** a mobile bottom sticky add-to-cart test saw add-to-cart rate +6.8% but **conversion rate −7.7%**. From snippets. — [Cleancommit](https://cleancommit.io/ab-tests/mobile-bottom-sticky-add-to-cart-button/)
- **[EXP, secondary] The Good (agency):** one client gained more than 4% conversions from a sticky add-to-cart. — [The Good](https://thegood.com/insights/sticky-add-to-cart/)
- **Source-quality warning:** easyappsecom.com attributes precise sticky-cart statistics to "Baymard Institute, 2025" (+7.9%, "73% of mobile users scroll past the buy button"). I could not find these on Baymard's site, whose detailed mobile research is behind its paywall. Treat them as unverified or likely misattributed. — [easyappsecom (unverified)](https://easyappsecom.com/guides/shopify-sticky-cart-conversion-data); [Baymard mobile research hub](https://baymard.com/research/mcommerce-usability)

### Inferences

- The existing mobile sticky bar follows the CRE pattern: it appears after the hero is scrolled past and repeats existing goals. It already solves "no CTA in view" on phones through the long middle of the page. On mobile, the inline mid-page CTA matters less than on desktop, where there is no sticky bar; desktop has only the navbar.
- The CRE and Cleancommit results show that a sticky action can raise taps while lowering the final outcome. For a portfolio, measure outcomes (contact submissions, actual calls), not taps. The project's own notes already say mobile bar clicks are "attempts, not calls made or resumes read".

### Gaps

- No independent (non-vendor) or peer-reviewed study of sticky CTAs was found. Baymard's findings could not be accessed.
- I found no desktop-specific sticky-CTA evidence.

---

## Cross-cutting summary for the report writer

1. **Repeat one goal and keep it visible.** The best-supported finding is that a long page loses conversions when the action disappears after the top: CRE ×2, Unbounce, and GoodUI's seven tests (result paywalled). Repetition of the same purpose is supported; adding new competing purposes is not.
2. **Ask after the proof.** For complex, considered decisions, place the main ask after the evidence (MarketingExperiments, Aagaard's "thought sequence", Smart Insights, case-study guidance), while keeping a light early entry point because 57% of viewing time is above the fold (NN/g).
3. **One primary per decision point.** Design systems agree. Secondary and tertiary actions should be visibly subordinate. Clicks are not outcomes: lower-commitment options can attract clicks and reduce the main result (CRE).
4. **Label specifically** (NN/g "Get Started").
5. **Choice overload is weak evidence** (Scheibehenne meta-analysis: mean effect near zero; Chernev: context-dependent). Use it as a tiebreaker, not a rule.
6. **Transfer caveat:** all numbers come from commercial, high-traffic, single-goal pages. A low-traffic portfolio should adopt the principles and judge them with qualitative signals and outcome counts, not A/B tests.
