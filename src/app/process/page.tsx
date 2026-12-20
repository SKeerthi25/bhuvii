import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Compass, PenTool, FileCheck, Hammer, Sparkles, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "How We Work | Our 6-Step Landscaping Process",
  description:
    "Discover our calm, transparent process from initial enquiry and free Bilston site survey through design, build, handover, and ongoing garden care.",
};

const STEPS = [
  { num: "01", title: "Friendly Initial Enquiry", desc: "Call, WhatsApp, or complete our quick quote form. Tell us a little about your garden, ideas, and postcode.", icon: Phone },
  { num: "02", title: "Free On-Site Consultation", desc: "We visit your home to take measurements, assess sunlight, drainage, and access, and explore material options together.", icon: Compass },
  { num: "03", title: "Design & Material Direction", desc: "For full redesigns, we shape clear layouts and planting palettes using durable UK stone, porcelain, and FSC timber.", icon: PenTool },
  { num: "04", title: "Itemised Fixed-Price Quote", desc: "You receive a clear written proposal covering every task, material, timeline, and guarantee — zero hidden surprises.", icon: FileCheck },
  { num: "05", title: "Respectful Precision Build", desc: "Our uniformed, insured team arrives on time, builds on proper foundations, and leaves your access tidy every evening.", icon: Hammer },
  { num: "06", title: "Handover & Aftercare Support", desc: "We walk through your finished garden together, provide watering & care guidance, and stay available for seasonal upkeep.", icon: Sparkles },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="From First Conversation to Living Sanctuary"
        description="A calm, well-organised journey designed to make transforming your garden enjoyable and stress-free."
        breadcrumbs={[{ label: "How We Work" }]}
      />

      <section className="py-20 bg-white">
        <div className="container-luxury max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {STEPS.map((s) => (
              <div key={s.num} className="rounded-3xl border border-stonecream-border bg-stonecream-light p-8 flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-forest text-gold-light">
                  <s.icon className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf-700">
                    Step {s.num}
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-bold text-forest-900">
                    {s.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-charcoal-muted leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-forest text-white p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <ShieldCheck className="h-8 w-8 text-gold-light shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-2xl font-bold">Ready for Step 01?</h3>
                <p className="mt-1 text-stonecream/85 text-sm">
                  Book your free site visit today or call {SITE_CONFIG.phoneFormatted} for friendly advice.
                </p>
              </div>
            </div>
            <Link href="/quote" className="btn-gold shrink-0">
              Book Free Consultation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
