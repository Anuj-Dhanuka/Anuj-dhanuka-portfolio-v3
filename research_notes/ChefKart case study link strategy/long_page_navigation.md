# Navigation patterns for very long single pages (TOC, jump links, sticky section nav, back to top, "next section")

Research date: 3 December 2026. Evidence types: [QUAL] qualitative usability testing; [QUANT] quantitative data/eyetracking/telemetry; [GUIDE] expert guideline without study data; [STD] standard/design-system rule; [ACAD] academic study; [OPINION] practitioner opinion. Several summaries were read through a fetch tool that paraphrases; exact wording should be rechecked before quoting verbatim.

## 1. What NN/g, Baymard, GOV.UK and academic research say about tables of contents and anchor links on long pages

### Takeaway

A table of contents ("On this page") is the best-supported wayfinding aid for long pages with distinct, independently useful sections: it gives an overview, exposes content below the fold that otherwise gets little attention, and lets visitors with a specific goal jump directly. Its main risks are not being recognised as in-page links, being overlooked (especially sticky or collapsed versions), and being too long; content length and structure should be reduced first, and academic evidence that TOCs improve comprehension is mixed.

### Cited Findings

- [QUAL, NN/g, 1 Oct 2023] In-page (jump/anchor) links let users skip irrelevant content and reach a section in one click, and give an upfront outline that helps users judge whether the page meets their needs and encourages further scrolling. — [NN/g, "In-Page Links for Content Navigation" (Huei-Hsin Wang)](https://www.nngroup.com/articles/in-page-links-content-navigation/)
- [QUAL, NN/g, 2023] In an 11-participant study most participants, regardless of age, were familiar with in-page links; only 2 of 11 showed no engagement with them. Users mostly skipped them during open exploration and used them when they had a specific information need. — [NN/g, In-Page Links](https://www.nngroup.com/articles/in-page-links-content-navigation/)
- [QUAL, NN/g, 2023] Risks: in-page links break the expectation that links go to another page; if not styled and labelled distinctly they are mistaken for ordinary links (a participant expected links above a "Read More" section to open other pages). Recommended label: "Table of Contents" or "On This Page". — [NN/g, In-Page Links](https://www.nngroup.com/articles/in-page-links-content-navigation/)
- [GUIDE, NN/g, 2023] Use in-page links for long-form content with distinct sections that can each be summarised by a heading; not for short pages, and not when content is one cohesive narrative whose sections build on each other. Consider shortening content first; very long single pages can be problematic on mobile, and splitting distantly related topics into separate pages may be more practical. — [NN/g, In-Page Links](https://www.nngroup.com/articles/in-page-links-content-navigation/)
- [GUIDE+QUAL, NN/g, 6 Oct 2023] TOC benefits: scannable overview, direct access, improved discoverability of lower content (attention concentrates at the top), shareable section URLs via fragments, possibly sitelinks in search results. TOC link labels should match section headings so users trust they arrived at the right place; headings should be succinct. Vague labels ("Tell Me More") have poor information scent. — [NN/g, "Table of Contents: The Ultimate Design Guide" (Wang & Brown)](https://www.nngroup.com/articles/table-of-contents/)
- [QUAL, NN/g, 2023] In testing, users failed to interact with a TOC whose links lacked visual signifiers (colour/underline). — [NN/g, Table of Contents](https://www.nngroup.com/articles/table-of-contents/)
- [QUANT, NN/g eyetracking, 15 Apr 2018] 57% of page-viewing time was above the fold, ~74% within the first two screenfuls, ~81% within the first three; 120 participants, 130,000+ fixations, 1920×1080 screens. Content far down a long page is less likely to be seen. — [NN/g, "Scrolling and Attention"](https://www.nngroup.com/articles/scrolling-and-attention/)
- [QUAL, GOV.UK, Nov 2021] In research with building-works advisers ("chapter scanning and hopping"), participants "displayed a strong inclination to engage with table-of-contents style links" to move between sections. — [GOV.UK Design Guide, Contents list](https://design-guide.publishing.service.gov.uk/components/content-list)
- [QUAL, GOV.UK, May 2024] Travel-advice research found the contents list itself contributed to users struggling to find information; cutting it from 10 items to 5 reduced confusion and the number of places users had to look, and made emergency information easier to find. — [GOV.UK Design Guide, Contents list](https://design-guide.publishing.service.gov.uk/components/content-list)
- [STD, GOV.UK] Contents list must be a `nav` landmark with an aria-label, convey item count and structure, have visible meaningful text, and work with keyboard, touch and voice. Known issue logged: no visual difference between in-page and cross-page navigation (#4261). — [GOV.UK Design Guide, Contents list](https://design-guide.publishing.service.gov.uk/components/content-list)
- [QUAL, Baymard, 2018, updated 8 Jul 2026] On product pages, horizontal tabs caused participants to repeatedly overlook content even when actively scanning for it; recommended alternatives are vertically expanded sections on desktop (matching the expectation of reaching content by scrolling) and collapsed sections on mobile. Evo's "Sticky ToC" over expanded sections lets users either scroll or click always-visible section links. — [Baymard, "Avoid Horizontal Tabs"](https://baymard.com/research-articles/avoid-horizontal-tabs)
- [QUAL, Baymard, via search summary] Baymard reports "Vertically Collapsed Sections" and "One Long Page with a Sticky TOC" as the two layouts that generally perform well; a plain "One Long Page" without a sticky TOC performed well only for simple, primarily visual products. (Full guideline is paywalled; seen only in search snippets.) — [Baymard product page research](https://www.baymard.com/research/product-page); [Baymard, Avoid Horizontal Tabs](https://www.baymard.com/blog/avoid-horizontal-tabs)
- [ACAD, 1998] Brown compared one long page, a TOC leading to sections, and short linked sections: no difference in overall information retained. (Read from abstract/snippet only.) — [Brown, Journal of Interactive Media in Education (UCL repository)](https://discovery-pp.ucl.ac.uk/id/eprint/33350/1/Brown_effect_of_WWW.pdf)
- [ACAD, 2005] Review in Discourse Processes: empirical work "does not converge" on the effect of overviews on comprehension; overviews help some low-knowledge readers but results are inconsistent. (Snippet only.) — [Salmerón et al., Discourse Processes 40(3)](https://www.uv.es/lasalgon/papers/2005_DP.pdf)
- [STD, W3C] WCAG 2.4.5 Multiple Ways (AA) is about locating a page within a set (TOC/site map/search), not within-page navigation; 2.4.1 Bypass Blocks (A) is met by skip links, landmarks or headings at section starts. Neither requires an in-page TOC. — [W3C Understanding 2.4.5](https://www.w3.org/WAI/WCAG21/Understanding/multiple-ways); [W3C Understanding 2.4.1 (WCAG 2.2)](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks)

### Inferences

- A ~19,000px page is roughly 9-10 desktop screenfuls (1080px) and far more on phones; by the NN/g attention data, the six case studies and the evidence/"What I bring" sections sit in the low-attention zone. An overview near the top is the main lever to expose them to skimmers (recruiters).
- The page's sections are mostly parallel and independently useful (six case studies, FAQ, evidence), which fits NN/g's "distinct sections" criterion; the opening Story/Journey part is more narrative and need not be individually linked.
- GOV.UK's 10→5 result argues for a short list (top-level groups) rather than one entry per section (the page has ~13 top-level sections plus 6 case studies).
- Accessibility standards do not mandate an in-page nav; the case is usability, not compliance. If added, it must be a labelled `nav` with clearly link-styled items.

### Gaps

- No controlled study found specifically on portfolio/case-study pages or recruiter behaviour with in-page TOCs.
- NN/g's 2023 study was qualitative (n=11); no conversion or engagement numbers.
- Baymard's sticky-TOC guideline details and any percentages are behind a paywall; only snippet-level claims available.
- No NN/g article found specifically on post-jump disorientation; the "anchor-links" URL 404s.

## 2. Sticky / side "On this page" navigation, scroll-spy and engagement (desktop and mobile)

### Takeaway

Sticky TOCs work best as a vertical list in a side rail with the current section highlighted (scroll-spy); a sticky horizontal bar in the main body risks being confused with global navigation and covering content. On mobile, collapsed sticky TOCs are frequently not noticed; in-body (non-sticky) TOCs or accordions are the safer options. The only engagement figure found (Wikipedia, +50% section navigation) is from a presentation summary, not a final report.

### Cited Findings

- [GUIDE+QUAL, NN/g, 2023] Sticky is recommended for left/right-rail TOCs (vertical list). Non-sticky is recommended for main-body placement because sticky main-body TOCs, "especially sticky horizontal bars", can compete with or be mistaken for global navigation. — [NN/g, Table of Contents](https://www.nngroup.com/articles/table-of-contents/)
- [GUIDE, NN/g, 2023] Highlighting the current section while scrolling gives progress feedback, helps users find their place and draws attention to the TOC. — [NN/g, Table of Contents](https://www.nngroup.com/articles/table-of-contents/)
- [QUAL, NN/g, 2023] Mobile options: move TOC into main body, convert headings to accordions, or a collapsible sticky TOC, the last flagged with a warning because in testing many users did not notice it. Horizontal layouts suit few topics with short headings but are harder to scan. No item-count threshold given. — [NN/g, Table of Contents](https://www.nngroup.com/articles/table-of-contents/)
- [GUIDE, NN/g, 4 Apr 2021] Sticky headers increase use of the persistent tools but consume screen space, more critically on mobile (content-to-chrome ratio example 13:1 vs 2:1 on iPhone 11 Pro); keep them minimal, opaque; partially persistent (reveal on scroll-up) headers can distract users who scroll up to reread; slide-in ~300-400ms. Guideline-based, no user-study statistics. — [NN/g, "Sticky Headers: 5 Ways to Make Them Better" (Laubheimer)](https://www.nngroup.com/articles/sticky-headers/)
- [GUIDE, Smashing, 12 May 2023] Sticky nav helps when users move between views within a page (long landing pages, product pages); pages that mainly convey information gain little. Limit sticky nav to ~5 items; keep bars compact on narrow screens; use `scroll-padding` so anchor targets are not hidden under the sticky bar; sticky menus can break at high zoom and obscure focus. Alternative: TOC at top plus back-to-top link at bottom. No new data. — [Smashing, "Designing Sticky Menus: UX Guidelines" (Vitaly Friedman)](https://www.smashingmagazine.com/2023/05/sticky-menus-ux-guidelines/)
- [QUAL, Wikimedia] Desktop-skin user testing (18 participants, Ghana/Indonesia/Argentina) ranked five ToC prototypes: 1 Persistent, 2 ToC in header, 3 Floating dots, 4 Floating box, 5 Back-to-top button. Casual readers went straight to the ToC. — [MediaWiki, Sticky Header and ToC user testing](https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements/Repository/Sticky_Header_and_Table_of_Contents_User_Testing)
- [QUAL, Wikimedia, Dec 2021] Prototype feedback from 236 logged-in users across 30 wikis: 110 explicitly positive, 23 negative, 38 neutral. Rationale: the old top-only ToC forced scrolling back up to regain context; testers did not want the ToC to overlap content; bolding the current section helped orientation. — [MediaWiki, Table of contents feature page](https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements/Features/Table_of_contents)
- [QUANT, Wikimedia, unverified] A/B test ran 26 May-15 Jun 2022; a Wikimedia slide deck reports the new sticky ToC "increases navigation to different sections by 50%" for logged-in and logged-out users. Found only via search summary of a presentation; feature page itself reports no results. — [Wikimedia A/B analysis notebook](https://nbviewer.org/github/jenniferwang-wmf/WEB_table_of_contents/blob/master/analysis_4_AB_test.ipynb); [Wikimedia slides](https://docs.google.com/presentation/d/10r-kp0C0vKWmDZ0oLAt2ju_B-3DnfGIWdfPfB8j179U/htmlpresent)
- [STD, Red Hat design system] Jump links: vertical (side, does not cover content, holds many headings, less prominent) vs horizontal (prominent, can cover content, some links hidden on small screens). Responsive: horizontal collapses to a disclosure at ≤767px. Always show a title (default "Jump to section", ≤25 chars); max eight top-level links; active section highlighted while scrolling. — [Red Hat Design System, Jump links guidelines](https://ux.redhat.com/elements/jump-links/guidelines/)
- [OPINION/STD, Sara Soueidan, 18 Aug 2025] Scroll-spy highlighting conveys meaningful state, so the active link must expose `aria-current` (else risk WCAG 1.3.1 failure); native CSS scroll-spy (`scroll-target-group`, Chrome 140+) does not yet set it, so JS is needed. — [Sara Soueidan newsletter](https://www.sarasoueidan.com/newsletter/issue-2025-08-18/); [Chrome scrollspy guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/scrollspy)

### Inferences

- For desktop, the strongest evidence-aligned option is either (a) a static in-body "On this page" list near the top, or (b) a sticky vertical rail TOC with scroll-spy if layout width allows. A sticky horizontal bar under the global navbar is the pattern NN/g warns may be confused with global nav; the site's existing hire-page horizontal nav is a judgement call to check against this (whether it is sticky matters).
- On phones, hiding the section nav (as hire pages do) is consistent with NN/g's warning about unnoticed collapsed sticky TOCs and the screen-space cost, especially since this site already has a global navbar, a mobile CTA bar and a floating Back to top. A static in-body list after the hero would be the low-risk mobile option if any.
- If sticky, anchor targets need `scroll-margin`/`scroll-padding` for the navbar height.

### Gaps

- No verified quantitative engagement uplift for sticky TOCs outside Wikipedia's unverified 50% figure.
- No data on horizontal sticky section bars specifically on desktop portfolio pages.

## 3. Back-to-top and "next case study" / "jump to" links

### Takeaway

Back to top is justified on pages longer than about four screens, as a single, persistent, labelled button in the lower right; repeated per-section back-to-top links get ignored. No usability research was found specifically on "next case study" links between sections of one page; the closest evidence is GOV.UK/NN/g findings that users hop between sections via TOC-style links, and that repeated predictable links become noise.

### Cited Findings

- [GUIDE+QUAL, NN/g, 27 Aug 2017] Use Back to Top on pages longer than 4 screens; persistent button in the lower right (elsewhere often ignored); label it "Back to Top" (arrow alone can be ambiguous); only one sticky link per page; repeated per-section links add clutter and were ignored in usability studies because they are predictable (USA.gov example); keep it small but tappable; consider showing only after several screens of scrolling; it should not move once shown. Users rarely know keyboard/browser shortcuts to return to top. — [NN/g, "Back-to-Top Button Design Guidelines" (Hoa Loranger)](https://www.nngroup.com/articles/back-to-top/)
- [GUIDE, NN/g, 2017] Alternatives: footer navigation for users who reach the bottom; sticky menus that reduce the need to return to the top. — [NN/g, Back-to-Top](https://www.nngroup.com/articles/back-to-top/)
- [QUAL, Wikimedia] In ranking of ToC prototypes, the Back-to-top-button variant ranked last of five; persistent ToC ranked first. — [MediaWiki user testing](https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements/Repository/Sticky_Header_and_Table_of_Contents_User_Testing)
- [QUAL, GOV.UK, 2021] Participants "chapter scan and hop" using table-of-contents style links. — [GOV.UK Design Guide, Contents list](https://design-guide.publishing.service.gov.uk/components/content-list)
- [GUIDE, Smashing, 2023] Suggested alternatives to sticky nav on long pages: repeat calls to action and navigation within long pages; or TOC at top plus back-to-top at bottom. — [Smashing, Sticky Menus](https://www.smashingmagazine.com/2023/05/sticky-menus-ux-guidelines/)
- [STD, GOV.UK] GOV.UK Design System pages themselves place a single "Back to top" link at the end of the content (observed on the Back link component page). — [GOV.UK Design System, Back link page](https://design-system.service.gov.uk/components/back-link/)

### Inferences

- The existing single floating Back to top already matches NN/g guidance; adding per-case-study "Back to top" links would be the repeated-link anti-pattern.
- A "Back to case studies" / "Next case study" link at the end of each case study is plausible (it supports hopping between parallel items), but six repeated links risk the same "predictable, ignored" effect; one small, consistent, labelled link per case study, or a compact case-study index at the top of the Case studies section, are lighter alternatives. This is inference, not tested evidence.
- Since attention falls off sharply after the first screens, a case-study index at the start of the Case studies group (listing six titles) gives skimmers a second overview point mid-page.

### Gaps

- No study found measuring use of "next section"/"next case study" links within a single page.
- GOV.UK back-to-top component guidance page returned 404 (URL may have changed); its research rationale was not retrieved.

## 4. Mobile considerations (thumb reach, stacked sticky bars, screen real estate)

### Takeaway

Every persistent bar costs scarce mobile viewport; NN/g and Smashing both advise minimising sticky chrome, and NN/g found collapsed sticky TOCs on mobile often go unnoticed. Thumb-reach data favours bottom-of-screen controls, which is already where the site's CTA bar and Back to top live, so a further sticky element on phones would compete for the same space.

### Cited Findings

- [GUIDE, NN/g, 2021] Sticky headers should be as small as practical, especially on mobile; example content-to-chrome ratios 13:1 vs 2:1; tap targets ~1cm×1cm. — [NN/g, Sticky Headers](https://www.nngroup.com/articles/sticky-headers/)
- [QUAL, NN/g, 2023] Many users failed to notice sticky, collapsed mobile TOCs; in-body TOC or accordions recommended. — [NN/g, Table of Contents](https://www.nngroup.com/articles/table-of-contents/)
- [GUIDE, NN/g, 2023] Very long single pages can be problematic on mobile due to scrolling and load times; accordions reduce page length on mobile. — [NN/g, In-Page Links](https://www.nngroup.com/articles/in-page-links-content-navigation/)
- [QUANT, Hoober 2013, via secondary sources] Observation of 1,333 people: 49% one-handed grip, 36% cradled, 15% two-thumbs; thumbs drive ~75% of interactions. (Original not fetched; figures from A List Apart/secondary summaries.) — [UXmatters, Hoober, "How Do Users Really Hold Mobile Devices?"](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php); [A List Apart figure page](https://alistapart.com/1-2-phone-grips-jpg/)
- [GUIDE, Smashing, 2023] Keep sticky bars compact on narrow screens; virtual keyboards can take up to 60% of the screen; use accordions where space is limited. — [Smashing, Sticky Menus](https://www.smashingmagazine.com/2023/05/sticky-menus-ux-guidelines/)
- [STD, Red Hat] Horizontal jump links collapse into a disclosure at ≤767px and some links may be hidden on small screens. — [Red Hat Jump links](https://ux.redhat.com/elements/jump-links/guidelines/)

### Inferences

- On phones, the page already has three persistent/floating elements (navbar, bottom CTA bar, Back to top). Adding a sticky section nav would stack a fourth; evidence favours no sticky section nav on phones, with at most a static in-body list near the top (and possibly a static case-study index).
- In-body jump links are tapped once then scrolled away, so thumb reach matters less for them than for persistent controls.

### Gaps

- No research found on stacking multiple sticky bars (top + bottom + floating) specifically.

## 5. How many in-page links before it becomes noise; labelling

### Takeaway

Keep lists short: practitioner limits are about 5 (sticky nav, Smashing) to 8 (Red Hat jump links), and GOV.UK's evidence-backed change cut 10 items to 5. Label the group explicitly ("On this page"/"Contents"), and make each item match its heading wording, short and scannable.

### Cited Findings

- [QUAL, GOV.UK, May 2024] Reducing contents list from 10 to 5 items reduced confusion and places to look. — [GOV.UK Design Guide, Contents list](https://design-guide.publishing.service.gov.uk/components/content-list)
- [GUIDE, Smashing, 2023] Limit sticky navigation to about five items; overflow menu for more. — [Smashing, Sticky Menus](https://www.smashingmagazine.com/2023/05/sticky-menus-ux-guidelines/)
- [STD, Red Hat] Max eight top-level jump links; one level of nesting; title ≤25 characters, never hidden. — [Red Hat Jump links](https://ux.redhat.com/elements/jump-links/guidelines/)
- [GUIDE, NN/g, 2023] No numeric threshold; horizontal layout for few topics with short headings, multicolumn for many topics; labels "Table of Contents", "Contents", "On This Page", "In This Article"; link text should match headings; succinct headings. — [NN/g, Table of Contents](https://www.nngroup.com/articles/table-of-contents/)
- [GUIDE, NN/g, 2017] Only one sticky back-to-top link; repeated links are ignored. — [NN/g, Back-to-Top](https://www.nngroup.com/articles/back-to-top/)
- [STD, Red Hat skip-link guidance via search] Too many skip links detract from their purpose; use jump links for section-to-section movement. — [Red Hat Jump links accessibility](https://ux.redhat.com/elements/jump-links/accessibility/)

### Inferences

- With ~13 top-level sections, listing all would exceed every limit found; grouping to ~5-7 items (e.g. Overview/Story, My role, Case studies, Engineering principles, Evidence, FAQ) fits the evidence. Nesting the six case studies under "Case studies" (one level) is consistent with Red Hat/GOV.UK nesting rules, or place a separate six-item case-study index at the start of that section.
- Existing hero "Explore the work" and footnote "See the full evidence" are contextual jump links; they should keep clear labels so visitors anticipate an in-page jump.

### Gaps

- No empirical study of optimal item count beyond GOV.UK's single 10→5 case.

## 6. Examples from well-regarded long-form/doc sites (opinion vs data)

### Takeaway

Major documentation and reference sites converge on a persistent right-rail "On this page" with current-section highlighting on desktop and an in-body or collapsed list on mobile, but this convergence is convention, not published data, except Wikipedia's testing and Baymard's e-commerce testing.

### Cited Findings

- [QUAL+unverified QUANT] Wikipedia's Vector 2022 moved to a persistent sidebar ToC with current-section bolding after testing; reported +50% section navigation (slide deck, unverified). — [MediaWiki ToC feature](https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements/Features/Table_of_contents); [Wikimedia slides](https://docs.google.com/presentation/d/10r-kp0C0vKWmDZ0oLAt2ju_B-3DnfGIWdfPfB8j179U/htmlpresent)
- [STD] GOV.UK uses a non-sticky contents list at the top of long guidance, generated from H2s, as a labelled nav landmark. — [GOV.UK Design Guide, Contents list](https://design-guide.publishing.service.gov.uk/components/content-list); [GOV.UK component guide](https://components.publishing.service.gov.uk/component-guide/contents_list)
- [QUAL] Baymard cites Evo's desktop sticky ToC over expanded sections as a well-performing product-page pattern. — [Baymard, Avoid Horizontal Tabs](https://baymard.com/research-articles/avoid-horizontal-tabs)
- [GUIDE] NN/g's TOC guide is built on annotated examples plus observed testing, with no quantitative results. — [NN/g, Table of Contents](https://www.nngroup.com/articles/table-of-contents/)

### Inferences

- Stripe docs, MDN and similar use right-rail "On this page" lists; I did not fetch them, so treat as convention (not cited evidence).

### Gaps

- Did not retrieve primary pages for Stripe docs or Smashing Magazine's own article TOCs; no data from those sites found.
- No published research found on portfolio case-study pages or how recruiters navigate long developer case studies.
