"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Leaf, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const ROLES = [
  { title: "Skilled Landscaper / Hardscaper", type: "Full-Time · West Midlands", desc: "Experienced in patios, paving, drainage, fencing, and decking with an eye for crisp detail." },
  { title: "Garden Maintenance Operative", type: "Full-Time / Part-Time · Bilston Base", desc: "Friendly, reliable gardener passionate about lawns, pruning, borders, and spotless finishes." },
  { title: "Horticulture Apprentice", type: "Entry Level · Training Provided", desc: "Enthusiastic outdoor lover eager to learn sustainable planting and modern landscaping crafts." },
];

export default function CareersPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: ROLES[0].title,
    experience: "",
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
        body: JSON.stringify({ ...form, formType: "careers" }),
      });
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Unable to send application.");
        setSubmitting(false);
        return;
      }
      router.push("/thank-you?type=careers");
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Grow Your Career With Bhuvi Private Ltd"
        description="We're building a warm, skilled, safety-first team across Bilston and the West Midlands. Join people who take genuine pride in their craft."
        breadcrumbs={[{ label: "Careers" }]}
      />

      <section className="py-20 bg-white">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl font-bold text-forest-900">
              Current Opportunities
            </h2>
            {ROLES.map((r) => (
              <div
                key={r.title}
                className="rounded-2xl border border-stonecream-border bg-stonecream-light p-6"
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-leaf-700">
                  <Leaf className="h-3.5 w-3.5" /> {r.type}
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold text-forest-900">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-stonecream-border bg-stonecream-light p-7 sm:p-9 shadow-soft">
              <h2 className="font-serif text-2xl font-bold text-forest-900">
                Apply to Join Our Team
              </h2>
              <p className="mt-1 text-sm text-charcoal-muted">
                Share a brief note about your experience and we&apos;ll be in touch.
              </p>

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
                <input
                  required
                  type="email"
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                />
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                >
                  {ROLES.map((r) => (
                    <option key={r.title} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                  <option value="General Expression of Interest">
                    General Expression of Interest
                  </option>
                </select>
                <input
                  type="text"
                  placeholder="Years of experience (optional)"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your skills, driving licence, and availability..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-stonecream-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                />
                {error && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                    {error}
                  </p>
                )}
                <button type="submit" disabled={submitting} className="btn-forest w-full">
                  {submitting ? "Submitting..." : "Submit Application"}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-charcoal-light">
                  <ShieldCheck className="h-3.5 w-3.5 text-leaf-600" />
                  Applications are sent securely to Bhuvi Private Ltd.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
