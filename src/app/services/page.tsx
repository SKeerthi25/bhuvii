import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SERVICES } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Our Services | 12 Landscaping & Garden Solutions",
  description:
    "Explore all 12 landscaping services from Bhuvi Private Ltd: garden design, turfing, patios, decking, fencing, planting, artificial grass, lighting, ponds, driveways & maintenance.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Full-Service Landscaping & Garden Care"
        description="Twelve specialist services crafted to transform, build, and preserve residential and commercial outdoor spaces across the West Midlands."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="py-20">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group card-luxury overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-forest-900">
                  <img
                    src={svc.heroImage}
                    alt={svc.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest">
                    {svc.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="font-serif text-xl font-bold text-forest-900 group-hover:text-forest transition-colors">
                    {svc.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted flex-1">
                    {svc.summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-stonecream-border/70 flex items-center justify-between">
                    <span className="text-xs font-semibold text-leaf-700">
                      {svc.priceGuide}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:gap-2.5 transition-all">
                      View Service <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-forest text-white p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                Not sure which combination suits your garden?
              </h3>
              <p className="mt-2 text-stonecream/85">
                Book a free on-site walkthrough in Bilston, Wolverhampton, Dudley, Walsall or nearby.
              </p>
            </div>
            <Link href="/quote" className="btn-gold shrink-0">
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
