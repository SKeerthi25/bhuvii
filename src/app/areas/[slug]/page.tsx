import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { AREAS, getAreaBySlug } from "@/lib/areas-data";
import { SERVICES } from "@/lib/services-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return { title: "Area Not Found" };
  return {
    title: area.metaTitle,
    description: area.metaDescription,
  };
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${area.postcodes} · ${area.distance}`}
        title={`Landscaping & Garden Services in ${area.name}`}
        description={area.tagline}
        breadcrumbs={[
          { label: "Areas We Cover", href: "/areas" },
          { label: area.name },
        ]}
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/quote" className="btn-gold">
            Free Quote in {area.name} <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={`tel:${SITE_CONFIG.phone}`} className="btn-outline-light">
            <Phone className="h-4 w-4" /> {SITE_CONFIG.phoneFormatted}
          </a>
        </div>
      </PageHero>

      <section className="py-20 bg-white">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-forest-900">
                Trusted Local Landscapers in {area.name} ({area.postcodes})
              </h2>
              <p className="mt-4 text-base text-charcoal-muted leading-relaxed">
                {area.intro}
              </p>
              <p className="mt-4 text-base text-charcoal-muted leading-relaxed">
                {area.localNotes}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-stonecream-light border border-stonecream-border p-6">
                <h3 className="font-serif text-xl font-bold text-forest-900 mb-3">
                  Popular Services in {area.name}
                </h3>
                <ul className="space-y-2.5 text-sm text-charcoal-muted">
                  {area.popularServices.map((ps) => (
                    <li key={ps} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                      {ps}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-forest-50 border border-forest-100 p-6">
                <h3 className="font-serif text-xl font-bold text-forest-900 mb-3">
                  Neighbourhoods We Serve
                </h3>
                <ul className="space-y-2.5 text-sm text-charcoal-muted">
                  {area.nearbyLandmarks.map((n) => (
                    <li key={n} className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-leaf-600 shrink-0" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-forest-900 mb-5">
                All Services Available in {area.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="flex items-center justify-between rounded-xl border border-stonecream-border px-4 py-3 text-sm font-medium text-charcoal hover:border-forest/40 hover:text-forest hover:bg-stonecream-light transition-colors"
                  >
                    {svc.title}
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="overflow-hidden rounded-3xl border border-stonecream-border shadow-soft aspect-[4/3] bg-forest-50">
              <iframe
                title={`Map of ${area.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  `${area.name}, West Midlands, UK`
                )}&output=embed`}
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>

            <div className="rounded-3xl bg-forest text-white p-7">
              <h3 className="font-serif text-xl font-bold">Nearby Areas</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {AREAS.filter((a) => a.slug !== area.slug).map((other) => (
                  <Link
                    key={other.slug}
                    href={`/areas/${other.slug}`}
                    className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium hover:bg-gold hover:text-forest-900 transition-colors"
                  >
                    {other.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
