# What evaluators want to click or verify on a developer's work/case-study page

Scope: recruiters, engineering hiring managers and freelance clients reading a portfolio case study; which verification links and CTAs they want and where. Researched 3 December 2026. Labels: **[DATA]** = survey/study figure; **[OPINION]** = practitioner or vendor guidance. Many sources are design-portfolio focused (NN/g, UXfolio); the developer-specific evidence base is thinner and mostly opinion, noted where relevant.

## 1. What do hiring managers and recruiters look for and verify on case studies, and how quickly?

### Takeaway

First passes are short: recruiters scan résumés for about 7 seconds, and most portfolio reviewers spend under four minutes on a first visit, reading the project closest to the role. They want the person's own role stated early, the problem, decisions and impact, presented so it can be scanned. Working links matter: a broken or locked link often ends the review.

### Cited Findings

- [DATA] NN/g surveyed 204 UX professionals in charge of hiring. Its guidance: "Very rarely will hiring managers take the time to read your entire portfolio word for word"; reviewers include recruiters and non-specialists, so make it scannable. The recommended case-study elements are the problem, your role and how you collaborated, the process, how the solution addressed the problem, challenges and options not pursued, effects on users and the business, and what you learned; feature 3–5 projects. Published 4 Aug 2019 — [NN/g, "UX Design Portfolios"](https://www.nngroup.com/articles/ux-design-portfolios/)
- [DATA] UXfolio "State of UX Portfolios 2026" (100+ hiring decision-makers plus 8 interviews, published 27 Nov 2026): 65% spend under 4 minutes on a portfolio the first time they open it; 75% stop at a broken link; 61% stop at a password-protected portfolio with no password; 73% open the project closest to the role, about a third open the first listed; 71% say 3–4 case studies is right; 64% say clear explanations of decisions make a case study strong; 78% rely on portfolio/case studies more than CV or past employers; 5 of 8 interviewees review on phones; 35% stop at heavy animation or scroll effects. Quote: "If a password is required but not included, I do not follow up to ask for it; the candidate is immediately ruled out." Design hiring, not developer hiring — [UXfolio blog](https://blog.uxfol.io/?p=632413)
- [DATA, contested] TheLadders' eye-tracking study, 2018: recruiters' first résumé screen averages 7.4 s (6 s in 2012). About 80% of that time goes to name, current/previous title and company, dates and education, then keyword scanning. Critics note the sample size and method are not disclosed, and the company sells résumé services — [HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/); [Ladders PDF (BU mirror)](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf); critique: [ERE](https://www.ere.net/articles/is-the-6-second-resume-scan-a-myth)
- [DATA] HackerRank 2018 Developer Skills Report: 81% of hiring managers mainly rely on résumés at the first stage of evaluating developers. Later HackerRank research found 3 in 4 recruiters/hiring managers have hired someone who "didn't look good on paper" — [HackerRank press release (39,000 devs)](https://prnewswire.com/news-releases/hackerrank-survey-of-more-than-39000-developers-finds-technical-hiring-managers-struggle-to-assess-skill-300586382.html); [HackerRank recruiter/HM misalignment release](https://prnewswire.com/news-releases/new-hackerrank-research-uncovers-misalignment-between-technical-recruiters-and-hiring-managers-300652418.html)
- [DATA, weak] Profy.dev survey of 60+ React hiring managers/recruiters (Aug 2021): the "overwhelming majority" would look at a personal website if linked, but many said lacking one would not lower chances ("It depends"); GitHub projects were rated more useful than a website. Percentages were reported as images only. A search-result summary cites "93% would look / 51% chances not lower", which I could not confirm in the page text — [DEV / Profy.dev](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- [DATA, developer self-report] A 2025 daily.dev survey of 4,040 developers found 37% think GitHub best shows real skill, against 17% for personal portfolios and 14% for LinkedIn. I saw this in a search summary, not the original — [daily.dev](https://daily.dev/blog/resumes-backward-looking-use-instead/)
- [OPINION] Software engineering hiring manager Alishah Novin (HackerNoon, 2 Aug 2022): reviewers "likely won't go into super detail"; "List it all so I can see it, consume it, and move on"; include the tech stack, links and what you built, what challenged you and what you'd do differently. Code is checked loosely to "get a sense of what you know/don't know" — [HackerNoon](https://hackernoon.com/faqs-for-a-software-engineering-hiring-manager-part-3-of-5-portfolios-and-githubs)
- [OPINION] Underdog.io (2 Nov 2026): "A reviewer decides in seconds whether to keep reading"; "Name your role in one or two sentences"; give each featured project a public URL; for confidential employer work, use a sanitized evidence page with no customer records, proprietary code or unpermitted internal metrics. It also notes that employment history is hard to verify — [Underdog.io](https://underdog.io/blog/software-engineer-portfolio)
- [OPINION] Toptal (UX recruiter Ignasi Boza, updated 3 Aug 2026): "Include a clearly stated role at the beginning of a case study"; reviewers "should be able to determine if you're a strong candidate by scanning"; "prominent contact information"; hiring managers want "concrete metrics and demonstrated results"; about 80% of portfolios he reviewed were incomplete — [Toptal](https://www.toptal.com/designers/ux/ux-portfolio-tips-recruiter)
- [OPINION] Recruiters vet LinkedIn recommendations by checking when each was written, whether it fits the role, and whether it comes from a former manager or colleague; they may contact the recommender as an informal reference — [EHL Insights](https://hospitalityinsights.ehl.edu/what-should-recruiters-check-linkedin) (summarised from search results, not fetched in full)
- [DATA/news] LinkedIn added checks for fake profiles and work histories, including testing workplace verification (for example by work email) before someone can link to a company Page — [Malwarebytes, Sep 2026](https://www.malwarebytes.com/blog/news/2026/09/linkedin-adds-new-checks-for-fake-profiles-and-work-histories)

### Inferences

- The ChefKart page gets a short skim first. Role, employer, dates and a headline contribution should be visible without scrolling, and evidence links should be one click away, not buried at the end.
- Because evaluators open the "project closest to the role" (UXfolio), the 6 case studies need labels or an index that lets a React vs React Native evaluator go straight to the relevant one.
- Third-party verifiable signals (LinkedIn recognition post, CTO recommendation from a named manager-level person, the employer's public product) carry weight because employment history is hard to verify (Underdog) and recruiters weigh manager recommendations (EHL). The CTO recommendation is the strongest "reference-like" link and fits the "former boss" pattern recruiters look for.
- Every link must work and stay working (75% stop at a broken link). This argues for linking stable URLs (app store listing, company homepage) rather than deep pages that may change.

### Gaps

- No rigorous, recent survey specific to engineering (not design) hiring managers on case-study pages. Most data is design-portfolio or résumé research.
- No data found on how often recruiters actually click LinkedIn or résumé links from a portfolio page.
- No India-specific recruiter time-on-portfolio data found.

## 2. Should a case study link to the live employer product (website/app store) for work under NDA? How to present proprietary work and verification

### Takeaway

Guidance agrees that you can describe your role, architecture, trade-offs and qualitative outcomes without code or internal assets, and should label NDA work clearly. Linking a publicly available product is generally treated as acceptable and useful proof that the work "runs", as long as it is framed as the employer's product you contributed to. No source forbids it, but I found no source that explicitly endorses app-store links for employee work.

### Cited Findings

- [OPINION] van Schneider (11 Jun 2018): under an NDA, treat the portfolio "like a CV" by naming the client or brand and your responsibilities and department, with a note about confidentiality (for example, a logo linked to a note). A client's name or logo in a "Select Clients" list is the simplest option. Ask permission and read the NDA; a password-protected fuller case study is possible with approval — [vanschneider.com](https://vanschneider.com/blog/portfolio-tips/make-portfolio-work-cant-shared/)
- [OPINION] SlateGit (16 Jul 2026): NDAs protect proprietary source code, business intelligence and security infrastructure, not discussion of architecture, trade-offs and standard patterns. Use vendor-neutral diagrams rather than UI screenshots, and quantify impact with percentages rather than sensitive figures. "Password protection does not bypass your legal NDA obligations." Its FAQ suggests describing the company by scale and sector rather than by name; that is stricter than van Schneider, who allows naming the client — [SlateGit](https://slategit.com/blog/developer-portfolio-confidential-work-nda)
- [OPINION] Label entries such as "Client Engagement (NDA)" so readers understand why there is no public code link; disclose up front that details are limited by NDA; describe outcomes qualitatively when figures are confidential — [Fueler](https://www.fueler.io/blog/how-to-write-case-study-client-work-under-nda); [SlateGit freelance](https://slategit.com/blog/freelance-contractor-portfolio-client-work-showcase) (from search summaries)
- [OPINION] Underdog.io (Nov 2026): reviewers want proof that work runs ("Public URL or one scripted launch path"); for confidential work, publish a sanitized evidence page — [Underdog.io](https://underdog.io/blog/software-engineer-portfolio)
- [OPINION] Randstad: read the NDA first; it usually restricts less than people think, and your own contribution can be the centre of the case study — [Randstad AU](https://www.randstad.com.au/career-advice/career-tips/how-to-showcase-engineering-project-works-under-nda/) (from search summary)
- [OPINION] Several advice articles say live production links let a hiring manager "interact with your product choices directly" and that a live link beats screenshots — [Peerlist/Kislay](https://peerlist.io/whykislay/articles/how-developers-can-show-realwork); [Scrimba](https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired) (from search summaries; opinion)
- [DATA] Honesty about individual vs team contribution: summaries of NN/g research say hiring managers prefer candidates who are truthful about their own contribution and the team parts — [Lyssna summary](https://www.lyssna.com/blog/ux-designer-portfolio/) (secondary)
- [DATA] 61% of portfolio reviewers stop at a password-protected portfolio without a password, so gating NDA work behind passwords has a measurable cost — [UXfolio](https://blog.uxfol.io/?p=632413)

### Inferences

- Linking ChefKart's public website and its app-store listings is consistent with the guidance. It is public, needs no permission to point at, and lets evaluators see that the product exists and is live. Frame it as the employer's product (for example "ChefKart's public app (employer product; I contributed as an employee)") so it is not read as implying ownership or that every screen is his work. One link group (website plus Play Store/App Store), placed in the hero or overview area near the role statement, matches the "is this real?" check reviewers make first.
- Do not gate any part of the case study behind a password (61% drop-off), and keep the existing approach: written evidence, illustrations and owner-confirmed contribution figures rather than screenshots or code.
- An explicit one-line NDA/proprietary note near the evidence (already present on the page) explains why GitHub/source links are absent; the guidance supports this labelling.
- Risk to note: the live product changes after he left, so a link can show features or designs he did not build. A short caveat ("the live product continues to evolve") handles this.

### Gaps

- No authoritative (legal or HR) source on whether ex-employees should link to an employer's app-store listing; this is a common practice in the advice, not a researched one.
- No data on whether evaluators actually open such links.

## 3. Which CTAs matter most to recruiters vs freelance clients, and where should they appear?

### Takeaway

Recruiters' workflow centres on the résumé and LinkedIn, followed by contact. Freelance/small-business clients rely on portfolio plus reviews/recommendations and prefer personal or referred contacts; in India, messaging (WhatsApp) is the preferred way to reach businesses. Evidence on exact placement is thin. Guidance favours prominent contact info, a role/proof summary at the top, and a strong CTA or related content at the end.

### Cited Findings

- [DATA] 81% of hiring managers rely primarily on résumés at the first stage of developer evaluation (HackerRank 2018), so a one-click résumé link serves recruiters — [HackerRank release](https://prnewswire.com/news-releases/hackerrank-survey-of-more-than-39000-developers-finds-technical-hiring-managers-struggle-to-assess-skill-300586382.html)
- [OPINION] Recruiter-reported ranking (comment by consultant Ryan Latta in the Profy.dev thread): résumé first, cover letter second, LinkedIn/portfolio/GitHub third — [DEV / Profy.dev](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- [OPINION] Toptal recruiter: "prominent contact information" — [Toptal](https://www.toptal.com/designers/ux/ux-portfolio-tips-recruiter)
- [DATA] GoDaddy survey of small-business owners who hired a web pro (18 interviews plus 204 surveyed, Apr 2022, US): 71% of interviewed clients called reviews and a portfolio top priorities; 64% would be suspicious of a web pro with no reviews; 59% would choose a personal acquaintance; 0% would choose someone with neither recommendations nor a portfolio; 73% find providers through recommendations; personal relationships made a hire 2.5× more likely than platform recommendations — [GoDaddy](https://www.godaddy.com/resources/news/what-clients-want)
- [OPINION/vendor] Upwork: clients compare profile and portfolio "before deciding whom to interview"; clients "may choose to send job invites to and arrange interviews with other talent with portfolios first" — [Upwork portfolio guide](https://www.upwork.com/resources/portfolio-guide) (403 when fetched; quoted from search summary); [Upwork screening](https://www.upwork.com/resources/how-upwork-screens-talent)
- [OPINION/vendor] Clutch: buyers should ask about recent work in their industry, and "the best way to see the quality and commitment of a developer is through their client review" — [Clutch](https://clutch.co/resources/how-to-choose-a-web-developer) (from search summary)
- [DATA, India, Meta-commissioned] Kantar for Meta (Oct 2022): more than 70% of Indians prefer messaging a business to email, calls or visiting its website; 86% of Indian online adults message a business at least weekly, against a global average of 66% — [Business Standard](https://business-standard.com/article/technology/over-7-in-10-indians-now-prefer-to-chat-with-businesses-meta-report-122100700432_1.html); [Deccan Herald](https://deccanherald.com/business/technology/portion-of-online-adults-in-india-messaging-a-biz-at-least-once-a-week-highest-globally-metas-survey-1151531.html)
- [DATA, India, weaker provenance] Mobile Ecosystem Forum: in India, WhatsApp is the preferred channel to hear from businesses (45%), ahead of email (41%), SMS (35%) and voice calls (33%) — [MEF](https://mobileecosystemforum.com/mef_data_post/whatsapp-in-india)
- [DATA] Many reviewers read on phones (5 of 8 UXfolio interviewees), which makes tap-to-call/WhatsApp and a reachable résumé link relevant on mobile — [UXfolio](https://blog.uxfol.io/?p=632413)
- [OPINION] NN/g: "Always offer related content and or strong calls to action at the end of articles" — [NN/g, Loranger, 5 Oct 2014](https://www.nngroup.com/articles/related-content-pageviews/)

### Inferences

- Recruiter path: résumé and LinkedIn profile should be reachable without scrolling to the end. A recruiter who has skimmed the hero may want the résumé immediately. The current page links résumé only in the closing section and links LinkedIn only for the recognition/recommendation posts, not his profile. Adding a résumé link (and possibly the LinkedIn profile) near the top or in a compact evidence/verification block is supported by the résumé-first findings.
- Freelance path: what persuades clients is reviews and recommendations, which here means the CTO recommendation link, plus a low-friction contact. For Indian clients, WhatsApp is the most familiar channel (Kantar). The site's global mobile bar and contact card already offer it, so the case study's closing CTA could reuse the existing contact plus WhatsApp patterns rather than add a new widget.
- Placement pattern supported by the sources: (a) top: role, proof summary, primary contact plus résumé; (b) mid-page: evidence or verification links (recommendation, recognition, live product) beside the claims they support; (c) end: strong CTA plus related work (NN/g). Repeating a CTA after every one of 6 case studies has no direct evidence and risks clutter. A single mid-page CTA after the evidence section is a reasonable compromise, but it is an inference.
- Calendar booking: I found no evidence that recruiters or Indian freelance clients expect a booking link on a developer case study. Treat it as optional.

### Gaps

- No survey isolates which CTA (contact form, résumé, LinkedIn, booking, WhatsApp) recruiters vs clients actually click on portfolio pages.
- No data on CTA repetition within long case studies.
- India-specific recruiter channel preferences (for example Naukri, LinkedIn InMail, WhatsApp from recruiters) were not found in credible sources in this pass.

## 4. Evidence on "related work / next case study" links keeping evaluators engaged

### Takeaway

NN/g recommends placing related content or a strong CTA immediately after the content, with about 5–7 relevant links, no clutter in between, and nothing that looks like an ad. Portfolio-specific evidence shows evaluators look at only 3–4 case studies and pick the one closest to the role, so "next" links should be few and role-relevant.

### Cited Findings

- [OPINION based on eyetracking] NN/g (Hoa Loranger, 5 Oct 2014): offer related content and/or strong CTAs at the end of every article; put them immediately below the content with no ads, author boxes, social widgets or excess white space in between; show about 5–7 related links; keep them relevant, since indiscriminate suggestions make users feel unheard; avoid promotional styling because eyetracking showed users miss links among ad-like content. No quantitative uplift reported — [NN/g](https://www.nngroup.com/articles/related-content-pageviews/)
- [DATA, secondary] Links at the end of a page reportedly get 55% more clicks than mid-page links. This is a secondary summary, not verified against the original — [Digital Content Next](https://digitalcontentnext.org/blog/2018/10/10/strategies-to-drive-audience-recirculation-on-your-news-site/)
- [DATA] 71% of portfolio reviewers say 3–4 case studies is the right number, and 73% open the project closest to the role — [UXfolio](https://blog.uxfol.io/?p=632413)
- [DATA] NN/g recommends showing 3–5 projects — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)

### Inferences

- The closing link to the PPCROY experience page is a valid "next" link. A small, role-matched set of 2–4 links (PPCROY and 3rd Eye Lab experience pages, plus the most relevant project case study or hire page, for example React Native for the customer-app story) placed directly after the closing CTA follows the NN/g pattern better than a single link or a long list.
- The site's existing "Continue exploring" component (used on project case studies) would be the consistent way to do this.

### Gaps

- No controlled data on next-case-study links increasing portfolio engagement or interview rates. Recommendations are extrapolated from content-site UX research.
