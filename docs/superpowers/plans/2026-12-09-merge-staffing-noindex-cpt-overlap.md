# Merge Staffing Pages and Noindex CPT Overlap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cut 2 near-duplicate staffing pages and hide 5 CPT pages that compete with indexed articles.

**Architecture:** Content and data edits only. Service pages come from `web/lib/services.ts`; removing an entry drops it from `generateStaticParams`, the sitemap and the staffing landing. Redirects come from `web/content/redirects.json` via `next.config.ts`. Noindex comes from `web/content/page-seo.json` through `pageMetadata` and `isNoindexed` (sitemap).

**Tech Stack:** Next.js 16 App Router, TypeScript, MDX, JSON content.

**Spec:** `docs/superpowers/specs/2026-12-09-merge-staffing-noindex-cpt-overlap-design.md`

## Global Constraints

- No em dashes in any text.
- Never push to `develop`; branch `feature/merge-staffing-noindex-cpt-overlap`, one-line Conventional Commit subject.
- Revenue and clinical claims stay as already written; no new claims.

## Review Focus

- Old URLs `/services/medical-receptionist` and `/services/medical-scheduler` return 308 to `/services/virtual-assistant`, not 404.
- No internal link in the built site still points at either old URL.
- The 5 CPT pages render `noindex` and drop out of `sitemap.xml`; other CPT pages stay indexed and listed.
- The merged page's FAQ no longer points readers to services that no longer exist.
- `next.config.ts` redirect validation accepts the new entries (build fails otherwise).

---

### Task 1: Merge staffing pages

**Files:**
- Modify: `web/lib/services.ts` (delete `medical-scheduler`, `medical-receptionist` entries; rewrite `virtual-assistant`; `SERVICE_TAGS`)
- Modify: `web/app/services/[service]/page.tsx` (`CROSS_LINKS`)
- Modify: `web/content/page-seo-services.json`, `web/content/redirects.json`, `web/content/categories.json` (staffing FAQ answer)
- Modify: `web/content/posts/virtual-medical-staffing-benefits.mdx`, `tcm-documentation-checklist.mdx`, `transitional-care-management-guide.mdx` (links)

- [ ] Rewrite `virtual-assistant` as the front-office page: name "Medical Virtual Assistant", 6 capabilities (calls and messages, scheduling and reminders, no-shows and cancellations, intake and insurance capture, inbox and records requests, forms and data entry), FAQs on urgent calls, scheduling access, patient data under BAA, and the care-coordinator difference.
- [ ] Delete the two entries; `SERVICE_TAGS["virtual-assistant"] = ["virtual-assistant", "medical-scheduler", "medical-receptionist"]`.
- [ ] `CROSS_LINKS`: drop the two keys; point `patient-care-coordinator` at `/services/virtual-assistant`.
- [ ] Add exact permanent redirects for both old paths; drop their `page-seo-services.json` entries and update the virtual-assistant entry.
- [ ] Repoint article links; merge the two table rows in the staffing article.
- [ ] Verify: `grep -rn "medical-scheduler\|medical-receptionist" web/app web/components web/lib web/content --include=*.ts --include=*.tsx --include=*.json --include=*.mdx` shows only tags, `redirects.json` and `seo-history.json`.

### Task 2: Noindex overlapping CPT pages

**Files:**
- Modify: `web/content/page-seo.json`

- [ ] Add entries `{ "path": "/services/care-management/cpt-codes/<code>", "title": "", "description": "", "noindex": true }` for 99426, 99427, 99487, 99489, 99490 (empty text falls back to the code page's own title).

### Task 3: Verify

- [ ] `pnpm test` passes; `pnpm exec next build` passes.
- [ ] Built HTML: the 5 CPT pages contain `noindex`; `sitemap.xml` body lacks them and the 2 old service URLs; no built page links to the old service URLs.
- [ ] `ponytail:ponytail-review` on the diff, then commit and open the PR.
