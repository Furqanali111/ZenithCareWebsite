# GEO Analysis: thezcs.com

Re-audit date: 2026-11-30, after PR 190 was merged and live. Previous score: 70.

Method: all 97 sitemap URLs fetched as raw HTML with the `OAI-SearchBot` user agent (no JavaScript), parsed for status, headings, titles, descriptions, canonicals, JSON-LD and rate text; `robots.txt`, `llms.txt`; web searches for off-site mentions. Per-crawler user-agent tests are from the first audit the same day (`robots.txt` is unchanged).

Framing (per Google's AI optimization guide): optimizing for AI search is still SEO.

---

## Follow-up (branch `feature/geo-short-answers`, 2026-11-30, not yet live)

- Short answers added to the 12 articles in section 7. Needs clinical review.
- The four non-Medicare articles now list their own sources (section 9, item 4).
- `/roi-calculator` now emits its `WebPage` node (section 9, item 5).

---

## 1. GEO Readiness Score: 74 / 100

A judgment score, not a tool measurement.

| Criterion | Weight | Score | Change | Why |
|---|---|---|---|---|
| Citability | 25 | 21 | +1 | Full rate table with exact 2026 figures is live. 8 of 20 articles have a "short answer" block. |
| Structural readability | 20 | 17 | 0 | One H1 on every page, question headings, tables, FAQs. Service H1s are still slogans. |
| Multi-modal | 15 | 8 | 0 | Calculator and tables. No video or diagrams. |
| Authority and brand | 20 | 10 | +3 | Reviewer now resolves to a Person with PharmD; rates sourced to the Federal Register. Still no off-site mentions, and a same-name company exists. |
| Technical accessibility | 20 | 18 | 0 | 97 of 97 pages return 200, server-rendered, canonical, indexable. HTML up to 709 KB. |

The remaining gap is mostly off the site.

## 2. What PR 190 fixed (verified live)

- Founder and reviewer `Person` nodes: present (`/about` carries both).
- 2026 rate table: live at `/services/care-management/cpt-codes#rates-2026` with the CMS values.
- Outdated rates: none of the old figures found on any of the 97 pages.
- "Physician spends the complex CCM time" error: not found on any page.
- CY2026 PFS final rule linked on 50 pages.

## 3. Platform breakdown (qualitative, not measured)

No AI-visibility tool was run, so there are no platform scores.

| Platform | Readiness | Main limiter |
|---|---|---|
| Google AI Overviews | Good on-page, unproven | Cites pages that already rank; rankings not checked. |
| Google AI Mode | Moderate | Weights entity authority, which is weak. Freshness is strong. |
| ChatGPT Search | Moderate | Little-known entity; name shared with other companies. |
| Perplexity | Weak to moderate | No Reddit or community presence found. |
| Bing Copilot | Unknown | Bing index coverage not checked. |

## 4. AI crawler access

`robots.txt`: `User-agent: * / Allow: /`, with `/keystatic` and `/api/keystatic` disallowed.

| Crawler | Governs | Status |
|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed |
| OAI-SearchBot | ChatGPT Search citations | Allowed, 97/97 pages 200 |
| Claude-SearchBot | Claude search citations | Allowed |
| PerplexityBot | Perplexity search | Allowed |
| Applebot | Siri, Spotlight, Safari | Allowed |
| GPTBot | OpenAI model training | Allowed |
| ClaudeBot | Anthropic model training | Allowed |
| Google-Extended | Gemini / Vertex training and grounding | Allowed |
| Applebot-Extended | Apple Intelligence training | Allowed |
| CCBot | Common Crawl | Allowed |

No change needed.

## 5. llms.txt

Present, well formed. No score weight: Google says it neither helps nor hurts.

## 6. Brand mentions

| Surface | Found |
|---|---|
| Wikipedia | No (not expected; do not create one) |
| Reddit | None found |
| YouTube | None found |
| LinkedIn | Company page exists (in `sameAs`); not surfaced by search, activity not checked |
| Facebook, Instagram | Pages exist (in `sameAs`) |
| Web search for the brand | No result for thezcs.com |

**Name collision (new finding).** Search returns a UK healthcare staffing firm called "Zenith Care Solutions" at `zenithcaresolutions.com` (as described in the search result; site not opened by this audit), plus similarly named US billing firms (Zenith Assistance, ZenithMedCare, Zenith Healthcare Solutions). An AI answer about "Zenith Care Solutions" can easily describe the wrong company. CLAUDE.md already notes the name is a working name with "Zenith Health Partners" under consideration: decide before investing in off-site mentions. If keeping the name, always pair it with "thezcs.com" and "US care management and billing".

## 7. Citability

Strong: the rate table; `/resources/cpt-99490-2026` and `/resources/how-ccm-billing-works` short answers; CPT "at a glance" tables.

Articles without a "short answer" block (12): `ccm-vs-rpm-vs-pcm`, `cpt-99439-vs-99490`, `ccm-consent-requirements`, `ccm-time-tracking-requirements`, `transitional-care-management-guide`, `rpm-setup-guide`, `reduce-claim-denials`, `medical-billing-outsourcing-guide`, `provider-credentialing-guide`, `virtual-medical-staffing-benefits`, `hipaa-checklist-outsourced-ccm`, `in-house-vs-outsourced-ccm`. Some may open with a direct answer without the label; check each before editing.

## 8. Server-side rendering and technical

- 97/97 return 200 with full text (505 to 2,592 visible words, median 845). No `noindex`, no duplicate titles or descriptions, no invalid JSON-LD.
- One broken schema link: `/roi-calculator` has a `Service` node pointing at `#webpage`, but the page emits no `WebPage` node.
- One title over 60 characters: `/resources/ccm-eligibility-screening-questionnaire`.

## 9. Top 5 changes now

1. **Decide the brand name question** (section 6).
2. **Build off-site presence:** founder LinkedIn posts built on the rate table, 3 to 5 short YouTube explainers, disclosed answers on r/medicalbilling, Crunchbase and directory listings; add each profile to `Organization.sameAs`.
3. **Add short answers to the articles in section 7**, starting with `ccm-vs-rpm-vs-pcm` and `cpt-99439-vs-99490`. Needs clinical review.
4. **Give non-Medicare articles their own sources.** No article sets `sources`, so `medical-billing-outsourcing-guide`, `provider-credentialing-guide`, `reduce-claim-denials` and `virtual-medical-staffing-benefits` cite the Medicare fee schedule rule, which does not support their claims.
5. **Fix the `/roi-calculator` WebPage node** (add `webPageLd`, a few lines).

## 10. Schema

| Change | Priority |
|---|---|
| `WebPage` node on `/roi-calculator` | High (broken reference) |
| LinkedIn `sameAs` for each founder, once URLs are provided | Medium |
| `Dataset` markup for the rate table | Low |
| Keep `Article.author` as Organization: the company drafts, the PharmD reviews | No change |

## 11. Content reformatting

- Care management service pages: add an "at a glance" table under the lead (who qualifies, minimum time, main code, 2026 rate, who bills).
- Add one flow diagram to the CCM billing guide.
- Optional CSV download for the rate table.

## Not checked

Actual AI citations, Google Search Console and Bing index coverage, Core Web Vitals, LinkedIn activity.

## Sources (web searches, 2026-11-30)

- [zenithcaresolutions.com (UK firm)](https://zenithcaresolutions.com/)
- [Zenith Assistance](https://zenithassistance.com/)
- [ZenithMedCare](https://zenithmedcare.com/services)
- [Zenith Healthcare Solutions](https://www.zenithhealthcaresolutions.com/services/provider-credentialing-contract-management/)
