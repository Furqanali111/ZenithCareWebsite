# Keyword Research (US market)

**Site:** https://thezcs.com
**Date:** 2026-12-15
**Market:** United States only. Every data pull below is US-filtered.
**Replaces:** the 2026-10 versions of this file, `KEYWORD_TO_URL_MAP.md` and `KEYWORD_CLUSTERING.md`. Those are kept for history only. Use this file.

Built from scratch, starting from what Zenith sells (12 services in `web/lib/services.ts`) and who buys it (US primary care, internal medicine and geriatric practices; often the practice manager).

---

## 1. Data sources and limits

| Source | What it gave us | Limit |
|---|---|---|
| Google Search Console, `sc-domain:thezcs.com`, Sep 15 to Dec 13 2026, US filter | Real queries Google already shows us for | Tiny sample: 163 US impressions, 0 US clicks, avg position 60 |
| Google Autocomplete, `gl=us`, about 110 seed terms | What US searchers actually type, and which modifiers are common | Shows demand exists, not how much |
| Live US SERP checks (web search) for the main clusters | Who ranks, so how hard each cluster is | A handful of searches, not a full rank tracker |
| CY 2027 Physician Fee Schedule final rule coverage | Time-sensitive topics for January | Secondary sources (law firms, vendors). Confirm against CMS before publishing numbers |

**No search volumes or keyword difficulty scores appear in this file.** We have no Keyword Planner, Semrush or Ahrefs access. Instead:

- **Demand** = how deep Google Autocomplete goes for the term. **High**: the bare term autocompletes with 8 to 10 variants including year and qualifier forms. **Med**: a few variants. **Low**: one or none.
- **Difficulty** = who holds page 1. **Hard**: CMS, AAFP, AMA, big vendors only. **Med**: mix of government and vendor blogs. **Easy**: freelancer gigs, directories, thin vendor pages.

To get real numbers later: open a free Google Ads account and run this file's primary keywords through Keyword Planner (US, last 12 months). That is the one upgrade worth doing.

---

## 2. What the data says (read this first)

1. **Code and billing-rule questions are our traffic engine.** About half of our US impressions with a visible query (58 of 116) are CPT questions (99426, 99490, 99439, 99425) or program comparisons ("ccm tcm rpm"). Autocomplete confirms it: every care management code autocompletes with "description", "reimbursement", "billing guidelines" and "frequency limit". Practice managers search codes, not vendors.
2. **Commercial CCM terms have almost no search demand.** "outsource chronic care management" and "outsource medical billing" return zero autocomplete suggestions. "chronic care management services for physician practices" returns CMS and AAFP pages, not vendors. Buyers educate themselves on rules first, then pick a vendor. Our sales path is: rank for the rule, then convert the reader.
3. **"2027" is an open window right now.** CMS finalized the CY 2027 fee schedule in November. Autocomplete still only offers "2026" variants. It will flip to "2027" in January. Competitors (Prevounce, HealthARC, RPMLogix, Health Recovery Solutions) already have 2027 posts. We have zero pages mentioning 2027. This is the most time-sensitive item in this file.
4. **APCM is a real gap.** Advanced Primary Care Management (G0556, G0557, G0558) has High demand ("apcm codes", "apcm billing", "apcm vs ccm vs pcm", "advanced primary care management consent form", "pros and cons"). We have no page for it. It is care coordination labor delivered by clinical staff under the billing practitioner, so it fits Zenith's model exactly.
5. **Staffing keywords are polluted by job seekers.** "virtual medical scribe", "remote medical scribe", "virtual medical assistant", "virtual patient care coordinator", "ar follow up" and "chronic care management nurse" all autocomplete mostly to "jobs", "salary", "part time". Target the buyer modifiers only: "services", "for medical office", "for doctors", "for medical practice", "agency".
6. **State modifiers matter for billing, not for CCM.** "medical billing services in texas / florida / california / arizona" all autocomplete. "chronic care management in [state]" does not. Our priority states (FL, TX, AZ, CA) only justify location content for the RCM line.
7. **The staffing SERP is beatable.** "virtual medical assistant services for doctors" is held by Upwork and Fiverr gigs. A real agency page with a BAA, named controls and pricing can outrank gig listings.

