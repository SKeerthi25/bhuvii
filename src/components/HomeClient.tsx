"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  ShieldCheck,
  Leaf,
  Clock,
  Star,
  MapPin,
  Phone,
  ChevronLeft,
  ChevronRight,
  Quote,
  CheckCircle2,
  Compass,
  PenTool,
  Hammer,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { SERVICES } from "@/lib/services-data";
import { AREAS } from "@/lib/areas-data";
import { PROJECTS, REVIEWS, FAQ_GROUPS } from "@/lib/content-data";
import { AnimatedCounter } from "./AnimatedCounter";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { DirectorSignature } from "./DirectorSignature";
import { FaqAccordion } from "./FaqAccordion";
import { useQuoteModal } from "./SiteShell";

const HERO_SLIDES = [
  {
    src: "/images/hero-1.jpg",
    alt: "Award-quality landscaped British back garden with sandstone patio and pergola at golden hour",
    caption: "Bespoke Garden Design · Bilston & Wolverhampton",
  },
  {
    src: "/images/service-patio.jpg",
    alt: "Natural Indian sandstone dining terrace with ornamental borders",
    caption: "Hand-Laid Patios & Outdoor Living Spaces",
  },
  {
    src: "/images/garden-after.jpg",
    alt: "Modern cedar-fenced family garden with fresh emerald turf",
    caption: "Sustainable Lawns, Fencing & Year-Round Care",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Free Site Consultation",
    desc: "We visit your property, listen closely to your ideas, assess sun, soil & levels, and offer honest advice.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Design & Clear Quote",
    desc: "You receive a tailored concept with material samples and a transparent, itemised fixed-price quotation.",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Expert Craftsmanship",
    desc: "Our punctual, insured team builds your garden with proper foundations, tidy habits, and zero shortcuts.",
    icon: Hammer,
  },
  {
    step: "04",
    title: "Handover & Ongoing Care",
    desc: "We walk through every detail together, share a seasonal care guide, and offer flexible maintenance plans.",
    icon: Sparkles,
  },
];

