import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TEAM_MEMBERS } from "@/lib/content-data";

export const metadata: Metadata = {
  title: "Our Team | Experienced Landscaping Specialists",
  description:
    "Meet the dedicated leadership and skilled landscaping professionals behind Bhuvi Private Ltd in Bilston and the West Midlands.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our People"
        title="The Dedicated Team Behind Every Garden"
        description="Friendly, punctual, and deeply proud of our craft — get to know the people bringing Bhuvi Private Ltd gardens to life."
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Our Team" },
        ]}
      />

      <section className="py-20">
        <div className="container-luxury">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={idx}
                className="card-luxury overflow-hidden flex flex-col bg-white"
              >
                <div className="aspect-[4/5] overflow-hidden bg-forest-50">
                  {member.isDirector ? (
                    <div className="h-full w-full bg-gradient-to-br from-forest via-forest-700 to-forest-900 flex flex-col items-center justify-center text-center p-6">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold/60 bg-white/10 font-serif text-3xl font-bold text-gold-light">
                        BM
                      </div>
                      <span className="mt-4 text-xs uppercase tracking-[0.2em] text-gold-light/90">
                        Founder &amp; Director
                      </span>
                    </div>
                  ) : (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-center"
                    />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="font-serif text-xl font-bold text-forest-900">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-leaf-700">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                    {member.bio}
                  </p>
                  {member.isDirector && (
                    <Link
                      href="/about/director"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
                    >
                      Read Director Profile <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-forest text-white p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                Passionate About Horticulture &amp; Craft?
              </h3>
              <p className="mt-2 text-stonecream/85">
                We&apos;re always glad to hear from skilled landscapers, gardeners, and enthusiastic apprentices.
              </p>
            </div>
            <Link href="/careers" className="btn-gold shrink-0">
              View Careers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
