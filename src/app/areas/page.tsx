import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { AREAS } from "@/lib/areas-data";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Areas We Cover | Bilston, Wolverhampton, Dudley, Walsall & West Midlands",
  description:
    "Bhuvi Private Ltd provides landscaping, patios, turfing & garden maintenance across Bilston, Wolverhampton, Dudley, Walsall, West Bromwich, Sedgley & Tipton.",
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Local Coverage"
        title="Areas We Cover Across the West Midlands"
        description={`Headquartered at ${SITE_CONFIG.address.full}, our friendly local landscaping teams serve homes and businesses throughout the Black Country.`}
        breadcrumbs={[{ label: "Areas We Cover" }]}
      />

      <section className="py-20">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/areas/${area.slug}`}
              className="group card-luxury p-7 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-50 text-forest group-hover:bg-forest group-hover:text-gold-light transition-colors">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-stonecream px-3 py-1 text-xs font-semibold text-forest-900">
                  {area.postcodes}
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-forest-900 group-hover:text-forest">
                {area.name}
              </h2>
              <p className="mt-1 text-xs text-leaf-700 font-medium">{area.distance}</p>
              <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                {area.tagline}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:gap-2.5 transition-all">
                View local services <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
