import Link from "next/link";
import type { Metadata } from "next";
import { Activity, Receipt, Users } from "lucide-react";
import { pageMetadata, JsonLd, breadcrumbLd } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { HeroPanel } from "@/components/hero-panel";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ServiceGrid } from "@/components/service-grid";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CPT_RATES } from "@/lib/roi";
import { servicesByCategory, categoryMeta, type Service, SERVICE_TAGS } from "@/lib/services";
import { ResourceLinks } from "@/components/resource-links";

const PATH = "/services";

export const metadata: Metadata = pageMetadata({
  path: PATH,
});

const rpm = servicesByCategory("rpm");
const rcm = servicesByCategory("rcm");
const staffing = servicesByCategory("staffing");

export default function ServicesOverviewPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Services", path: PATH },
        ])}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: PATH },
        ]}
      />

      <PageHero
        visual={
          <HeroPanel
            heading="Three service lines"
            items={[categoryMeta.rpm, categoryMeta.rcm, categoryMeta.staffing].map((c) => ({ label: c.label, href: c.href }))}
          />
        }
        title="Capture unbilled revenue and the admin hours you can't hire for."
        primaryCta={{ label: "Book a 15-minute call", href: "/contact" }}
        secondaryCta={{ label: "Estimate your ROI", href: "/roi-calculator" }}
      >
        Zenith runs the care coordination, monitoring, revenue-cycle, and
        administrative work behind Medicare care-management programs, billing
        operations, and remote medical roles, so your practice earns recurring
        revenue and recovers staff time, without adding headcount.
      </PageHero>

      {/* ─── Care Management ─────────────────────────────────────────── */}
      <ServiceCategorySection
        id="remote-patient-monitoring"
        icon={<Activity className="size-5" aria-hidden="true" />}
        label={categoryMeta.rpm.label}
        blurb="Five Medicare programs that reimburse your practice for coordinating, monitoring, and transitioning care. Your practice bills; Zenith delivers the labor."
        services={rpm}
        tone="background"
      />

      {/* ─── RPM comparison table ────────────────────────────────────── */}
      <section className="section-rhythm border-t border-border/60 bg-surface-tint">
        <div className="mx-auto max-w-[90rem] px-6">
          <Reveal className="max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-ink md:text-3xl">
              Which program fits which patient?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body-ink">
              A quick side-by-side of the five care-management programs.
              Reimbursement figures are 2027 Medicare national averages and vary
              by locality and payer.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[46rem] text-left text-sm">
              <thead className="bg-card text-xs text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Program</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Eligibility</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Primary CPT</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Base reimbursement</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Who can bill</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 bg-card text-ink-strong">
                {COMPARISON.map((row) => (
                  <tr key={row.program}>
                    <td className="whitespace-nowrap px-4 py-3 font-medium">
                      <Link
                        href={`/services/${row.slug}`}
                        className="text-brand-accent underline-offset-4 transition-colors hover:text-brand-ink hover:underline"
                      >
                        {row.program}
                      </Link>
                    </td>
                    <td className="px-4 py-3 leading-snug">{row.eligibility}</td>
                    <td className="px-4 py-3 font-mono text-xs leading-snug">{row.codes}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">{row.rate}</td>
                    <td className="px-4 py-3 leading-snug">{row.whoCanBill}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* ─── Revenue Cycle Management ────────────────────────────────── */}
      <ServiceCategorySection
        id="revenue-cycle-management"
        icon={<Receipt className="size-5" aria-hidden="true" />}
        label={categoryMeta.rcm.label}
        blurb="Billing, coding, credentialing, and A/R follow-up handled inside your practice-management system, so more of what you earn is coded right, billed clean, and collected."
        services={rcm}
        tone="background"
      />

      {/* ─── Virtual Staffing & Admin Support ────────────────────────── */}
      <ServiceCategorySection
        id="virtual-staffing"
        icon={<Users className="size-5" aria-hidden="true" />}
        label={categoryMeta.staffing.label}
        blurb="Trained remote medical professionals who absorb the clinical admin that slows your team down, inside your systems, under a signed BAA, at a flat monthly rate."
        services={staffing}
        tone="surface"
      />

      {/* ─── Who we serve: eligibility at a glance ───────────────────── */}
      <section className="section-rhythm border-t border-border/60">
        <div className="mx-auto max-w-[90rem] px-6">
          <Reveal className="max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-ink md:text-3xl">
              Who we serve, at a glance
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body-ink">
              Which practices can offer each service, and which patients can be
              billed. Eligibility is confirmed per patient and per payer at the
              time of service.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[48rem] text-left text-sm">
              <thead className="bg-card text-xs text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Service</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Eligible practices</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Patients who can be billed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 bg-card text-ink-strong">
                {ELIGIBILITY.map((row) => (
                  <tr key={row.service}>
                    <td className="whitespace-nowrap px-4 py-3 font-medium">
                      <Link
                        href={row.href}
                        className="text-brand-accent hover:underline"
                      >
                        {row.service}
                      </Link>
                    </td>
                    <td className="px-4 py-3 leading-snug">{row.practices}</td>
                    <td className="px-4 py-3 leading-snug">{row.billing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <ResourceLinks
        tags={Object.values(SERVICE_TAGS).flat()}
        heading="Guides and resources"
        limit={9}
      />

      {/* ─── Final CTA ───────────────────────────────────────────────── */}
      <section className="border-t border-border/60 bg-background">
        <div className="section-rhythm">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-brand-ink md:text-4xl">
              Not sure which services fit your practice?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-body-ink">
              Book a 15-minute call and we&rsquo;ll map out which programs your
              patients qualify for and which roles would take the most off your
              team, and what it could mean for your monthly revenue.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
              <Button asChild size="cta">
                <Link href="/contact">Book a 15-minute call</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 px-6 text-sm">
                <Link href="/roi-calculator">Estimate your ROI first</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */

function ServiceCategorySection({
  id,
  icon,
  label,
  blurb,
  services,
  tone,
}: {
  id: string;
  icon: React.ReactNode;
  label: string;
  blurb: string;
  services: Service[];
  tone: "background" | "surface";
}) {
  return (
    <section
      id={id}
      className={`section-rhythm scroll-mt-24 ${
        tone === "surface" ? "border-t border-border/60 bg-surface-tint" : ""
      }`}
    >
      <div className="mx-auto max-w-[90rem] px-6">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              {icon}
            </span>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-ink md:text-3xl">
              {label}
            </h2>
          </div>
          <p className="mt-4 text-base leading-relaxed text-body-ink">{blurb}</p>
        </Reveal>

        <ServiceGrid services={services} />
      </div>
    </section>
  );
}

// shortcut: quick-reference eligibility rows from the Who-We-Serve doc, grouped
// by service bar (RCM + Virtual Staffing collapse to one row each). The full,
// per-service detail lives on each /services/<slug> page. Keep in sync if the
// eligibility copy there changes.
const ELIGIBILITY = [
  {
    service: "CCM",
    href: "/services/chronic-care-management#who-we-serve",
    practices: "Family Medicine, Internal Medicine, Geriatrics, General Practice",
    billing: "Medicare Part B, 2+ chronic conditions, 12+ months, documented consent",
  },
  {
    service: "PCM",
    href: "/services/principal-care-management#who-we-serve",
    practices: "Cardiology, Endocrinology, Pulmonology, Nephrology, Neurology, Primary Care",
    billing: "Medicare Part B, 1 high-risk condition, 3+ months",
  },
  {
    service: "RPM",
    href: "/services/remote-patient-monitoring#who-we-serve",
    practices: "Cardiology, Endocrinology, Pulmonology, Nephrology, Primary Care",
    billing: "Medicare Part B, acute/chronic condition, device data, consent",
  },
  {
    service: "RTM",
    href: "/services/remote-therapeutic-monitoring#who-we-serve",
    practices: "Orthopedics, PT/PM&R, Pain Management, Pulmonology",
    billing: "Respiratory/MSK monitoring, FDA-defined device or app, consent",
  },
  {
    service: "TCM",
    href: "/services/transitional-care-management#who-we-serve",
    practices: "Hospitalist, Cardiology, Primary Care, Internal Medicine",
    billing: "Recently discharged patients, contact within 2 business days, visit within 7 to 14 days",
  },
  {
    service: "Revenue Cycle Management",
    href: "#revenue-cycle-management",
    practices: "Any practice, any specialty",
    billing: "Works on existing claims across all payers, not patient-enrolled",
  },
  {
    service: "Virtual Staffing",
    href: "#virtual-staffing",
    practices: "Any practice, any specialty",
    billing: "Administrative and operational support, not a billable program",
  },
];

// shortcut: a curated summary of the RPM services' eligibility/codes/rates,
// hand-kept in sync with lib/services.ts. Upgrade to derive from the registry
// (add whoCanBill + short eligibility/codes fields per service) if the figures
// start drifting from the service pages.
const COMPARISON = [
  {
    program: "CCM",
    slug: "chronic-care-management",
    eligibility: "2+ chronic conditions, 12+ months",
    codes: "99490, 99439, 99487/99489, 99491",
    rate: `~$${CPT_RATES["99490"]}/mo`,
    whoCanBill: "Physician, NP, PA, clinical staff",
  },
  {
    program: "PCM",
    slug: "principal-care-management",
    eligibility: "1 high-risk condition, 3+ months",
    codes: "99424, 99425, 99426, 99427",
    rate: "~$67-$84/mo",
    whoCanBill: "Physician, NP, PA, clinical staff",
  },
  {
    program: "RPM",
    slug: "remote-patient-monitoring",
    eligibility: "Acute/chronic condition + connected device",
    codes: "99453, 99454, 99445, 99457, 99458, 99470",
    rate: "~$135-$175+/mo",
    whoCanBill: "Physician, NP, PA",
  },
  {
    program: "RTM",
    slug: "remote-therapeutic-monitoring",
    eligibility: "Respiratory/MSK condition, app or device",
    codes: "98975, 98976/98977, 98980, 98981",
    rate: "~$75-$140/mo",
    whoCanBill: "Physician, NP, PA, PT, OT, SLP",
  },
  {
    program: "TCM",
    slug: "transitional-care-management",
    eligibility: "Post-discharge, 30-day window",
    codes: "99495, 99496",
    rate: "$212-$289/episode",
    whoCanBill: "Physician, NP, PA",
  },
];
