import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  image?: string;
  breadcrumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image = "/images/hero-1.jpg",
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest-900 pt-32 pb-20 lg:pt-40 lg:pb-24">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/80 to-forest-900/60"
        aria-hidden="true"
      />
      <div className="container-luxury relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-stonecream/75"
          >
            <Link href="/" className="hover:text-gold-light transition-colors">
              Home
            </Link>
            {breadcrumbs.map((b, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                {b.href ? (
                  <Link href={b.href} className="hover:text-gold-light transition-colors">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-gold-light font-medium">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light mb-3">
            <span className="h-px w-6 bg-gold-light/70" />
            {eyebrow}
          </span>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-[1.12]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-stonecream/85 max-w-2xl leading-relaxed">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