export function HomeClient() {
  const { openQuote } = useQuoteModal();
  const [slide, setSlide] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const visibleReviews = [
    REVIEWS[reviewIdx % REVIEWS.length],
    REVIEWS[(reviewIdx + 1) % REVIEWS.length],
    REVIEWS[(reviewIdx + 2) % REVIEWS.length],
  ];

  return (
    <>
      {/* 1. Full-screen Hero Slider */}
      <section className="relative min-h-[92vh] lg:min-h-[96vh] flex items-center overflow-hidden bg-forest-900">
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === slide ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={idx !== slide}
          >
            <img
              src={s.src}
              alt={s.alt}
              className={`h-full w-full object-cover ${
                idx === slide ? "animate-ken-burns" : ""
              }`}
            />
          </div>
        ))}
        <div
          className="absolute inset-0 bg-gradient-to-r from-forest-900/90 via-forest-900/65 to-forest-900/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-transparent to-forest-900/40"
          aria-hidden="true"
        />

        <div className="container-luxury relative z-10 pt-28 pb-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-900/45 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
              <Leaf className="h-3.5 w-3.5" />
              {HERO_SLIDES[slide].caption}
            </span>

            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[66px] font-bold text-white leading-[1.08] tracking-tight">
              Transforming Outdoor Spaces Into{" "}
              <span className="italic font-normal text-gold-light">Living Art</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-stonecream/90 leading-relaxed">
              Bespoke garden design, patios, turfing, fencing, and year-round grounds
              care across Bilston, Wolverhampton, Dudley, Walsall &amp; the West Midlands.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button type="button" onClick={openQuote} className="btn-gold">
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link href="/projects" className="btn-outline-light">
                View Our Work
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-stonecream/85">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold-light" />
                Free On-Site Surveys
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold-light" />
                5-Year Workmanship Guarantee
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold-light" />
                Fully Insured UK Company
              </span>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSlide(idx)}
              aria-label={`Show hero slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === slide ? "w-8 bg-gold" : "w-2 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Trust Badges Strip */}
      <section className="relative z-10 -mt-8 lg:-mt-10">
        <div className="container-luxury">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-3xl bg-white p-6 sm:p-8 shadow-card border border-stonecream-border">
            {[
              { icon: ShieldCheck, title: "Fully Insured", sub: "Public liability cover" },
              { icon: Award, title: "5-Year Guarantee", sub: "Hard landscaping build" },
              { icon: Leaf, title: "Eco-Conscious", sub: "Peat-free & wildlife wise" },
              { icon: Clock, title: "Free Quotes", sub: "Itemised & transparent" },
            ].map((badge) => (
              <div key={badge.title} className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest">
                  <badge.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-serif text-base sm:text-lg font-bold text-forest-900">
                    {badge.title}
                  </div>
                  <div className="text-xs text-charcoal-light">{badge.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Preview */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="section-eyebrow">
                <span className="h-px w-6 bg-leaf" /> Our Craft
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-forest-900 leading-tight">
                Complete Landscaping &amp; Garden Services
              </h2>
              <p className="mt-3 text-charcoal-muted text-base leading-relaxed">
                From full architectural redesigns to dependable fortnightly upkeep, every
                service is tailored to your home, soil, and lifestyle.
              </p>
            </div>
            <Link href="/services" className="btn-outline-forest shrink-0">
              Explore All 12 Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.slice(0, 6).map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group card-luxury overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-forest-900">
                  <img
                    src={svc.heroImage}
                    alt={svc.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest">
                    {svc.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl font-bold text-forest-900 group-hover:text-forest transition-colors">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted flex-1">
                    {svc.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between pt-4 border-t border-stonecream-border/70">
                    <span className="text-xs font-semibold text-leaf-700">
                      {svc.priceGuide}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:gap-2.5 transition-all">
                      Learn more <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Snippet */}
      <section className="py-20 bg-white border-y border-stonecream-border/80">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-card border border-stonecream-border">
              <img
                src="/images/service-patio.jpg"
                alt="Warm natural sandstone patio built in the West Midlands"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 rounded-2xl bg-forest p-6 text-white shadow-xl max-w-[240px]">
              <div className="font-serif text-3xl font-bold text-gold-light">WV14</div>
              <p className="mt-1 text-xs text-stonecream/85 leading-relaxed">
                Proudly headquartered in Bilston, serving homeowners &amp; businesses across the Black Country.
              </p>
            </div>
          </div>

          <div>
            <span className="section-eyebrow">
              <span className="h-px w-6 bg-leaf" /> About Bhuvi Private Ltd
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900 leading-tight">
              Rooted in Craftsmanship, Warmth &amp; Sustainable Design
            </h2>
            <p className="mt-5 text-charcoal-muted leading-relaxed">
              Registered in England &amp; Wales (Company No. {SITE_CONFIG.companyNumber}),
              Bhuvi Private Ltd brings an architectural eye and neighbourly heart to every
              garden we build and care for. We believe great outdoor spaces should feel
              effortless to live in, welcoming to local wildlife, and solidly engineered
              for British seasons.
            </p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-forest-900 font-medium">
              {[
                "Honest, itemised written quotes",
                "UK-sourced stone & FSC timber",
                "Tidy, respectful daily site care",
                "Peat-free, pollinator-rich planting",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-leaf shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="btn-forest">
                Our Story &amp; Values <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about/why-choose-us" className="btn-outline-forest">
                Why Choose Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Meet the Director */}
      <section className="py-20 lg:py-28 bg-stonecream relative overflow-hidden">
        <div className="container-luxury">
          <div className="rounded-3xl bg-white border border-stonecream-border shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Portrait */}
            <div className="lg:col-span-5 relative bg-forest-50 p-6 sm:p-10 flex items-center justify-center">
              <div className="relative w-full max-w-sm">
                <div className="absolute -inset-3 rounded-3xl border border-gold/50 pointer-events-none" />
                <div className="overflow-hidden rounded-2xl shadow-xl border-4 border-white aspect-[3/4] bg-gradient-to-br from-forest via-forest-700 to-forest-900 flex flex-col items-center justify-center text-center p-8">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-gold/60 bg-white/10 font-serif text-4xl font-bold text-gold-light">
                    BM
                  </div>
                  <div className="mt-6 font-serif text-2xl text-white">
                    {SITE_CONFIG.director.name}
                  </div>
                  <div className="mt-1.5 text-xs uppercase tracking-[0.22em] text-gold-light/90">
                    {SITE_CONFIG.director.role}
                  </div>
                </div>
                <div className="mt-5 text-center">
                  <div className="font-serif text-xl font-bold text-forest-900">
                    {SITE_CONFIG.director.name}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf-700 mt-1">
                    {SITE_CONFIG.director.role}
                  </div>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
              <span className="section-eyebrow">
                <span className="h-px w-6 bg-leaf" /> Meet the Director
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900 leading-tight">
                A Personal Welcome from Our Founder
              </h2>
              <p className="mt-5 text-charcoal-muted leading-relaxed whitespace-pre-line text-sm sm:text-base">
                {SITE_CONFIG.director.message}
              </p>

              <blockquote className="mt-7 rounded-2xl border-l-4 border-gold bg-stonecream p-5 italic font-serif text-forest-900 text-base sm:text-lg leading-relaxed">
                &ldquo;{SITE_CONFIG.director.promise}&rdquo;
                <footer className="mt-2 not-italic font-sans text-xs font-semibold uppercase tracking-[0.18em] text-leaf-700">
                  — Our Promise
                </footer>
              </blockquote>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <DirectorSignature className="w-48 text-forest" />
                  <p className="text-xs text-charcoal-light mt-1">
                    {SITE_CONFIG.director.name} · {SITE_CONFIG.name}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/about/director" className="btn-forest !py-3 !px-6">
                    Read Full Profile <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={openQuote}
                    className="btn-gold !py-3 !px-6"
                  >
                    Work With Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Animated Counters */}
      <section className="py-16 lg:py-20 bg-forest-900 text-white">
        <div className="container-luxury grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-6">
          <AnimatedCounter target={12} label="Specialist Services" />
          <AnimatedCounter target={7} suffix="+" label="West Midlands Towns" />
          <AnimatedCounter target={100} suffix="%" label="Satisfaction Focus" />
        </div>
      </section>

      {/* 7. Featured Projects */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="section-eyebrow">
                <span className="h-px w-6 bg-leaf" /> Portfolio
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
                Featured Garden Transformations
              </h2>
            </div>
            <div className="flex gap-3">
              <Link href="/case-studies" className="btn-outline-forest !py-3 !px-5">
                Case Studies
              </Link>
              <Link href="/projects" className="btn-forest !py-3 !px-5">
                View Full Gallery <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PROJECTS.slice(0, 3).map((proj) => (
              <Link
                key={proj.id}
                href="/projects"
                className="group relative overflow-hidden rounded-3xl shadow-card aspect-[4/5] bg-forest-900"
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                  <span className="inline-block rounded-full bg-gold/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest-900">
                    {proj.category}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-bold leading-snug">
                    {proj.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-stonecream/80 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-gold-light" />
                    {proj.location} · {proj.duration}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. How It Works (4 steps) */}
      <section className="py-20 bg-white border-y border-stonecream-border/80">
        <div className="container-luxury">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="section-eyebrow">
              <span className="h-px w-6 bg-leaf" /> Simple Process
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
              How We Bring Your Garden to Life
            </h2>
            <p className="mt-3 text-charcoal-muted">
              A calm, transparent four-step journey from first conversation to finished sanctuary.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-3xl border border-stonecream-border bg-stonecream-light p-7 hover:shadow-card transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-gold-light">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="font-serif text-3xl font-bold text-stonecream-border">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/process" className="btn-outline-forest">
              Explore Our Full Process <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Before & After Slider */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="section-eyebrow">
              <span className="h-px w-6 bg-leaf" /> Real Results
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900 leading-tight">
              Drag to See the Transformation
            </h2>
            <p className="mt-4 text-charcoal-muted leading-relaxed">
              Every project starts with listening and smart engineering. Slide across to
              compare a tired, waterlogged suburban plot before work began with its calm,
              structured cedar-fenced finish.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/case-studies/bilston-family-garden-transformation"
                className="btn-forest"
              >
                Read Case Study <ArrowRight className="h-4 w-4" />
              </Link>
              <button type="button" onClick={openQuote} className="btn-gold">
                Plan Yours
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BeforeAfterSlider
              beforeSrc="/images/garden-before.jpg"
              afterSrc="/images/garden-after.jpg"
              beforeLabel="Before"
              afterLabel="After"
            />
            <p className="mt-3 text-center text-xs text-charcoal-light">
              Drag the handle left or right to compare · Bilston WV14 family garden concept
            </p>
          </div>
        </div>
      </section>

      {/* 10. Testimonials Slider */}
      <section className="py-20 lg:py-24 bg-forest-50 border-y border-forest-100">
        <div className="container-luxury">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="section-eyebrow">
                <span className="h-px w-6 bg-leaf" /> Client Stories
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
                Trusted by Homeowners Across the West Midlands
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)
                }
                aria-label="Previous reviews"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 bg-white text-forest hover:bg-forest hover:text-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setReviewIdx((i) => (i + 1) % REVIEWS.length)}
                aria-label="Next reviews"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 bg-white text-forest hover:bg-forest hover:text-white transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleReviews.map((rev) => (
              <article
                key={rev.id}
                className="rounded-3xl bg-white p-7 shadow-soft border border-stonecream-border flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5 text-gold">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-forest-100" />
                </div>
                <p className="text-sm leading-relaxed text-charcoal-muted flex-1">
                  &ldquo;{rev.text}&rdquo;
                </p>
                <div className="mt-6 pt-4 border-t border-stonecream-border/70">
                  <div className="font-serif font-bold text-forest-900">{rev.name}</div>
                  <div className="text-xs text-charcoal-light mt-0.5">
                    {rev.service} · {rev.town}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/reviews" className="btn-outline-forest">
              Read All Reviews <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Service Area Strip */}
      <section className="py-20">
        <div className="container-luxury">
          <div className="rounded-3xl bg-forest text-white p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-card overflow-hidden relative">
            <div className="lg:col-span-6 relative z-10">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                <MapPin className="h-4 w-4" /> Local Experts
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-tight">
                Serving Bilston, the Black Country &amp; West Midlands
              </h2>
              <p className="mt-4 text-sm sm:text-base text-stonecream/85 leading-relaxed">
                Headquartered at {SITE_CONFIG.address.full}, our teams reach local homes
                and businesses quickly with zero long-distance call-out surcharges.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {AREAS.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/areas/${area.slug}`}
                    className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-gold hover:border-gold hover:text-forest-900 transition-colors"
                  >
                    {area.name} ({area.postcodes})
                  </Link>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/areas" className="btn-gold">
                  Explore Areas We Cover <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative z-10">
              <div className="overflow-hidden rounded-2xl border-2 border-white/20 shadow-2xl aspect-[16/10] bg-forest-800">
                <iframe
                  title="Bhuvi Private Ltd service area map in Bilston WV14 6HA"
                  src="https://www.google.com/maps?q=11a+Park+Meadow+Avenue,+Bilston,+WV14+6HA,+UK&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ Preview */}
      <section className="py-16 lg:py-24 bg-white border-t border-stonecream-border/80">
        <div className="container-luxury max-w-4xl">
          <div className="text-center mb-12">
            <span className="section-eyebrow">
              <span className="h-px w-6 bg-leaf" /> Helpful Answers
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={[...FAQ_GROUPS[0].items, FAQ_GROUPS[1].items[0]]} />
          <div className="mt-8 text-center">
            <Link href="/faq" className="btn-outline-forest">
              View All FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. Final CTA Banner */}
      <section className="relative py-24 overflow-hidden bg-forest-900 text-white">
        <img
          src="/images/hero-1.jpg"
          alt="Lush illuminated garden sanctuary"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900 via-forest-900/90 to-forest-900/75" />
        <div className="container-luxury relative z-10 text-center max-w-3xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            Start Your Transformation
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Ready to Fall in Love With Your Garden Again?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stonecream/85 leading-relaxed">
            Book your free, no-obligation site visit across Bilston, Wolverhampton,
            Dudley, Walsall, and the West Midlands today.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/quote" className="btn-gold">
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${SITE_CONFIG.phone}`} className="btn-outline-light">
              <Phone className="h-4 w-4" /> Call {SITE_CONFIG.phoneFormatted}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
