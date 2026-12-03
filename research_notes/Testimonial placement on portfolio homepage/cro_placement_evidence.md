# CRO evidence on where testimonials / social proof should be placed

Scope note: researched 3 December 2026. Most of the numeric evidence is vendor case studies (VWO/Wingify, Optimizely, CRE, Freshworks, NextAfter, MarketingExperiments). Few report sample sizes or significance. GoodUI's 20+ testimonial-pattern tests exist but their outcomes are paywalled, so I could not retrieve them. I found no Baymard or NN/g article that tests testimonial _placement_ directly. NN/g's attention data is the strongest independent evidence that bears on placement.

Evidence labels: **[EXP]** = controlled A/B test, **[EXP-weak]** = vendor-reported A/B with no sample size or significance, **[OBS]** = observational or eyetracking, **[OPINION]** = expert guidance with no data.

## Q1. Hero/above the fold vs mid-page vs next to CTAs/forms: what do tests show (effect sizes, nulls, negatives)?

### Takeaway

No independent body of evidence shows that one position wins universally. The best-documented wins came from moving proof to where visitors actually look and to the point just before the action: higher on a scroll page, or above or next to a form/CTA. Proof placed far down a long page has repeatedly produced no measurable effect. Several tests show testimonials doing nothing or hurting, especially when they interrupt a form or make an offer feel like a sales pitch.

### Cited Findings

