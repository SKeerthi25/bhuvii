import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Thank You | Enquiry Received",
  description: "Thank you for contacting Bhuvi Private Ltd. We will respond promptly.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center pt-32 pb-20 px-4">
      <div className="max-w-xl w-full rounded-3xl bg-white border border-stonecream-border shadow-card p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf/15 text-leaf-700 mb-5">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <span className="section-eyebrow">Message Received</span>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-forest-900">
          Thank You for Reaching Out
        </h1>
        <p className="mt-4 text-sm sm:text-base text-charcoal-muted leading-relaxed">
          We&apos;ve received your details and a member of the {SITE_CONFIG.name} team
          will be in touch within one working day. For urgent enquiries, feel free to
          call us directly.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-forest w-full sm:w-auto">
            Return Home <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={`tel:${SITE_CONFIG.phone}`} className="btn-gold w-full sm:w-auto">
            <Phone className="h-4 w-4" /> {SITE_CONFIG.phoneFormatted}
          </a>
        </div>
      </div>
    </section>
  );
}
