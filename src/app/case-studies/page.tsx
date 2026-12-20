import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CASE_STUDIES } from "@/lib/content-data";

export const metadata: Metadata = {
  title: "Case Studies | Detailed Garden Transformation Stories",
  description:
    "Read 3 in-depth landscaping case studies showing the challenge, design solution, and lasting results across Bilston, Wolverhampton & Walsall.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Stories"
        title="Case Studies"
        description="Go behind the scenes of three complete transformations — from initial challenge and engineering solution to finished outdoor sanctuary."
        breadcrumbs={[{ label: "Case Studies" }]}
      />

      <section className="py-20">
        <div className="container-luxury space-y-12">
          {CASE_STUDIES.map((cs, idx) => (
            <article
              key={cs.slug}
              className="card-luxury overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <img
                  src={cs.heroImage}
                  alt={cs.title}
                  className="h-full w-full min-h-[300px] object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-700">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {cs.location}
                  </span>
                  <span>·</span>
                  <span>{cs.duration}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-forest-900">
                  {cs.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-charcoal-muted leading-relaxed">
                  {cs.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-xs text-charcoal-light">
                  <span className="rounded-full bg-stonecream px-3 py-1.5 font-medium">
                    {cs.service}
                  </span>
                  <span className="rounded-full bg-gold-soft px-3 py-1.5 font-semibold text-forest-900">
                    Guide: {cs.budgetBand}
                  </span>
                </div>
                <div className="mt-8">
                  <Link href={`/case-studies/${cs.slug}`} className="btn-forest">
                    Read Full Story <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
