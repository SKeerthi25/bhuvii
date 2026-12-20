export interface ProjectItem {
  id: string;
  title: string;
  category: "Garden Design" | "Patios & Paving" | "Lawns & Turfing" | "Decking & Fencing" | "Water Features" | "Driveways";
  location: string;
  year: string;
  image: string;
  summary: string;
  areaSize: string;
  duration: string;
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  location: string;
  service: string;
  duration: string;
  budgetBand: string;
  heroImage: string;
  beforeImage: string;
  afterImage: string;
  excerpt: string;
  challenge: string;
  solution: string;
  result: string;
  highlights: string[];
  clientQuote: { text: string; author: string; town: string };
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export interface ReviewItem {
  id: string;
  name: string;
  town: string;
  service: string;
  rating: number;
  date: string;
  text: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "p1",
    title: "Sandstone Sanctuary & Pergola Lawn",
    category: "Garden Design",
    location: "Tettenhall, Wolverhampton",
    year: "2026",
    image: "/images/hero-1.jpg",
    summary: "Complete rear-garden redesign featuring cream sandstone paving, striped turf, climbing rose pergola, and ambient uplighting.",
    areaSize: "180 m²",
    duration: "5 weeks",
  },
  {
    id: "p2",
    title: "Modern Cedar-Fenced Family Garden",
    category: "Lawns & Turfing",
    location: "Bilston, WV14",
    year: "2026",
    image: "/images/garden-after.jpg",
    summary: "Tired patchy grass replaced with deep-rooted UK turf, horizontal cedar fencing, raised sleeper beds, and stone seating terrace.",
    areaSize: "110 m²",
    duration: "3 weeks",
  },
  {
    id: "p3",
    title: "Buff Sandstone Dining Terrace",
    category: "Patios & Paving",
    location: "Sedgley, DY3",
    year: "2026",
    image: "/images/service-patio.jpg",
    summary: "Hand-laid natural sandstone terrace with recessed drainage, feathered ornamental grasses, and warm evening ambience.",
    areaSize: "65 m²",
    duration: "8 days",
  },
  {
    id: "p4",
    title: "Twilight Limestone Wildlife Pond",
    category: "Water Features",
    location: "Aldridge, Walsall",
    year: "2026",
    image: "/images/service-pond.jpg",
    summary: "Tranquil natural pond with cascading rockery waterfall, marginal planting shelves, and discreet 12V LED lighting.",
    areaSize: "45 m²",
    duration: "6 days",
  },
  {
    id: "p5",
    title: "Contemporary Slatted Boundary & Lawn",
    category: "Decking & Fencing",
    location: "Upper Gornal, Dudley",
    year: "2026",
    image: "/images/garden-after.jpg",
    summary: "Wind-resistant contemporary fencing paired with flush sleeper planters and a crisp, mud-free lawn.",
    areaSize: "95 m²",
    duration: "2 weeks",
  },
  {
    id: "p6",
    title: "Courtyard Paving & Pollinator Borders",
    category: "Driveways",
    location: "West Bromwich, B70",
    year: "2026",
    image: "/images/service-patio.jpg",
    summary: "Permeable stone hardstanding softened with lavender, boxwood spheres, and year-round evergreen structure.",
    areaSize: "70 m²",
    duration: "9 days",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "bilston-family-garden-transformation",
    title: "From Waterlogged Plot to Warm Family Sanctuary",
    location: "Bilston, WV14",
    service: "Full Garden Design, Patio, Turfing & Cedar Fencing",
    duration: "3 Weeks",
    budgetBand: "£8,500 – £11,000",
    heroImage: "/images/garden-after.jpg",
    beforeImage: "/images/garden-before.jpg",
    afterImage: "/images/garden-after.jpg",
    excerpt:
      "How we transformed a boggy, overgrown suburban plot in Bilston into an inviting cedar-fenced outdoor living room with crisp drainage and year-round colour.",
    challenge:
      "The homeowners had struggled for years with standing water on the lawn after every West Midlands downpour. The old concrete slabs were uneven, boundaries leaned heavily, and dense overgrown hedges blocked most of the afternoon sun.",
    solution:
      "We stripped back the tired surface, installed a perforated French drain linking to a soakaway, and graded a fresh screened-topsoil bed for premium UK turf. Along the perimeter we erected deep-set horizontal cedar fencing, raised sleeper planters filled with bee-friendly perennials, and a full-bed natural stone seating patio directly off the back doors.",
    result:
      "Even after heavy autumn rain, the lawn stays firm and dry underfoot. The family now enjoys an effortless, sun-filled garden with distinct zones for dining, children's play, and tranquil evening relaxation — with maintenance cut by more than half.",
    highlights: [
      "Eliminated chronic lawn waterlogging with hidden French drainage",
      "Hand-laid 42 m² stone patio with resin-bound weatherproof pointing",
      "Horizontal cedar slatted fencing built on deep-set concrete footings",
      "Peat-free raised borders planted for pollinators from March to November",
    ],
    clientQuote: {
      text: "Bhuvi Private Ltd listened to every detail of what our family needed. Watching our tired back garden turn into a space we use every single day has been wonderful.",
      author: "Priya & Darren S.",
      town: "Bilston, WV14",
    },
  },
  {
    slug: "tettenhall-sandstone-terrace-pergola",
    title: "Timeless Sandstone Terrace & Evening Garden Lighting",
    location: "Tettenhall, Wolverhampton",
    service: "Garden Design, Patios & Paving, Planting & Lighting",
    duration: "5 Weeks",
    budgetBand: "£16,000 – £21,000",
    heroImage: "/images/hero-1.jpg",
    beforeImage: "/images/garden-before.jpg",
    afterImage: "/images/hero-1.jpg",
    excerpt:
      "Creating an award-style entertaining terrace framed by boxwood hedging, climbing roses, and warm 12V LED illumination for a period home in Wolverhampton.",
    challenge:
      "The owners wanted a calm, refined garden that matched the character of their Edwardian semi-detached house — spacious enough to host 12 guests for summer dinners, yet soft, fragrant, and atmospheric after dusk.",
    solution:
      "Working closely with our planting palette, we laid generous buff Indian sandstone terraces linked by crisp stepping stones, built a bespoke timber pergola draped in climbing roses, sculpted boxwood structure for winter form, and integrated discreet low-voltage uplights along the trees and borders.",
    result:
      "A magazine-worthy outdoor room that looks just as enchanting from the kitchen window on a frosty January morning as it does under golden lights during a July garden party.",
    highlights: [
      "65 m² natural sandstone terrace with recessed inspection covers",
      "Hand-crafted FSC timber pergola positioned for afternoon shade",
      "Smart dusk-to-dawn warm-white LED lighting system",
      "Layered evergreen & herbaceous planting for four-season colour",
    ],
    clientQuote: {
      text: "The craftsmanship in the stonework and the warmth of the team set them apart. Our garden genuinely feels like a boutique hotel retreat.",
      author: "Margaret & Alan T.",
      town: "Tettenhall, Wolverhampton",
    },
  },
  {
    slug: "walsall-wildlife-pond-retreat",
    title: "Serene Limestone Wildlife Pond & Twilight Retreat",
    location: "Aldridge, Walsall",
    service: "Water Features & Ponds, Planting & Garden Lighting",
    duration: "6 Days",
    budgetBand: "£5,500 – £7,500",
    heroImage: "/images/service-pond.jpg",
    beforeImage: "/images/garden-before.jpg",
    afterImage: "/images/service-pond.jpg",
    excerpt:
      "Turning a neglected shaded corner in Walsall into a tranquil, wildlife-rich water garden illuminated softly at twilight.",
    challenge:
      "A damp, shaded corner at the bottom of the garden refused to grow healthy grass and went completely unused. The client dreamed of attracting birds, frogs, and dragonflies while adding gentle sound to soften distant road noise.",
    solution:
      "We sculpted a multi-depth EPDM-lined pond with gentle marginal shelves for wildlife access, edged it organically with local limestone boulders, added a quiet recirculating cascade waterfall, and planted shade-loving ferns, irises, and water lilies. Warm underwater and bankside LEDs completed the twilight view.",
    result:
      "Within weeks, robins, bees, and dragonflies made the pond their home. What was once the darkest corner of the plot is now the family's favourite evening destination.",
    highlights: [
      "EPDM rubber liner with protective fleece underlay",
      "Whisper-quiet energy-efficient pump & natural biological filtration",
      "Over 35 native marginal and oxygenating aquatic plants",
      "Low-glare warm twilight LED feature lighting",
    ],
    clientQuote: {
      text: "Listening to the waterfall after work is pure calm. Everything was left spotless and the planting advice has been spot-on.",
      author: "Harpreet K.",
      town: "Aldridge, Walsall",
    },
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "best-low-maintenance-plants-west-midlands",
    title: "10 Best Low-Maintenance Plants for West Midlands Gardens",
    category: "Planting Tips",
    date: "12 November 2026",
    readTime: "4 min read",
    author: "Bhuvaneshwari Madheshwaran",
    image: "/images/hero-1.jpg",
    excerpt:
      "Discover hardy, pollinator-friendly shrubs, grasses, and perennials that thrive in Black Country clay soils with minimal weekend upkeep.",
    sections: [
      {
        heading: "Why Choose Climate-Ready Planting?",
        paragraphs: [
          "West Midlands gardens experience everything from crisp frosty winters to surprisingly warm summer spells, often on rich clay soils. Picking resilient plants means less watering, fewer replacements, and stronger colour from March right through to November.",
        ],
      },
      {
        heading: "Our Top Evergreen & Perennial Picks",
        paragraphs: [
          "Start with dependable evergreen structure such as Viburnum tinus, Choisya ternata (Mexican Orange Blossom), and Pittosporum. Layer in herbaceous favourites like Hardy Geranium 'Rozanne', Nepeta (Catmint), Lavender 'Hidcote', and Echinacea for months of bee-friendly blooms.",
          "For graceful movement with almost zero effort, tuck ornamental grasses like Stipa tenuissima and Calamagrostis 'Karl Foerster' between sandstone pavers or along sunny fence lines.",
        ],
      },
      {
        heading: "The Secret to Half the Weeding",
        paragraphs: [
          "Always finish freshly planted borders with a generous 5cm layer of peat-free bark mulch. It suppresses stubborn weeds, locks in summer moisture, and feeds the soil slowly as it breaks down.",
        ],
      },
    ],
  },
  {
    slug: "porcelain-vs-indian-sandstone-patio-guide",
    title: "Porcelain vs Indian Sandstone: Which Patio Stone Is Right for You?",
    category: "Patios & Paving",
    date: "28 October 2026",
    readTime: "5 min read",
    author: "Bhuvi Design Team",
    image: "/images/service-patio.jpg",
    excerpt:
      "Comparing maintenance, slip resistance, aesthetics, and cost so you can pick the perfect paving slab for your UK garden.",
    sections: [
      {
        heading: "Timeless Character: Indian Sandstone",
        paragraphs: [
          "Indian sandstone has been a favourite in British gardens for decades. Each slab carries unique warm buff, fossil, or slate-grey tonal variation that blends beautifully with red-brick period homes across Bilston, Wolverhampton, and Sedgley.",
          "Because sandstone is naturally porous, it benefits from periodic sealing and a gentle spring wash to keep moss at bay in shaded spots.",
        ],
      },
      {
        heading: "Sleek & Effortless: Vitrified Porcelain",
        paragraphs: [
          "Outdoor porcelain tiles are virtually non-porous, ultra-hardwearing, and naturally resistant to stains, red wine, algae, and frost. With calibrated straight edges and R11 anti-slip ratings, porcelain excels in sleek modern gardens and busy family patios.",
        ],
      },
      {
        heading: "Whichever You Choose, Foundations Come First",
        paragraphs: [
          "Even the finest slab will rock or sink if laid on shortcuts. Always insist on proper excavation, compacted MOT Type 1 sub-base, a full mortar bed, and engineered drainage falls away from your house brickwork.",
        ],
      },
    ],
  },
  {
    slug: "autumn-winter-lawn-care-checklist-uk",
    title: "Your Essential Autumn & Winter Lawn Care Checklist",
    category: "Lawn Care",
    date: "14 October 2026",
    readTime: "4 min read",
    author: "Bhuvi Maintenance Team",
    image: "/images/garden-after.jpg",
    excerpt:
      "Simple steps to prevent moss, waterlogging, and yellowing grass so your lawn bounces back thick and emerald green next spring.",
    sections: [
      {
        heading: "Clear Leaves Promptly",
        paragraphs: [
          "Fallen leaves block sunlight and trap dampness against grass blades, quickly encouraging fungal disease and bare patches. A light weekly rake keeps turf breathing — and fallen leaves make brilliant compost leaf mould!",
        ],
      },
      {
        heading: "Aerate Compacted Areas",
        paragraphs: [
          "Walkways and play zones compress soil over summer. Spiking with a garden fork or hollow-tine aerator opens pathways for oxygen and winter rain to drain freely down to the roots.",
        ],
      },
      {
        heading: "Raise the Mower Height & Feed Wisely",
        paragraphs: [
          "Before winter dormancy, raise your mower blades slightly and apply an autumn-specific lawn feed low in nitrogen and rich in potassium to strengthen roots against frost.",
        ],
      },
    ],
  },
  {
    slug: "creating-wildlife-friendly-garden-pond",
    title: "How to Create a Thriving Wildlife-Friendly Garden Pond",
    category: "Sustainability",
    date: "2 October 2026",
    readTime: "5 min read",
    author: "Bhuvaneshwari Madheshwaran",
    image: "/images/service-pond.jpg",
    excerpt:
      "Even a modest corner pond can support frogs, dragonflies, and garden birds while bringing peaceful sound to your home.",
    sections: [
      {
        heading: "Gentle Slopes Save Lives",
        paragraphs: [
          "The golden rule of wildlife ponds is easy access: include at least one shallow pebbled beach or gently sloping shelf so hedgehogs, frogs, and visiting birds can step in and climb out effortlessly.",
        ],
      },
      {
        heading: "Planting Keeps Water Naturally Clear",
        paragraphs: [
          "Combine submerged oxygenators (like hornwort), floating lily pads for shade, and upright marginal plants around the rim. Together they absorb excess nutrients, keeping algae naturally balanced.",
        ],
      },
      {
        heading: "Family-Safe Alternatives",
        paragraphs: [
          "Have toddlers or curious pets? A pondless waterfall or pebble-filled stone fountain reservoir delivers the exact same soothing sound and drinking spot for birds without any deep open water.",
        ],
      },
    ],
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    name: "Priya & Darren S.",
    town: "Bilston, WV14",
    service: "Full Garden Transformation",
    rating: 5,
    date: "November 2026",
    text: "Bhuvi Private Ltd transformed our boggy back garden into the highlight of our home. Bhuvaneshwari and her team were warm, punctual, tidy every single evening, and delivered quality beyond our expectations.",
  },
  {
    id: "r2",
    name: "Margaret & Alan T.",
    town: "Tettenhall, Wolverhampton",
    service: "Sandstone Patio & Lighting",
    rating: 5,
    date: "October 2026",
    text: "Every slab is laid with razor precision. The dusk garden lighting makes the patio feel like a boutique retreat, and the written quote matched the final invoice to the penny.",
  },
  {
    id: "r3",
    name: "Harpreet K.",
    town: "Aldridge, Walsall",
    service: "Wildlife Pond & Planting",
    rating: 5,
    date: "October 2026",
    text: "Our shaded corner went from an eyesore to our favourite place to unwind. Their eco-conscious planting knowledge is wonderful — we already have robins visiting daily!",
  },
  {
    id: "r4",
    name: "David & Claire M.",
    town: "Sedgley, DY3",
    service: "Cedar Fencing & Turfing",
    rating: 5,
    date: "September 2026",
    text: "Fast, friendly, and utterly reliable. Our new closeboard fence stood rock-solid through heavy winds, and the fresh turf looks like a bowling green.",
  },
  {
    id: "r5",
    name: "Suresh R.",
    town: "Dudley, DY1",
    service: "Driveway & Front Borders",
    rating: 5,
    date: "September 2026",
    text: "Fantastic kerb-appeal upgrade. Great communication from site survey to completion, proper drainage installed, and all rubble cleared neatly.",
  },
  {
    id: "r6",
    name: "Hannah W.",
    town: "Tipton, DY4",
    service: "Regular Maintenance Plan",
    rating: 5,
    date: "November 2026",
    text: "Having Bhuvi visit every fortnight has given us our weekends back. Our hedges, lawn, and flower beds have honestly never looked healthier.",
  },
];

