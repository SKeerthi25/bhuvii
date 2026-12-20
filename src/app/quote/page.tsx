"use client";

import { useState, FormEvent, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Upload } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SERVICES } from "@/lib/services-data";

function QuoteFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || SERVICES[0].title;

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [photoNames, setPhotoNames] = useState<string[]>([]);
  const [form, setForm] = useState({
    service: initialService,
    propertyType: "Semi-Detached House",
    gardenSize: "Medium (50 – 150 m²)",
    budget: "£2,500 – £7,500",
    postcode: "",
    timeframe: "Within 1 – 2 months",
    contactTime: "Morning (8am – 12pm)",
    name: "",
    phone: "",
    email: "",
    message: "",
    website: "", // honeypot
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          photos: photoNames,
          formType: "full_quote",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit quote request.");
        setSubmitting(false);
        return;
      }
      router.push("/thank-you?type=quote");
    } catch {
      setError("Network error. Please call 07774 998 060 directly.");
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-3xl bg-white border border-stonecream-border shadow-card p-6 sm:p-10 max-w-3xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-leaf-700 mb-3">
          <span>Step {step} of 3</span>
          <span>
            {step === 1
              ? "Project & Service"
              : step === 2
              ? "Property & Budget"
              : "Contact Details"}
          </span>
        </div>
        <div className="h-2 rounded-full bg-stonecream overflow-hidden">
          <div
            className="h-full bg-forest rounded-full transition-all duration-500"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
          className="hidden"
          aria-hidden="true"
        />

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900">
              What would you like help with?
            </h2>
            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-2">
                Primary Service
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-4 py-3 text-sm focus:border-forest focus:bg-white focus:outline-none"
              >
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Regular Garden Maintenance - Basic Care">
                  Maintenance Plan — Basic Care (£65/mo)
                </option>
                <option value="Regular Garden Maintenance - Standard Care">
                  Maintenance Plan — Standard Care (£125/mo)
                </option>
                <option value="Regular Garden Maintenance - Premium Estate">
                  Maintenance Plan — Premium Estate (£220/mo)
                </option>
                <option value="Multiple Services / Full Garden Redesign">
                  Multiple Services / Full Garden Redesign
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-2">
                Property Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  "Terraced House",
                  "Semi-Detached House",
                  "Detached House",
                  "Bungalow",
                  "New Build Plot",
                  "Commercial Site",
                ].map((pt) => (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => setForm({ ...form, propertyType: pt })}
                    className={`rounded-xl border px-3 py-3 text-xs sm:text-sm font-medium transition-all ${
                      form.propertyType === pt
                        ? "border-forest bg-forest text-white shadow-sm"
                        : "border-stonecream-border bg-stonecream-light text-charcoal hover:border-forest/40"
                    }`}
                  >
                    {pt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-2">
                Approximate Garden Size
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  "Small (under 50 m²)",
                  "Medium (50 – 150 m²)",
                  "Large (150 m²+)",
                ].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setForm({ ...form, gardenSize: sz })}
                    className={`rounded-xl border px-3 py-3 text-xs sm:text-sm font-medium transition-all ${
                      form.gardenSize === sz
                        ? "border-forest bg-forest text-white shadow-sm"
                        : "border-stonecream-border bg-stonecream-light text-charcoal hover:border-forest/40"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-forest"
              >
                Next Step <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900">
              Budget, Location &amp; Photos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                  Estimated Budget
                </label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-4 py-3 text-sm focus:border-forest focus:bg-white focus:outline-none"
                >
                  <option>Under £1,000</option>
                  <option>£1,000 – £2,500</option>
                  <option>£2,500 – £7,500</option>
                  <option>£7,500 – £15,000</option>
                  <option>£15,000+</option>
                  <option>Not sure yet — please advise</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                  Postcode *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. WV14 6HA"
                  value={form.postcode}
                  onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-4 py-3 text-sm focus:border-forest focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                  Preferred Start Timeframe
                </label>
                <select
                  value={form.timeframe}
                  onChange={(e) => setForm({ ...form, timeframe: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-4 py-3 text-sm focus:border-forest focus:bg-white focus:outline-none"
                >
                  <option>As soon as possible</option>
                  <option>Within 1 – 2 months</option>
                  <option>Next season (3 – 6 months)</option>
                  <option>Just exploring ideas</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                  Preferred Contact Time
                </label>
                <select
                  value={form.contactTime}
                  onChange={(e) => setForm({ ...form, contactTime: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-4 py-3 text-sm focus:border-forest focus:bg-white focus:outline-none"
                >
                  <option>Morning (8am – 12pm)</option>
                  <option>Afternoon (12pm – 4pm)</option>
                  <option>Late Afternoon (4pm – 6pm)</option>
                  <option>Email / WhatsApp preferred</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                Upload Garden Photos (Optional)
              </label>
              <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stonecream-border bg-stonecream-light p-6 cursor-pointer hover:border-forest/50 transition-colors">
                <Upload className="h-6 w-6 text-leaf-600 mb-2" />
                <span className="text-sm font-medium text-forest-900">
                  Click to attach reference photos
                </span>
                <span className="text-xs text-charcoal-light mt-1">
                  JPG, PNG or WebP — filenames included with your enquiry
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    setPhotoNames(files.map((f) => f.name));
                  }}
                />
              </label>
              {photoNames.length > 0 && (
                <p className="mt-2 text-xs text-forest font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-leaf-600" />
                  Attached: {photoNames.join(", ")}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-outline-forest !py-3 !px-5"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!form.postcode.trim()) {
                    setError("Please enter your postcode to continue.");
                    return;
                  }
                  setError("");
                  setStep(3);
                }}
                className="btn-forest"
              >
                Next Step <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900">
              Where should we send your quote?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-4 py-3 text-sm focus:border-forest focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                  Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="07xxx xxxxxx"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-4 py-3 text-sm focus:border-forest focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                Email Address *
              </label>
              <input
                required
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-4 py-3 text-sm focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                Tell us more about your vision
              </label>
              <textarea
                rows={4}
                placeholder="Any specific plants, paving styles, pets, access notes, or questions?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-4 py-3 text-sm focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-outline-forest !py-3 !px-5"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="btn-gold flex-1 sm:flex-none"
              >
                {submitting ? "Sending Quote Request..." : "Submit Free Quote Request"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <p className="flex items-center justify-center gap-1.5 text-xs text-charcoal-light">
              <ShieldCheck className="h-4 w-4 text-leaf-600" />
              Free, no-obligation consultation · UK GDPR protected.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Free Consultation"
        title="Get Your Free Landscaping Quote"
        description="Complete our quick 3-step form and we'll respond promptly to arrange a free on-site survey anywhere in Bilston, Wolverhampton, Dudley, Walsall, or the West Midlands."
        breadcrumbs={[{ label: "Free Quote" }]}
      />

      <section className="py-16 lg:py-20">
        <div className="container-luxury">
          <Suspense fallback={<div className="text-center py-12 text-charcoal-muted">Loading quote form...</div>}>
            <QuoteFormInner />
          </Suspense>
        </div>
      </section>
    </>
  );
}