---

## 3. Keyword clusters

One cluster = one page. Priority: **P1** do in the next 30 days, **P2** within 90 days, **P3** later. Status: **Live** = page exists, **New** = page to create, **Update** = page exists but must change.

### Pillar A. 2027 rule changes (time-sensitive)

| Cluster / primary keyword | Supporting keywords | Intent | Demand | Difficulty | Target URL | Status | Priority |
|---|---|---|---|---|---|---|---|
| ccm billing guidelines 2027 | chronic care management billing guidelines 2027, chronic care management reimbursement 2027, ccm billing codes 2027, 99490 reimbursement 2027 | Info | High (2026 form) | Med | `/resources/ccm-billing-guidelines-2027` | New | **P1** |
| rpm billing guidelines 2027 | rpm billing codes 2027, rpm initiating visit requirement, 99445 99454 2027, remote patient monitoring changes 2027, rtm billing 2027 | Info | High (2026 form) | Med | `/resources/rpm-rtm-changes-2027` | New | **P1** |
| 2027 physician fee schedule care management | 2027 conversion factor, care management codes 2027, apcm 2027 | Info | Med | Hard | Fold into the two posts above. Do not create a third page | n/a | n/a |

Note: the 2027 rule adds an initiating visit before RPM/RTM starts (from Jan 1 2027) and delays the RPM/RTM direct-employment requirement to Jan 1 2029. The second point directly affects any outsourced RPM model, including Zenith's. Get the exact wording from the CMS final rule before publishing.

### Pillar B. Care management codes and rules (informational, our traffic engine)

| Cluster / primary keyword | Supporting keywords | Intent | Demand | Difficulty | Target URL | Status | Priority |
|---|---|---|---|---|---|---|---|
| chronic care management cpt codes | ccm billing codes, ccm cpt codes 2026, chronic care management codes, ccm services cpt codes | Info | High | Med | `/services/care-management/cpt-codes` | Live | P2 |
| 99490 cpt code | 99490 code description, 99490 cpt code reimbursement, 99490 frequency limit, code 99490 | Info | High | Med | `/resources/cpt-99490-2026` (code page is noindexed) | Update for 2027 | **P1** |
| 99490 and 99439 | 99439 cpt, 99439 billing guidelines, 99439 frequency limit, 99439 code description | Info | High | Med | `/resources/cpt-99439-vs-99490` | Live | P2 |
| 99490 documentation checklist | ccm documentation requirements, chronic care management documentation requirements | Info | Med | Easy | `/resources/cpt-99490-documentation-checklist` | Live (position 16 to 19, best ranking we have) | **P1** refresh |
| 99487 and 99489 | 99487 cpt, 99487 reimbursement, 99487 billing guidelines, complex ccm | Info | High | Med | `/resources/cpt-99487-99489-complex-ccm` | Live | P2 |
| 99491 cpt code | 99491 cpt code description, 99491 reimbursement, 99437 | Info | Med | Med | `/services/care-management/cpt-codes/99491` | Live | P3 |
| 99426 and 99427 | 99426 cpt code, 99426 code description, 99426 billing guidelines, 99424 99425, principal care management cpt codes | Info | High | Med | `/resources/cpt-99426-99427-pcm-time-requirements` | Live (most US impressions of any page) | **P1** refresh |
| 99457 and 99458 | 99457 cpt code description, 99457 frequency limit, 99457 billing guidelines, 99470 | Info | High | Med | `/services/care-management/cpt-codes/99457` | Live | P2 |
| 99454 and 99445 | 99454 frequency limit, 99454 cpt description, 99445 cpt code (2 to 15 days) | Info | High | Med | `/services/care-management/cpt-codes/99454` + New `/99445` | Partly new | P2 |
| 99470 cpt code | rpm 10 minute code, 99470 vs 99457 | Info | Low to Med (new code) | Easy | `/services/care-management/cpt-codes/99470` | New | P2 |
| 98984 98985 98986 | new rtm codes, rtm 2 to 15 days | Info | Low to Med (new codes) | Easy | `/services/care-management/cpt-codes/98984` etc. | New | P3 |
| 99495 vs 99496 | 99495 billing guidelines, 99495 frequency limit, tcm 99495, tcm billing codes | Info | High | Med | `/services/care-management/cpt-codes/99495` | Live | P2 |
| tcm billing guidelines | tcm billing requirements, tcm billing rules, tcm billing frequency, transitional care management guidelines 2026 | Info | High | Med | `/resources/transitional-care-management-guide` | Live | P2 |
| chronic care management requirements | ccm program requirements, chronic care management criteria, chronic care management guidelines cms, ccm billing rules | Info | High | Hard | `/resources/how-ccm-billing-works` | Live | P2 |
| principal care management requirements | pcm billing guidelines, principal care management medicare, principal care management cms | Info | High | Med | `/services/principal-care-management` | Live | P2 |
| rtm billing guidelines | rtm billing codes, rtm billing requirements, remote therapeutic monitoring cpt codes 2026, remote therapeutic monitoring medicare | Info | High | Med | `/services/remote-therapeutic-monitoring` | Live | P2 |

