"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Phone, Mail, MapPin, Clock, ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

export default function ContactPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website: "",
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, formType: "contact" }),
      });
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Unable to send message.");
        setSubmitting(false);
        return;
      }
      router.push("/thank-you?type=contact");
    } catch {
      setError("Network error. Please try calling us on 07774 998 060.");
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Bhuvi Private Ltd"
        description="Friendly advice, free site visits, and quick responses across Bilston, Wolverhampton, Dudley, Walsall, and the West Midlands."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-20 bg-white">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl font-bold text-forest-900">
              Let&apos;s Talk About Your Garden
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Call, WhatsApp, email, or use the form — we aim to respond to every
              enquiry within one working day.
            </p>

            <div className="space-y-4">
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="flex items-center gap-4 rounded-2xl border border-stonecream-border bg-stonecream-light p-5 hover:border-forest/40 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-gold-light shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-charcoal-light">Call Us</div>
                  <div className="font-serif text-lg font-bold text-forest-900">
                    {SITE_CONFIG.phoneFormatted}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-4 rounded-2xl border border-stonecream-border bg-stonecream-light p-5 hover:border-forest/40 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-gold-light shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-wider text-charcoal-light">Email Us</div>
                  <div className="font-semibold text-forest-900 break-all">
                    {SITE_CONFIG.email}
                  </div>
                </div>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[#25D366]/30 bg-green-50/70 p-5 hover:bg-green-50 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-white shrink-0">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-green-800">WhatsApp Chat</div>
                  <div className="font-semibold text-green-950">Message us instantly</div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-stonecream-border bg-stonecream-light p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-gold-light shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-charcoal-light">Registered Address</div>
                  <div className="text-sm font-semibold text-forest-900 mt-0.5">
                    {SITE_CONFIG.address.full}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-stonecream-border bg-stonecream-light p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-gold-light shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="w-full text-sm">
                  <div className="text-xs uppercase tracking-wider text-charcoal-light mb-1.5">
                    Opening Hours
                  </div>
                  {SITE_CONFIG.openingHours.map((h) => (
                    <div key={h.days} className="flex justify-between py-0.5">
                      <span className="text-charcoal-muted">{h.days}</span>
                      <span className="font-semibold text-forest-900">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-stonecream-light border border-stonecream-border p-7 sm:p-10 shadow-soft">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-stonecream-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-stonecream-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-stonecream-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Subject / Town"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-xl border border-stonecream-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={5}
                  placeholder="How can we help with your garden or commercial grounds?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                />
                {error && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">
                    {error}
                  </p>
                )}
                <button type="submit" disabled={submitting} className="btn-gold w-full sm:w-auto">
                  {submitting ? "Sending..." : "Send Message"}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="flex items-center gap-1.5 text-xs text-charcoal-light pt-1">
                  <ShieldCheck className="h-4 w-4 text-leaf-600" />
                  Sent directly to {SITE_CONFIG.email} · UK GDPR compliant.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="container-luxury mt-14">
          <div className="overflow-hidden rounded-3xl border border-stonecream-border shadow-card aspect-[16/7] min-h-[300px] bg-forest-50">
            <iframe
              title="Bhuvi Private Ltd location in Bilston WV14 6HA"
              src="https://www.google.com/maps?q=11a+Park+Meadow+Avenue,+Bilston,+WV14+6HA,+UK&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
