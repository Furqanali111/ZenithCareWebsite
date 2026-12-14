# GEO Analysis: thezcs.com

Third audit: 2026-11-30, after PRs 190 and 191 were merged and live. Scores: 70, then 74, now 77.

Method: all 97 sitemap URLs fetched as raw HTML with the `OAI-SearchBot` user agent (no JavaScript), parsed for status, headings, titles, descriptions, canonicals, JSON-LD and rate text; `robots.txt`, `llms.txt`. Not repeated today: per-crawler user-agent tests (first audit) and brand web searches (second audit).

Framing (per Google's AI optimization guide): optimizing for AI search is still SEO.

---

## 1. GEO Readiness Score: 77 / 100

A judgment score, not a tool measurement.

| Criterion | Weight | Score | Change | Why |
|---|---|---|---|---|
| Citability | 25 | 23 | +2 | All 20 articles open with a direct answer; full 2026 rate table. |
| Structural readability | 20 | 17 | 0 | Clean headings, tables, FAQs. Service H1s are slogans. |
| Multi-modal | 15 | 8 | 0 | Calculator and tables. No video or diagrams. |
| Authority and brand | 20 | 11 | +1 | Reviewer in schema; non-Medicare articles now cite relevant sources. No off-site mentions; shared brand name. |
| Technical accessibility | 20 | 18 | 0 | 97 of 97 return 200, server-rendered, indexable. HTML up to 709 KB. |

The on-site fixes are largely done. What is left is mostly off the site, plus design work.

## 2. Verified live

- 20 of 20 articles have a short answer.
- The four non-Medicare articles no longer cite the Medicare fee schedule rule.
- No unresolved JSON-LD references on any page.
- 2026 rate table live; no outdated rates or the complex CCM wording error found.
- No duplicate titles or descriptions, no invalid JSON-LD, one H1 and a canonical on every page.

## 3. Platform breakdown (qualitative, not measured)

| Platform | Readiness | Main limiter |
|---|---|---|
| Google AI Overviews | Good on-page, unproven | Cites pages that already rank; rankings not checked. |
| Google AI Mode | Moderate | Weak entity authority. |
| ChatGPT Search | Moderate | Little-known entity with a shared name. |
| Perplexity | Weak to moderate | No community presence found. |
| Bing Copilot | Unknown | Bing index coverage not checked. |

## 4. AI crawler access

`robots.txt` allows everything except `/keystatic` and `/api/keystatic`.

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

## 5. llms.txt

Present, well formed. No score weight.

## 6. Brand mentions (searched in the second audit, same day)

No Reddit, YouTube, Wikipedia or third-party mentions found. LinkedIn, Facebook and Instagram pages are linked from the schema. Other companies use the same or similar names, including a UK staffing firm at `zenithcaresolutions.com` (from the search result; site not opened).

## 7. Citability

Strong on every article, the CPT code pages and the rate table.

## 8. Server-side rendering

All content is in the raw HTML: 505 to 2,592 visible words per page, median 845. HTML weight is a performance item.

## 9. Top 5 changes now

1. **Decide the brand name** before promoting it.
2. **Build off-site presence:** LinkedIn posts built on the rate table, short YouTube explainers, disclosed answers on Reddit, Crunchbase and directory listings; add each profile to `Organization.sameAs`.
3. **Check Google Search Console and Bing Webmaster Tools:** index coverage, queries, and the "Search generative AI" setting. Nothing here has measured whether the pages are indexed.
4. **Add an "at a glance" table** to the five care management service pages.
5. **Add diagrams** to the CCM billing guide and the program comparison.

## 10. Schema and content, minor

- LinkedIn `sameAs` for each founder, once URLs are provided.
- `Dataset` markup and a CSV download for the rate table.
- Shorten the one title over 60 characters (`/resources/ccm-eligibility-screening-questionnaire`).
- Service and code pages still read "Last updated 1 November" (`CONTENT_UPDATED`).

## Open checks

- Clinical review of the new billing wording and short answers.
- Rates are 2026 only; move to 2027 figures in January.
- `web/app/resources/nadeem` is a stray tracked file with old rates (not part of the live sitemap).
- Credentialing guide says "CAQH ProView"; CAQH's site now presents itself as "DataSpring, powered by CAQH".

## Not checked

Actual AI citations, search index coverage, Core Web Vitals, LinkedIn activity.
