export const SITE_CONFIG = {
  name: "Bhuvi Private Ltd",
  shortName: "Bhuvi",
  tagline: "Transforming Outdoor Spaces Into Living Art",
  description:
    "Award-quality landscaping, garden design, installation, and grounds maintenance across Bilston, Wolverhampton, Dudley, Walsall, and the West Midlands.",
  companyNumber: "17431461",
  incorporatedDate: "1 September 2026",
  jurisdiction: "England & Wales",
  activity: "Landscape service activities (garden design, installation, maintenance)",
  address: {
    street: "11a Park Meadow Avenue",
    town: "Bilston",
    postcode: "WV14 6HA",
    country: "United Kingdom",
    full: "11a Park Meadow Avenue, Bilston, WV14 6HA, United Kingdom",
  },
  phone: "07774998060",
  phoneFormatted: "07774 998 060",
  phoneIntl: "+447774998060",
  whatsappNumber: "447774998060",
  whatsappDefaultMsg:
    "Hello Bhuvi Private Ltd, I would like to enquire about landscaping and garden services.",
  email: "Bvivekkumar44@gmail.com",
  domain: "www.Bhuviprivate.co.uk",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    "https://www.bhuviprivate.co.uk",
  serviceRegion: "Bilston, Wolverhampton, Dudley, Walsall, Black Country & West Midlands",
  openingHours: [
    { days: "Monday – Friday", hours: "9:00 – 18:00" },
    { days: "Saturday – Sunday", hours: "10:00 – 16:00" },
  ],
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    googleReviews: "https://g.page/r/your-google-review-link",
  },
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  director: {
    name: "Bhuvaneshwari Madheshwaran",
    role: "Founder & Director",
    company: "Bhuvi Private Ltd",
    portrait: "/images/director-portrait.jpg",
    message: `Welcome to Bhuvi Private Ltd. Gardens have always been more than patches of lawn or stone to me — they are the quiet rooms where families gather, children explore, and the seasons reveal their beauty right outside our doors.

When I founded Bhuvi Private Ltd here in Bilston, my aim was simple: to bring thoughtful design, dependable craftsmanship, and genuine warmth to every garden across the Black Country and West Midlands. Too often, homeowners are left navigating rushed workmanship or unclear quotes. We believe you deserve better — a team that listens carefully, respects your home and budget, uses sustainable materials built to last in the British climate, and takes personal pride in every edge, joint, and plant we place.

Whether you are imagining a serene sanctuary for morning coffee, a safe lawn for your family, or ongoing care to keep your grounds flourishing year-round, we treat your outdoor space as if it were our own. Thank you for considering us to bring your vision to life.`,
    promise:
      "Every garden we touch is crafted with honest materials, patient attention to detail, and a lasting respect for the people and wildlife who call it home.",
    qualifications: [
      "Company leadership in residential & commercial landscape services",
      "Committed to UK horticultural best practices & RHS-aligned planting",
      "Health, safety & site-quality standards across every build",
    ],
    experience: [
      "Hands-on leadership of bespoke garden design & renovation projects",
      "Serving homeowners & businesses across Bilston & the West Midlands",
      "Specialist focus on sustainable planting, drainage & low-maintenance gardens",
    ],
    vision:
      "To be the West Midlands' most trusted name in bespoke, eco-conscious landscaping — where every residential and commercial space thrives with enduring beauty.",
    values: [
      {
        title: "Craftsmanship Without Shortcuts",
        description:
          "Proper sub-bases, crisp finishes, and durable UK-sourced materials designed to weather every season gracefully.",
      },
      {
        title: "Warm, Transparent Care",
        description:
          "Clear written quotes, honest timelines, tidy sites, and direct communication from first visit to final walkthrough.",
      },
      {
        title: "Sustainable Stewardship",
        description:
          "Peat-free composts, pollinator-friendly planting, rainwater-wise drainage, and responsible green-waste recycling.",
      },
    ],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
}
