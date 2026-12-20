import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BLOG_POSTS } from "@/lib/content-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        image={post.image}
        breadcrumbs={[
          { label: "Blog", href: "/blog" },
          { label: post.category },
        ]}
      />

      <article className="py-20 bg-white">
        <div className="container-luxury max-w-3xl">
          <div className="flex flex-wrap items-center gap-5 text-xs text-charcoal-light pb-6 mb-8 border-b border-stonecream-border">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-leaf-600" /> {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-leaf-600" /> {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-leaf-600" /> {post.readTime}
            </span>
          </div>

          <div className="overflow-hidden rounded-3xl mb-10 shadow-card border border-stonecream-border">
            <img
              src={post.image}
              alt={post.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-serif text-2xl font-bold text-forest-900">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base text-charcoal-muted leading-relaxed">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-stonecream-border flex flex-wrap items-center justify-between gap-4">
            <Link href="/blog" className="btn-outline-forest !py-3 !px-5">
              <ArrowLeft className="h-4 w-4" /> Back to Articles
            </Link>
            <Link href="/quote" className="btn-gold !py-3 !px-6">
              Get a Free Garden Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
