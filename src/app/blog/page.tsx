import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BLOG_POSTS } from "@/lib/content-data";

export const metadata: Metadata = {
  title: "Blog & Garden Tips | West Midlands Landscaping Advice",
  description:
    "Seasonal planting advice, patio stone comparisons, lawn care checklists, and wildlife pond guides from Bhuvi Private Ltd.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal & Tips"
        title="Garden Tips & Landscaping Guides"
        description="Practical advice written for UK homeowners — helping your borders, lawns, and stonework thrive through every season."
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="py-20">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group card-luxury overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-forest-900">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest">
                  {post.category}
                </span>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-xs text-charcoal-light mb-3">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {post.readTime}
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-forest-900 group-hover:text-forest transition-colors">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:gap-2.5 transition-all">
                  Read Article <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
