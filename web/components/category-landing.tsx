import Link from "next/link";
import { JsonLd, serviceLd, serviceId, breadcrumbLd, webPageLd } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { HeroPanel } from "@/components/hero-panel";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { TrustStrip } from "@/components/trust-strip";
import { FeatureRows } from "@/components/feature-rows";
import { FaqSection } from "@/components/faq-section";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ServiceGrid } from "@/components/service-grid";
import { ResourceLinks } from "@/components/resource-links";
import { servicesByCategory, categoryMeta, SERVICE_TAGS, type ServiceCategory } from "@/lib/services";
import { categoryContent } from "@/lib/categories";
import { CPT_BASE } from "@/lib/cpt-codes";
import { DENIAL_BASE } from "@/lib/denial-codes";

// Silo: each hub links down to its own code guide (virtual staffing has none).
const CODE_GUIDE: Partial<Record<ServiceCategory, { href: string; label: string }>> = {
  rpm: { href: CPT_BASE, label: "Browse the CPT code guide" },
  rcm: { href: DENIAL_BASE, label: "Browse the claim denial code guide" },
};

/**
 * Category landing page (hub) shared by /care-management,
 * /revenue-cycle-management, and /virtual-staffing. Lists the category's
 * services from the registry and links down to each /services/<slug> page.
 */
export function CategoryLanding({ category }: { category: ServiceCategory }) {
  const c = categoryContent[category];
  const services = servicesByCategory(category);
  const label = categoryMeta[category].label;

  return (
    <>
      <JsonLd
        data={[
          webPageLd({
            path: c.path,
            name: label,
            description: c.metaDescription,
            about: serviceId(c.path),
          }),
          serviceLd({
            name: label,
            description: c.metaDescription,
            path: c.path,
            serviceType: c.serviceType,
          }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: label, path: c.path },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: label, path: c.path },
        ]}
      />

      <PageHero
        visual={
          <HeroPanel
            heading="What is included"
            items={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))}
          />
        }
        title={c.title}
        primaryCta={{ label: "Book a 15-minute call", href: "/contact" }}
        secondaryCta={{ label: "All services", href: "/services" }}
      >
        {c.lead}
      </PageHero>

      <TrustStrip tone="surface" />

      {/* ─── Alternating image + text feature rows ───────────────────── */}
      <FeatureRows items={c.features} />

      {/* ─── Services in this category ───────────────────────────────── */}
      <section className="section-rhythm border-t border-border/60 bg-surface-tint">
        <div className="mx-auto max-w-[90rem] px-6">
          <Reveal className="max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-ink md:text-3xl">
              {label} services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body-ink">
              Explore each program. Every service page details what Zenith
              handles, how it works, who it is for, and who can be billed.
            </p>
          </Reveal>
          <ServiceGrid services={services} />
          {CODE_GUIDE[category] ? (
            <p className="mt-8 text-sm text-muted-foreground">
              Need the detail?{" "}
              <Link
                href={CODE_GUIDE[category]!.href}
                className="font-medium text-brand-accent hover:underline"
              >
                {CODE_GUIDE[category]!.label}
              </Link>
              .
            </p>
          ) : null}
        </div>
      </section>

      <ResourceLinks
        tags={services.flatMap((s) => SERVICE_TAGS[s.slug] ?? [])}
        heading={`${label} resources`}
      />

      {/* ─── FAQ (emits FAQPage JSON-LD) ─────────────────────────────── */}
      <FaqSection
        heading={`${label}: common questions`}
        idPrefix={`${category}-category-faq`}
        path={c.path}
        items={c.faqs}
      />

      {/* ─── Final CTA ───────────────────────────────────────────────── */}
      <section className="border-t border-border/60 bg-background">
        <div className="section-rhythm">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-brand-ink md:text-4xl">
              Not sure which program fits your practice?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-body-ink">
              Book a 15-minute call and we&rsquo;ll map the right programs to
              your patients and workflows, and tell you honestly whether Zenith
              is a fit.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
              <Button asChild size="cta">
                <Link href="/contact">Book a 15-minute call</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 px-6 text-sm">
                <Link href="/roi-calculator">Estimate your ROI</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
