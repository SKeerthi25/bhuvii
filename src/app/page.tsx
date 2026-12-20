import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Transforming Outdoor Spaces Into Living Art`,
  description:
    "Luxury landscaping, garden design, patios, turfing, fencing & maintenance across Bilston, Wolverhampton, Dudley, Walsall & West Midlands. Free site quotes.",
};

export default function HomePage() {
  return <HomeClient />;
}