export const PRICING_PLANS = [
  {
    name: "Basic Care",
    badge: "Ideal for compact gardens",
    price: "£65",
    period: "per month",
    description: "Dependable monthly upkeep to keep lawns neat, edges crisp, and beds presentable.",
    features: [
      "1 scheduled visit per month (approx. 1.5 hrs)",
      "Precision lawn mowing & strimming",
      "Basic border weeding & tidying",
      "Patio & pathway leaf sweep/blow-down",
      "Direct WhatsApp visit reminders",
    ],
    highlighted: false,
    cta: "Choose Basic Care",
  },
  {
    name: "Standard Care",
    badge: "Most Popular",
    price: "£125",
    period: "per month",
    description: "Fortnightly care designed for family gardens that should stay lush and effortless all season.",
    features: [
      "2 scheduled visits per month (fortnightly)",
      "Striped lawn mowing & half-moon edging",
      "Active weeding, deadheading & shrub pruning",
      "Seasonal hedge trimming (up to 2 cuts/yr)",
      "Eco green-waste clearance included",
    ],
    highlighted: true,
    cta: "Choose Standard Care",
  },
  {
    name: "Premium Estate",
    badge: "Complete Year-Round Care",
    price: "£220",
    period: "per month",
    description: "White-glove weekly/priority care for larger plots, showpiece borders, and discerning homeowners.",
    features: [
      "Weekly peak-season visits (bi-weekly winter)",
      "Full lawn feed, scarify & aeration programme",
      "Detailed perennial care, staking & mulching",
      "Priority hedge shaping & pressure-wash spruce",
      "Dedicated seasonal planting consultation",
    ],
    highlighted: false,
    cta: "Choose Premium Care",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Bhuvaneshwari Madheshwaran",
    role: "Founder & Managing Director",
    bio: "Leads creative vision, client care, sustainable planting strategy, and quality assurance across every Bhuvi Private Ltd project.",
    image: "/images/director-portrait.jpg",
    isDirector: true,
  },
  {
    name: "Hard Landscaping Team",
    role: "Patios, Paving & Structural Builds",
    bio: "Specialists in natural Indian sandstone, vitrified porcelain patios, SuDS drainage, driveways, fencing, and decking.",
    image: "/images/service-patio.jpg",
    isDirector: false,
  },
  {
    name: "Soft Landscaping Team",
    role: "Planting, Borders & Turfing",
    bio: "Dedicated horticulturists crafting seasonal borders, UK-grown turf lawns, raised sleeper beds, and pollinator-friendly schemes.",
    image: "/images/hero-1.jpg",
    isDirector: false,
  },
  {
    name: "Grounds Maintenance Team",
    role: "Ongoing Residential & Commercial Care",
    bio: "Friendly, punctual specialists delivering regular lawn care, hedge shaping, and spotless upkeep across the West Midlands.",
    image: "/images/garden-after.jpg",
    isDirector: false,
  },
];

