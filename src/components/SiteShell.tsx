"use client";

import { useState, createContext, useContext } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { CookieBanner } from "./CookieBanner";
import { QuoteModal } from "./QuoteModal";

const QuoteModalContext = createContext<{ openQuote: () => void }>({
  openQuote: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteModalContext);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <QuoteModalContext.Provider value={{ openQuote: () => setQuoteOpen(true) }}>
      <div className="min-h-screen flex flex-col">
        <Header onOpenQuote={() => setQuoteOpen(true)} />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
        <CookieBanner />
        <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      </div>
    </QuoteModalContext.Provider>
  );
}
