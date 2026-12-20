"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { Logo } from "./Logo";
import { SITE_CONFIG } from "@/lib/site-config";
import { SERVICES } from "@/lib/services-data";
import { AREAS } from "@/lib/areas-data";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onOpenQuote?: () => void;
}

export function Header({ onOpenQuote }: HeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const solid = scrolled || !isHome || mobileOpen;

  const handleEnter = (name: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(name);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        solid
          ? "bg-white/95 backdrop-blur-md shadow-soft border-b border-stonecream-border/80"
          : "bg-gradient-to-b from-forest-900/70 via-forest-900/35 to-transparent"
      )}
    >
      {/* Top utility bar on desktop */}
      <div
        className={cn(
          "hidden lg:block border-b transition-all duration-300 overflow-hidden",
          solid
            ? "max-h-0 border-transparent opacity-0"
            : "max-h-10 border-white/15 opacity-100"
        )}
      >
        <div className="container-luxury flex items-center justify-between py-1.5 text-xs text-white/90">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold-light" />
              {SITE_CONFIG.address.town}, {SITE_CONFIG.address.postcode} &amp; West Midlands
            </span>
            <span>Mon–Sun · Free On-Site Quotes</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hover:text-gold-light transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="inline-flex items-center gap-1.5 font-semibold text-gold-light hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE_CONFIG.phoneFormatted}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-luxury flex h-20 items-center justify-between gap-4">
        <Logo inverted={!solid} />

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <Link
            href="/"
            className={cn(
              "px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
              solid
                ? "text-charcoal hover:text-forest hover:bg-forest-50"
                : "text-white/95 hover:text-gold-light"
            )}
          >
            Home
          </Link>

          {/* About dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter("about")}
            onMouseLeave={handleLeave}
          >
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
                solid
                  ? "text-charcoal hover:text-forest hover:bg-forest-50"
                  : "text-white/95 hover:text-gold-light"
              )}
              aria-expanded={openDropdown === "about"}
            >
              About <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openDropdown === "about" && (
              <div className="absolute left-0 top-full pt-2 w-64">
                <div className="rounded-2xl border border-stonecream-border bg-white p-2 shadow-card">
                  {[
                    { href: "/about", label: "About Us", sub: "Story, mission & values" },
                    { href: "/about/director", label: "Meet the Director", sub: "Bhuvaneshwari Madheshwaran" },
                    { href: "/about/team", label: "Our Team", sub: "Meet our specialists" },
                    { href: "/about/why-choose-us", label: "Why Choose Us", sub: "Guarantees & eco pledge" },
                    { href: "/careers", label: "Careers", sub: "Join our growing team" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3.5 py-2.5 hover:bg-stonecream transition-colors"
                    >
                      <div className="text-sm font-semibold text-forest-900">{item.label}</div>
                      <div className="text-xs text-charcoal-light">{item.sub}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Services mega dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter("services")}
            onMouseLeave={handleLeave}
          >
            <Link
              href="/services"
              className={cn(
                "inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
                solid
                  ? "text-charcoal hover:text-forest hover:bg-forest-50"
                  : "text-white/95 hover:text-gold-light"
              )}
            >
              Services <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            {openDropdown === "services" && (
              <div className="absolute -left-28 top-full pt-2 w-[620px]">
                <div className="rounded-2xl border border-stonecream-border bg-white p-4 shadow-card">
                  <div className="grid grid-cols-2 gap-1">
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-charcoal hover:bg-stonecream hover:text-forest transition-colors"
                      >
                        <span className="font-medium">{svc.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-40" />
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-stonecream-border pt-3 px-2">
                    <Link
                      href="/services"
                      className="text-xs font-semibold text-forest hover:underline"
                    >
                      View all 12 services →
                    </Link>
                    <Link
                      href="/pricing"
                      className="text-xs font-semibold text-leaf-700 hover:underline"
                    >
                      Maintenance Plans &amp; Pricing →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/projects"
            className={cn(
              "px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
              solid
                ? "text-charcoal hover:text-forest hover:bg-forest-50"
                : "text-white/95 hover:text-gold-light"
            )}
          >
            Projects
          </Link>

          {/* Areas dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter("areas")}
            onMouseLeave={handleLeave}
          >
            <Link
              href="/areas"
              className={cn(
                "inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
                solid
                  ? "text-charcoal hover:text-forest hover:bg-forest-50"
                  : "text-white/95 hover:text-gold-light"
              )}
            >
              Areas <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            {openDropdown === "areas" && (
              <div className="absolute left-0 top-full pt-2 w-56">
                <div className="rounded-2xl border border-stonecream-border bg-white p-2 shadow-card">
                  {AREAS.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/areas/${area.slug}`}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-charcoal hover:bg-stonecream hover:text-forest transition-colors"
                    >
                      <span className="font-medium">{area.name}</span>
                      <span className="text-xs text-charcoal-light">{area.postcodes}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Resources dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter("more")}
            onMouseLeave={handleLeave}
          >
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
                solid
                  ? "text-charcoal hover:text-forest hover:bg-forest-50"
                  : "text-white/95 hover:text-gold-light"
              )}
            >
              Explore <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openDropdown === "more" && (
              <div className="absolute right-0 top-full pt-2 w-56">
                <div className="rounded-2xl border border-stonecream-border bg-white p-2 shadow-card">
                  {[
                    { href: "/case-studies", label: "Case Studies" },
                    { href: "/process", label: "How We Work" },
                    { href: "/pricing", label: "Pricing & Plans" },
                    { href: "/inspiration", label: "Garden Ideas" },
                    { href: "/blog", label: "Blog & Garden Tips" },
                    { href: "/reviews", label: "Testimonials" },
                    { href: "/faq", label: "FAQ" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-charcoal hover:bg-stonecream hover:text-forest transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={cn(
              "px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
              solid
                ? "text-charcoal hover:text-forest hover:bg-forest-50"
                : "text-white/95 hover:text-gold-light"
            )}
          >
            Contact
          </Link>
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-semibold transition-colors",
              solid ? "text-forest hover:text-leaf-600" : "text-white hover:text-gold-light"
            )}
          >
            <Phone className="h-4 w-4" />
            {SITE_CONFIG.phone}
          </a>
          {onOpenQuote ? (
            <button
              type="button"
              onClick={onOpenQuote}
              className="btn-gold !px-5 !py-2.5 text-xs sm:text-sm"
            >
              Free Quote
            </button>
          ) : (
            <Link href="/quote" className="btn-gold !px-5 !py-2.5 text-xs sm:text-sm">
              Free Quote
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className={cn(
            "lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors",
            solid
              ? "text-forest-900 hover:bg-stonecream"
              : "text-white bg-white/15 backdrop-blur-sm"
          )}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stonecream-border bg-white max-h-[82vh] overflow-y-auto shadow-card">
          <div className="container-luxury py-5 space-y-4">
            <div className="grid grid-cols-1 divide-y divide-stonecream-border/70">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/about/director", label: "Meet the Director" },
                { href: "/about/team", label: "Our Team" },
                { href: "/about/why-choose-us", label: "Why Choose Us" },
                { href: "/services", label: "All Services (12)" },
                { href: "/projects", label: "Projects Gallery" },
                { href: "/case-studies", label: "Case Studies" },
                { href: "/process", label: "How We Work" },
                { href: "/pricing", label: "Pricing & Plans" },
                { href: "/areas", label: "Areas We Cover" },
                { href: "/inspiration", label: "Garden Design Ideas" },
                { href: "/blog", label: "Blog & Garden Tips" },
                { href: "/reviews", label: "Reviews" },
                { href: "/faq", label: "FAQ" },
                { href: "/careers", label: "Careers" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between py-3 text-sm font-medium text-charcoal hover:text-forest"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 text-leaf-600/70" />
                </Link>
              ))}
            </div>
            <div className="pt-2 flex flex-col gap-2.5">
              <Link href="/quote" className="btn-gold w-full">
                Get a Free Quote
              </Link>
              <a href={`tel:${SITE_CONFIG.phone}`} className="btn-forest w-full">
                <Phone className="h-4 w-4" /> Call {SITE_CONFIG.phoneFormatted}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
