# Keyword to URL Map

> **Superseded 2026-12-15 by [`KEYWORD_RESEARCH.md`](KEYWORD_RESEARCH.md).** Kept for history only.

**Site:** https://thezcs.com/
**Date:** 2026-10-16
**Data sources:** SEO content workbook, existing `07-seo-and-aiseo-plan.md`, manual competitor research, site inspection. No paid keyword tool data available; search volumes are estimates from the SEO plan doc and should be validated with Google Keyword Planner or Semrush once account access exists.

---

## 1. Commercial Keywords (High Intent, High Value)

### Cluster: Chronic Care Management (CCM)

| Primary Keyword | Secondary / Semantic | Intent | Target URL | Existing? | Priority |
|---|---|---|---|---|---|
| chronic care management services | CCM services, outsourced CCM, CCM vendor | Commercial | `/services/chronic-care-management` | Yes | **Critical** |
| outsourced chronic care management | outsource CCM, CCM outsourcing company | Commercial | `/services/chronic-care-management` | Yes | **Critical** |
| chronic care management company | CCM company, CCM provider | Commercial | `/` (homepage) | Yes | High |
| ccm services for physicians | CCM for medical practices, physician CCM | Commercial | `/services/chronic-care-management` | Yes | High |
| chronic care management for primary care | CCM primary care, primary care CCM services | Commercial | `/who-we-serve/primary-care` | Yes | High |
| chronic care management internal medicine | CCM internal medicine | Commercial | `/who-we-serve/internal-medicine` | Yes | Medium |
| chronic care management geriatrics | CCM geriatric practices, CCM elderly | Commercial | `/who-we-serve/geriatrics` | Yes | Medium |
| hipaa compliant ccm service | HIPAA CCM vendor | Commercial/Trust | `/hipaa-compliance` | Yes | Medium |
| ccm roi calculator | CCM revenue calculator, CCM reimbursement calculator | Commercial | `/roi-calculator` | Yes | High |

### Cluster: Care Management Programs (PCM, RPM, RTM, TCM)

| Primary Keyword | Secondary / Semantic | Intent | Target URL | Existing? | Priority |
|---|---|---|---|---|---|
| principal care management services | PCM services, PCM outsourcing | Commercial | `/services/principal-care-management` | Yes | Medium |
| remote patient monitoring services | RPM services, RPM outsourcing | Commercial | `/services/remote-patient-monitoring` | Yes | High |
| remote therapeutic monitoring services | RTM services | Commercial | `/services/remote-therapeutic-monitoring` | Yes | Medium |
| transitional care management services | TCM services, post-discharge care management | Commercial | `/services/transitional-care-management` | Yes | Medium |
| care management services for medical practices | care management outsourcing | Commercial | `/services/care-management` | Yes | High |

### Cluster: Revenue Cycle Management (RCM)

| Primary Keyword | Secondary / Semantic | Intent | Target URL | Existing? | Priority |
|---|---|---|---|---|---|
| medical billing services | medical billing outsourcing, physician billing | Commercial | `/services/medical-billing` | Yes | High |
| medical coding services | medical coding support, coding outsourcing | Commercial | `/services/medical-coding` | Yes | High |
| provider credentialing services | payer enrollment, insurance credentialing | Commercial | `/services/provider-credentialing` | Yes | Medium |
| medical accounts receivable follow-up | AR follow-up services, denial management | Commercial | `/services/accounts-receivable` | Yes | Medium |
| revenue cycle management services | RCM outsourcing, RCM for physicians | Commercial | `/services/revenue-cycle-management` | Yes | High |

### Cluster: Virtual Staffing

| Primary Keyword | Secondary / Semantic | Intent | Target URL | Existing? | Priority |
|---|---|---|---|---|---|
| virtual medical staffing services | remote medical staff, healthcare virtual staffing | Commercial | `/services/virtual-staffing` | Yes | High |
| remote medical scribe services | virtual scribe, clinical documentation support | Commercial | `/services/medical-scribe` | Yes | Medium |
| medical scheduling services | remote appointment scheduler | Commercial | `/services/medical-scheduler` | Yes | Medium |
| virtual medical receptionist | remote front desk, patient call routing | Commercial | `/services/medical-receptionist` | Yes | Medium |
| patient care coordinator services | care coordination outsourcing | Commercial | `/services/patient-care-coordinator` | Yes | Medium |
| healthcare virtual assistant services | virtual assistant for medical practice | Commercial | `/services/virtual-assistant` | Yes | Medium |

---

## 2. Informational Keywords (Research Intent, Blog Targets)

### Existing Blog Content

| Primary Keyword | Target URL | Existing? | Quality | Priority |
|---|---|---|---|---|
| cpt 99490 reimbursement 2026 | `/resources/cpt-99490-2026` | Yes | Good, needs freshness update | High |
| in-house vs outsourced ccm | `/resources/in-house-vs-outsourced-ccm` | Yes | Good | High |
| hipaa checklist outsourced ccm | `/resources/hipaa-checklist-outsourced-ccm` | Yes | Good | Medium |

### Planned New Content (Priority Order)

