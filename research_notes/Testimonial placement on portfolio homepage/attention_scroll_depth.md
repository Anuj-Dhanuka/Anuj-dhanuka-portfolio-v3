# Attention and scroll-depth distribution on long web pages (for placing one testimonial on a ~16-section homepage)

Evidence-type key: [OBS] = observational field/log data; [LAB-OBS] = lab eye-tracking, observational (no manipulation of placement); [EXP] = controlled/A-B experiment; [OPINION] = expert guidance or vendor assertion without data shown.

## 1. Share of viewing time above vs below the fold; how attention decays; is there a bottom bump?

### Takeaway

Attention falls off steeply after the first screenful and keeps thinning: in NN/g's 2018 eye-tracking, 57% of viewing time went to screen 1, 74% to screens 1–2 and 81% to screens 1–3, with no attention bump at the bottom. Chartbeat's field data on article pages differs, putting about two-thirds of _engaged time_ below the fold. The two sources measure different things, explained below. Either way, content at 55–60% of a ~16-section page (roughly screen 6–10 on desktop, more on phones) gets a small share of total attention, mostly from the subset of visitors who chose to keep scrolling.

### Cited Findings

- **NN/g 2010 (Nielsen), [LAB-OBS]:** 57,453 fixations, 21 users, 541 pages, 1024×768 monitor. 80.3% of viewing time was above the fold and 19.7% below. About 5% of viewing time fell past 2,000px, spread thinly over pages that were often 4,000px or longer. The article notes that newer data exists. — [NN/g, "Scrolling and Attention" original research, 21 Mar 2010](https://www.nngroup.com/articles/scrolling-and-attention-original-research/)
- **Small "bump" in 2010:** the 701–800px stripe drew more attention than 601–700px. Nielsen attributes this mainly to the monitor's bottom edge, i.e. partly a measurement artifact, not a true end-of-page bump. He separately notes that the last item in a list often gets more views than the one before it (recency effect). — [NN/g 2010](https://www.nngroup.com/articles/scrolling-and-attention-original-research/)
- **2010 list-decay example:** on a category page of 50 sofas, the top 2 rows got about 5–10 fixations per item, the next 4 rows 2–4, the next 8 rows about 1, and of the bottom 3 rows only one item got any (2) fixations. — [NN/g 2010](https://www.nngroup.com/articles/scrolling-and-attention-original-research/)
- **NN/g 2018 update (Fessenden), [LAB-OBS]:** supersedes the 2010 numbers. 120 participants, more than 130,000 fixations, 1920×1080 screens, thousands of sites (news, ecommerce, blogs, FAQs, encyclopedic pages, SERPs).
  - Screen 1 got 57% of page-viewing time, screen 2 about 17%, and the rest about 26% in a long tail.
  - Screens 1–2 got 74% and screens 1–3 got 81%, so screen 3 got about 7% by subtraction.
  - The top 20% of page length got more than 42% of viewing time and the top 40% more than 65%; on SERPs, 47% and more than 75%.
  - More than 65% of above-fold time went to the top half of the viewport.
  - There was no bottom-of-page bump: views "peter out".
  - The drop from 80% to 57% above the fold is attributed to the spread of long pages, and attention still decays sharply after the fold. — [NN/g, "Scrolling and Attention", 15 Apr 2018](https://www.nngroup.com/articles/scrolling-and-attention/)
- **Caveat from the 2018 article:** the 74% figure ignores page length, so it partly reflects short pages and users who give up after two screens. — [NN/g 2018](https://www.nngroup.com/articles/scrolling-and-attention/)
- **NN/g Fold Manifesto 2015, [LAB-OBS + OBS]:** the 100px just above the fold were viewed 102% more than the 100px just below. Google display-ad viewability was 73% just above the fold vs 44% just below. NN/g's best estimate is an 84% difference in treatment across the fold. Guidance: users scroll only when visible content signals value; avoid "false floors"; structure long pages as a story that rewards scrolling. — [NN/g, "The Fold Manifesto", 1 Feb 2015](https://www.nngroup.com/articles/page-fold-manifesto/)
- **Chartbeat, Tony Haile 2014, [OBS]:** "66% of attention on a normal media page is spent below the fold." 55% of visitors spent under 15 seconds actively on a page, based on about 2 billion visits in one month. — [TIME, "What You Think You Know About the Web Is Wrong", 9 Mar 2014](https://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/)
- **Chartbeat via Slate 2013, [OBS]:**
  - About two-thirds of time on page was below the fold across Chartbeat sites (86.2% on Slate).
  - About 10% of engaged readers never scrolled (5% on Slate), and 38% of visitors in the example bounced without engaging.
  - A spike near 100% depth came from photo and video pages, not typical text pages. — [Slate, Manjoo, 6 Jun 2013](https://www.slate.com/articles/technology/technology/2013/06/how_people_read_online_why_you_won_t_finish_this_article.html)
- **Chartbeat "Scroll behavior across the web", [OBS]:** 25 million sessions; the post is undated and cites 2016–2019 sources.
  - Just under 70% of visitors viewed the very top of the page; many scroll before the page finishes loading.
  - Viewership peaks at about 550px, at just over 80% of visitors.
  - Among visitors who reached each depth, time in view peaks at about 1,200px, nearly three times the top-of-page figure.
  - No bottom-of-page rise is discussed. — [Chartbeat research](https://chartbeat.com/resources/research/scroll-behavior-across-the-web/)
- **Microsoft Research, Liu, White & Dumais (SIGIR 2010), [OBS]:** Weibull analysis of more than 2 billion dwell times across 205,873 pages. About 99% of pages show "negative aging": the longer someone stays, the less likely they are to leave ("screen-and-glean"). The first 10 seconds are critical, leaving risk stays high for about 20 more seconds, and the curve flattens after about 30 seconds. — [Microsoft Research publication page](https://www.microsoft.com/en-us/research/publication/understanding-web-browsing-behaviors-through-weibull-analysis-of-dwell-time/); [PDF](https://microsoft.com/en-us/research/wp-content/uploads/2010/10/dwelltime.pdf); [NN/g summary, 11 Sep 2011](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)

### Inferences

- **Why NN/g and Chartbeat appear to conflict:** NN/g measures share of all gaze time across all users and pages (lab, task-driven). Chartbeat measures engaged time on long news articles, where the content _is_ below the fold, so time accumulates there among people who scroll. Both agree that the number of people seeing a position drops with depth. Below-fold zones can still collect substantial time from the people who do reach them.
- **What this means at 55–60% down:** on a ~16-section homepage, that position is well past the third screen on desktop and deeper still on phones. By NN/g 2018, the region beyond screen 3 shares about 19% of all viewing time among all its sections. A testimonial there will be seen by a minority of visitors. That minority has, by negative aging, already passed the screening phase and is reading rather than bouncing.
- **No natural bottom bump:** the evidence does not support expecting extra attention at the very end of a page. The 2010 "bump" was an artifact. Any end-of-page attention comes from intent (people deliberately going to the contact form or footer), not from a general eye-tracking effect.
- **Recency effect:** Nielsen's observation that the last list item gets more views than the one before it hints that a final item adjacent to a CTA may get a small boost. This is weak evidence.

### Gaps

- No study found that measures attention on long _homepages/portfolios_ specifically (most data covers news articles, SERPs or ecommerce).
- NN/g 2018 does not report a separate desktop vs mobile split in the summary fetched.
- No reliable published "bottom bump" figure was found for contact-form sections.

## 2. Typical scroll-depth distributions (% reaching 50/75/100%), desktop vs mobile

### Takeaway

Industry-wide, the average visitor sees only about half of a page. Contentsquare's 2026 benchmark gives an average scroll rate of 50.5% on desktop and 45.2% on mobile, trending slightly down. Chartbeat's article data put the median reader at about 50–60% of the page, and on home pages and section fronts half of visitors reach only about 1,000px. A position 55–60% down is therefore at or just beyond where the _median_ visitor stops.

### Cited Findings

- **Contentsquare 2026 Digital Experience Benchmark, [OBS]:** 99 billion sessions, about 6,500 websites, 9 industries. Average scroll rate (average share of page seen) is 50.5% on desktop and 45.2% on mobile, down 2% year on year. Contentsquare attributes the engagement decline partly to a shift toward higher-intent visitors. — [Contentsquare engagement guide, 9 Mar 2026](https://contentsquare.com/guides/digital-experience-benchmark/engagement/); [2026 statistics blog](https://contentsquare.com/blog/digital-experience-benchmark-statistics-2026/)
- **Earlier Contentsquare editions:** the 2022 benchmark reported a 54% average scroll rate across industries ([Business Wire, 24 Mar 2022](https://www.businesswire.com/news/home/20220324005433/en)). The 2024 explorer showed about 50% on both devices and falling ([Contentsquare 2024 explorer](https://csquad.contentsquare.com/benchmark24-explorer)). The newer 2026 data supersedes these, and the trend is a gradual decline.
- **Chartbeat via Slate (2013), [OBS]:** most readers stopped at about 50% of a roughly 2,000px Slate article, and only 25% got past pixel 1,600 (80%). The median across Chartbeat sites was about 60% scroll depth. — [Slate 2013](https://www.slate.com/articles/technology/technology/2013/06/how_people_read_online_why_you_won_t_finish_this_article.html)
- **Chartbeat (undated, about 2016–19), [OBS]:** 50% of readers reach about 1,500px on content pages, but only about 1,000px on _home pages and section fronts_. Homepages are skimmed more shallowly. — [Chartbeat research](https://chartbeat.com/resources/research/scroll-behavior-across-the-web/)
- **Chartbeat webinar, [OBS]:** for mobile, the most-viewed part of the page sits just _below_ the fold; for desktop, just above it. — [Chartbeat blog, mobile webinar recap](https://blog.chartbeat.com/?p=3337) (secondary snippet; not fetched in full)
- **Axios 2021, citing Chartbeat, [OBS]:** on North American article pages, the share of people who do not scroll below the fold fell from 34% to 25% during the pandemic. — [Axios, 4 May 2021](https://www.axios.com/2021/05/04/desktop-doomscrolling-covid-pandemic)
- **Hotjar and Microsoft Clarity:** both provide scroll maps with average-fold and percentage-reached markers (Clarity presets at 25/50/75%). Neither publishes a cross-site benchmark for the share reaching 50/75/100%. — [Hotjar scroll maps](https://hotjar.com/blog/scroll-maps); [Microsoft Clarity scroll maps](https://learn.microsoft.com/en-us/clarity/scroll-maps)

### Inferences

- **Rough estimate for this homepage (not measured data):** if the average visitor sees about 45–50% of the page and homepages are skimmed more shallowly than articles, then perhaps 30–45% of visitors' viewports would reach a section at 55–60% depth. Reach at the closing CTA/contact form (about 90–100%) would be lower still, plausibly 15–25%. Only the site's own scroll-map data (GA4 scroll events, Clarity or Hotjar) can confirm this.
- **Device:** mobile sees a smaller share of the page (45.2% vs 50.5%), and a ~16-section page is many more screens tall on a phone. Mobile reach at 55–60% is therefore likely lower than desktop. The sticky mobile CTA bar lets mobile visitors convert without ever reaching the bottom, so a testimonial near the bottom form would be even less seen on phones.
- **Top placement:** a testimonial within the first 1–2 screens would reach about 70–80% of visitors (Chartbeat peak viewership about 80% at 550px).

### Gaps

- There is no published distribution of the share reaching 75% and 100% specifically. Contentsquare reports only averages, and Hotjar and Clarity publish no cross-site percentiles.
- The 2026 Contentsquare device split is not broken down by industry or page type (homepage vs article).
- No portfolio- or recruiter-specific scroll data was found.

## 3. Scanning patterns and whether visually distinct elements (dark band, pull-quote) attract fixation

### Takeaway

Scanning patterns depend on the page: F-pattern by default, layer-cake when headings are clear, and spotted when looking for something specific. Headings, digits, names and signature-like words draw fixations. Distinctiveness cuts both ways. Banner-blindness research shows that coloured boxes, fancy formatting, text in images and graphics that contrast with the page are skipped _if they look like ads_, especially on mobile. A testimonial styled as a dark band therefore helps only if it reads as content (a name, a role, quoted text) rather than as promotion.

### Cited Findings

- **NN/g F-pattern (2006, re-examined 2017), [LAB-OBS]:**
  - The F-pattern is the default with unformatted text and low commitment.
  - Layer-cake: headings and subheadings fixated, body skipped.
  - Spotted: skipping large chunks to fixate links, digits, specific words or words with a distinctive shape, such as an address or signature.
  - Marking: eyes stay fixed while the page scrolls, more common on mobile.
  - Bypassing: skipping repeated opening words.
  - Commitment: reading nearly everything, which is rare and needs high motivation.
  - The 2017 study had 47 participants, the early-2000s study more than 45. — [NN/g, "F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant", 2017](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
- **NN/g banner blindness (Pernice, 2018), [LAB-OBS]:** 26 participants. Users skip content that looks like ads, sits near ads or appears where ads usually are. Ad-like cues include small rectangles within text, fancy formatting, colored backgrounds against white pages and text embedded in images. On mobile, large contrasting images or graphics were scrolled past as if they were ads even when they held useful content. Advice: "Do not make content look like ads." — [NN/g, "Banner Blindness Revisited", 22 Apr 2018](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/)
- **Recruiter reading (Ladders 2018), [LAB-OBS + timed observation]:** recruiters' initial resume screen averaged 7.4 seconds, up from about 6 seconds in 2012. Layouts with clear headings, bold titles and bulleted accomplishments, matching F/E scanning, performed best; clutter, multiple columns and long sentences performed poorly. Note the medium is resumes, not webpages. — [HR Dive, 2018](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/); [Ladders press release via Onrec](https://onrec.com/news/news-archive/ladders-updates-popular-recruiter-eye-tracking-study-with-new-key-insights-how-job)

### Inferences

- **Fit with scanning patterns:** a testimonial with a person's name, title and company gives "spotted"-pattern anchors (names and distinctive word shapes) and works with layer-cake scanning if it has a clear heading (e.g. "Recommendation").
- **Banner-blindness risk:** a full-width dark band with a large decorative quote mark and no visible attribution, or quote text rendered as an image, risks being treated as promotional and scrolled past, particularly on mobile. Keep it as real text with a visible name and role, and in a style consistent with the site.
- **Recruiter skimming:** recruiters skim fast (seconds per document), so a short, specific quote fragment is more likely to be fixated than a long paragraph.

### Gaps

- No eye-tracking study was found that measures fixations on testimonials or pull-quotes specifically, or compares dark-band vs inline styling for social proof.
- No portfolio-site recruiter eye-tracking study was found; the Ladders data concerns resumes.

## 4. Are visitors who reach the bottom CTA/contact form higher-intent, and does proof there matter more?

### Takeaway

No rigorous study was found showing that bottom-reachers convert at higher rates. The claim appears mainly in vendor glossaries and is disputed by other vendors. Indirect evidence (negative-aging dwell time; Contentsquare attributing falling scroll and engagement to a higher-intent mix) supports the idea that people deep in a page are a self-selected, more engaged group. Proof placed near the form reaches fewer people, but they are closer to acting.

### Cited Findings

- **Liu et al. 2010, [OBS]:** the probability of leaving falls the longer a visitor stays (negative aging on about 99% of pages). Survivors past about 30 seconds often stay 2 minutes or more. — [Microsoft Research](https://www.microsoft.com/en-us/research/publication/understanding-web-browsing-behaviors-through-weibull-analysis-of-dwell-time/); [NN/g summary 2011](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)
- **Contentsquare 2026, [OBS + interpretation]:** declining engagement metrics, including scroll rate, are interpreted as a shift toward higher-intent visitors rather than general disengagement. This is the vendor's interpretation, not a tested causal claim. — [Contentsquare engagement guide 2026](https://contentsquare.com/guides/digital-experience-benchmark/engagement/)
- **Vendor views, [OPINION]:**
  - Mailchimp asserts that deep scrolling signals interest and higher conversion likelihood, with no data shown ([Mailchimp](https://mailchimp.com/resources/scroll-depth/)).
  - Omniconvert says higher scroll depth is "NOT automatically better" and can indicate friction ([Omniconvert](https://www.omniconvert.com/what-is/scroll-depth/)).
  - Usermaven says high scroll depth does not automatically mean higher conversions ([Usermaven](https://usermaven.com/blog/value-of-scroll-depth)).
  - Woopra notes that a 50% depth with good conversion can mean visitors were convinced before the end ([Woopra](https://woopra.com/blog/scroll-depth)).
- **Chartbeat via Slate 2013, [OBS]:** scroll depth had a very weak relationship with sharing (tweets), so depth is not a clean proxy for downstream action. — [Slate 2013](https://www.slate.com/articles/technology/technology/2013/06/how_people_read_online_why_you_won_t_finish_this_article.html)
- **Conversion Rate Experts, Crazy Egg case study, [EXP]:** the longer page won because it answered visitors' outstanding questions. This supports placing persuasion and proof where remaining objections arise, which is often just before the ask. — [Conversion Rate Experts, Crazy Egg case study](https://www.conversion-rate-experts.com/crazy-egg-case-study/)

### Inferences

- **Mid-page placement:** a testimonial at 55–60% catches visitors partway through evaluation, more of them than reach the form. It may be the last proof many visitors see before they leave or tap the sticky mobile CTA.
- **Near the CTA/form:** reach is lower, but the audience is self-selected and about to decide. Proof adjacent to the ask addresses last-moment doubt, consistent with the CRE "answer remaining questions" rationale. This is inference, not tested for portfolios.
- **Mobile sticky CTA:** high-intent mobile visitors may convert from anywhere via the sticky bar, which weakens the case that "bottom = where intent concentrates" on mobile. A mid-page testimonial is more likely to be seen before a sticky-bar tap.
- **Recommendation:** the site's own GA4 scroll and CTA events should decide this. A placement A/B test is likely underpowered on a low-traffic portfolio.

### Gaps

- No peer-reviewed or large-sample study links scroll depth to conversion while controlling for traffic source.
- No study tests testimonial position (top vs middle vs next to CTA) on conversion, and none on portfolio or hiring sites.

## 5. Long vs short pages: do long pages still convert when content is relevant?

### Takeaway

There is no universal winner. Long pages win when visitors have many questions (the Crazy Egg test: a page about 20 times longer gave +30%). Shorter pages win for simple decisions, and one academic field experiment found more information correlated with weaker engagement and decisions. Relevance and structure, not length, are the deciding factors.

### Cited Findings

- **Conversion Rate Experts for Crazy Egg, [EXP, A/B]:** a homepage challenger about 20 times longer than the control converted 30% better. The rationale: "you cannot have a page that's too long—only one that's too boring." The test date is not given. — [Conversion Rate Experts](https://www.conversion-rate-experts.com/crazy-egg-case-study/)
- **Conflicting secondary figure:** Instapage reports this test as +363%, conflicting with CRE's own 30%. Prefer the primary source's 30%. — [Instapage](https://instapage.com/amp/short-vs-long-form-landing-pages)
- **Dvir & Gafni 2018 (InSITE; arXiv), [EXP, field]:** two real-world experiments (n = 535 and n = 27,900) with email sign-up as the conversion. They found a negative correlation between the amount of information on a landing page and users' decision-making and engagement. — [arXiv:1806.00923](https://arxiv.org/abs/1806.00923)
- **VWO / Designboost, [EXP, A/B case study]:** a trimmed homepage got 13% more email sign-ups and 25% more click-throughs to the courses page. — [VWO success story](https://vwo.com/success-stories/designboost/)
- **CXL, [OPINION]:** neither format wins outright; it depends on the product and the visitor's awareness. — [CXL, "Long Form or Short Form Landing Pages? Why Not Both?"](https://cxl.com/blog/long-form-or-short-form/)
- **NN/g Fold Manifesto 2015, [OPINION backed by data above]:** long pages work when the top signals value and the page is structured so scrolling is rewarded. — [NN/g 2015](https://www.nngroup.com/articles/page-fold-manifesto/)

### Inferences

- **Fit with the evidence:** a long portfolio homepage is defensible because recruiters evaluate a candidate across many questions (experience, skills, projects, proof). However, the evidence on low-commitment decisions and on homepages being skimmed shallowly means every section below about screen 3 is seen by a shrinking minority.
- **Placement implication:** the single strongest piece of social proof should not depend on deep scrolling if it is meant to influence most visitors. Placing it high (or echoing a short excerpt high, with the full quote lower) maximises reach. Placing it only at 55–60% optimises for the engaged minority.

### Gaps

- No long-vs-short tests specific to portfolios, personal sites or recruiting were found.
- The Crazy Egg test date and sample size are not published on the CRE page.
- Dvir & Gafni's abstract does not report effect sizes.
