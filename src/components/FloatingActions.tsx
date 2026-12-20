"use client";

import { Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

export function FloatingActions() {
  const waUrl = getWhatsAppUrl();

  return (
    <>
      {/* Desktop floating WhatsApp button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Bhuvi Private Ltd"
        className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#1FB858] hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5 fill-current" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile sticky Call Now & WhatsApp bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-stonecream-border bg-white/95 backdrop-blur-md shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-2 divide-x divide-stonecream-border">
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-forest active:bg-forest-50"
          >
            <Phone className="h-4 w-4 text-forest" />
            Call Now
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-[#15803d] active:bg-green-50"
          >
            <MessageCircle className="h-4 w-4 fill-[#25D366] text-[#25D366]" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
