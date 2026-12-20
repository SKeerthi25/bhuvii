import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions governing landscaping quotations, services, guarantees, and website use for ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Standard terms of website use and landscaping service agreements for ${SITE_CONFIG.name}.`}
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />
      <section className="py-16 bg-white">
        <div className="container-luxury max-w-3xl space-y-6 text-sm leading-relaxed text-charcoal-muted">
          <p className="text-xs text-charcoal-light">Last updated: December 2026</p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">1. Company Information</h2>
          <p>
            {SITE_CONFIG.name}, registered in {SITE_CONFIG.jurisdiction} (Company No.{" "}
            {SITE_CONFIG.companyNumber}), incorporated {SITE_CONFIG.incorporatedDate},
            registered office: {SITE_CONFIG.address.full}.
          </p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">2. Quotations &amp; Acceptance</h2>
          <p>
            Written quotations remain valid for 30 days from issue unless otherwise
            stated. All guide prices shown on this website are indicative only; final
            pricing is confirmed following an on-site survey.
          </p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">3. Payments &amp; Scheduling</h2>
          <p>
            Project schedules are weather-dependent for safety and material curing
            standards. Milestone and final balance terms are detailed clearly in your
            accepted written quote. Maintenance plans may be paused or cancelled with 14
            days&apos; written notice.
          </p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">4. Workmanship Guarantee</h2>
          <p>
            Our 5-year structural workmanship guarantee covers hard landscaping installed
            by {SITE_CONFIG.name} under normal residential use, excluding accidental
            damage, extreme ground subsidence, or neglect of provided aftercare guidance.
          </p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">5. Governing Law</h2>
          <p>
            These terms are governed by the laws of England &amp; Wales.
          </p>
        </div>
      </section>
    </>
  );
}
