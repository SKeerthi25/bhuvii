export interface AreaItem {
  slug: string;
  name: string;
  postcodes: string;
  distance: string;
  tagline: string;
  intro: string;
  localNotes: string;
  popularServices: string[];
  nearbyLandmarks: string[];
  metaTitle: string;
  metaDescription: string;
}

export const AREAS: AreaItem[] = [
  {
    slug: "bilston",
    name: "Bilston",
    postcodes: "WV14",
    distance: "Home Base (0 miles)",
    tagline: "Our home town — rapid site visits and local craftsmanship across WV14.",
    intro:
      "Based right on Park Meadow Avenue in Bilston, Bhuvi Private Ltd is proud to serve our immediate neighbours across WV14. From family back gardens near Hickman Park to front driveways and regular maintenance around Moxley and Bradley, we bring personal care and lasting quality to every street we visit.",
    localNotes:
      "Bilston plots often feature traditional terraced and semi-detached gardens with rich clay sub-soils that benefit hugely from thoughtful drainage, raised beds, and permeable patios.",
    popularServices: ["Garden Design & Landscaping", "Patios & Paving", "Lawn Care & Turfing", "Regular Garden Maintenance"],
    nearbyLandmarks: ["Hickman Park", "Bilston Town Hall", "Bradley & Moxley", "Coseley border"],
    metaTitle: "Landscaping & Garden Services in Bilston (WV14) | Bhuvi Private Ltd",
    metaDescription:
      "Trusted local landscapers in Bilston WV14. Garden design, patios, turfing, fencing, driveways & maintenance by Bhuvi Private Ltd. Call 07774998060 for a free quote.",
  },
  {
    slug: "wolverhampton",
    name: "Wolverhampton",
    postcodes: "WV1 – WV11",
    distance: "3 miles from base",
    tagline: "Bespoke garden design, patios, and grounds care throughout Wolverhampton.",
    intro:
      "Whether you own a spacious period garden in Tettenhall, a contemporary family plot in Penn or Finchfield, or a commercial frontage near the city centre, Bhuvi Private Ltd delivers refined, enduring landscaping across all Wolverhampton postcodes.",
    localNotes:
      "Larger Wolverhampton gardens shine with zoned outdoor living — natural sandstone terraces, ambient evening lighting, layered herbaceous borders, and sleek composite decking.",
    popularServices: ["Garden Design & Landscaping", "Decking & Fencing", "Garden Lighting", "Commercial Landscaping"],
    nearbyLandmarks: ["West Park", "Tettenhall", "Penn & Finchfield", "Wightwick Manor area"],
    metaTitle: "Garden Design & Landscaping in Wolverhampton | Bhuvi Private Ltd",
    metaDescription:
      "Award-quality garden design, patios, fencing, lawns & commercial landscaping in Wolverhampton (WV1–WV11). Free site surveys from Bhuvi Private Ltd.",
  },
  {
    slug: "dudley",
    name: "Dudley",
    postcodes: "DY1 – DY3",
    distance: "5 miles from base",
    tagline: "Sloping-garden specialists, driveways, and low-maintenance transformations in Dudley.",
    intro:
      "Across Dudley, Gornal, Kingswinford, and Brierley Hill, our team transforms uneven, sloped, and underused gardens into structured, easy-care spaces you'll love using year-round. Every project is backed by solid foundations and honest local pricing.",
    localNotes:
      "Many Dudley properties sit on elevated ground — making retaining sleeper walls, tiered decking, and stepped porcelain patios especially popular for unlocking flat usable space.",
    popularServices: ["Decking & Fencing", "Driveways", "Patios & Paving", "Water Features & Ponds"],
    nearbyLandmarks: ["Dudley Castle & Zoo area", "Wren's Nest", "Lower & Upper Gornal", "Netherton"],
    metaTitle: "Landscapers in Dudley (DY1–DY3) | Patios, Decking & Gardens | Bhuvi Private Ltd",
    metaDescription:
      "Reliable landscaping, terraced patios, fencing, driveways and garden maintenance in Dudley. Request your free written quote from Bhuvi Private Ltd.",
  },
  {
    slug: "walsall",
    name: "Walsall",
    postcodes: "WS1 – WS5",
    distance: "6 miles from base",
    tagline: "Refined residential gardens and commercial grounds maintenance in Walsall.",
    intro:
      "From leafy avenues near Walsall Arboretum and Aldridge to modern estates in Willenhall and Darlaston, Bhuvi Private Ltd provides punctual, high-craft landscaping and ongoing garden care tailored to your property.",
    localNotes:
      "Homeowners in Walsall frequently choose our combination of crisp porcelain patios, lush artificial or natural turf, and pollinator-friendly evergreen borders for effortless weekend living.",
    popularServices: ["Lawn Care & Turfing", "Artificial Grass", "Planting & Borders", "Tree & Hedge Trimming"],
    nearbyLandmarks: ["Walsall Arboretum", "Aldridge", "Willenhall", "Darlaston"],
    metaTitle: "Landscaping & Lawn Care in Walsall | Bhuvi Private Ltd",
    metaDescription:
      "Professional garden design, turfing, artificial grass, hedge trimming & maintenance in Walsall (WS1–WS5). Free quotes from Bhuvi Private Ltd.",
  },
  {
    slug: "west-bromwich",
    name: "West Bromwich",
    postcodes: "B70 – B71",
    distance: "6 miles from base",
    tagline: "Modern outdoor living spaces, paving, and eco-friendly planting across West Bromwich.",
    intro:
      "Serving residential homeowners, landlords, and local businesses throughout West Bromwich and Sandwell, we craft inviting patios, durable front driveways, and neat low-maintenance gardens that elevate kerb appeal instantly.",
    localNotes:
      "Compact suburban gardens in B70 and B71 benefit from clever layout planning — wide porcelain paving, concealed storage, warm LED lighting, and vertical screening plants.",
    popularServices: ["Patios & Paving", "Driveways", "Artificial Grass", "Commercial Landscaping"],
    nearbyLandmarks: ["Sandwell Valley", "Dartmouth Park", "Hill Top", "Great Barr border"],
    metaTitle: "Landscaping Services in West Bromwich (B70–B71) | Bhuvi Private Ltd",
    metaDescription:
      "Transform your garden or driveway in West Bromwich with Bhuvi Private Ltd. Patios, artificial grass, fencing & commercial grounds maintenance.",
  },
  {
    slug: "sedgley",
    name: "Sedgley",
    postcodes: "DY3",
    distance: "3.5 miles from base",
    tagline: "Crafted gardens, hedges, and natural stone paving tailored to Sedgley homes.",
    intro:
      "Just minutes from our Bilston base, Sedgley and Coseley homeowners rely on Bhuvi Private Ltd for thoughtful planting, crisp boundary fencing, Indian sandstone patios, and attentive year-round garden maintenance.",
    localNotes:
      "Sedgley's breezy hilltop setting makes sturdy wind-resistant closeboard fencing, mature evergreen screening, and weatherproof porcelain paving top priorities.",
    popularServices: ["Decking & Fencing", "Planting & Borders", "Tree & Hedge Trimming", "Patios & Paving"],
    nearbyLandmarks: ["Sedgley Beacon", "Baggeridge Country Park border", "Gornal Wood", "Ettingshall"],
    metaTitle: "Gardener & Landscaper in Sedgley (DY3) | Bhuvi Private Ltd",
    metaDescription:
      "Local landscaping, fencing, planting, patios & regular gardening in Sedgley DY3. Friendly team, free quotes from Bhuvi Private Ltd.",
  },
  {
    slug: "tipton",
    name: "Tipton",
    postcodes: "DY4",
    distance: "2.5 miles from base",
    tagline: "Fast, dependable landscaping and garden transformations right next door in Tipton.",
    intro:
      "Only a short drive from our headquarters, Tipton and Princes End are at the heart of our service area. Whether you need a complete garden renovation, new turf, sturdy fencing, or reliable fortnightly maintenance, we're right around the corner.",
    localNotes:
      "Our Tipton clients love practical, family-friendly transformations: durable paving for entertaining, lush mud-free lawns, and tidy boundaries that stay smart through every season.",
    popularServices: ["Lawn Care & Turfing", "Artificial Grass", "Decking & Fencing", "Regular Garden Maintenance"],
    nearbyLandmarks: ["Victoria Park Tipton", "Princes End", "Ocker Hill", "Great Bridge"],
    metaTitle: "Landscaping & Garden Maintenance in Tipton (DY4) | Bhuvi Private Ltd",
    metaDescription:
      "Dependable landscapers in Tipton DY4 for turfing, artificial grass, fencing, patios & maintenance. Call Bhuvi Private Ltd on 07774998060.",
  },
];

export function getAreaBySlug(slug: string): AreaItem | undefined {
  return AREAS.find((a) => a.slug === slug);
}
