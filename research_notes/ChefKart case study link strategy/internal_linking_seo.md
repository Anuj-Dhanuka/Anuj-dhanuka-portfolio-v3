# Internal and contextual linking best practice for a portfolio case-study page (/experience/chefkart)

Research date: 3 December 2026. Evidence-type key: [PRIMARY-GOOGLE] Google documentation; [GOOGLE-REPORTED] Googler statement reported by a third party (wording not checked against the original video); [STUDY-CORRELATIONAL]; [VENDOR] SEO tool vendor or agency with a commercial interest; [UX-RESEARCH] usability research firm; [PATENT-COMMENTARY].

## 1. What Google says about internal links, anchor text, placement, link counts and orphan pages

### Takeaway

Google's documentation says every page you want indexed needs at least one internal link. Links should sit in context where they help the reader, with descriptive, concise anchor text that is not keyword-stuffed. Google gives no ideal link count ("if you think it's too much, then it probably is"). Googlers describe internal links as the main way to show which pages matter. They say Google focuses on links in the primary content, and that linking everything to everything erases the site structure.

### Cited Findings

- [PRIMARY-GOOGLE] "Every page you want indexed should have at least one internal link pointing to it from another page on your site." The guide recommends linking to related resources in context, where they help readers understand the current page. — [Google Search Central: Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) (no last-updated date shown on the page)
- [PRIMARY-GOOGLE] Anchor text should be "descriptive, reasonably concise, and relevant to both the current page and the linked page". Generic anchors ("click here", "read more", "website", "article") are bad, and so are over-long anchors. "Keyword stuffing is a violation of our spam policies". Google's self-test: read the anchor out of context. "If you feel you're forcing keywords into anchor text, there are probably too many." — [Google: Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [PRIMARY-GOOGLE] Surrounding text matters: "the words before and after links matter, so pay attention to the sentence as a whole". Avoid chaining links side by side, which removes that context. — [Google: Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [PRIMARY-GOOGLE] Link count: Google gives no ideal number per page. "If you think it's too much, then it probably is." — [Google: Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [PRIMARY-GOOGLE] "Google primarily finds pages through links from other pages it already crawled", and "the vast majority of the new pages Google finds every day are through links". Link text "tells users and Google something about the page you're linking to." — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [PRIMARY-GOOGLE] Google's sitelinks documentation: "Ensure that your internal links' anchor text is concise and relevant to the page they're pointing to." The starter guide also warns against "excessively keyword-filled or lengthy anchor text just for search engines." — as quoted in [SEJ, Are Internal Links A Ranking Factor? (Kristi Hines, 4 Nov 2022)](https://www.searchenginejournal.com/ranking-factors/internal-links-ranking-factor/)
- [GOOGLE-REPORTED] Mueller (office hours, March 2022): internal linking is "super critical for SEO" and "one of the biggest things you can do on a website to guide Google and visitors" to the pages you think are important. — [Ahrefs, Internal Links for SEO (updated 10 Mar 2026)](https://ahrefs.com/blog/internal-links-for-seo/); [SEJ ranking-factor article](https://www.searchenginejournal.com/ranking-factors/internal-links-ranking-factor/)
- [GOOGLE-REPORTED] Mueller (hangout, 1 May 2020), on whether navigation and product-page links carry the same value: "we do focus on the primary content on the page… you still use it, but you primarily focus on the primary content." — [SEJ, Google Suggests Links in Primary Content Hold More Value (1 May 2020)](https://www.searchenginejournal.com/google-suggests-links-in-primary-content-hold-more-value/365776/). CONFLICT: SEJ reports that in 2022 office hours Mueller said whether a link sits in the header, footer or content "didn't mean anything" ([SEJ ranking-factor article](https://www.searchenginejournal.com/ranking-factors/internal-links-ranking-factor/)), and that he does not track the order of links on a page ([SER: Google does not keep track of order of links](https://www.seroundtable.com/google-order-of-links-on-a-page-32310.html)). These may describe different things: discovery/PageRank versus context weighting.
- [GOOGLE-REPORTED] Mueller (hangout, 2 July 2021) on too many internal links: if every page links to every page, "there's no real structure there", "we can't figure out which one of these are related to each other", and you "dilute the value of your site structure by having so many internal links that we don't see a structure anymore." He recommends a clear hierarchy (primary page → categories → items). — [SEJ, Google Cautions Against Using Too Many Internal Links (6 Jul 2021)](https://www.searchenginejournal.com/google-cautions-against-using-too-many-internal-links/412553/)
- [GOOGLE-REPORTED] Mueller (2021–2022 office hours): the number of internal links is fine as long as Google can still understand the site structure and the relative importance of pages. Mueller (2017 tweet): "Most links do provide a bit of additional context through their anchor text." Mueller (2020 tweet): "internal links with useful anchor text help users, and they help search engines." — [SEJ ranking-factor article](https://www.searchenginejournal.com/ranking-factors/internal-links-ranking-factor/)
- [GOOGLE-REPORTED] Mueller: varied descriptive anchors pointing to one page (his example: "dresses", "red dresses", "red maxi dresses" for a red-dresses page) help Google understand that page's context. — [Ahrefs, internal links](https://ahrefs.com/blog/internal-links/)
- [GOOGLE-REPORTED] Mueller: breadcrumb structured data "is not a replacement for normal internal linking." — reported in SEJ coverage surfaced via [SEJ internal linking](https://searchenginejournal.com/internal-linking/) (secondary; exact wording unverified)
- [GOOGLE-REPORTED] Gary Illyes (2017), on breadcrumb/internal links: "We like them. We treat them as normal links in, e.g., PageRank computation." — [SEJ ranking-factor article](https://www.searchenginejournal.com/ranking-factors/internal-links-ranking-factor/)
- [GOOGLE-REPORTED] Matt Cutts (2013 video): Google dropped the old "100 links per page" technical guideline (a leftover from the ~100 KB indexing truncation) in favour of "keep it to a reasonable number". Heavy linking can dilute PageRank, and very spammy pages may be actioned. — [Search Engine Land (Nov 2013)](https://searchengineland.com/googles-matt-cutts-we-dropped-the-100-links-per-page-guideline-but-we-may-take-action-if-it-is-too-spammy-178197); [mattcutts.com, How many links per page?](https://www.mattcutts.com/blog/how-many-links-per-page/). The sources disagree on when the guideline was actually dropped (2008 vs 2013).
- [GOOGLE-REPORTED] Orphan pages: Mueller has said that if no links point to a URL, Google won't find it. Sitemaps, Search Console and backlinks are other discovery routes, so this is about discovery, not a ranking rule. — [SEOJuice, orphan pages (secondary)](https://seojuice.com/blog/understanding-orphan-pages-seo/). Ahrefs: orphan pages get no PageRank via internal links and may go undiscovered. — [Ahrefs](https://ahrefs.com/blog/internal-links-for-seo/)

### Inferences

- The hire pages (/react-native-developer, /react-developer, /frontend-developer) are not orphans: they are reached through the header Hire Me menu, the footer and /hire. Adding contextual links from /experience/chefkart is therefore not about discovery. It is about (a) a primary-content signal and anchor-text context that ChefKart work is evidence for those roles, and (b) giving recruiters a next step.
- Google's "relevant to both the current page and the linked page" test favours linking ChefKart content to the React Native page from the customer-app passage and to the React/frontend pages from the dashboard/website passage. One generic "see my services" block would score worse on that test.
- Breadcrumbs (Home / Experience / ChefKart) already link up to /experience. Per Mueller, these don't replace body links, so a content link to the experience overview or the sibling experience pages still adds context.
- Mueller's "giant mass" warning applies to sitewide link blocks, not to a handful of hand-chosen contextual links. A case study adding 5–8 relevant links is far from that risk.

### Gaps

- I could not verify the exact wording of the Mueller quotes against the original Search Central videos; all are from SEJ, Ahrefs and SER write-ups.
- I found no 2024–2026 Google statement specific to contextual internal links. Illyes' 2024 "links matter less" remark (reportedly walked back) concerns external links and could not be confirmed from a primary source.
- Google has never quantified how much more a body link is worth than a nav or footer link.

## 2. Studies and industry data on contextual internal links, anchor text and rankings/crawl

### Takeaway

The only large dataset is Zyppy's correlational study of 23M internal links. In it, clicks rise with inbound internal links up to roughly 40–50 links (then fall), and more anchor-text variety correlates with more clicks. The rest is vendor guidance and patent commentary pointing the same way: body links in the main content count most, descriptive anchors help. None of it is causal evidence.

### Cited Findings

- [STUDY-CORRELATIONAL] Zyppy (Cyrus Shepard), "23 Million Internal Links – SEO Case Study" (page updated 23 Feb 2026): 23M internal links across 1,800 sites (~520,000 URLs), compared with Google Search Console clicks. URLs with 0–4 internal links averaged about 2 clicks; URLs with 40–44 links got about 4× that. "After a URL receives about 45-50 internal links, the effect reverses", which the authors attribute mainly to sitewide nav links pointing at low-traffic URLs. — [Zyppy study](https://zyppy.com/seo/internal-links-study/)
- [STUDY-CORRELATIONAL] Same study: the correlation between anchor-text variety and clicks was "so strong" that the authors re-ran the data three times, and it held after removing ~50% of URLs as outliers. Pages with at least one exact-match anchor had ≥5× more traffic. Naked-URL anchors (<1% of links) were associated with ~50% more traffic. Empty anchors (>6% of links) showed no significant effect. The authors state that correlation "isn't causation" and that the results are "directionally useful". — [Zyppy study](https://zyppy.com/seo/internal-links-study/)
- Evidence-quality note: the exact-match/5× figure is likely confounded, because important pages naturally attract exact-match anchors. Some secondary write-ups misstate the study, e.g. one calls it "23 billion" links. — [blckalpaca (misreport)](https://blckalpaca.at/en/knowledge-base/seo-geo/on-page-seo/internal-linking-23-billion-links-show-4x-traffic-effect.md) vs [Zyppy original](https://zyppy.com/seo/internal-links-study/)
- [VENDOR] Ahrefs (Chris Haines, updated 10 Mar 2026): put important links "in your main content body", early in the page. Use about 3–5 contextual links in a typical article. Link from your strongest pages to newer or weaker ones. Use descriptive, varied anchors ("Click here" wastes the opportunity). "Every link on a page dilutes the value passed through the others." "Think in topic clusters first and use clean site architecture as support—not a strict silo system." — [Ahrefs, Internal Links for SEO](https://ahrefs.com/blog/internal-links-for-seo/) (Ahrefs sells a site-audit tool that it promotes in the article.)
- [VENDOR/PRACTITIONER] Kevin Indig (then VP SEO & Content, G2), quoted by Orbit Media: "Internal links work very similar to external backlinks in terms of relevance and authority." "If you link from a page on your site that gets strong backlinks to a weak one, you should notice a significant impact." Anchor text "provides search engines a bit of context about the link target", and descriptive anchors also "manage expectations of your audience better". — [Orbit Media, Andy Crestodina (pub. 19 Nov 2020, mod. 15 Dec 2023)](https://www.orbitmedia.com/blog/internal-linking/)
- [VENDOR] Orbit Media: link from high-traffic pages to high-converting pages in the body text, phrase the link as "a compelling, specific call to action", avoid dead-end pages, and keep total links (navigation included) to no more than "75-100". — [Orbit Media](https://www.orbitmedia.com/blog/internal-linking/). The 75–100 cap is folk wisdom descended from Google's retired 100-link guideline ([Search Engine Land 2013](https://searchengineland.com/googles-matt-cutts-we-dropped-the-100-links-per-page-guideline-but-we-may-take-action-if-it-is-too-spammy-178197)).
- [PATENT-COMMENTARY] Google's "Reasonable Surfer" patent (2010) suggests a link's value depends on how likely a user is to click it, so prominent editorial links would pass more value than footer or boilerplate links. The patent gives no weights and uses hedged language. — [Search Engine Land, SEO implications of Google's Reasonable Surfer patent](https://searchengineland.com/seo-implications-of-googles-reasonable-surfer-patent-44222)
- [GOOGLE-REPORTED] Kristi Hines/SEJ verdict: internal links are a ranking factor, based on Google's how-search-works and starter-guide documentation. 2008 Google blog: nofollow on internal links for PageRank sculpting is not recommended, and cross-themed internal linking is acceptable. — [SEJ ranking-factor article (4 Nov 2022)](https://www.searchenginejournal.com/ranking-factors/internal-links-ranking-factor/)

### Inferences

- For a small portfolio site (about 25 indexable pages) the link-count curve is irrelevant: no hire page will get anywhere near 45–50 inbound internal links. The useful signal is the direction: more relevant contextual inbound links and more anchor variety correlate with more clicks.
- Anchor variety: each hire page probably already gets the same anchor from the nav, footer and the `HirePageLinks` sentence (its exact H1/short name). A contextual link from ChefKart with a different, natural phrase (e.g. "React Native work for hire", "frontend developer services") would add the variety Zyppy found correlated with clicks. Mild partial-match phrasing is enough; forced exact match is unnecessary.
- The ChefKart page is probably one of the site's stronger evidence pages (substantive content, LinkedIn-linked). Indig's "strong page → weaker page" principle supports linking from it to the newer hire pages (published 20–21 Nov 2026).

### Gaps

- No controlled experiment (e.g. SearchPilot-style split test) on contextual internal links was found in this pass. Evidence is correlational or advisory.
- I found no portfolio- or personal-site-specific study. All data comes from content and commercial sites.
- The Ahrefs "3–5 contextual links per article" figure has no cited data behind it. Treat it as practitioner opinion.

## 3. Hub-and-spoke / topic clusters: should evidence pages link to intent (money) pages and vice versa? Anchor text choices

### Takeaway

Industry consensus says links should run both ways within a cluster: hub/pillar ↔ spokes. Commercial practitioners put the conversion page at the centre and have supporting/evidence pages link to it with descriptive, intent-matching anchors. Google's only requirements are relevance and natural, non-stuffed anchors.

### Cited Findings

- [VENDOR] Ahrefs: pillar page linked with related subtopic pages; "Think in topic clusters first and use clean site architecture as support—not a strict silo system." — [Ahrefs](https://ahrefs.com/blog/internal-links-for-seo/)
- [INDUSTRY] Hub-and-spoke description: the hub links out to spokes and the spokes link back to the hub. — [Search Engine Journal, hub & spoke internal links](https://www.searchenginejournal.com/hub-spoke-internal-links/442005/); [Search Engine Land, Topic clusters 101](https://searchengineland.com/topic-clusters-101)
- [PRACTITIONER, affiliate-oriented] Some sources treat the commercial page as the hub ("your highest-value commercial content"), with spokes funnelling readers to it, and advise anchors on these links that match "transactional or commercial intent" queries rather than informational ones. — [Gaurav Tiwari, Hub & Spoke model](https://gauravtiwari.org/course/the-affiliate-bloggers-system/distribution-email/chapter-9-internal-linking-the-hub-spoke-model) (affiliate-marketing course: lower credibility)
- [VENDOR] Orbit Media: add body-text links from traffic pages to conversion pages and avoid dead ends. — [Orbit Media](https://www.orbitmedia.com/blog/internal-linking/)
- [GOOGLE-REPORTED] Mueller: a clear structure helps Google see which page is relevant for a query. Internal links can signal the most important pages (e.g. a key product linked from the homepage). — [SEJ 2021](https://www.searchenginejournal.com/google-cautions-against-using-too-many-internal-links/412553/); [SEJ ranking-factor article](https://www.searchenginejournal.com/ranking-factors/internal-links-ranking-factor/)
- [PRIMARY-GOOGLE] Anchor quality: descriptive, concise, relevant to both pages, not keyword-stuffed, and making sense out of context. — [Google: Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [UX-RESEARCH] NN/g: "Good hyperlinks are salient, descriptive, and start with keywords." Avoid "click here" and "learn more" (NN/g has advised against "click here" since 1996). The link label is "the most important component of the information scent" and should be "a succinct yet accurate description" of the destination that is understandable without the surrounding text. — [NN/g, Related links (2014)](https://www.nngroup.com/articles/related-content-pageviews/); [NN/g, Writing links](https://www.nngroup.com/articles/writing-links/); [NN/g, Information scent](https://www.nngroup.com/articles/information-scent/); [NN/g, "Learn more" links](https://nngroup.com/articles/learn-more-links)

### Inferences

- Applied to this site: the hire pages are the "money" hubs for role intent, and they already link to ChefKart as evidence. Reciprocal links from /experience/chefkart back to the relevant hire pages complete the cluster loop. That fits both the hub-and-spoke model and Google's relevance test, because ChefKart work is literally the evidence on those pages.
- Anchor suggestions (descriptive, natural, varied, not stuffed). Customer-app passage: "React Native developer for hire" or "my React Native work", linking to /react-native-developer. Dashboard/web passage: "React developer for full-time roles and freelance projects", linking to /react-developer. Website passage: "frontend developer services", linking to /frontend-developer. Project links: "QuizWar, my independent React Native app" and "Mopedo React demo", linking to /projects/quizwar and /projects/mopedo. Avoid repeating "hire React Native developer India"-style exact-match strings, and avoid "click here", "learn more" and "view".
- Only link a hire page from a sentence where the ChefKart claim genuinely supports it. A paragraph listing all seven hire pages would break the "relevant to both pages" test and repeat the nav and footer. Shopify, WordPress, landing-page and Figma pages have no ChefKart evidence relationship (per CLAUDE.md, ChefKart is not part of their evidence) and should not be linked.
- /hire is a reasonable single "all options" link for a closing next-steps module but is less specific than the role pages.

### Gaps

- I found no evidence that linking from an evidence/case-study page to a commercial page carries any risk. Nor did I find Google guidance specifically endorsing "money page" funnelling; that framing is practitioner-only.
- I could not retrieve Kevin Indig's own internal-linking guide or his TIPR model; it is only referenced second-hand ([WordLift via search](https://wordlift.io/blog/en/wp-json/wp/v2/posts/25934)).

## 4. How many contextual links per page/section; risks of over-linking

### Takeaway

There is no authoritative number. Google says "no ideal number", Cutts said "reasonable number", and Mueller says a count is fine while structure stays legible. Practitioner heuristics: about 3–5 contextual links per article (Ahrefs) and about 5–7 links in a related-links module (NN/g). Over-linking risks diluting the importance signal, blurring the structure, tiring readers and chaining links that lose their context.

### Cited Findings

- [PRIMARY-GOOGLE] "There is no ideal number of links per page… if you think it's too much, then it probably is." Avoid chaining links side by side. — [Google: Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [GOOGLE-REPORTED] Mueller (2021): one internal link signals importance, but that signal weakens as more are added. With ~20 internal links on a page "they won't all be treated with the same importance". Too many links "dilute the value of your site structure". — [SEJ, 6 Jul 2021](https://www.searchenginejournal.com/google-cautions-against-using-too-many-internal-links/412553/)
- [GOOGLE-REPORTED] Cutts (2013): the 100-link guideline was removed and replaced by "keep it to a reasonable number"; heavy linking dilutes PageRank. — [Search Engine Land](https://searchengineland.com/googles-matt-cutts-we-dropped-the-100-links-per-page-guideline-but-we-may-take-action-if-it-is-too-spammy-178197)
- [VENDOR] Ahrefs: about 3–5 contextual links per typical article; "every link on a page dilutes the value passed through the others." — [Ahrefs](https://ahrefs.com/blog/internal-links-for-seo/)
- [VENDOR] Orbit Media: total links (including navigation) "should never be more than 75-100". — [Orbit Media](https://www.orbitmedia.com/blog/internal-linking/)
- [UX-RESEARCH] NN/g: "around 5–7 related links to avoid overwhelming users." — [NN/g, Related links (Hoa Loranger, 5 Oct 2014)](https://www.nngroup.com/articles/related-content-pageviews/)
- [STUDY-CORRELATIONAL] Zyppy: inbound internal links correlate positively with clicks up to ~45–50 per URL, then the relationship reverses (attributed mainly to sitewide nav links). — [Zyppy](https://zyppy.com/seo/internal-links-study/). This is about inbound links per target, not outbound links per page.

### Inferences

- The ChefKart page carries global nav (8 items plus dropdowns listing about 3 + 3 + 8 items) and a large footer, so it already has dozens of template links. Adding 4–6 well-chosen contextual body links plus a 3–5 item closing "next steps" module keeps the page well within any heuristic and keeps the structure clear.
- Practical distribution: at most one contextual link per related target in the body, placed in the section whose claim it supports (customer app → React Native page and QuizWar; dashboard/website → React/frontend pages and Mopedo). Then a closing module repeating the 3–5 most important next steps with descriptive labels. Repeating a target once in the body and once at the end is common; Google's guidance does not prohibit it, though which anchor Google counts when a page links twice to the same URL is not documented here.
- Don't place several hire links next to each other inside one sentence (Google's "chaining" warning). Separate them by section or give each its own explanatory clause.

### Gaps

- No source defines a per-section link limit. Google's handling of duplicate links to the same target ("first link priority") was not verified in this pass. Zyppy has a "Selective Link Priority" study ([Zyppy internal-links category](https://zyppy.com/category/internal-links/)) that the report writer could flag as unverified.

## 5. User-journey view: related content / next-steps modules at the end of case studies

### Takeaway

NN/g recommends always ending articles with related content and/or a strong call to action placed right after the content (not buried below social widgets or white space), limited to about 5–7 highly relevant items. Each item should carry a specific, keyword-first label, and the module heading should not be generic. NN/g's claims of engagement benefit are qualitative; no hard numbers were found.

### Cited Findings

- [UX-RESEARCH] "Always offer related content and or strong calls to action at the end of articles." Readers are more likely to notice suggestions placed immediately below the text. Avoid nonessential elements or excessive white space between the article and the links. — [NN/g, Related links (2014)](https://www.nngroup.com/articles/related-content-pageviews/)
- [UX-RESEARCH] Eye-tracking (from _How People Read on the Web_): on NYTimes.com readers fixated on the article but not on related links, and missed content links mixed in with ads. "The more the element looks like an ad, the more likely people will ignore it." — [NN/g](https://www.nngroup.com/articles/related-content-pageviews/)
- [UX-RESEARCH] Related content is "a narrow-casting mechanism" that must match the reader's current goal. Deeper pages should offer more focused suggestions than the homepage. Generic headings such as "From the Web" or "More from NBC News" give weak information scent. — [NN/g](https://www.nngroup.com/articles/related-content-pageviews/)
- [UX-RESEARCH] NN/g says related links reduce bounce and increase pageviews, but the article gives no measured figures. — [NN/g](https://www.nngroup.com/articles/related-content-pageviews/)
- [UX-RESEARCH] Link labels: vague "Learn more" is "the new Click here". Qualify it with the topic, and make the label understandable without its surrounding text (this also matters for screen-reader link lists). — [NN/g, Learn more links](https://nngroup.com/articles/learn-more-links); [NN/g, Writing links](https://www.nngroup.com/articles/writing-links/)
- [VENDOR] Orbit Media: avoid dead-end pages; every page should offer a next step or CTA. — [Orbit Media](https://www.orbitmedia.com/blog/internal-linking/)
- [VENDOR, low weight] Algolia claims recommendation-exposed shoppers converted 3.7× more often (e-commerce, unverified vendor stat). — [Algolia blog](https://www.algolia.com/blog/ux/how-related-content-recommendations-keep-users-engaged/)

### Inferences

- The ChefKart page currently ends its journey at Contact, the résumé and PPCROY. For recruiters, a role-specific next step ("See how I work as a React Native developer", "React developer for full-time roles") answers the question "is this person a fit for my role?" better than a generic contact CTA. For deeper evaluation, project case studies (QuizWar, Mopedo) show independent code that ChefKart's proprietary work cannot.
- Suggested closing module (3–5 items, focused because this is a deep page): /react-native-developer, /react-developer, /frontend-developer (or /hire as one "all options" link), /projects/quizwar and/or /projects/mopedo, plus the other experience pages (/experience/third-eye-lab, /experience overview). The heading should be specific (e.g. "Where to go next" or "Related work and roles", not "More"), and the module should sit directly after the final content section and before or alongside the existing closing CTA, with no large gap.
- The site already has a "Continue exploring" pattern (`MoreProjects`) on case studies. Reusing it would follow NN/g's placement advice and the site's own design consistency.
- Keep labels keyword-first and self-explanatory ("QuizWar React Native app case study" rather than "View project").

### Gaps

- I found no quantitative, independent study of click-through on end-of-case-study modules on portfolio sites. NN/g's 2014 guidance is qualitative and news-site oriented.
- No recruiter-behaviour research on portfolio navigation (e.g. how far recruiters scroll on case studies) was found in this pass.
