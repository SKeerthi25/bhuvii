"use client";

import { useState } from "react";
import { X, MapPin, ZoomIn } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { PROJECTS, type ProjectItem } from "@/lib/content-data";

const CATEGORIES = [
  "All",
  "Garden Design",
  "Patios & Paving",
  "Lawns & Turfing",
  "Decking & Fencing",
  "Water Features",
  "Driveways",
] as const;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");
  const [lightbox, setLightbox] = useState<ProjectItem | null>(null);

  const filtered =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title="Projects & Garden Gallery"
        description="Browse transformations crafted across Bilston, Wolverhampton, Dudley, Walsall, West Bromwich, Sedgley, and Tipton."
        breadcrumbs={[{ label: "Projects" }]}
      />

      <section className="py-20">
        <div className="container-luxury">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                  filter === cat
                    ? "bg-forest text-white shadow-soft"
                    : "bg-white text-charcoal border border-stonecream-border hover:border-forest/40 hover:text-forest"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setLightbox(proj)}
                className="group text-left card-luxury overflow-hidden flex flex-col focus:outline-none focus:ring-2 focus:ring-forest"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-900">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-forest-900/0 group-hover:bg-forest-900/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity flex h-12 w-12 items-center justify-center rounded-full bg-white text-forest shadow-lg">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest">
                    {proj.category}
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="font-serif text-xl font-bold text-forest-900">
                    {proj.title}
                  </h2>
                  <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
                    {proj.summary}
                  </p>
                  <div className="mt-4 pt-3 border-t border-stonecream-border/70 flex items-center justify-between text-xs text-charcoal-light">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-leaf-600" />
                      {proj.location}
                    </span>
                    <span>
                      {proj.areaSize} · {proj.duration}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Before & After Comparison */}
          <div className="mt-24 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="section-eyebrow">Before &amp; After</span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
                Suburban Garden Transformation
              </h2>
            </div>
            <BeforeAfterSlider
              beforeSrc="/images/garden-before.jpg"
              afterSrc="/images/garden-after.jpg"
            />
          </div>
        </div>
      </section>

      {/* Lightbox modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-900/90 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-forest-900 shadow-lg hover:bg-stonecream"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="w-full max-h-[65vh] object-cover"
            />
            <div className="p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf-700">
                {lightbox.category} · {lightbox.location}
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold text-forest-900">
                {lightbox.title}
              </h3>
              <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
                {lightbox.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
