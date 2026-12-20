import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center pt-32 pb-20 px-4">
      <div className="max-w-lg text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-50 text-forest">
          <Leaf className="h-8 w-8" />
        </div>
        <p className="font-serif text-6xl font-bold text-gold-dark">404</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
          This Path Seems Overgrown
        </h1>
        <p className="mt-3 text-sm sm:text-base text-charcoal-muted leading-relaxed">
          The page you&apos;re looking for couldn&apos;t be found — let&apos;s guide you
          back to the main garden.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-forest">
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/services" className="btn-outline-forest">
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
