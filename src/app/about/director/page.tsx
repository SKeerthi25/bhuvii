import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Briefcase, GraduationCap, Leaf, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { DirectorSignature } from "@/components/DirectorSignature";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Meet the Director — ${SITE_CONFIG.director.name}`,
  description: `Meet ${SITE_CONFIG.director.name}, Founder & Director of Bhuvi Private Ltd. Read her personal message, vision, values, and commitment to sustainable landscaping.`,
};

export default function DirectorPage() {
  const d = SITE_CONFIG.director;

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title={`Meet the Director: ${d.name}`}
        description={`${d.role} of ${d.company} — championing thoughtful garden design, honest workmanship, and warm customer care across the West Midlands.`}
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Meet the Director" },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Elegant portrait column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative rounded-3xl bg-stonecream p-6 sm:p-8 border border-stonecream-border shadow-card">
              <div className="relative mx-auto max-w-sm">
                <div className="absolute -inset-3 rounded-3xl border border-gold/60 pointer-events-none" />
                <div className="overflow-hidden rounded-2xl aspect-[3/4] border-4 border-white shadow-xl bg-gradient-to-br from-forest via-forest-700 to-forest-900 flex flex-col items-center justify-center text-center p-8">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-gold/60 bg-white/10 font-serif text-4xl font-bold text-gold-light">
                    BM
                  </div>
                  <div className="mt-6 font-serif text-2xl text-white">
                    {d.name}
                  </div>
                  <div className="mt-1.5 text-xs uppercase tracking-[0.22em] text-gold-light/90">
                    {d.role}
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <h2 className="font-serif text-2xl font-bold text-forest-900">{d.name}</h2>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf-700 mt-1">
                  {d.role} · {d.company}
                </p>
                <p className="mt-3 text-xs text-charcoal-light">
                  Based in {SITE_CONFIG.address.town}, {SITE_CONFIG.address.postcode} · Company No.{" "}
                  {SITE_CONFIG.companyNumber}
                </p>
              </div>
            </div>
          </div>

          {/* Personal Message & Profile */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <span className="section-eyebrow">
                <Sparkles className="h-3.5 w-3.5" /> Message from the Director
              </span>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900 leading-tight">
                A Personal Note About Passion, Craft &amp; Care
              </h3>
              <div className="mt-6 space-y-4 text-base text-charcoal-muted leading-relaxed whitespace-pre-line">
                {d.message}
              </div>

              {/* Signature block */}
              <div className="mt-8 pt-6 border-t border-stonecream-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <DirectorSignature className="w-56 text-forest" />
                  <p className="mt-1 text-sm font-semibold text-forest-900">{d.name}</p>
                  <p className="text-xs text-charcoal-light">{d.role}, {d.company}</p>
                </div>
              </div>
            </div>

            {/* Our Promise Quote Block */}
            <blockquote className="rounded-3xl bg-forest p-8 sm:p-10 text-white shadow-card relative overflow-hidden">
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
                Our Promise
              </div>
              <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-white">
                &ldquo;{d.promise}&rdquo;
              </p>
              <footer className="mt-4 text-sm text-stonecream/80">— {d.name}</footer>
            </blockquote>

            {/* Vision & Values */}
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900">
                Vision, Values &amp; Sustainable Landscaping
              </h3>
              <p className="mt-3 text-charcoal-muted leading-relaxed">{d.vision}</p>
              <div className="mt-6 grid grid-cols-1 gap-4">
                {d.values.map((val) => (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-stonecream-border bg-stonecream-light p-6 flex items-start gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest">
                      <Leaf className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold text-forest-900">
                        {val.title}
                      </h4>
                      <p className="mt-1 text-sm text-charcoal-muted leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Qualifications & Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-stonecream-border bg-stonecream-light p-6">
                <div className="flex items-center gap-2.5 text-forest-900 font-serif text-lg font-bold mb-3">
                  <GraduationCap className="h-5 w-5 text-gold-dark" />
                  Qualifications &amp; Standards
                </div>
                <ul className="space-y-2.5 text-sm text-charcoal-muted">
                  {d.qualifications.map((q, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Award className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-stonecream-border bg-stonecream-light p-6">
                <div className="flex items-center gap-2.5 text-forest-900 font-serif text-lg font-bold mb-3">
                  <Briefcase className="h-5 w-5 text-gold-dark" />
                  Focus &amp; Expertise
                </div>
                <ul className="space-y-2.5 text-sm text-charcoal-muted">
                  {d.experience.map((exp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Award className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Work With Us CTA */}
            <div className="rounded-3xl bg-stonecream border border-stonecream-border p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-forest-900">
                  Work With Us
                </h3>
                <p className="mt-1 text-sm text-charcoal-muted">
                  Arrange a friendly, no-obligation consultation for your garden or grounds.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link href="/quote" className="btn-gold">
                  Get a Free Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn-outline-forest">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