### Pillar C. Advanced Primary Care Management (new gap)

| Cluster / primary keyword | Supporting keywords | Intent | Demand | Difficulty | Target URL | Status | Priority |
|---|---|---|---|---|---|---|---|
| apcm billing codes | g0556 g0557 g0558, apcm billing requirements, apcm billing guidelines, g0556 reimbursement, advanced primary care management codes | Info | High | Med (CMS, AAFP, vendors) | `/resources/apcm-billing-codes-g0556-g0557-g0558` | New | **P1** |
| apcm vs ccm vs pcm | apcm vs ccm, apcm vs pcm, apcm vs rpm, advanced primary care management pros and cons | Comparison | Med | Easy | `/resources/ccm-vs-rpm-vs-pcm` (expand to include APCM) | Update | **P1** |
| advanced primary care management consent form | apcm consent, apcm requirements | Info / template | Med | Easy | Section in the APCM post above | New | P1 |
| advanced primary care management services | apcm services, apcm program | Commercial | Med | Med | Decision needed (see section 6) | Decision | P2 |

### Pillar D. Templates and checklists (lead magnets, easy wins)

| Cluster / primary keyword | Supporting keywords | Intent | Demand | Difficulty | Target URL | Status | Priority |
|---|---|---|---|---|---|---|---|
| chronic care management consent form | ccm consent form template, chronic care management patient consent form, chronic care management agreement | Template | Med | Easy | `/resources/ccm-consent-requirements` (add a downloadable template) | Update | **P1** |
| chronic care management diagnosis list | ccm diagnosis codes, chronic care management list of chronic conditions, what is considered chronic care management | Info | Med | Easy | `/resources/ccm-eligibility-screening-questionnaire` (add the condition list) | Update | **P1** |
| how to start a chronic care management program | ccm program, ccm program requirements, chronic care management staffing | Info / commercial | Med | Med | `/resources/in-house-vs-outsourced-ccm` | Live | P2 |
| tcm documentation checklist | 99495 documentation, tcm 2 business day contact | Template | Low | Easy | `/resources/tcm-documentation-checklist` | Live | P3 |

### Pillar E. Care management services (commercial, conversion pages)

Low search demand, but these are where readers from Pillars A to D convert. Optimize for the reader arriving from an article, not for head-term rankings.

