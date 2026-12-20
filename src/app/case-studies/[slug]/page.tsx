import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Quote } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { CASE_STUDIES } from "@/lib/content-data";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return { title: "Case Study Not Found" };
  return { title: cs.title, description: cs.excerpt };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${cs.location} · ${cs.duration}`}
        title={cs.title}
        description={cs.excerpt}
        image={cs.heroImage}
        breadcrumbs={[
          { label: "Case Studies", href: "/case-studies" },
          { label: cs.location },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="container-luxury max-w-4xl space-y-12">
          <BeforeAfterSlider beforeSrc={cs.beforeImage} afterSrc={cs.afterImage} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 rounded-2xl bg-stonecream p-6 border border-stonecream-border text-sm">
            <div>
              <div className="text-xs uppercase tracking-wider text-charcoal-light">Scope</div>
              <div className="mt-1 font-semibold text-forest-900">{cs.service}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-charcoal-light">Duration</div>
              <div className="mt-1 font-semibold text-forest-900">{cs.duration}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-charcoal-light">Guide Investment</div>
              <div className="mt-1 font-semibold text-forest-900">{cs.budgetBand}</div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <span className="section-eyebrow">01 · The Challenge</span>
              <p className="mt-3 text-base text-charcoal-muted leading-relaxed">{cs.challenge}</p>
            </div>
            <div>
              <span className="section-eyebrow">02 · Our Solution</span>
              <p className="mt-3 text-base text-charcoal-muted leading-relaxed">{cs.solution}</p>
            </div>
            <div>
              <span className="section-eyebrow">03 · The Result</span>
              <p className="mt-3 text-base text-charcoal-muted leading-relaxed">{cs.result}</p>
            </div>
          </div>

          <div className="rounded-3xl bg-forest-50 border border-forest-100 p-8">
            <h3 className="font-serif text-xl font-bold text-forest-900 mb-4">Project Highlights</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-charcoal-muted">
              {cs.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <blockquote className="rounded-3xl bg-forest-900 text-white p-8 sm:p-10">
            <Quote className="h-8 w-8 text-gold-light mb-3 opacity-80" />
            <p className="font-serif italic text-xl sm:text-2xl leading-relaxed">
              &ldquo;{cs.clientQuote.text}&rdquo;
            </p>
            <footer className="mt-4 text-sm text-stonecream/80">
              — {cs.clientQuote.author}, {cs.clientQuote.town}
            </footer>
          </blockquote>

          <div className="text-center pt-4">
            <Link href="/quote" className="btn-gold">
              Start a Similar Project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
