import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Leaf, ShieldCheck, Sprout, Target, Eye } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us | Our Story, Mission & Sustainability Pledge",
  description:
    "Discover Bhuvi Private Ltd — a Bilston-based UK landscaping company founded by Bhuvaneshwari Madheshwaran, committed to craftsmanship and eco-friendly gardens.",
};

const TIMELINE = [
  {
    period: "The Seed",
    title: "A Passion for Outdoor Sanctuary",
    text: "Born from a deep appreciation of how thoughtful gardens restore calm, connect families, and support British wildlife right at home.",
  },
  {
    period: "1 September 2026",
    title: "Incorporation in England & Wales",
    text: `Bhuvi Private Ltd is formally established in Bilston (Company No. ${SITE_CONFIG.companyNumber}) with a clear mission: transparent pricing and lasting workmanship.`,
  },
  {
    period: "Today",
    title: "Serving the Black Country & West Midlands",
    text: "Delivering full garden design, hard landscaping, turfing, water features, and regular maintenance across Bilston, Wolverhampton, Dudley, Walsall & beyond.",
  },
  {
    period: "Looking Ahead",
    title: "Growing Greener Together",
    text: "Expanding peat-free planting practices, low-emission battery equipment, and trusted long-term commercial and residential partnerships.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Cultivating Gardens With Care, Integrity & Lasting Beauty"
        description="Based in Bilston, West Midlands, Bhuvi Private Ltd blends timeless British garden craft with warm, personal customer care."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="section-eyebrow">Our Story</span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
              Built on Honest Work &amp; Genuine Love for Nature
            </h2>
            <p className="mt-5 text-charcoal-muted leading-relaxed">
              Founded by {SITE_CONFIG.director.name} and incorporated on{" "}
              {SITE_CONFIG.incorporatedDate} (Company No. {SITE_CONFIG.companyNumber}),{" "}
              {SITE_CONFIG.name} was created to give homeowners and businesses across the
              West Midlands a landscaping partner they can truly trust.
            </p>
            <p className="mt-4 text-charcoal-muted leading-relaxed">
              We noticed that too many outdoor projects suffered from vague quotes,
              rushed sub-bases, or poor communication. Our approach flips that standard:
              every project begins by listening carefully, specifying durable materials,
              building with pride, and leaving your property spotless each evening.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about/director" className="btn-forest">
                Meet the Director <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about/team" className="btn-outline-forest">
                Our Team
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-card border border-stonecream-border">
            <img
              src="/images/hero-1.jpg"
              alt="Lush British garden crafted by Bhuvi Private Ltd"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-stonecream">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white p-9 shadow-soft border border-stonecream-border">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-gold-light mb-5">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-forest-900">Our Mission</h3>
            <p className="mt-3 text-charcoal-muted leading-relaxed">
              To design, build, and maintain inspiring outdoor spaces across Bilston,
              Wolverhampton, Dudley, Walsall, and the West Midlands — combining reliable
              engineering, transparent pricing, and attentive service on every visit.
            </p>
          </div>
          <div className="rounded-3xl bg-forest p-9 shadow-card text-white">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-gold-light mb-5">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold">Our Vision</h3>
            <p className="mt-3 text-stonecream/85 leading-relaxed">
              {SITE_CONFIG.director.vision}
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="container-luxury mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
          {[
            { icon: ShieldCheck, ...SITE_CONFIG.director.values[0] },
            { icon: HeartHandshake, ...SITE_CONFIG.director.values[1] },
            { icon: Leaf, ...SITE_CONFIG.director.values[2] },
          ].map((v) => (
            <div
              key={v.title}
              className="rounded-2xl bg-white p-7 border border-stonecream-border shadow-soft"
            >
              <v.icon className="h-7 w-7 text-leaf-600 mb-4" />
              <h4 className="font-serif text-xl font-bold text-forest-900">{v.title}</h4>
              <p className="mt-2.5 text-sm text-charcoal-muted leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container-luxury max-w-4xl">
          <div className="text-center mb-12">
            <span className="section-eyebrow">Our Journey</span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
              Milestones &amp; Growth
            </h2>
          </div>
          <div className="space-y-6 border-l-2 border-forest-100 pl-7 ml-3">
            {TIMELINE.map((t) => (
              <div key={t.period} className="relative">
                <span className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full bg-gold ring-4 ring-white" />
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf-700">
                  {t.period}
                </div>
                <h3 className="mt-1 font-serif text-xl font-bold text-forest-900">
                  {t.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Pledge */}
      <section className="py-20 bg-forest-900 text-white">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              <Sprout className="h-4 w-4" /> Sustainability Pledge
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-tight">
              Landscaping That Gives Back to Nature
            </h2>
            <p className="mt-4 text-stonecream/85 leading-relaxed">
              Every garden is a living micro-habitat. We make thoughtful choices that cut
              waste, conserve water, and welcome bees, butterflies, and garden birds.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stonecream/90">
              {[
                "100% peat-free composts & soil improvers",
                "Pollinator-rich, climate-resilient planting",
                "FSC-certified timber & durable natural stone",
                "SuDS-compliant permeable drainage designs",
                "Responsible green-waste composting & recycling",
                "Growing fleet of quiet battery-powered tools",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <Leaf className="h-4 w-4 text-leaf-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 text-center lg:text-right">
            <Link href="/quote" className="btn-gold">
              Plan an Eco-Friendly Garden <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