- **[OBS] Attention falls off steeply with scroll depth.** In NN/g's 2018 eyetracking study (120 participants, more than 130,000 fixations, 1920×1080), 57% of viewing time went to the first screenful, about 17% to the second and 26% to everything below that. The first three screenfuls took 81%. On long pages, the top 20% of the page got more than 42% of viewing time. — [NN/g, Scrolling and Attention, 15 Apr 2018](https://www.nngroup.com/articles/scrolling-and-attention/)
- **[EXP-weak] Proof placed lower on the page did nothing; moved up, it lifted sales.** WikiJob added three lines of customer testimonials to its aptitude-tests page and purchases rose 34%. An earlier test with the _same testimonials further down the page_ had "no discernible impact". No sample size, test date or significance is given (case-study PDF dated June 2019). — [VWO/Wingify WikiJob case study](https://wingify.com/resources/case-studies/wikijob-ab-tested-social-proof-increased-sales/). Note: aggregators disagree on the size. A search summary attributes a 64.5% lift for a WikiJob-style rearrangement (two testimonials above the button, two below, versus all below the CTA) to CXL, but the CXL page returned 403 and I could not verify it. — [CXL testimonials article (not verified)](https://cxl.com/blog/how-why-you-should-invest-in-getting-good-testimonials-w-examples/)
- **[EXP-weak] HubSpot: only 50% of visitors reached the social-proof module at the bottom.** The variant moved customer logos into a small slider under the hero and left the written testimonials low on the page. The article's URL slug says "20% more conversions", but I could not retrieve the full methodology or result (the original URL now 301s to a page that returns 404). Treat the 20% figure as unverified. — [HubSpot blog (redirected)](https://blog.hubspot.com/marketing/the-tiny-layout-tweak-that-led-to-more-conversions)
- **[EXP-weak] Testimonials moved above the form lifted conversion.** On Beemdigital's ebook landing page, moving selected testimonials from below the download form to above it raised conversion from 38.49% to 63.33% (+64.53% relative). No sample size or date is given. — [Freshworks, 5 best A/B testing case studies](https://www.freshworks.com/crm/marketing/cro/5-best-ab-testing-case-studies-and-learnings-blog). (A search snippet attributed this test to "Arenaturist". The fetched page shows that Arenaturist was a separate form-layout test with +52%.)
- **[EXP-weak] Proof at the "moment of truth".** Conversion Rate Experts added a benefit-led headline, one named, dated testimonial with a photo, and a Google five-star rating above the pricing tiles. Conversions rose 8%. In user testing, more than half of participants stalled at the pricing page, and reviews were the biggest deciding factor. The authors' reasoning (Kahneman's "What You See Is All There Is") is that persuasive content elsewhere on the site does not help if it is missing at the decision point. The test bundles headline and proof together, with no sample size or significance. — [CRE pricing-page doubt win report](https://conversion-rate-experts.com/pricing-page-doubt-win-report/)
- **[EXP] Social proof removed at the point of action → conversion fell (largest rigorous test found).** FundraiseUp disabled in-checkout social proof for half of about 12 million visitors over 62 days (Oct–Dec 2023). Donation conversion fell 3.52% and checkout-open conversion fell 2.29%, both p<0.05. ARPU did not change significantly. — [FundraiseUp, The conversion value of social proof](https://fundraiseup.com/donor-experience-hub/the-conversion-value-of-social-proof/). Caveat: this is aggregate "others donated" social proof, not a single quote.
- **[EXP] Social proof above a form _hurt_.** On DIYthemes' sidebar opt-in, removing the social-proof text above the form doubled conversion from 1% to 2% (+102.2%) across 2,068 visits. VWO gave about 95% chance to beat control. The author suspected the proof "interrupts" visitors and planned to test it below the submit button instead. The sample is tiny (2011). — [DIYthemes split test](https://diythemes.com/thesis/increase-conversions-split-testing/)
- **[EXP] Testimonials with no effect.** NextAfter/Focus on the Family (Feb–Mar 2021) added parent testimonials to an acquisition page: 32.2% → 29.9% (−7.2%) at only 62.3% confidence, with the required sample of 3,040 not met. Result: no valid effect. The authors say placement and copy need more testing. — [NextAfter experiment #49971](https://www.nextafter.com/?p=18644)
- **[EXP-weak] Testimonials plus logos _hurt_.** MarketingExperiments reports a newsletter sign-up where treatments including testimonials and logos converted at 7.11% and 7.42% against 14.11% for control (about −49%). They attribute the drop to the page feeling like a sales pitch. The same article reports wins of +25% (text testimonials) and +201% (video testimonial) on credit-counseling pages, but other elements changed too. — [MarketingExperiments, testimonial blindness](https://marketingexperiments.com/?p=22069)
- **[EXP-weak] Homepage testimonials reworked for relevance.** Buildium's homepage variant showed testimonials from small, medium and large property managers, each with unit counts, under the headline "Whatever your size…". Combined form and trial-click conversions rose 22%, and all three variants beat control. No sample size or significance is given (2019). This was a content and segmentation change, not a placement test. — [VWO/Wingify Buildium case study](https://wingify.com/blog/ab-testing-testimonials-improves-conversion-rate/)
- **[OPINION] Placement is to be tested, not assumed.** Crazy Egg (Hiten Shah, Jan 2026) lists homepage, landing pages, contact pages, sidebars and dedicated pages as options, and recommends heatmaps and scroll maps to avoid placing proof where nobody scrolls. It gives no placement data. — [Crazy Egg](https://www.crazyegg.com/blog/testimonials-increase-conversions/)

### Inferences

- The most consistent pattern across the weak tests is visibility: proof works only if it is seen. The WikiJob null result for testimonials lower on the page and the HubSpot finding that only 50% reached the bottom module both fit NN/g's attention curve.
- "Next to the CTA/form" is usually positive (Beemdigital, CRE, FundraiseUp) but can backfire if the proof interrupts the action itself (DIYthemes). Placing proof just _before_ or _beside_ the action, rather than between the label and the field, seems safer.

### Gaps

- I found no rigorous test that directly compares a testimonial in the hero, mid-page and beside the CTA on the same page.
- GoodUI Pattern #4 (Testimonials, about 20–22 tests) and #19/#48 have paywalled outcomes. — [GoodUI pattern #4](https://goodui.org/patterns/4)
- I could not verify the Optimizely/comScore result (+69% with a logo above a vertical-layout testimonial): the page returns 404. I could see it only in a search snippet. — [Optimizely comScore (404)](https://www.optimizely.com/case-studies/comscore)

## Q2. Proof next to the claim it supports vs a separate testimonials section

### Takeaway

I found no controlled test that compares claim-adjacent proof with a separate testimonials section. The guidance is mostly opinion, but it agrees: put proof where the doubt arises. The closest experimental support is that relevant, specific testimonials outperform generic ones, and that proof missing at the decision point does not help.

### Cited Findings

- **[OPINION]** Pair each main claim with a customer quote that confirms it. — [Woobox, social proof placement and copy](https://cdn.woobox.com/articles/social-proof-placement-and-copy)
- **[OPINION]** Claim-then-proof structure: the testimonial answers the doubt the claim raises. No measured lift is given. — [Atticus Li, testimonial placement science](https://www.atticusli.com/blog/posts/testimonial-placement-science-social-proof-works-backfires/)
- **[OPINION]** Do not send prospects away to a testimonials page. — [Liquid Web](https://www.liquidweb.com/blog/website-testimonials/). The counter-view: a dedicated page helps buyers who want a lot of proof. — [Zoho Academy](https://www.zoho.com/academy/website-building/testimonials/using-testimonials-to-increase-conversions.html)
- **[EXP-weak]** CRE's 8% pricing-page win explicitly rested on proof being absent at the moment of decision although it existed elsewhere on the site. — [CRE](https://conversion-rate-experts.com/pricing-page-doubt-win-report/)
- **[EXP-weak]** Buildium: making each testimonial speak to a specific visitor segment and claim ("whatever your size") produced +22%. — [Wingify Buildium](https://wingify.com/blog/ab-testing-testimonials-improves-conversion-rate/)
- **[OPINION, testing-agency]** MarketingExperiments: generic quotes rarely move results. Specific, authoritative and authentic testimonials (full name, title, company, photo) work better. Testimonials can raise or lower conversion depending on context. — [MarketingExperiments](https://marketingexperiments.com/?p=22069)
- **[OPINION]** Universal benchmarks for testimonial uplift are weakly sourced. — [Genesys Growth](https://genesysgrowth.com/blog/designing-testimonial-sections)

### Inferences

- For a quote from an employer's co-founder and CTO about the work, the claim it supports is the employer product work. Placing it directly after "Featured Product Work" (the current position) is consistent with proof-next-to-claim guidance. The attention data argue that the further down a long page it sits, the fewer visitors see it.

### Gaps

- I found no experiment that isolates "adjacent to claim" from "separate section".

## Q3. Social proof next to forms / contact CTAs (anxiety at the point of action)

### Takeaway

There is mixed but mostly positive evidence. Proof shown just before or at the action point has lifted conversion in several tests (Beemdigital +64.5%, CRE +8%, and FundraiseUp, where removal cost 3.5%, from about 12 million visitors). One small test showed proof above a form halving opt-ins. Practitioner guidance favours placing it near "points of anxiety".

### Cited Findings

- **[EXP]** Removing checkout social proof: −3.52% donations, p<0.05, about 12 million visitors. — [FundraiseUp](https://fundraiseup.com/donor-experience-hub/the-conversion-value-of-social-proof/)
- **[EXP-weak]** Testimonials moved above the download form: 38.49% → 63.33%. — [Freshworks](https://www.freshworks.com/crm/marketing/cro/5-best-ab-testing-case-studies-and-learnings-blog)
- **[EXP]** Social proof above a sidebar form: removing it went from 1% to 2% conversion (n=2,068). — [DIYthemes](https://diythemes.com/thesis/increase-conversions-split-testing/)
- **[OPINION/EXP-weak]** MarketingExperiments advises placing testimonials near points of anxiety (CTAs, sign-up buttons, card forms). Britannica added a security badge near its sign-up form and free trials rose 13.2%. — [MarketingExperiments](https://marketingexperiments.com/?p=22069)
- **[OPINION]** Gravity Forms: test the type, content and placement of social proof on forms. — [Gravity Forms](https://www.gravityforms.com/blog/social-proof/)

### Inferences

- A contact form on a portfolio is a high-commitment action (sharing a role or project with a stranger). Reassurance near it is plausible, but it should not sit between the visitor and the fields.

### Gaps

- None of these tests involve hiring or recruiter enquiries.

## Q4. One strong testimonial vs a testimonials section; number of testimonials

### Takeaway

The evidence is thin. Spiegel's review data show diminishing returns after the first few reviews, but those are product reviews at scale, not curated quotes. The tests that moved metrics used a small number of specific testimonials (WikiJob three lines, CRE one named testimonial). Quality and authority appear to matter more than quantity.

### Cited Findings

- **[OBS]** Spiegel Research Center (Northwestern, with PowerReviews and Hammacher Schlemmer, 2017): the first five reviews have the biggest conversion impact, and each later review adds less. Displaying reviews raised conversion by 190% for lower-priced and 380% for higher-priced products. — [Spiegel, From Reviews to Revenue](https://spiegel.medill.northwestern.edu/from-reviews-to-revenue/); [How Online Reviews Influence Sales](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)
- **[EXP-weak]** A single named, dated, photographed testimonial (plus headline and rating) gave +8%. — [CRE](https://conversion-rate-experts.com/pricing-page-doubt-win-report/)
- **[EXP-weak]** Three lines of testimonials gave +34% (WikiJob). — [Wingify](https://wingify.com/resources/case-studies/wikijob-ab-tested-social-proof-increased-sales/)
- **[EXP, results paywalled]** GoodUI Pattern #19 includes an Umbraco test that replaced three generic social-media testimonials with one more elaborate, authentic one. The outcome is not visible. — [GoodUI pattern #19](https://goodui.org/patterns/19)
- **[OPINION]** Too many testimonials or logos can overwhelm, so curate the best. — [Smashing Magazine, Is there such a thing as too much social proof?](https://smashingmagazine.com/2019/09/too-much-social-proof)
- **[OPINION]** Put the strongest quotes in key areas and the rest on a dedicated page. — [Crazy Egg](https://www.crazyegg.com/blog/testimonials-increase-conversions/)

### Inferences

- One quote from a senior, named, verifiable person (co-founder and CTO) matches the "specific, authoritative" profile that MarketingExperiments associates with wins. A lone quote is not a weakness in itself.
- I found no test on repeating the _same_ quote in two places. Showing a short excerpt near the top or the CTA and the full quote at the claim is a reasonable hypothesis, but it is untested.

### Gaps

- I found no evidence on repeating one testimonial versus placing it once.

## Q5. Caveats: generalisation to a low-traffic personal portfolio

### Takeaway

The cited lifts come from e-commerce, SaaS, publishing and donation funnels with far more traffic and lower-stakes actions. Effect sizes do not transfer, and a portfolio cannot validate placement with A/B tests at its traffic level. The more transferable principles are attention decay with scroll depth and putting reassurance where the decision happens.

### Cited Findings

- **[OPINION, practitioner statistics]** CXL ignores test results with fewer than 250–350 conversions per variation, and warns that small-sample lifts tend to shrink. — [CXL, Stopping A/B tests](https://cxl.com/blog/stopping-ab-tests-how-many-conversions-do-i-need/)
- **[OPINION]** Optimizely says macro-conversion tests on low-traffic sites can take impractically long, so test bold changes or micro-conversions. — [Optimizely low-traffic tips](https://support.optimizely.com/hc/en-us/articles/4410283325325)
- **[EXP]** Several cited tests were underpowered or unverified: NextAfter did not reach its required sample, DIYthemes had 2,068 visits, and most VWO cases report no sample size. — [NextAfter](https://www.nextafter.com/?p=18644); [DIYthemes](https://diythemes.com/thesis/increase-conversions-split-testing/)
- **[EXP-weak]** Effects vary by device even within one test: Blend Commerce saw mobile conversion fall while desktop rose for a featured review. — [Blend Commerce](https://blendcommerce.com/blogs/ab-tests-shopify/increase-pdp-purchase-confidence-with-featured-review)
- **[OBS]** Attention is concentrated in the first two to three screenfuls (74–81% of viewing time). — [NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)

### Inferences

- Recruiters and hiring managers evaluate rather than impulse-buy, and may read deeper than average visitors, so attention-decay data may overstate the penalty of a mid-page position. That is plausible but unverified.
- For low traffic, scroll-depth analytics (for example GA4 scroll events or a section-view event on the recommendation) are more practical than an A/B test for checking whether the quote is seen.

### Gaps

- I found no CRO evidence specific to personal portfolios, recruiter behaviour or B2B hiring decisions.
