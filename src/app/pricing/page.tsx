import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PRICING_PLANS } from "@/lib/content-data";

export const metadata: Metadata = {
  title: "Pricing & Garden Maintenance Plans",
  description:
    "Flexible monthly garden maintenance plans (Basic, Standard, Premium) plus bespoke custom quotes for landscaping projects in the West Midlands.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparent Pricing"
        title="Garden Maintenance Plans & Custom Quotes"
        description="Straightforward monthly plans for effortless year-round upkeep — or ask for a tailored fixed-price quote for any landscaping build."
        breadcrumbs={[{ label: "Pricing & Plans" }]}
      />

      <section className="py-20">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl p-8 sm:p-9 flex flex-col border transition-all ${
                  plan.highlighted
                    ? "bg-forest-900 text-white border-gold shadow-2xl lg:-translate-y-2"
                    : "bg-white text-charcoal border-stonecream-border shadow-soft"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      plan.highlighted
                        ? "bg-gold text-forest-900"
                        : "bg-forest-50 text-forest"
                    }`}
                  >
                    {plan.badge}
                  </span>
                  {plan.highlighted && <Sparkles className="h-5 w-5 text-gold-light" />}
                </div>

                <h2
                  className={`font-serif text-2xl font-bold ${
                    plan.highlighted ? "text-white" : "text-forest-900"
                  }`}
                >
                  {plan.name}
                </h2>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    plan.highlighted ? "text-stonecream/80" : "text-charcoal-muted"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span
                    className={`font-serif text-5xl font-bold ${
                      plan.highlighted ? "text-gold-light" : "text-forest-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-stonecream/70" : "text-charcoal-light"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-7 space-y-3 text-sm flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          plan.highlighted ? "text-gold-light" : "text-leaf-600"
                        }`}
                      />
                      <span
                        className={
                          plan.highlighted ? "text-stonecream/90" : "text-charcoal-muted"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/quote?service=${encodeURIComponent(
                    `Regular Garden Maintenance - ${plan.name}`
                  )}`}
                  className={`mt-8 w-full ${
                    plan.highlighted ? "btn-gold" : "btn-forest"
                  }`}
                >
                  {plan.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-white border border-stonecream-border p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-soft">
            <div className="max-w-2xl">
              <span className="section-eyebrow">Custom Projects &amp; Commercial</span>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-forest-900">
                Need a Bespoke Landscaping or Commercial Grounds Quote?
              </h3>
              <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
                Guide prices above are indicative for standard suburban gardens. Larger
                estates, one-off seasonal clearances, patios, driveways, and commercial
                SLA contracts are quoted individually after a free site visit.
              </p>
            </div>
            <Link href="/quote" className="btn-gold shrink-0">
              Request Custom Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
