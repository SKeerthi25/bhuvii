import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  inverted = false,
  className,
}: {
  inverted?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 group focus:outline-none", className)}
      aria-label="Bhuvi Private Ltd Home"
    >
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105",
          inverted ? "bg-white/15 text-gold-light ring-1 ring-white/25" : "bg-forest text-gold-light shadow-soft"
        )}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-xl font-bold tracking-tight",
            inverted ? "text-white" : "text-forest-900"
          )}
        >
          Bhuvi
        </span>
        <span
          className={cn(
            "mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em]",
            inverted ? "text-gold-light" : "text-leaf-700"
          )}
        >
          Private Ltd
        </span>
      </div>
    </Link>
  );
}
