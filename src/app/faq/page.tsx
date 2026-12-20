import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQ_GROUPS } from "@/lib/content-data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ)",
  description:
    "Clear answers about free quotes, guarantees, insurance, booking lead times, maintenance plans, and eco-friendly landscaping at Bhuvi Private Ltd.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Frequently Asked Questions"
        description="Everything you need to know about our quotes, workmanship guarantees, insurance, and seasonal garden care."
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className="py-20 bg-white">
        <div className="container-luxury max-w-4xl space-y-12">
          {FAQ_GROUPS.map((group) => (
            <div key={group.topic}>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900 mb-5">
                {group.topic}
              </h2>
              <FaqAccordion items={group.items} />
            </div>
          ))}

          <div className="rounded-3xl bg-stonecream border border-stonecream-border p-8 text-center">
            <h3 className="font-serif text-2xl font-bold text-forest-900">
              Still Have a Question?
            </h3>
            <p className="mt-2 text-sm text-charcoal-muted">
              Our friendly team in Bilston is always happy to help with no pressure.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-forest">
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/quote" className="btn-gold">
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
