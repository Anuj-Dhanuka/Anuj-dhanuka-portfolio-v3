# Link and button presentation on content-heavy pages: usability and accessibility evidence

Scope: evidence for choosing the FORM of links added to a long-form developer case-study page (inline text link, standalone "line" link, secondary button, card), how many per section, and how to label and treat external links. Evidence types are marked as [Empirical study], [Standard/normative], [Advisory technique], [Practitioner guidance/design system], [Expert opinion], [Secondary/press].

Researched 3 December 2026. Fetched sources were read directly unless marked "(search summary only)".

## 1. Inline links vs separate link lists: effect of in-text links on reading, comprehension and scanning

### Takeaway

Blue/underlined link styling alone does not measurably hurt early reading, but linking hard, low-frequency words causes extra rereading, and hypertext decision-making adds cognitive load; the evidence supports a small number of deliberate, well-chosen inline links rather than dense linking or no links at all.

### Cited Findings

- [Empirical study] Fitzsimmons, Weal & Drieghe (2019), PLOS ONE 14(2) e0210900, three eye-tracking experiments (N = 30, 36, 32; Exp. 3 used edited Wikipedia passages). Coloured (blue) words were not skipped more than black words when they were hyperlinks: "the fact that the coloured words are hyperlinks does not influence skipping rates"; "coloured text in itself does not hinder reading" (except low-contrast grey/green). — [Fitzsimmons et al. 2019, PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210900)
- [Empirical study] Same study: low-frequency (unfamiliar) hyperlinked words increased go-past and total reading time, i.e. readers regressed to reread earlier text; high-frequency linked words did not show this. Authors recommend "carefully considering which words are hyperlinked", avoiding excessive linking where links are not crucial, and keeping conventional blue because readers expect it. Comprehension was not the measured outcome (accuracy ~95–97.5% was used as a reading check only). — [Fitzsimmons et al. 2019](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210900)
- [Empirical study] A single coloured word in a sentence was less likely to be skipped (it attracts a fixation), but this effect disappeared when three words were coloured (Exp. 2) — salience is diluted as link count rises. — [Fitzsimmons et al. 2019](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210900)
- [Literature review] DeStefano & LeFevre (2007), "Cognitive load in hypertext reading: A review", Computers in Human Behavior 23(3):1616–1641. Concludes that the added decision-making (whether to follow a link) and visual-processing demands of hypertext can impair reading performance; reviewed load-reducing features include graphical overviews, restricted link access and visible link typing; later work cites it for better performance when fewer link options are presented. (Abstract and citing papers only; full text not read.) — [dblp record](https://dblp.org/rec/html/journals/chb/DeStefanoL07); [abstract](https://data.zhenzhi.com/details/1/893069980); [citing study, Madrid et al.](https://riuma.uma.es/bitstreams/bc680a4a-8ccc-4941-8b82-a83b5cbe72c5/download)
- [Secondary/press] Quartz (2017) argued that link-heavy journalism is harder to read, citing a 2005 study on "increased demands of decision-making and visual processing" reducing comprehension, and reported that top NYT and WSJ articles averaged a link every 197 words. (Search summary only; figure not verified against the original.) — [Quartz](https://qz.com/1094902/our-addiction-to-links-is-making-good-journalism-harder-to-read)
- [Practitioner guidance] Web Style Guide suggests keeping only the most important links inline in running text and moving minor/supplementary links to the end of the page or section. (Search summary only.) — [Web Style Guide 3rd ed., Web links](https://webstyleguide.com/wsg3/9-editorial-style/6-web-links.html)
- [Expert opinion] NN/g: vague inline anchors (e.g. "profit", "here") force readers to read surrounding sentences to learn the destination, adding effort for sighted users and more for screen-reader users who navigate by link lists. — [NN/g, McCloskey, "Writing Hyperlinks", 9 Mar 2014](https://www.nngroup.com/articles/writing-links/)
- [Empirical, large-scale log data] Wikipedia desktop clickstream (2015): wikilink click rate decreases from top to bottom of the page (less steeply than expected), and links on the left are more likely to be clicked. — [Wikimedia Research: Which parts of an article do readers read](https://meta.wikimedia.org/wiki/Research:Which_parts_of_an_article_do_readers_read)
- [Empirical study] Dimitrov, Singer, Lemmerich & Strohmaier, "What Makes a Link Successful on Wikipedia?" (WWW 2017) and "Visual Positions of Links and Clicks on Wikipedia" (WWW 2016 companion) report positional click bias (visual position predicts link popularity). Exact effect sizes not verified here; a third-party summary claims top-left links perform best (unverified). — [arXiv 1611.02508](https://arxiv.org/abs/1611.02508); [WWW 2016 companion PDF](https://archives.iw3c2.org/www2016/WWW2016-Proceedings/companion/p27.pdf)
- [Empirical, log data] Wikipedia external click-through rates (2019): infobox links 0.9%, article-body links 0.14%, reference links 0.03%; 93% of citation links were never clicked in a month and only 0.29% of page views involved a citation click (Piccardi, Redi, Colavizza & West, WWW 2020). — [Piccardi et al., arXiv 2001.08614](https://arxiv.org/pdf/2001.08614); [Wikimedia Research pages](https://meta.wikimedia.org/wiki/Research:Which_parts_of_an_article_do_readers_read)

### Inferences

- For a case study, a few inline links on recognisable terms (project names, company, technology names a recruiter knows) are low-cost to reading; linking jargon or many words per paragraph is where rereading/load costs appear.
- Most readers will not click most body links (Wikipedia body CTR ~0.14%), so inline links should be supporting evidence, not the primary way to move readers to the next action; the next action belongs in a distinct, visible element placed where it is reached.
- Links placed high in the content and in prominent summary-like positions (infobox analogue: a hero facts row or "at a glance" block) get disproportionately more clicks than links buried in body text or footnotes.

### Gaps

- No direct NN/g study found that quantifies comprehension loss from inline links on modern pages; the NN/g "links in body text" evidence is guidance, not a controlled study.
- No Gwern essay with original link-density data was found; the commonly cited "hyperlinks reduce comprehension" claims trace to older (1990s–2005) hypertext studies whose full texts were not read here.
- The "link every 197 words" figure is a press statistic, not a usability threshold.

## 2. Button vs link semantics, visual hierarchy, and how many primary buttons per view

### Takeaway

Links navigate, buttons perform actions; navigation that is visually styled as a button must still be an `<a>`. Design systems converge on one primary call to action per page/view, with secondary styles for supporting actions and plain underlined links for in-content navigation.

### Cited Findings

- [Design system] GitHub Primer: links "navigate to a destination" and must use `<a>` (which preserves open-in-new-tab, copy URL); buttons trigger actions (save, delete, submit, open dialog) and should use `<button>`. A link styled as a button ("call-to-action link") must still be an anchor; visuals should match semantics: "underlines for links, background and padding for buttons". Avoid `role="link"`, `href="#"` or `location.href` imitations. — [Primer: Links and buttons](https://primer.style/accessibility/design-guidance/links-and-buttons)
- [Design system] Primer: "Prefer underlining links"; links without underlines need another visual cue meeting contrast. Accessible names should be unique, concise and descriptive; "verb noun" for buttons; never "Click here". Links should never be disabled. — [Primer](https://primer.style/accessibility/design-guidance/links-and-buttons)
- [Design system] GOV.UK: "Use a default button for the main call to action on a page." "Avoid using multiple default buttons on a single page." Reason: "Having more than one main call to action reduces their impact, and makes it harder for users to know what to do next." Secondary buttons for secondary calls to action; default and secondary can be grouped. Start buttons are links (`<a>`), because they navigate rather than submit. — [GOV.UK Design System: Button](https://design-system.service.gov.uk/components/button/)
- [Expert opinion] NN/g video "Buttons vs. Links: What's the Difference and Why Does it Matter?": buttons trigger actions, links navigate; correct use matters for clarity and accessibility. (Search summary only.) — [NN/g video](https://www.nngroup.com/videos/buttons-vs-links/)
- [Design system] Wikimedia Codex has a dedicated "Using links and buttons" style guide distinguishing navigation (links) from actions (buttons). (Search result only, not fetched.) — [Wikimedia Codex](https://doc.wikimedia.org/codex/latest/style-guide/using-links-and-buttons.html)
- [Empirical/expert] NN/g banner blindness research (Pernice, 22 Apr 2018): "Users have learned to ignore content that resembles ads"; small boxed promotions within text, coloured backgrounds, fancy formatting and animation are ignored; a blue promotional rectangle in the middle of text was ignored; the right rail got ~0.8% of fixations despite ~25% of content area; on mobile, large standout visuals were mistaken for ads and scrolled past. Recommendation: "Do not make content look like ads." — [NN/g, Banner Blindness Revisited](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/)

### Inferences

- On a case-study page, links to other site pages or external evidence are navigation and should be `<a>` elements; the form (inline text, line link, outline button) is a visual hierarchy choice, not a semantic one.
- Keep at most one primary (gradient) CTA in view; mid-content links should be inline text or the underlined "line" style, with outline/secondary buttons reserved for section-ending next steps. Multiple button-styled links stacked inside content sections dilute the closing CTA (GOV.UK rationale).
- Boxed, coloured "related links" or promo cards dropped into the middle of prose risk banner blindness; links phrased within the narrative, or a plainly styled list in the content column, are less likely to be ignored.

### Gaps

- No quantitative study found on the optimal number of secondary buttons per section; guidance is design-system consensus.
- Heydon Pickering / Adam Silver material on buttons vs links was not fetched in this pass.

## 3. Link label best practice and accessibility criteria (WCAG 2.4.4, 2.4.9, 2.5.8, focus, colour)

### Takeaway

Labels should describe the destination, front-load keywords, be unique per destination and avoid "click here/read more"; WCAG 2.4.4 (AA) allows the surrounding sentence/list item to supply context, 2.4.9 (AAA) wants the link text alone to suffice. Inline links are exempt from 24px target size, but standalone links/buttons are not; body links need an underline (or 3:1 lightness difference) and visible, unobscured focus.

### Cited Findings

- [Expert opinion] NN/g: links should be descriptive and unique and start with the most important keywords, because users mostly look at the first two words of a link; state where the link leads; note file types (PDF). Avoid "Click here", "Read more" (advice dating to 1996, still valid); "there are no clicks on touch-screen devices". Same link text twice implies the same destination. "Underlined blue text is still the most obvious visual indicator of a link." Anchor text is also a search-ranking cue. — [NN/g, Writing Hyperlinks, 9 Mar 2014](https://www.nngroup.com/articles/writing-links/)
- [Practitioner guidance] WebAIM: avoid "click here", "here", "more", "read more", "info"; "Links are more useful when they make sense out of context"; "the phrase 'click here' is unnecessary, even if it precedes a more meaningful phrase"; prefer human-readable text over URLs; links "as concise as possible without sacrificing meaning"; whole-sentence links frustrate screen-reader users because "blind users cannot visually skim through lengthy links"; very short links are hard for users with limited motor control. — [WebAIM: Link Text and Appearance](https://webaim.org/techniques/hypertext/link_text)
- [Standard/normative] WCAG 2.2 SC 2.4.4 Link Purpose (In Context), Level A: intent is "to help users understand the purpose of each link so they can decide whether they want to follow the link". Programmatically determined context includes text in the same sentence, paragraph, list item or table cell (and table headers). Context "will be most usable if it precedes the link." Failure F63: context provided only in content not related to the link. Sufficient techniques include G91/H30 descriptive link text and supplementing with visually hidden text or aria-label. G201 (new-window warning) is listed as advisory. — [W3C Understanding 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)
- [Standard/normative] SC 2.4.9 Link Purpose (Link Only) is Level AAA: purpose identifiable from link text alone. (Inference from the SC title and 2.4.4 cross-reference; the 2.4.9 page itself was not fetched.) — [W3C Understanding 2.4.4 (cross-ref)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)
- [Standard/normative] SC 2.5.8 Target Size (Minimum), AA: pointer targets at least 24×24 CSS px, or spaced so a 24px circle around each doesn't intersect another. Inline exception: does not apply to targets in a sentence or whose size is limited by surrounding line-height; "It is more important to set the line height to a value that improves readability." 2.5.5 (AAA) uses 44px. — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [Standard/failure technique] F73 (SC 1.4.1 Use of Color): links in body text distinguished only by colour fail; "Link underlines or some other non-color visual distinction are required"; a cue shown only on hover/focus "would still fail"; passes without underline only if link/text lightness contrast is 3:1 or greater. — [W3C F73](https://www.w3.org/WAI/WCAG22/Techniques/failures/F73)
- [Standard/normative] SC 2.4.11 Focus Not Obscured (Minimum), AA: a focused component must not be "entirely hidden due to author-created content"; sticky footers/headers are named culprits; fix with scroll padding. A fully obscured indicator would likely also fail 2.4.7 Focus Visible. — [W3C Understanding 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- [Design system] GOV.UK: links blue and underlined by default; keep the full stop out of the link text; remove underline only "if the context tells the user that the text is a link, even without the underline"; inverse links on dark backgrounds must meet 4.5:1. — [GOV.UK Design System: Links](https://design-system.service.gov.uk/styles/links/)

### Inferences

- Inline anchors in case-study paragraphs should be the noun phrase naming the destination ("QuizWar case study", "ChefKart's customer app on Google Play") rather than verbs or "see more"; standalone line links should also make sense alone (2.4.9-friendly) because they are often read out of context by screen-reader link lists and skimmers.
- The existing underlined inline style satisfies F73; any card-style or line-style link without underline needs another non-colour cue.
- Standalone line links and buttons need >= 24px targets (site already uses 44px buttons); inline links are exempt but should not be crammed adjacent to each other.
- The site's sticky mobile CTA bar is exactly the 2.4.11 risk case; existing scroll padding should cover any new focusable links near the bottom of the viewport.

### Gaps

- 2.4.13 Focus Appearance (AAA) details not fetched.
- No empirical data found on whether front-loaded link labels change click-through on portfolio/case-study pages specifically.

## 4. Opening external links in new tabs and signalling external links

### Takeaway

Default to same-tab; new tabs are justified when users need to keep the original page as a reference or launch point. If a link opens a new tab, warn in advance both visually and to assistive tech (WCAG G201, advisory). GOV.UK signals "external" through link wording and explicitly rejects an external-link icon.

### Cited Findings

- [Expert opinion, based on observational research] NN/g (Nielsen & Kaley, 27 Sep 2020): mostly "always open links in the same browser tab or window"; new tabs/windows fit when users refer to one piece of content while working in another, compare content, combine information, keep track of items, or use the original tab as a launch point (users then close the tab rather than press Back). Avoid for quick checks, multistep flows and users with many tabs open. On mobile keep PDFs in the same tab. Where new windows are used, give "contextual messaging and perhaps even an icon" so users know beforehand. "Don't go overboard with opening links in new browser tabs." — [NN/g, Opening Links in New Browser Windows and Tabs](https://www.nngroup.com/articles/open-new-windows-for-pdfs/)
- [Expert opinion] NN/g page parking: users deliberately open links in new tabs to review later (e.g. comparing products); designers should allow it via standard browser controls (i.e. use real links). (Search summary only.) — [NN/g, Multi-tab page parking](https://www.nngroup.com/articles/multi-tab-page-parking/)
- [Advisory technique] W3C G201: "provide advanced warning for links and buttons that open a new window or tab when activated by the user"; examples: text in the label ("All about Knitting (opens in new window)") or an icon tied to equivalent text via `aria-describedby`; tests require BOTH an assistive-technology announcement and a visual indication. Explicitly advisory: "it is not necessary to meet the requirements of any particular success criterion." Relates to 2.4.4, 2.4.6, 2.4.9, 3.2.5. — [W3C G201](https://www.w3.org/WAI/WCAG22/Techniques/general/G201)
- [Design system] GOV.UK: "Avoid opening links in a new tab or window" (can disorient and cause accessibility problems); if needed, include "opens in new tab" in link text (e.g. to avoid losing form data); add `rel="noreferrer noopener"`; for many such links, use an introductory line or visually hidden "(opens in new tab)" on each. External links: "make that clear in the link text"; "Do not use an external link icon." — [GOV.UK Design System: Links](https://design-system.service.gov.uk/styles/links/)
- [Design system] Primer: auto-opening new tabs discouraged; if essential, warn inside link text, e.g. "(opens in a new tab)". — [Primer](https://primer.style/accessibility/design-guidance/links-and-buttons)
- [Practitioner guidance] WebAIM: some users get confused by new windows/tabs; screen readers may announce a new window only after activation; suggests warning in link text, e.g. "Biographical sketch (opens new window)". (Search summary of WebAIM pages.) — [WebAIM: Hypertext links](https://webaim.org/techniques/hypertext/hypertext_links)
- [Expert opinion] Adrian Roselli discusses link targets and SC 3.2.5 Change on Request (AAA), the criterion under which unannounced new windows are a concern. (Search result only, not fetched.) — [Roselli, Link Targets and 3.2.5, Feb 2020](https://adrianroselli.com/2020/02/link-targets-and-3-2-5.html)

### Inferences

- The site's existing pattern (new tab + "(opens in a new tab)" screen-reader text) satisfies the AT half of G201 but G201's test also wants a visual indication; adding visible text or an icon with equivalent text would close that gap. GOV.UK's counterpoint (no icon) applies to "external" signalling, not "new tab" signalling.
- For a case study, live-project links and GitHub repos are arguably "launch point"/reference uses where a recruiter returns to the case study, which is NN/g's justified case; internal site links (other case studies, hire pages, contact) should stay same-tab.
- Signal externality in the label itself ("QuizWar source on GitHub", "Phoria Jewellery store") rather than relying solely on an icon.

### Gaps

- No quantitative study found on how often users notice or value "(opens in new tab)" text versus icons.

## 5. Link density: how many links per paragraph/section, banner blindness for link lists, "related links" sections

### Takeaway

No authoritative numeric threshold exists; the evidence converges on few, purposeful links per paragraph, salience diluting as link count grows, lower click-through for links deep in content, and "related" boxes styled like promotions being ignored.

### Cited Findings

- [Empirical study] One coloured word in a sentence attracted fixation; with three coloured words that effect vanished — more links per sentence reduce each link's salience. — [Fitzsimmons et al. 2019](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210900)
- [Literature review] Fewer link options reduce hypertext decision load; restricted link access was among the load-reducing features reviewed. — [DeStefano & LeFevre 2007 (abstract/citing work)](https://riuma.uma.es/bitstreams/bc680a4a-8ccc-4941-8b82-a83b5cbe72c5/download)
- [Empirical, log data] Click rate falls from top to bottom of Wikipedia articles; body links click-through 0.14% vs infobox 0.9%. — [Wikimedia Research](https://meta.wikimedia.org/wiki/Research:Which_parts_of_an_article_do_readers_read); [Piccardi et al. 2020](https://arxiv.org/pdf/2001.08614)
- [Empirical/expert] Right-rail and boxed promotional areas largely ignored (right rail ~0.8% of fixations); NN/g notes the right rail moved from ads to related links yet users still ignore it; content near ads is treated as an ad. — [NN/g Banner Blindness Revisited, 2018](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/)
- [Practitioner guidance] Keep only important links inline; put minor ones at the end. (Search summary.) — [Web Style Guide](https://webstyleguide.com/wsg3/9-editorial-style/6-web-links.html)
- [Expert opinion] NN/g suggests making section headings clickable can remove the need for separate links beneath each section (relevant to listing pages, not prose). — [NN/g Writing Hyperlinks](https://www.nngroup.com/articles/writing-links/)
- [Design system] GOV.UK: when many links share behaviour (e.g. new tab), use an introductory sentence instead of repeating cues — a pattern for grouped link lists. — [GOV.UK Links](https://design-system.service.gov.uk/styles/links/)

### Inferences

- Practical heuristic (inference, not a sourced threshold): at most one or two inline links per paragraph, each on a recognisable term; at most one standalone line link or secondary button per section, placed at the end of the section where the reader has finished the argument.
- A "Related"/"Continue exploring" block at the end of the page (where the site already has one) is more consistent with the evidence than repeated mid-page link boxes; it should look like content (plain cards/list in the content column), not like a promo.
- Do not link the same destination repeatedly across sections; first meaningful mention (or the most relevant mention) is enough, which also avoids duplicate-label confusion (NN/g).

### Gaps

- No credible study gives a numeric link-per-paragraph or link-per-section limit; any number in the report should be presented as a heuristic.
- Gwern/Wikipedia "link density" research specifically about reading comprehension was not found.