export const FAQ_GROUPS = [
  {
    topic: "Quotes, Pricing & Booking",
    items: [
      {
        q: "Are your garden surveys and quotes really free?",
        a: "Yes — we offer completely free, no-obligation on-site consultations and itemised written quotations across Bilston, Wolverhampton, Dudley, Walsall, West Bromwich, Sedgley, and Tipton.",
      },
      {
        q: "How far in advance should I book a landscaping project?",
        a: "Typical lead times are 2–4 weeks for larger design-and-build projects and 1–2 weeks for turfing, fencing, or regular maintenance starts. Reach out early for spring and summer slots.",
      },
      {
        q: "Do you require a deposit?",
        a: "For larger hard-landscaping projects, we typically take a modest materials deposit upon scheduling, with staged milestone payments and the final balance only once you're delighted with the completed walkthrough.",
      },
    ],
  },
  {
    topic: "Workmanship, Materials & Insurance",
    items: [
      {
        q: "Is Bhuvi Private Ltd registered and insured?",
        a: "Yes. Bhuvi Private Ltd is registered in England & Wales (Company No. 17431461) and carries comprehensive public liability insurance for residential and commercial landscaping work.",
      },
      {
        q: "Do you guarantee your work?",
        a: "All structural hard landscaping (patios, driveways, retaining sleepers, fencing, and pond liners) carries a 5-year workmanship guarantee when cared for in line with our handover guide.",
      },
      {
        q: "Will you remove all waste and old soil?",
        a: "Yes — every quote includes tidy site management, clearing old turf/slabs/green waste via licensed carriers, and recycling green waste responsibly.",
      },
    ],
  },
  {
    topic: "Maintenance & Eco-Friendly Practices",
    items: [
      {
        q: "Can I book a one-off tidy-up before committing to a plan?",
        a: "Absolutely. Many clients start with a seasonal reset tidy-up and then move onto our Basic, Standard, or Premium monthly care plan.",
      },
      {
        q: "How do you keep landscaping environmentally friendly?",
        a: "We use peat-free composts, FSC-certified timber, SuDS permeable drainage, pollinator-rich planting, rainwater-wise recommendations, and quiet battery-powered tools wherever practical.",
      },
    ],
  },
];

