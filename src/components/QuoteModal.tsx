"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { X, ArrowRight, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/lib/services-data";

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
}

export function QuoteModal({ open, onClose }: QuoteModalProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    postcode: "",
    service: SERVICES[0].title,
    message: "",
    website: "", // honeypot
  });

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, formType: "quick_quote" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please call us directly.");
        setSubmitting(false);
        return;
      }
      onClose();
      router.push("/thank-you?type=quote");
    } catch {
      setError("Network error. Please try again or call 07774 998 060.");
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-900/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-stonecream-border max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-stonecream text-charcoal hover:bg-stonecream-dark"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="section-eyebrow">Free Consultation</span>
        <h3
          id="quote-modal-title"
          className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-forest-900"
        >
          Request a Free Quote
        </h3>
        <p className="mt-1.5 text-sm text-charcoal-muted">
          Tell us about your garden and we&apos;ll arrange a friendly, no-obligation site visit.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Honeypot */}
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
            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-1">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-1">
                Phone Number *
              </label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="07xxx xxxxxx"
                className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-1">
                Email Address *
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forest-900 mb-1">
                Postcode *
              </label>
              <input
                required
                type="text"
                value={form.postcode}
                onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                placeholder="e.g. WV14 6HA"
                className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-forest-900 mb-1">
              Service Needed
            </label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
            >
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-forest-900 mb-1">
              Brief Project Details
            </label>
            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share a quick idea of your garden size, goals or ideal timeframe..."
              className="w-full rounded-xl border border-stonecream-border bg-stonecream-light px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-gold w-full"
          >
            {submitting ? "Sending Request..." : "Send Free Quote Request"}
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-charcoal-light">
            <ShieldCheck className="h-3.5 w-3.5 text-leaf-600" />
            100% free &amp; no obligation. We never share your details.
          </p>
        </form>
      </div>
    </div>
  );
}