| Primary Keyword | Proposed URL | Intent | Priority | Justification |
|---|---|---|---|---|
| ccm vs rpm vs pcm | `/resources/ccm-vs-rpm-vs-pcm` | Informational/Comparison | **Critical** | Searchers comparing programs need a clear differentiator; drives traffic to all care management service pages |
| how does chronic care management billing work | `/resources/how-ccm-billing-works` | Informational | **Critical** | Core buyer question; positions Zenith as the expert who explains the answer |
| ccm patient consent requirements | `/resources/ccm-consent-requirements` | Informational | High | Compliance-focused query from practice managers actively setting up CCM |
| 99439 vs 99490 | `/resources/cpt-99439-vs-99490` | Informational | High | Specific billing question indicating active CCM research |
| ccm time tracking requirements | `/resources/ccm-time-tracking-requirements` | Informational | High | Audit-anxiety query from practices running or considering CCM |
| medical billing outsourcing guide | `/resources/medical-billing-outsourcing-guide` | Informational | High | Supports RCM service line, broader audience than CCM-only content |
| remote patient monitoring setup guide | `/resources/rpm-setup-guide` | Informational | Medium | Supports RPM service page, smaller audience |
| virtual medical staffing benefits | `/resources/virtual-medical-staffing-benefits` | Informational | Medium | Supports staffing service line |
| chartspan alternatives 2026 | `/resources/chartspan-alternatives` | Comparison | High | Competitor-comparison query, strong commercial intent |
| ccm under medicare advantage | `/resources/ccm-medicare-advantage` | Informational | Medium | Addresses a common confusion point; niche audience |

---

## 3. Potential Keyword Cannibalization Issues

| Risk | Pages | Assessment | Action |
|---|---|---|---|
| "chronic care management services" | Homepage vs `/services/chronic-care-management` | Low risk: homepage targets "chronic care management company" (brand/entity); service page targets "chronic care management services" (specific service query) | Monitor in GSC. If both pages compete, add `canonical` or consolidate homepage CCM copy into a brief mention with link. |
| "care management services" | `/services/care-management` (category hub) vs individual service pages (CCM, PCM, etc.) | Low risk: category hub targets the umbrella term; individual pages target specific programs | Ensure category hub links prominently to all child pages. Do not optimize category hub for specific program keywords. |
| "revenue cycle management" | `/services/revenue-cycle-management` (category) vs `/services/medical-billing` et al. | Low risk: same hierarchy pattern as care management | Keep RCM category as overview; child pages target specific services |

---

## 4. Missing Pages / Content Gaps

| Search Intent | Current Coverage | Recommended Action | Priority |
|---|---|---|---|
| "CCM vs RPM vs PCM comparison" | No dedicated page | Create comparison article at `/resources/ccm-vs-rpm-vs-pcm` | **Critical** |
| "How does CCM billing work" | Partially in CPT 99490 article | Create dedicated guide at `/resources/how-ccm-billing-works` | **Critical** |
| "CCM consent documentation" | Not covered | Create guide at `/resources/ccm-consent-requirements` | High |
| "Medical billing outsourcing guide" | No RCM-focused blog content | Create at `/resources/medical-billing-outsourcing-guide` | High |
| "ChartSpan alternative" | Not covered | Create comparison at `/resources/chartspan-alternatives` | High |
| Case study / social proof | No case studies | Create when real client data available; consider anonymized workflow story | Medium (blocked by real data) |
| State-specific CCM pages (FL, TX, CA, AZ) | Not covered | Defer to Month 3+ per existing SEO plan; avoid thin doorway pages | Low (deferred) |

---

## 5. URL Discrepancies: Workbook vs Live Site

The SEO content workbook uses URL structures that differ from the live site. The live site's URLs are correct and should not be changed.

| Workbook URL | Live Site URL | Action |
|---|---|---|
| `/care-management-monitoring/` | `/services/care-management` | No change needed; live URL is better (shorter, under /services/) |
| `/chronic-care-management/` | `/services/chronic-care-management` | No change; /services/ prefix is correct for hierarchy |
| `/medical-billing/` | `/services/medical-billing` | No change |
| `/who-we-serve/` (as a page) | No dedicated /who-we-serve index page | Consider adding if the three specialty pages need a parent hub; low priority |
| `/privacy-policy/` | `/privacy` | No change; shorter URL is fine |
| `/hipaa/` | `/hipaa-compliance` + `/hipaa-statement` | No change; two pages serving different intents |

---

## 6. Keyword Monitoring Setup

Once GSC is verified, track these keyword clusters in a spreadsheet or tool:

**Tier 1 (check weekly):**
- chronic care management services
- outsourced chronic care management
- medical billing services
- virtual medical staffing
- CCM ROI calculator
- remote patient monitoring services

**Tier 2 (check biweekly):**
- Each individual service name (PCM, RTM, TCM, coding, credentialing, etc.)
- CPT 99490 reimbursement
- in-house vs outsourced CCM

**Tier 3 (check monthly):**
- Long-tail blog keywords (consent requirements, time tracking, billing guide)
- Brand queries (Zenith Care Solutions, thezcs.com)
- Competitor comparison queries (ChartSpan alternatives)