| Cluster / primary keyword | Supporting keywords | Intent | Demand | Difficulty | Target URL | Status | Priority |
|---|---|---|---|---|---|---|---|
| chronic care management services | ccm services medicare, chronic care management outsourcing, chronic care management staffing, ccm services in medical billing | Commercial | Med | Hard | `/services/chronic-care-management` | Live | P2 |
| chronic care management companies in usa | top chronic care management companies, chronic care management companies, chronic care management business | Commercial | Med | Med (listicles: ThoroughCare, ZipDo) | `/resources/how-to-choose-a-ccm-vendor` | Update | P2 |
| ccm and rpm services | ccm and rpm companies, ccm and rpm programs, ccm and rpm billing | Commercial | Med | Med | `/services/care-management` | Live | P2 |
| remote patient monitoring companies in usa | remote patient monitoring service providers, remote patient monitoring services, top 10 remote patient monitoring companies | Commercial | Med | Hard | `/services/remote-patient-monitoring` | Live | P3 |
| principal care management services | pcm services | Commercial | Low | Med | `/services/principal-care-management` | Live | P3 |
| transitional care management services | transitional care management companies, tcm services | Commercial | Med | Med | `/services/transitional-care-management` | Live | P3 |
| is chronic care management worth it | ccm revenue, chronic care management reimbursement, ccm roi | Commercial research | Low | Easy | `/roi-calculator` | Live | P3 |

### Pillar F. Medical billing and RCM (commercial)

| Cluster / primary keyword | Supporting keywords | Intent | Demand | Difficulty | Target URL | Status | Priority |
|---|---|---|---|---|---|---|---|
| medical billing services for small practices | best medical billing services for small practices, medical billing outsourcing for small practices, medical billing services in usa | Commercial | High | Med (vendor pages, beatable) | `/services/medical-billing` | Update (retarget) | **P1** |
| how much does outsourcing medical billing cost | how much do medical billing services cost, outsource medical billing cost, medical billing company fees | Commercial research | Med | Med | `/resources/medical-billing-outsourcing-guide` (add a cost section) or `/pricing` | Update | P2 |
| medical billing outsourcing companies in usa | medical billing outsourcing usa, offshore medical billing company, outsourced medical billing companies | Commercial | Med | Med | `/resources/medical-billing-outsourcing-guide` | Live | P2 |
| medical billing services in florida | medical billing companies in florida, top medical billing companies in florida | Commercial, local | Med | Med | Decision needed (see section 6) | Decision | P3 |
| medical billing services in texas | medical billing companies in texas, best medical billing services in texas | Commercial, local | Med | Med | Decision needed | Decision | P3 |
| medical coding services usa | medical coding outsourcing companies in usa, outsourced medical coding companies | Commercial | Med | Med | `/services/medical-coding` | Live | P2 |
| revenue cycle management services | rcm services in us, rcm services for healthcare | Commercial | Low (fragmented) | Hard | `/services/revenue-cycle-management` | Live | P3 |

### Pillar G. Denials and AR

| Cluster / primary keyword | Supporting keywords | Intent | Demand | Difficulty | Target URL | Status | Priority |
|---|---|---|---|---|---|---|---|
| denial management services in usa | denial management services, denial management companies, medical denial management services | Commercial | Med | Med | `/services/accounts-receivable` | Live | P2 |
| what is denial management in medical billing | denial management in healthcare, how to reduce claim denials | Info | Med | Med | `/resources/reduce-claim-denials` | Live | P3 |
| co 16 / co 45 / co 97 denial code | [code] denial code meaning, [code] denial reason | Info | Med | Med | `/services/revenue-cycle-management/denial-codes/*` | Live (13 codes) | P3 |
| accounts receivable recovery services | ar follow up in medical billing, ar recovery services | Commercial | Low | Easy | `/services/accounts-receivable` | Live | P3 |

### Pillar H. Credentialing

| Cluster / primary keyword | Supporting keywords | Intent | Demand | Difficulty | Target URL | Status | Priority |
|---|---|---|---|---|---|---|---|
| credentialing services for physicians | provider credentialing services, physician credentialing services, credentialing companies for physicians, provider enrollment services | Commercial | High | Med | `/services/provider-credentialing` | Live (already position 15) | **P1** |
| how long does provider credentialing take | why does credentialing take so long, how long does credentialing take | Info | Med | Med | `/resources/provider-credentialing-guide` | Live | P2 |
| credentialing services cost | insurance credentialing services cost, how much does credentialing cost | Commercial research | Med | Easy | `/resources/provider-credentialing-guide` (add a cost section) | Update | P2 |
| credentialing services for nurse practitioners | credentialing companies for nurse practitioners | Commercial | Med | Easy | Section on `/services/provider-credentialing` | Update | P3 |

