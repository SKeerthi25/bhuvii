import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X, ShieldCheck, Award, Leaf, FileText } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Why Choose Us | Guarantees, Insurance & Eco Standards",
  description:
    "See why homeowners across Bilston, Wolverhampton & the West Midlands choose Bhuvi Private Ltd for transparent quotes, 5-year guarantees, and eco-friendly landscaping.",
};

const COMPARISON = [
  { feature: "Free on-site consultation & measured quote", bhuvi: true, typical: "Often charged / vague" },
  { feature: "Itemised fixed-price written quotation", bhuvi: true, typical: "Rough verbal estimate" },
  { feature: "5-year structural workmanship guarantee", bhuvi: true, typical: "Limited or none" },
  { feature: "Full public liability insurance & UK Ltd company", bhuvi: true, typical: "Varies" },
  { feature: "Compacted MOT Type 1 sub-base & full mortar bed", bhuvi: true, typical: "Spot-bed shortcuts" },
  { feature: "Peat-free composts & eco green-waste recycling", bhuvi: true, typical: "Standard landfill mix" },
  { feature: "Tidy daily site clean-up & direct communication", bhuvi: true, typical: "Inconsistent" },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Bhuvi Standard"
        title="Why Homeowners & Businesses Choose Bhuvi Private Ltd"
        description="Honest pricing, properly engineered foundations, full UK insurance, and a genuine commitment to sustainable British gardens."
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Why Choose Us" },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { icon: Award, title: "5-Year Guarantee", desc: "Peace of mind across all structural patios, driveways, fencing & pond liners." },
            { icon: ShieldCheck, title: "Fully Insured", desc: "Registered England & Wales Ltd company (17431461) with full liability cover." },
            { icon: FileText, title: "Free Itemised Quotes", desc: "No surprise add-ons — every cost, material, and timescale explained clearly." },
            { icon: Leaf, title: "Eco-Friendly Ethos", desc: "Peat-free planting, permeable SuDS drainage, and responsible waste recycling." },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl bg-stonecream-light border border-stonecream-border p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-gold-light mb-4">
                <item.icon className="h-6 w-6" />
              </div>
              <h2 className="font-serif text-xl font-bold text-forest-900">{item.title}</h2>
              <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="container-luxury max-w-4xl">
          <div className="text-center mb-10">
            <span className="section-eyebrow">Side-by-Side</span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
              How We Compare
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl border border-stonecream-border shadow-card bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-forest-900 text-white text-sm">
                    <th className="py-4 px-6 font-serif text-base">Standard / Benefit</th>
                    <th className="py-4 px-6 text-center text-gold-light font-semibold">Bhuvi Private Ltd</th>
                    <th className="py-4 px-6 text-center text-stonecream/75 font-medium">Typical Contractor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stonecream-border text-sm">
                  {COMPARISON.map((row) => (
                    <tr key={row.feature} className="hover:bg-stonecream-light/60">
                      <td className="py-4 px-6 font-medium text-forest-900">{row.feature}</td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-leaf/20 text-leaf-700">
                          <Check className="h-4 w-4" />
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center text-charcoal-light">
                        <span className="inline-flex items-center gap-1.5 text-xs">
                          <X className="h-3.5 w-3.5 text-red-400" />
                          {row.typical}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/quote" className="btn-gold">
              Request Your Free Site Survey <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
