"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Logo } from "./Logo";
import { SITE_CONFIG } from "@/lib/site-config";
import { SERVICES } from "@/lib/services-data";
import { AREAS } from "@/lib/areas-data";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleNewsletter(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "newsletter",
          email,
          name: "Newsletter Subscriber",
        }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer className="bg-forest-900 text-stonecream/90">
      {/* Top newsletter & CTA strip */}
      <div className="border-b border-white/10">
        <div className="container-luxury py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Seasonal Garden Notes
            </span>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-white">
              Receive seasonal tips &amp; inspiration from our team
            </h3>
            <p className="mt-2 text-sm text-stonecream/70">
              Practical West Midlands planting advice, lawn reminders, and exclusive offers. No spam — unsubscribe anytime.
            </p>
          </div>
          <form
            onSubmit={handleNewsletter}
            className="w-full max-w-md flex flex-col sm:flex-row gap-3"
          >
            {status === "success" ? (
              <div className="flex items-center gap-2 rounded-full bg-leaf/20 border border-leaf/40 px-5 py-3 text-sm text-white w-full">
                <CheckCircle2 className="h-5 w-5 text-leaf-300 shrink-0" />
                Thank you for subscribing to Bhuvi Garden Notes.
              </div>
            ) : (
              <>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-stonecream/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-gold shrink-0"
                >
                  {status === "loading" ? "Joining..." : "Subscribe"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-luxury py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand column */}
        <div className="lg:col-span-4 space-y-5">
          <Logo inverted />
          <p className="text-sm leading-relaxed text-stonecream/75 max-w-sm">
            Transforming outdoor spaces into living art across Bilston, Wolverhampton,
            Dudley, Walsall, and the West Midlands. Quality craftsmanship, sustainable
            planting, and genuine customer care.
          </p>
          <div className="space-y-2.5 text-sm">
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="flex items-center gap-3 text-white hover:text-gold-light transition-colors"
            >
              <Phone className="h-4 w-4 text-gold-light shrink-0" />
              {SITE_CONFIG.phoneFormatted}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-center gap-3 text-white hover:text-gold-light transition-colors break-all"
            >
              <Mail className="h-4 w-4 text-gold-light shrink-0" />
              {SITE_CONFIG.email}
            </a>
            <div className="flex items-start gap-3 text-stonecream/80">
              <MapPin className="h-4 w-4 text-gold-light shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address.full}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 pt-1">
            {[
              { name: "Facebook", href: SITE_CONFIG.socials.facebook, path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
              { name: "Instagram", href: SITE_CONFIG.socials.instagram, path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01" },
              { name: "LinkedIn", href: SITE_CONFIG.socials.linkedin, path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
            ].map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-stonecream/80 hover:border-gold hover:bg-gold hover:text-forest-900 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {s.name === "Instagram" && <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />}
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h4 className="font-serif text-lg text-white mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-stonecream/75">
            {[
              { href: "/about", label: "About Us" },
              { href: "/about/director", label: "Meet the Director" },
              { href: "/about/team", label: "Our Team" },
              { href: "/about/why-choose-us", label: "Why Choose Us" },
              { href: "/projects", label: "Projects Gallery" },
              { href: "/case-studies", label: "Case Studies" },
              { href: "/process", label: "How We Work" },
              { href: "/pricing", label: "Maintenance Plans" },
              { href: "/blog", label: "Blog & Garden Tips" },
              { href: "/reviews", label: "Client Reviews" },
              { href: "/careers", label: "Careers" },
              { href: "/faq", label: "FAQ" },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-gold-light transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="lg:col-span-3">
          <h4 className="font-serif text-lg text-white mb-4">Our Services</h4>
          <ul className="space-y-2.5 text-sm text-stonecream/75">
            {SERVICES.map((svc) => (
              <li key={svc.slug}>
                <Link
                  href={`/services/${svc.slug}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {svc.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas */}
        <div className="lg:col-span-3">
          <h4 className="font-serif text-lg text-white mb-4">Areas We Cover</h4>
          <ul className="space-y-2.5 text-sm text-stonecream/75">
            {AREAS.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/areas/${area.slug}`}
                  className="hover:text-gold-light transition-colors"
                >
                  Landscaping in {area.name} ({area.postcodes})
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-stonecream/75 space-y-1">
            <div className="font-semibold text-gold-light">Opening Hours</div>
            {SITE_CONFIG.openingHours.map((h) => (
              <div key={h.days} className="flex justify-between gap-2">
                <span>{h.days}</span>
                <span className="text-white/90">{h.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-white/10 bg-forest-900/80 pb-20 lg:pb-0">
        <div className="container-luxury py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stonecream/60">
          <div className="text-center sm:text-left space-y-1">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <p>
              Registered in {SITE_CONFIG.jurisdiction} · Company No.{" "}
              <span className="text-stonecream/85 font-medium">{SITE_CONFIG.companyNumber}</span>{" "}
              · Incorporated {SITE_CONFIG.incorporatedDate}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-gold-light transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-gold-light transition-colors">
              Cookie Policy
            </Link>
            <Link href="/terms" className="hover:text-gold-light transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-gold-light transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
