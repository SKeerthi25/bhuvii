"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "bhuvi_cookie_consent_v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      // ignore storage errors
    }
  }, []);

  const respond = (choice: "accepted" | "essential") => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-16 lg:bottom-6 left-4 right-4 lg:right-auto lg:max-w-md z-50 rounded-2xl border border-stonecream-border bg-white p-5 shadow-card"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest">
          <Cookie className="h-5 w-5" />
        </div>
        <div className="flex-1 text-xs sm:text-sm text-charcoal-muted leading-relaxed">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-serif text-base font-bold text-forest-900">
              Your Privacy Matters
            </h4>
            <button
              type="button"
              onClick={() => respond("essential")}
              aria-label="Dismiss cookie banner"
              className="text-charcoal-light hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p>
            We use essential cookies to keep this site running smoothly and optional
            analytics cookies to improve your experience. See our{" "}
            <Link href="/cookie-policy" className="text-forest underline font-medium">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => respond("accepted")}
              className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white hover:bg-forest-500 transition-colors"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => respond("essential")}
              className="rounded-full border border-stonecream-border bg-stonecream px-4 py-2 text-xs font-semibold text-charcoal hover:bg-stonecream-dark transition-colors"
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
