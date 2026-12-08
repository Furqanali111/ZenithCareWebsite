# Merge front-office staffing pages, noindex overlapping CPT pages

Approved by Furqan on 2026-12-09 (options A and A).

## Why

Search Console shows a young domain with little crawl budget: 98 sitemap URLs, 50 stuck at
"Discovered", 4 at "Crawled, currently not indexed". Two clusters compete with themselves:

- `/services/medical-receptionist`, `/services/medical-scheduler` and `/services/virtual-assistant`
  share 37-38% of their 5-word phrases (unrelated service pages share about 17%).
- CPT code pages 99426, 99427, 99487, 99489 and 99490 target the same searches as articles that
  are already indexed (`cpt-99426-99427-pcm-time-requirements`, `cpt-99487-99489-complex-ccm`,
  `cpt-99490-2026`). The code pages are not indexed.

## Goals

- One front-office page, `/services/virtual-assistant`, covering phones, scheduling, reminders,
  intake, inbox and records. Receptionist and scheduler URLs redirect to it permanently.
- The 5 overlapping CPT pages carry noindex, so Google's attention stays on the indexed articles.
  Visitors still reach them from the CPT guide and article links.

## Non-goals

- No change to scribe or patient care coordinator pages.
- No content rewrite of CPT pages or articles; 99439 and the 99490 checklist do not overlap.
- No change to how noindex is emitted (editor noindex renders `noindex, nofollow`).

## Approaches considered

- Staffing A (picked): merge 2 into virtual-assistant, keep scribe and coordinator. B: fold all 5
  into the `/services/virtual-staffing` hub, rejected because scribe and coordinator are distinct searches.
- CPT A (picked): editor noindex flag in `content/page-seo.json`. B: redirect code pages into the
  articles, rejected as a larger rewrite that mixes articles into the code guide.

## Decisions

- Redirects go in `content/redirects.json` (exact, permanent: 308), the editor-managed list.
- Merged page keeps the indexed URL and focus keyword "medical virtual assistant".
- `SERVICE_TAGS["virtual-assistant"]` absorbs the `medical-scheduler` and `medical-receptionist`
  tags so articles tagged with them still show on the merged page.
- Internal links to the old slugs are pointed at the new URL; tags on posts stay as written.
