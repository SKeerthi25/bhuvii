import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Tag, Phone } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/lib/services-data";
import { SITE_CONFIG } from "@/lib/site-config";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) return { title: "Service Not Found" };
  return {
    title: `${svc.title} | Bilston, Wolverhampton & West Midlands`,
    description: svc.summary,
    keywords: svc.keywords,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();

  const related = SERVICES.filter((s) => s.slug !== svc.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={svc.category}
        title={svc.title}
        description={svc.summary}
        image={svc.heroImage}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: svc.title },
        ]}
      >
        <div className="flex flex-wrap gap-4">
          <Link href={`/quote?service=${encodeURIComponent(svc.title)}`} className="btn-gold">
            Request Free Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={`tel:${SITE_CONFIG.phone}`} className="btn-outline-light">
            <Phone className="h-4 w-4" /> {SITE_CONFIG.phoneFormatted}
          </a>
        </div>
      </PageHero>

      <section className="py-20 bg-white">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            <div className="overflow-hidden rounded-3xl shadow-card border border-stonecream-border">
              <img
                src={svc.heroImage}
                alt={svc.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-serif text-3xl font-bold text-forest-900">
                About Our {svc.title} Service
              </h2>
              <p className="mt-4 text-base text-charcoal-muted leading-relaxed">
                {svc.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-stonecream-light border border-stonecream-border p-7">
                <h3 className="font-serif text-xl font-bold text-forest-900 mb-4">
                  What&apos;s Included
                </h3>
                <ul className="space-y-3 text-sm text-charcoal-muted">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-forest-50 border border-forest-100 p-7">
                <h3 className="font-serif text-xl font-bold text-forest-900 mb-4">
                  Key Benefits
                </h3>
                <ul className="space-y-3 text-sm text-charcoal-muted">
                  {svc.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900 mb-6">
                Our Process for {svc.shortTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {svc.processSteps.map((st, idx) => (
                  <div
                    key={st.title}
                    className="rounded-2xl border border-stonecream-border bg-white p-6"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Step 0{idx + 1}
                    </span>
                    <h4 className="mt-1 font-serif text-lg font-bold text-forest-900">
                      {st.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-charcoal-muted leading-relaxed">
                      {st.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-forest-900 mb-5">
                Common Questions
              </h3>
              <FaqAccordion items={svc.faqs} />
            </div>
          </div>

          {/* Sticky sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-forest-900 text-white p-7 shadow-card">
              <h3 className="font-serif text-2xl font-bold">Service Snapshot</h3>
              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Tag className="h-5 w-5 text-gold-light shrink-0" />
                  <div>
                    <div className="text-stonecream/70 text-xs">Guide Price</div>
                    <div className="font-semibold text-white">{svc.priceGuide}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-gold-light shrink-0" />
                  <div>
                    <div className="text-stonecream/70 text-xs">Typical Timeline</div>
                    <div className="font-semibold text-white">{svc.timeline}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-gold-light shrink-0" />
                  <div>
                    <div className="text-stonecream/70 text-xs">Assurance</div>
                    <div className="font-semibold text-white">{svc.warranty}</div>
                  </div>
                </div>
              </div>
              <Link
                href={`/quote?service=${encodeURIComponent(svc.title)}`}
                className="btn-gold w-full mt-7"
              >
                Get Free Written Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="mt-3 flex items-center justify-center gap-2 text-sm text-stonecream/90 hover:text-gold-light py-2"
              >
                <Phone className="h-4 w-4" /> {SITE_CONFIG.phoneFormatted}
              </a>
            </div>

            <div className="rounded-3xl border border-stonecream-border bg-stonecream-light p-6">
              <h4 className="font-serif text-lg font-bold text-forest-900 mb-3">
                Explore Other Services
              </h4>
              <ul className="space-y-2 text-sm">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/services/${r.slug}`}
                      className="flex items-center justify-between rounded-xl bg-white px-4 py-3 border border-stonecream-border/70 font-medium text-charcoal hover:text-forest hover:border-forest/30 transition-colors"
                    >
                      {r.title}
                      <ArrowRight className="h-4 w-4 opacity-50" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
