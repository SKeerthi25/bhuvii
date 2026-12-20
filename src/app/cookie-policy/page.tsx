import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookie Policy for ${SITE_CONFIG.name}, detailing essential and optional cookies used on ${SITE_CONFIG.domain}.`,
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy"
        description="Clear information on how our website uses cookies and how you can manage your preferences."
        breadcrumbs={[{ label: "Cookie Policy" }]}
      />
      <section className="py-16 bg-white">
        <div className="container-luxury max-w-3xl space-y-6 text-sm leading-relaxed text-charcoal-muted">
          <p className="text-xs text-charcoal-light">Last updated: December 2026</p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device when you visit a website.
            They help pages function smoothly, remember your consent choices, and improve
            site performance.
          </p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">Types of Cookies We Use</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Essential cookies:</strong> Remember your cookie preference and keep
              interactive forms working securely. These cannot be switched off.
            </li>
            <li>
              <strong>Analytics cookies (optional):</strong> If enabled via Google
              Analytics (GA4), anonymised data helps us understand which pages and guides
              are most helpful to West Midlands visitors.
            </li>
          </ul>
          <h2 className="font-serif text-2xl font-bold text-forest-900">Managing Cookies</h2>
          <p>
            You can accept or restrict cookies via our consent banner, or clear/block
            cookies at any time within your browser settings. Questions? Email{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-forest underline">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
