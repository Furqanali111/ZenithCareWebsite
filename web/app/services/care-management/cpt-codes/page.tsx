import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata, JsonLd, breadcrumbLd } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CPT_BASE, cptByProgram, cptPath, getCpt, programMeta, type CptProgram } from "@/lib/cpt-codes";
import { PFS_2027, PFS_CHECKED } from "@/lib/pfs-rates";

export const metadata: Metadata = pageMetadata({
  path: CPT_BASE,
  rootOgImage: true,
});

const PROGRAMS: CptProgram[] = ["ccm", "pcm", "rpm", "rtm", "tcm"];

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Care Management", path: "/services/care-management" },
  { name: "CPT Codes", path: CPT_BASE },
];

export default function CptCodesIndexPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />

      <PageHero
        title="CPT codes for Medicare care management, explained."
        primaryCta={{ label: "Book a 15-minute call", href: "/contact" }}
        secondaryCta={{ label: "Care management programs", href: "/services/care-management" }}
      >
        Time thresholds, documentation and common billing mistakes for the codes
        behind CCM, PCM, RPM, RTM and TCM. Your practice bills these codes; Zenith
        supplies the clinical staff time. Educational summaries, not billing
        advice.
      </PageHero>

      <RateTable />

      {PROGRAMS.map((p, i) => {
        const meta = programMeta[p];
        return (
          <section
            key={p}
            className={`section-rhythm border-t border-border/60 ${i % 2 ? "bg-surface-tint" : ""}`}
          >
            <div className="mx-auto max-w-[90rem] px-6">
              <Reveal className="max-w-2xl">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-ink md:text-3xl">
                  {meta.label}
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  <Link
                    href={`/services/${meta.serviceSlug}`}
                    className="font-medium text-brand-accent hover:underline"
                  >
                    How the {meta.label} program works
                  </Link>
                </p>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cptByProgram(p).map((c) => (
                  <li key={c.code}>
                    <Link
                      href={cptPath(c.code)}
                      className="spotlight-edge group flex h-full flex-col rounded-xl border border-border/70 bg-card p-5 transition-[translate,box-shadow,border-color,background-color] hover:-translate-y-0.5 hover:border-[color:var(--color-teal-500)]/40 hover:shadow-lg"
                    >
                      <span className="text-sm font-medium text-brand-accent">
                        CPT {c.code}
                      </span>
                      <span className="mt-1 font-serif text-base font-semibold text-brand-ink group-hover:text-brand-accent">
                        {c.shortTitle}
                      </span>
                      <span className="mt-2 flex-1 text-sm leading-relaxed text-body-ink">
                        {c.time}
                      </span>
                      <span className="mt-3 font-mono text-sm text-muted-foreground">
                        {c.rate}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}

const usd = (n: number) => `$${n.toFixed(2)}`;

function RateTable() {
  return (
    <section id="rates-2027" className="section-rhythm border-t border-border/60">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-ink md:text-3xl">
          2027 Medicare care management reimbursement rates
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-body-ink">
          National payment amounts for calendar year 2027, not adjusted for locality. Your
          actual payment depends on your Medicare locality and payer. Checked {PFS_CHECKED}.
        </p>
        <div
          role="region"
          aria-label="2027 rate table"
          tabIndex={0}
          className="mt-6 overflow-x-auto rounded-xl border border-border"
        >
          <table className="w-full min-w-[34rem] bg-card text-left text-sm">
            <caption className="sr-only">
              2027 Medicare national non-facility and facility rates by CPT code.
            </caption>
            <thead className="text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">CPT</th>
                <th scope="col" className="px-4 py-3 font-semibold">What it covers</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Non-facility</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Facility</th>
              </tr>
            </thead>
            {PFS_2027.map((g) => (
              <tbody key={g.program} className="divide-y divide-border/70 text-ink-strong">
                <tr className="border-t border-border bg-surface-tint">
                  <th scope="colgroup" colSpan={4} className="px-4 py-2 font-semibold text-brand-ink">
                    {g.program}
                  </th>
                </tr>
                {g.rows.map(([code, covers, nonFacility, facility]) => (
                  <tr key={code}>
                    <th scope="row" className="px-4 py-3 font-mono font-medium text-brand-accent">
                      {getCpt(code) ? (
                        <Link href={cptPath(code)} className="underline-offset-2 hover:underline">
                          {code}
                        </Link>
                      ) : (
                        code
                      )}
                    </th>
                    <td className="px-4 py-3 leading-snug">{covers}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{usd(nonFacility)}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">{usd(facility)}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Source: CMS 2027 Physician Fee Schedule final rule relative values and the non-qualifying
          APM conversion factor of $32.6286. Confirm in the{" "}
          <a
            href="https://www.cms.gov/medicare/physician-fee-schedule/search"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-accent hover:underline"
          >
            CMS fee schedule lookup tool
          </a>{" "}
          before you bill.
        </p>
      </div>
    </section>
  );
}