export const INSPIRATION_IDEAS = [
  {
    season: "Spring",
    title: "Pollinator Courtyard Awakening",
    image: "/images/hero-1.jpg",
    description: "Pair fresh cream sandstone with tulips, hardy geraniums, lavender, and sweet-scented evergreen boxwood balls.",
    tags: ["Low Maintenance", "Bee Friendly", "Small Gardens"],
  },
  {
    season: "Summer",
    title: "Al Fresco Dining & Cedar Screening",
    image: "/images/garden-after.jpg",
    description: "Create a private outdoor room with horizontal cedar slats, a crisp dining terrace, and lush striped turf for summer gatherings.",
    tags: ["Entertaining", "Privacy", "Family Friendly"],
  },
  {
    season: "Autumn",
    title: "Warm Buff Stone & Ornamental Grasses",
    image: "/images/service-patio.jpg",
    description: "Capture golden autumn light with feathery stipa grasses, sculptural evergreens, and warm natural Indian sandstone.",
    tags: ["Natural Stone", "Texture", "Year-Round"],
  },
  {
    season: "Winter",
    title: "Twilight Lighting & Reflective Water",
    image: "/images/service-pond.jpg",
    description: "Even on short winter evenings, warm 12V LED uplighting and gently rippling water create calm views from indoors.",
    tags: ["Evening Glow", "Wildlife", "Sanctuary"],
  },
];
