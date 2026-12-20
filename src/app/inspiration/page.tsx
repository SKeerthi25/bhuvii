import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { INSPIRATION_IDEAS } from "@/lib/content-data";

export const metadata: Metadata = {
  title: "Garden Design Ideas & Seasonal Lookbook",
  description:
    "Explore seasonal landscaping inspiration for UK gardens — spring pollinator beds, summer cedar terraces, autumn sandstone, and twilight winter lighting.",
};

export default function InspirationPage() {
  return (
    <>
      <PageHero
        eyebrow="Seasonal Lookbook"
        title="Garden Design Ideas & Inspiration"
        description="Curated moods, planting pairings, and hard-landscaping ideas tailored for four-season British outdoor living."
        breadcrumbs={[{ label: "Garden Ideas" }]}
      />

      <section className="py-20">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-2 gap-8">
          {INSPIRATION_IDEAS.map((idea) => (
            <article key={idea.title} className="card-luxury overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden bg-forest-900">
                <img
                  src={idea.image}
                  alt={idea.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-4 py-1 text-xs font-semibold uppercase tracking-wider text-forest-900">
                  {idea.season}
                </span>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h2 className="font-serif text-2xl font-bold text-forest-900">
                  {idea.title}
                </h2>
                <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                  {idea.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {idea.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-stonecream px-3 py-1 text-xs font-medium text-forest-900"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="container-luxury mt-14 text-center">
          <Link href="/quote" className="btn-gold">
            Bring Your Idea to Life <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
