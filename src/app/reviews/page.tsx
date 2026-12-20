import type { Metadata } from "next";
import Link from "next/link";
import { Star, Quote, ExternalLink, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { REVIEWS } from "@/lib/content-data";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Client Reviews & Testimonials",
  description:
    "Read 5-star reviews from homeowners across Bilston, Wolverhampton, Dudley, Walsall, Sedgley & Tipton who trusted Bhuvi Private Ltd with their gardens.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Kind Words From Our Clients"
        description="Real feedback from families and property owners across the Black Country and West Midlands."
        breadcrumbs={[{ label: "Reviews" }]}
      >
        <div className="inline-flex items-center gap-3 rounded-full bg-white/10 border border-white/20 px-5 py-2.5 text-sm text-white backdrop-blur-sm">
          <div className="flex gap-0.5 text-gold-light">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span className="font-semibold">5.0 Average Rating</span>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {REVIEWS.map((rev) => (
              <article key={rev.id} className="card-luxury p-7 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-forest-100" />
                </div>
                <p className="text-sm text-charcoal-muted leading-relaxed flex-1">
                  &ldquo;{rev.text}&rdquo;
                </p>
                <div className="mt-6 pt-4 border-t border-stonecream-border/70">
                  <div className="font-serif text-lg font-bold text-forest-900">
                    {rev.name}
                  </div>
                  <div className="text-xs text-charcoal-light mt-0.5">
                    {rev.service} · {rev.town} · {rev.date}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-white border border-stonecream-border p-8 sm:p-10 text-center max-w-2xl mx-auto shadow-soft">
            <h2 className="font-serif text-2xl font-bold text-forest-900">
              Loved Your Garden Transformation?
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Leave us a review on Google — your feedback helps local neighbours choose with confidence.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href={SITE_CONFIG.socials.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-forest"
              >
                Review Us on Google <ExternalLink className="h-4 w-4" />
              </a>
              <Link href="/quote" className="btn-gold">
                Get a Free Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