### Pillar I. Virtual staffing (buyer modifiers only)

| Cluster / primary keyword | Supporting keywords | Intent | Demand | Difficulty | Target URL | Status | Priority |
|---|---|---|---|---|---|---|---|
| virtual assistant for medical office | virtual assistant for doctors office, virtual assistant for medical practice, virtual medical assistant services, healthcare virtual assistant services, medical virtual assistant for doctors | Commercial | High | Easy (gig listings) | `/services/virtual-assistant` | Live | **P1** |
| hipaa compliant virtual assistant | hipaa compliant medical virtual assistant, virtual assistant baa | Commercial / trust | Med | Easy | Section on `/services/virtual-assistant` + `/hipaa-compliance` | Update | P2 |
| virtual medical scribe services | what is a virtual medical scribe, remote medical scribe services | Commercial | Low (job-seeker heavy) | Med | `/services/medical-scribe` | Live | P3 |
| virtual patient care coordinator | patient care coordinator virtual assistant, virtual care coordinator | Commercial | Low | Easy | `/services/patient-care-coordinator` | Live | P3 |
| virtual medical receptionist services | virtual receptionist medical office | Commercial | Low | Med | `/services/virtual-assistant` (merged in #210) | Live | P3 |

### Pillar J. Brand

| Keyword | Target URL | Note |
|---|---|---|
| zenith care solutions, thezcs | `/` | Watch in Search Console. Google shows us for "zenith healthcare", "zenith team health"; other brands share the name |
| zenith care solutions founder | `/about` | Already position 1 |

---

## 4. Negative keywords (do not target, do not write for)

| Pattern | Why |
|---|---|
| jobs, remote jobs, salary, part time, hiring, certification, training, course, resume, interview questions | Job seekers. The largest source of wasted traffic in staffing, CCM nurse and AR terms |
| near me | Local-pack queries for physical offices. We have no US office |
| software, devices, platform | Product buyers. Already caused intent mismatch ("rtm billing software", "transitional care management software") |
| india, chennai, philippines, canada, australia, uk | Wrong market |
| medical billing company in pakistan | Mostly Pakistani job seekers and local businesses, not US buyers. Our offshore delivery is covered by "offshore medical billing company" and "outsourcing" terms instead |
| ccm vs bauer, ccm hockey, ccm vs pmp, ccm vs dcm | Unrelated meanings of "CCM" |
| case management services for seniors / homeless / disabilities | Social services, not physician-billed care management |
| for sale (company for sale, practice for sale) | Business buyers |
| zendesk hipaa, patient accounting service center llc | Off-topic queries we already get impressions for. Ignore |

---

## 5. Cannibalization rules

- **Code page vs article.** Where an article owns a code (99426/99427, 99487/99489, 99490, 99439), the code page stays noindexed (done in #210). Any new code page must check this first.
- **2027 posts vs evergreen code articles.** The 2027 posts own "2027" and "changes". Evergreen code articles get one line and a link to the 2027 post, not a duplicate rate table.
- **APCM.** One article owns APCM billing. The comparison article (`ccm-vs-rpm-vs-pcm`) only compares and links to it.
- **Virtual assistant.** Scheduler and receptionist were merged into `/services/virtual-assistant`. Do not recreate separate pages for "medical scheduler" or "medical receptionist".
- **Medical billing.** The service page owns "services for small practices". The outsourcing guide owns "outsourcing", "cost", and "companies in usa".

---

## 6. Decisions needed from Furqan

1. **APCM as a service.** Demand is real and rising. Options: (a) article only, (b) add APCM to the Care Management category as a 13th service page. Recommendation: (a) now, (b) once we can describe exactly how Zenith staff deliver APCM.
2. **State pages for medical billing (FL, TX, AZ, CA).** Demand exists. Risk: thin doorway pages. Only worth it with real state content (state Medicaid program, major commercial payers, state timely-filing rules). Recommendation: defer until the main medical billing page ranks top 30.
3. **2027 RPM direct-employment rule (effective 2029).** If it requires the billing practice to directly employ RPM staff, outsourced RPM labor needs a different setup by 2029. Recommendation: read the final rule text before writing the 2027 RPM post, so we describe Zenith's model accurately.

---

## 7. Action list, in order

| # | Action | Cluster | Type | Why now |
|---|---|---|---|---|
| 1 | Write "CCM billing guidelines 2027" | A | New article | Effective Jan 1. Autocomplete flips to 2027 in January |
| 2 | Write "RPM and RTM changes 2027" | A | New article | Same window. Initiating visit rule affects every new RPM patient |
| 3 | Write "APCM billing codes G0556, G0557, G0558" | C | New article | High demand, zero coverage |
| 4 | Refresh `cpt-99490-2026`, `cpt-99426-99427-pcm-time-requirements` and `cpt-99490-documentation-checklist` for 2027 | B | Update | Where our code impressions land today. Stale year = lost clicks in January |
| 5 | Add APCM to `ccm-vs-rpm-vs-pcm` | C | Update | Already our top impression page ("ccm tcm rpm") |
| 6 | Add consent template and chronic condition list to the two existing articles | D | Update | Easy SERPs, natural backlink and lead magnets |
| 7 | Retarget `/services/medical-billing` to "medical billing services for small practices" | F | Update | High demand, beatable SERP |
| 8 | Retarget `/services/virtual-assistant` to "virtual assistant for medical office" + BAA proof | I | Update | Weakest SERP of all (gig listings) |
| 9 | Retarget `/services/provider-credentialing` to "credentialing services for physicians" | H | Update | Already position 15 |
| 10 | Add code pages 99445, 99470 (then 98984 to 98986) | B | New code pages | New codes, thin competition |

Each new or updated page still goes through `searchfit-seo:on-page-seo` and `searchfit-seo:schema-markup` before it ships.

---

## 8. Sources

- Google Search Console, `sc-domain:thezcs.com`, pulled 2026-12-15 via NotFair (US filter)
- Google Autocomplete, `suggestqueries.google.com`, `gl=us`, pulled 2026-12-15
- CY 2027 PFS coverage: [Holland & Knight](https://www.hklaw.com/en/insights/publications/2026/11/cms-issues-cy-2027-medicare-physician-fee-schedule-final-rule), [Goodwin](https://www.goodwinlaw.com/en/insights/publications/2026/12/alerts-hltc-key-takeaways-cy-2027-medicare-physician-fee-schedule), [Prevounce](https://blog.prevounce.com/2027-physician-fee-schedule-final-rule-whats-changing-for-rpm-what-isnt-and-what-could-still-change), [Health Recovery Solutions](https://www.healthrecoverysolutions.com/blog/2027-medicare-physician-fee-schedule-final-rule-rpm-ccm), [HealthARC](https://www.healtharc.io/blogs/billing-rules-for-cpt-99490-other-chronic-care-management-codes)
- APCM: [CMS APCM page](https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/advanced-primary-care-management-services), [AAFP APCM coding](https://www.aafp.org/family-physician/practice-and-career/getting-paid/coding/advanced-primary-care-management)
- SERP checks: [AAFP CCM](https://www.aafp.org/family-physician/practice-and-career/getting-paid/coding/chronic-care-management), [ThoroughCare CCM companies](https://www.thoroughcare.net/blog/chronic-care-management-companies), [ZipDo CCM outsourcing list](https://zipdo.co/service/chronic-care-management-outsourcing/), [AMA on billing vendors](https://ama-assn.org/practice-management/private-practices/third-party-billing-vendors-can-boost-private-practice)
