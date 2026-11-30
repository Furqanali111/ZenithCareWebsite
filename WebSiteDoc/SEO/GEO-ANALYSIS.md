# GEO Analysis: thezcs.com

Audit date: 2026-11-30. Method: live fetch of `robots.txt`, `llms.txt`, `sitemap.xml` (97 URLs) and 11 key pages as raw HTML (no JavaScript), user-agent tests per crawler, JSON-LD parse, schema source check in `web/lib/seo.tsx`, and web searches for off-site brand mentions.

Framing (per Google's AI optimization guide): optimizing for AI search is still SEO. Findings below are SEO fundamentals applied to AI-search surfaces.

---

## Fix status (branch `feature/geo-fixes`, 2026-11-30)

| Item | Status |
|---|---|
| 8.1 Person nodes | Done: both founders are now defined inside the `Organization` node on every page. No LinkedIn `sameAs` (personal URLs not provided). |
| 8.3 Specific sources | Done in part: CY2026 PFS final rule added to care-management sources, CCM booklet added to CCM and PCM service pages. Claim-by-claim source lines (10.3) not done. |
| 10.1 CCM billing guide lead | Done. New text needs clinical review. |
| 8.5 Person as article author | Withdrawn: the company drafts articles and Muhammad Usman reviews them, so naming him as author would be inaccurate. |
| 8.4 Reimbursement table | Done as a section of the CPT codes index (`#rates-2026`), rates computed from CMS 2026 data; outdated rates elsewhere on the site corrected. CSV download and Dataset schema not done. |
| 8.2 Off-site presence | Open: not a code change. |
| 10.2, 10.5 Service tables and diagrams | Open: design work. |
| 10.4 Reviewer block on `/about` | Open: founder profiles were removed on purpose (`a5c442a`), needs a decision. |

---

## 1. GEO Readiness Score: 70 / 100

| Criterion | Weight | Score | Why |
|---|---|---|---|
| Citability | 25 | 20 | "The short answer" blocks, "X is..." definitions, at-a-glance tables, specific 2026 figures. Lead answers are in the first 30% of articles. |
| Structural readability | 20 | 17 | Clean H1 > H2 > H3, question-style H2s in articles, tables for code comparisons, FAQ blocks. Service H1s are slogans, not answers. |
| Multi-modal | 15 | 8 | Interactive ROI calculator and data tables. No video, no charts or diagrams in articles, cover images only. |
| Authority and brand | 20 | 7 | Dates and a visible PharmD reviewer are good. Reviewer has no Person node in the schema graph, sources are hub pages, and there are no off-site brand mentions found. |
| Technical accessibility | 20 | 18 | Fully server-rendered, every AI crawler gets HTTP 200, HSTS on. Pages are heavy (580 to 710 KB HTML, about 65% inline script). |

The site itself is well built for AI extraction. The score is held back almost entirely by entity and brand signals that live off the site.

## 2. Platform breakdown (qualitative, not measured)

No AI-visibility tool (DataForSEO, SE Ranking, Profound) was run, so there are no platform scores.

| Platform | Readiness | Main limiter |
|---|---|---|
| Google AI Overviews | Good on-page, unproven in practice | AIO cites pages that already rank. The site is weeks old; rankings decide this. |
| Google AI Mode | Moderate | Draws a wider pool and weights entity authority and freshness. Freshness is strong (all lastmod Oct to Nov 2026); entity authority is weak. |
| ChatGPT Search | Moderate | `OAI-SearchBot` allowed. ChatGPT leans on Wikipedia and well-known entities; Zenith has neither. Bing indexing status not checked. |
| Perplexity | Weak to moderate | `PerplexityBot` allowed. Perplexity leans heavily on Reddit; no Reddit presence found. |
| Bing Copilot | Unknown | Depends on Bing index. Not checked in Bing Webmaster Tools. |

## 3. AI crawler access status

`robots.txt` is `User-agent: * / Allow: /` with only `/keystatic` and `/api/keystatic` disallowed. No bot-specific rules. Each crawler was also tested live on `/services/chronic-care-management` with its user-agent string: all returned HTTP 200 with full content (no WAF or Vercel bot block).

**Search citability crawlers**

| Crawler | Governs | Status |
|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed, 200 |
| OAI-SearchBot | ChatGPT Search citations | Allowed, 200 |
| Claude-SearchBot | Claude search citations | Allowed, 200 |
| PerplexityBot | Perplexity search | Allowed, 200 |
| Applebot | Siri, Spotlight, Safari | Allowed (wildcard), not UA-tested |
| bingbot | Bing, Copilot, ChatGPT's Bing grounding | Allowed, 200 (serves a larger 980 KB blocking-render HTML, normal Next.js behavior for listed bots) |

**Training-only crawlers** (a licensing choice, not a visibility lever)

| Crawler | Governs | Status |
|---|---|---|
| GPTBot | OpenAI model training | Allowed, 200 |
| ClaudeBot | Anthropic model training | Allowed, 200 |
| Google-Extended | Gemini / Vertex training and grounding (not Google Search) | Allowed (wildcard) |
| Applebot-Extended | Apple Intelligence training opt-out | Allowed (wildcard) |
| CCBot | Common Crawl | Allowed (wildcard) |

No change needed. If you ever want to opt out of training, block `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended` and `Applebot-Extended` only; that does not affect search citations.

## 4. llms.txt status

Present at `/llms.txt` (11.4 KB): company facts, what Zenith does not do, every service, CPT and denial-code page, all articles, a "How to cite" line, and crawler notes. Well formed.

Weight in score: zero. Google states `llms.txt` does not help or hurt Search visibility, and no major AI provider has confirmed using it. Keep it (it costs nothing), but do not spend more effort on it.

## 5. Brand mention analysis

| Surface | Found | Notes |
|---|---|---|
| Wikipedia / Wikidata | No | Not expected yet; notability bar not met. Do not create one. |
| Reddit | No | Biggest gap for Perplexity and ChatGPT. |
| YouTube | No | Strongest third-party correlate of AI citation (Ahrefs, Dec 2025). |
| LinkedIn | Company page exists (in `sameAs`) | Activity level not checked. |
| Facebook, Instagram | Pages exist (in `sameAs`) | Low weight for B2B. |
| Web search for "Zenith Care Solutions" + CCM | No matches | Results surface "Zenith Technology Solutions (ZTS)", a value-based-care vendor. Name collision risk. |
| Web search for "thezcs.com" | No matches | Only unrelated ZCS domains. |

The brand is invisible off-site today. AI systems resolve "Zenith" toward other entities, so every mention should pair the full name with the domain and the service ("Zenith Care Solutions, thezcs.com, outsourced CCM staffing").

## 6. Passage-level citability

Strong, extractable passages already live:

- **`/resources/cpt-99490-2026`**: opens with "The short answer: CPT 99490 pays a practice for at least 20 minutes a month..." then a 6-row code table. This is the model pattern for the whole site.
- **`/services/care-management/cpt-codes/99490`**: "CPT 99490 at a glance" table with time threshold, who performs it, frequency, approx. 2026 rate (~$66, matching the $66.13 national non-facility rate reported for CY2026).
- **`/services/chronic-care-management`**: lead sentence "CCM is a Medicare program for patients living with two or more chronic conditions expected to last twelve months or longer." Clean definition.
- **`/resources/how-ccm-billing-works`**: "CCM billing refers to the process of claiming reimbursement from Medicare..." under a question H2.
- **Home**: "$13,200 / month, 200 enrolled patients × $66 base-code reimbursement", qualified as "Representative example... Actual results vary." Unique, quotable, correctly hedged.

Weak spots are listed in section 10.

## 7. Server-side rendering check

- All 11 sampled pages return full body text in raw HTML: 655 to 2,231 words of visible text, all headings, tables and FAQ answers. No content depends on JavaScript.
- Page weight: 580 to 710 KB of HTML each, of which 380 to 450 KB is inline script (the Next.js RSC payload repeating the page content). Well under crawler fetch limits, but it is about 3x the text crawlers need and slows non-Google fetchers.
- About 100 words of mega-menu text precede the H1 on every page. Content sits inside `<main>`, so parsers that respect landmarks skip it.

No action required for AI access. HTML weight is a performance item, not a GEO blocker.

## 8. Top 5 highest-impact changes

1. **Restore the Person nodes the schema graph points to (bug, small fix).**
   Every article's `WebPage.reviewedBy` and the `Organization.founder` array reference `https://thezcs.com/about#mu` and `#fa`, but no page emits a Person with those `@id`s. They were removed in commit `a5c442a` ("replace founder profiles with company message"); `personLd()` in [web/lib/seo.tsx:357](web/lib/seo.tsx:357) now has no callers. Result: the PharmD reviewer, the strongest E-E-A-T signal on the site, is invisible to parsers. Fix: emit `personLd({ id: personId("MU"), name: "Muhammad Usman", jobTitle: "Co-founder", hasCredential: ["Doctor of Pharmacy (PharmD)"], sameAs: [LinkedIn URL], ... })` on `/about` (and the Furqan node), or inline the reviewer node on article pages.

2. **Build off-site entity presence (highest long-term lever).**
   - Founder LinkedIn posts that quote site data (CPT rate tables, the 200-patient math) with a link.
   - Answer CCM and billing questions on r/medicalbilling and r/healthIT under a disclosed founder account, linking only when it answers the question.
   - 3 to 5 short YouTube explainers ("CPT 99490 in 90 seconds", "CCM vs RPM vs PCM") linking to the matching page; add the channel to `sameAs`.
   - Listings on Crunchbase and healthcare-outsourcing directories (Clutch, G2 services category). Add each profile URL to `Organization.sameAs`.
   - Do not create a Google Business Profile on the virtual Sheridan address; virtual offices are not eligible.

3. **Replace hub-page sources with specific primary documents.**
   Every page cites the same two hub URLs (`cms.gov/.../fee-schedules/physician` and the MLN products index). Link the exact documents instead, for example the CY2026 PFS final rule in the Federal Register (90 FR, 2025-11-05) and the CMS CY2026 PFS final rule summary (MLN MM14315), plus the MLN Chronic Care Management booklet for CCM rules. Specific citations raise trust for both raters and AI answer engines.

4. **Publish one original data asset.**
   A "2026 Care Management Reimbursement Table" page: every CCM, PCM, RPM, RTM and TCM code with national non-facility rate, time threshold, who performs it, and same-month conflicts, with a dated source line per row and a downloadable CSV. This is the kind of page other sites cite, which is what earns "Highly Cited" style signals. Verify each rate against the CMS PFS lookup tool before publishing (the home calculator lists 99439 at $46; confirm it).

5. **Name a Person author on articles.**
   `Article.author` is the Organization. Keep the Organization as publisher, but set `author` (or keep `reviewedBy` on WebPage and add `author` as a Person) once fix 1 exists, so each article ties to a credentialed human. Who/How/Why test: the page shows who reviewed it; the schema should agree.

## 9. Schema recommendations

Current graph (good): `Organization` with `@id`, `legalName`, `logo` (resolves 200), `knowsAbout`, `contactPoint`, `sameAs`; `WebSite`; `WebPage` glue node per URL with `about`, `mainEntity`, `reviewedBy`, `datePublished`, `dateModified`, `lastReviewed`; `Service` with `MedicalAudience` and `areaServed`; `Article`; `BreadcrumbList`; `FAQPage`.

| Change | Where | Priority |
|---|---|---|
| Emit `Person` for `#mu` and `#fa` with `hasCredential`, `jobTitle`, `worksFor`, `sameAs` (LinkedIn) | `/about` via existing `personLd()` | High (fixes dangling refs) |
| `Article.author` to Person `@id` | `app/resources/[slug]/page.tsx` | Medium |
| Add YouTube, Crunchbase, directory URLs to `Organization.sameAs` as they go live | `web/lib/seo.tsx` | Medium |
| `Dataset` schema on the reimbursement table page (fix 4) | new page | Medium |
| `FAQPage` on commercial pages | many | Low: no rich result for a commercial site, but harmless and machine-readable. Leave it. |

## 10. Content reformatting suggestions

1. **`/resources/how-ccm-billing-works` lead.** It opens with a sales claim ("adds a monthly recurring revenue stream to any practice...") before the definition. Use the 99490 article pattern: a 2 to 3 sentence "The short answer:" block first (what CCM billing is, the base code, the 20-minute floor, who bills), then the five steps.
2. **Service page H1s.** "Chronic Care Management that turns chronic patients into revenue." is a slogan. Keep it if design needs it, but add the CPT-page style "at a glance" table (codes billed, time per month, patient criteria, who bills, approx. 2026 rate) right under the lead paragraph on each `/services/*` care-management page.
3. **Article "Sources" sections.** Turn each source into a one-line claim + link ("2026 national rate for 99490: CY2026 PFS final rule, Federal Register, 2025-11-05"), so each fact carries its own attribution.
4. **`/about`.** Since the founder profiles came out, the page has no named people. Add a short "Who reviews our content" block (name, PharmD, role, LinkedIn) that the Person schema can describe.
5. **Add a diagram per pillar article.** One simple SVG flow (eligibility > consent > care plan > time log > claim) on the CCM billing guide and the CCM vs RPM vs PCM comparison gives AI multimodal surfaces something to show.

---

## What was not checked

- Actual AI citations (no DataForSEO or SE Ranking run), Google Search Console or Bing Webmaster index coverage, LinkedIn page activity.
- Only 11 of 97 URLs were parsed; the rest share the same templates.

## Sources (web searches, 2026-11-30)

- [CY2026 PFS final rule, Federal Register (govinfo)](https://www.govinfo.gov/content/pkg/FR-2025-11-05/html/2025-19787.htm)
- [CMS MM14315: CY2026 PFS final rule summary](https://www.cms.gov/files/document/mm14315-medicare-physician-fee-schedule-final-rule-summary-cy-2026.pdf)
- [Health Recovery Solutions: 2026 RPM and CCM reimbursement updates](https://www.healthrecoverysolutions.com/blog/2026-rpm-and-ccm-reimbursement-codes-and-payment-updates)
- [Mindbowser: 2026 CCM codes guide](https://www.mindbowser.com/ccm-codes-cpt-variants-guide/)
- Brand searches for "Zenith Care Solutions" chronic care management and "thezcs.com" returned no pages about Zenith Care Solutions.
