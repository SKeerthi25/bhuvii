import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy (UK GDPR)",
  description: `Privacy Policy for ${SITE_CONFIG.name}, explaining how we collect, protect, and process personal data in compliance with UK GDPR.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${SITE_CONFIG.name} protects your personal information under UK GDPR and the Data Protection Act 2018.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="py-16 bg-white">
        <div className="container-luxury max-w-3xl space-y-6 text-sm leading-relaxed text-charcoal-muted">
          <p className="text-xs text-charcoal-light">Last updated: December 2026</p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">1. Who We Are</h2>
          <p>
            {SITE_CONFIG.name} (Company No. {SITE_CONFIG.companyNumber}, registered in{" "}
            {SITE_CONFIG.jurisdiction}) is the data controller for personal data collected
            through {SITE_CONFIG.domain}. Address: {SITE_CONFIG.address.full}. Email:{" "}
            {SITE_CONFIG.email}.
          </p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">2. Information We Collect</h2>
          <p>
            When you request a quote, submit a contact form, apply for a role, or
            subscribe to our newsletter, we may collect your name, email address, phone
            number, postcode, project notes, and optional photo references.
          </p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">3. How We Use Your Data</h2>
          <p>
            We use your information strictly to respond to your enquiry, arrange site
            visits, prepare written quotations, deliver agreed landscaping services,
            and (with consent) share seasonal gardening notes. We never sell or rent your
            personal data to third parties.
          </p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">4. Lawful Basis &amp; Retention</h2>
          <p>
            We process enquiry data under legitimate interest and contractual necessity,
            and newsletter data under consent. Enquiry records are retained only as long
            as necessary to fulfil your request and meet UK statutory accounting obligations.
          </p>
          <h2 className="font-serif text-2xl font-bold text-forest-900">5. Your UK GDPR Rights</h2>
          <p>
            You have the right to access, rectify, erase, restrict, or object to the
            processing of your personal data. To exercise any right, email{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-forest underline">
              {SITE_CONFIG.email}
            </a>
            . You also have the right to lodge a complaint with the Information
            Commissioner&apos;s Office (ICO) at ico.org.uk.
          </p>
        </div>
      </section>
    </>
  );
}
