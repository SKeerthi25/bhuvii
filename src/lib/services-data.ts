export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Design & Build" | "Hard Landscaping" | "Soft Landscaping" | "Care & Commercial";
  summary: string;
  description: string;
  heroImage: string;
  galleryImages: string[];
  timeline: string;
  warranty: string;
  priceGuide: string;
  features: string[];
  benefits: string[];
  processSteps: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
  keywords: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "garden-design-landscaping",
    title: "Garden Design & Landscaping",
    shortTitle: "Garden Design",
    category: "Design & Build",
    summary:
      "Bespoke full-garden transformations tailored to your home, lifestyle, and the West Midlands climate.",
    description:
      "From blank-canvas new builds in Bilston to mature family plots in Wolverhampton, our design-and-build service turns tired outdoor areas into cohesive, year-round sanctuaries. We combine spatial planning, natural textures, drainage engineering, and layered planting so every corner works harmoniously.",
    heroImage: "/images/hero-1.jpg",
    galleryImages: ["/images/hero-1.jpg", "/images/garden-after.jpg", "/images/service-patio.jpg"],
    timeline: "2 – 6 weeks (depending on scope)",
    warranty: "5-year structural workmanship guarantee",
    priceGuide: "From £3,500",
    features: [
      "On-site consultation & full measured garden survey",
      "2D/3D layout concepts with material & planting mood boards",
      "Full groundworks, levels, drainage & retaining structures",
      "Integrated patios, lawns, borders, fencing & ambient lighting",
    ],
    benefits: [
      "Single dedicated team managing design through handover",
      "Adds measurable kerb appeal and property value",
      "Low-maintenance planting plans tailored to soil & sun exposure",
      "Transparent, itemised fixed-price quotation",
    ],
    processSteps: [
      { title: "Site Visit & Brief", detail: "We listen to how you want to use your garden, assess light, soil, and access." },
      { title: "Concept & Specification", detail: "Clear layout drawings, stone and timber samples, and itemised costs." },
      { title: "Precision Build", detail: "Respectful, tidy installation by experienced landscapers." },
      { title: "Aftercare Handover", detail: "Seasonal care guide and optional ongoing maintenance." },
    ],
    faqs: [
      {
        q: "Do you handle planning permission or drainage?",
        a: "Most residential gardens fall under permitted development, and we design SuDS-compliant drainage as standard for patios and driveways.",
      },
      {
        q: "Can you work around an existing patio or mature trees?",
        a: "Yes — we love preserving healthy trees and good hardstanding to keep costs and environmental impact down.",
      },
    ],
    keywords: ["garden design Wolverhampton", "landscaping Bilston", "bespoke garden design West Midlands"],
  },
  {
    slug: "lawn-care-turfing",
    title: "Lawn Care & Turfing",
    shortTitle: "Lawn Care & Turfing",
    category: "Soft Landscaping",
    summary:
      "Rich, striped, hard-wearing lawns laid on properly prepared topsoil — plus year-round lawn health treatments.",
    description:
      "A great lawn anchors the whole garden. We supply and lay premium UK-grown turf over levelled, screened topsoil with proper compaction and drainage. Already have a lawn? Our lawn care programmes tackle moss, weeds, compaction, and patchy wear across Bilston and the Black Country.",
    heroImage: "/images/garden-after.jpg",
    galleryImages: ["/images/garden-after.jpg", "/images/hero-1.jpg"],
    timeline: "1 – 3 days",
    warranty: "Establishment care guide included",
    priceGuide: "From £450",
    features: [
      "Old turf stripping, rotavating & weed-root removal",
      "Laser-levelled screened topsoil sub-base",
      "Premium hard-wearing or shade-tolerant UK turf",
      "Aeration, scarifying, top-dressing & seasonal feeding",
    ],
    benefits: [
      "Instant lush green transformation in as little as one day",
      "Deep-rooting turf suited to children and pets",
      "Correct grading eliminates puddles and soggy patches",
      "Crisp mowing edges for effortless maintenance",
    ],
    processSteps: [
      { title: "Ground Assessment", detail: "Check soil compaction, shade levels, and drainage." },
      { title: "Preparation", detail: "Strip tired grass, enrich and level with fine topsoil." },
      { title: "Turf Laying", detail: "Staggered brickwork joints, tight seams, and gentle rolling." },
      { title: "Watering & First Cut", detail: "Clear aftercare instructions for thriving roots." },
    ],
    faqs: [
      {
        q: "When is the best time of year to lay new turf?",
        a: "Turf can be laid almost year-round in the UK except during hard frosts or severe drought. Spring and autumn are ideal.",
      },
      {
        q: "How soon can we walk on a new lawn?",
        a: "Light foot traffic is usually fine after 2–3 weeks, once the roots knit into the topsoil underneath.",
      },
    ],
    keywords: ["lawn care West Midlands", "turfing Bilston", "new lawn Wolverhampton"],
  },
  {
    slug: "patios-paving",
    title: "Patios & Paving",
    shortTitle: "Patios & Paving",
    category: "Hard Landscaping",
    summary:
      "Hand-laid Indian sandstone, porcelain, limestone, and block paving patios engineered for lasting elegance.",
    description:
      "Extend your living room outdoors with a patio built to look crisp for decades. We excavate to the correct depth, lay compacted Type 1 MOT sub-bases, set every slab on a full mortar bed, and finish with weatherproof resin or traditional pointing.",
    heroImage: "/images/service-patio.jpg",
    galleryImages: ["/images/service-patio.jpg", "/images/hero-1.jpg", "/images/garden-after.jpg"],
    timeline: "4 – 10 days",
    warranty: "5-year structural guarantee",
    priceGuide: "From £1,800",
    features: [
      "Natural Indian sandstone, limestone, granite & vitrified porcelain",
      "Compacted MOT Type 1 sub-base & full mortar bed installation",
      "ACO channel drains & engineered fall away from brickwork",
      "Matching steps, recessed manhole covers & decorative edging",
    ],
    benefits: [
      "Stain-resistant, low-slip porcelain and timeless natural stone options",
      "Prevents sinking, rocking, and frost heave",
      "Creates defined zones for dining, lounging, and entertaining",
      "Clean, precise cuts around curves and drains",
    ],
    processSteps: [
      { title: "Design & Samples", detail: "Compare porcelain and stone finishes directly in your garden light." },
      { title: "Excavation & Base", detail: "Solid foundations with proper falls for rainwater runoff." },
      { title: "Precision Laying", detail: "Full-bed mortar laying with laser-checked alignment." },
      { title: "Pointing & Clean", detail: "Permeable resin jointing, optional sealing, and full wash-down." },
    ],
    faqs: [
      {
        q: "Porcelain or Indian sandstone — which should I choose?",
        a: "Porcelain offers ultra-low maintenance, minimal moss, and a sleek contemporary look. Sandstone offers warm, organic variation and timeless British character.",
      },
      {
        q: "Do you take away the waste soil and old slabs?",
        a: "Yes — we handle all excavation waste cleanly using licensed waste carriers.",
      },
    ],
    keywords: ["patios Bilston", "paving Wolverhampton", "porcelain patio Dudley"],
  },
  {
    slug: "decking-fencing",
    title: "Decking & Fencing",
    shortTitle: "Decking & Fencing",
    category: "Hard Landscaping",
    summary:
      "Stylish composite & timber decking paired with wind-resistant featheredge, closeboard, and slatted cedar fencing.",
    description:
      "Frame your garden with privacy and warmth. Whether you choose slip-resistant composite boards that never need painting or natural pressure-treated timber, our carpentry is built square, solid, and properly ventilated. We also install durable fencing, concrete gravel boards, and custom timber gates.",
    heroImage: "/images/garden-after.jpg",
    galleryImages: ["/images/garden-after.jpg", "/images/service-patio.jpg"],
    timeline: "2 – 5 days",
    warranty: "5-year workmanship guarantee",
    priceGuide: "From £950",
    features: [
      "Composite & FSC-certified softwood/hardwood decking",
      "Closeboard, featheredge, acoustic & contemporary slatted fencing",
      "Concrete or timber posts set deep in rapid-set postcrete",
      "Built-in seating, balustrades, pergolas & side gates",
    ],
    benefits: [
      "Creates level entertaining areas on sloping gardens",
      "Increases privacy and boundary security",
      "Composite decking resists rot, warping, and algae",
      "Neat, straight runs that withstand British winter storms",
    ],
    processSteps: [
      { title: "Boundary & Level Check", detail: "Measure runs, confirm boundaries, and select board profiles." },
      { title: "Sub-frame & Posts", detail: "Heavy-duty treated joists and deep-set posts with weed membrane." },
      { title: "Cladding & Trim", detail: "Hidden fixings for composite or neat stainless screws for timber." },
      { title: "Finish & Inspection", detail: "End-grain sealing, gate latches checked, and spotless cleanup." },
    ],
    faqs: [
      {
        q: "Is composite decking worth the extra investment?",
        a: "If you prefer zero annual staining or sanding and want a splinter-free surface that lasts 20+ years, composite is a superb choice.",
      },
      {
        q: "Can you replace just a few storm-damaged fence panels?",
        a: "Absolutely — we carry out both full boundary replacements and targeted storm repairs.",
      },
    ],
    keywords: ["fencing Bilston", "composite decking Wolverhampton", "garden fencing Walsall"],
  },
  {
    slug: "planting-borders",
    title: "Planting & Borders",
    shortTitle: "Planting & Borders",
    category: "Soft Landscaping",
    summary:
      "Seasonal, pollinator-friendly planting schemes that bring colour, texture, and fragrance from spring to winter.",
    description:
      "Great planting softens hard landscaping and breathes life into every view from your windows. We design layered herbaceous borders, evergreen structure, screening shrubs, and raised sleeper beds using peat-free composts and reliable plants suited to West Midlands soils.",
    heroImage: "/images/hero-1.jpg",
    galleryImages: ["/images/hero-1.jpg", "/images/service-pond.jpg"],
    timeline: "1 – 4 days",
    warranty: "Plant health & establishment guide",
    priceGuide: "From £550",
    features: [
      "Custom planting plans tailored to sun, shade & soil pH",
      "Pollinator-friendly perennials, grasses & evergreen structure",
      "Oak & pressure-treated timber raised sleeper beds",
      "Peat-free soil enrichment & bark mulching to lock in moisture",
    ],
    benefits: [
      "Four-season visual interest with fragrance and wildlife value",
      "Reduces weeding with dense groundcover and organic mulch",
      "Frames patios and screens overlooked boundaries naturally",
      "Easy-care options for busy households",
    ],
    processSteps: [
      { title: "Aspect & Soil Review", detail: "Map sunny spots, damp corners, and existing favourites." },
      { title: "Nursery Selection", detail: "Hand-pick healthy, vigorous specimens from trusted UK nurseries." },
      { title: "Bed Prep & Planting", detail: "Weed clearance, soil conditioning, and balanced spacing." },
      { title: "Mulch & Care Plan", detail: "Deep watering and simple pruning calendar." },
    ],
    faqs: [
      {
        q: "Can you design borders that are safe for dogs and cats?",
        a: "Yes — just let us know and we will strictly exclude pet-toxic varieties from your planting palette.",
      },
      {
        q: "Do you offer low-maintenance planting?",
        a: "Definitely. Evergreen shrubs, ornamental grasses, and hardy perennials deliver impact with minimal pruning.",
      },
    ],
    keywords: ["planting design Bilston", "garden borders Wolverhampton", "raised beds West Midlands"],
  },
  {
    slug: "artificial-grass",
    title: "Artificial Grass",
    shortTitle: "Artificial Grass",
    category: "Soft Landscaping",
    summary:
      "Ultra-realistic, pet-friendly artificial lawns that stay lush, mud-free, and green all year round.",
    description:
      "Ideal for shaded courtyards, busy families, and pet owners tired of muddy paw prints. We install high-density, multi-tone artificial grass over a free-draining aggregate sub-base with weed membrane and invisible seams so it looks genuinely natural up close.",
    heroImage: "/images/garden-after.jpg",
    galleryImages: ["/images/garden-after.jpg", "/images/service-patio.jpg"],
    timeline: "1 – 3 days",
    warranty: "5-year installation warranty + manufacturer UV guarantee",
    priceGuide: "From £750",
    features: [
      "Multi-tone, soft-touch British-spec artificial turf",
      "Permeable granite dust & MOT Type 1 sub-base",
      "Heavy-duty geotextile weed membrane & timber/steel edging",
      "Pet-friendly drainage backing & optional odour-control infill",
    ],
    benefits: [
      "No mowing, mud, watering, or brown summer patches",
      "Safe, soft play surface for children and pets",
      "UV-stabilised fibres that won’t fade in sunlight",
      "Crisp, manicured look 365 days a year",
    ],
    processSteps: [
      { title: "Pile Selection", detail: "Touch sample swatches to choose blade height and density." },
      { title: "Base Excavation", detail: "Excavate, compact permeable aggregate, and lay membrane." },
      { title: "Seamless Fitting", detail: "Accurate cutting, glued invisible joins, and perimeter securing." },
      { title: "Power Brush Finish", detail: "Lifts every blade upright for an authentic, lush finish." },
    ],
    faqs: [
      {
        q: "Does artificial grass drain well in heavy UK rain?",
        a: "Yes — the perforated backing and free-draining sub-base let rainwater pass straight through without pooling.",
      },
      {
        q: "Is it suitable for dogs?",
        a: "Very much so. Solid waste lifts cleanly and urine drains through; an occasional rinse keeps it fresh.",
      },
    ],
    keywords: ["artificial grass Bilston", "artificial turf Wolverhampton", "pet friendly artificial lawn Dudley"],
  },
  {
    slug: "tree-hedge-trimming",
    title: "Tree & Hedge Trimming",
    shortTitle: "Tree & Hedge Care",
    category: "Care & Commercial",
    summary:
      "Crisp architectural hedge shaping, crown lifting, pruning, and safe clearance of overgrown greenery.",
    description:
      "Well-shaped hedges give a garden immediate structure and privacy. We trim privet, laurel, yew, leylandii, and mixed native hedgerows with razor-straight lines, plus carry out light tree pruning, deadwood removal, and seasonal reductions — leaving your property spotless.",
    heroImage: "/images/hero-1.jpg",
    galleryImages: ["/images/hero-1.jpg", "/images/garden-after.jpg"],
    timeline: "Half day – 2 days",
    warranty: "Fully insured & green-waste recycled",
    priceGuide: "From £140",
    features: [
      "Precision shaping for formal, boxwood & screening hedges",
      "Overgrown hedge reductions & height control",
      "Fruit tree pruning, crown thinning & deadwood clearance",
      "All arisings raked, blown clear & responsibly recycled",
    ],
    benefits: [
      "Restores natural sunlight to lawns, patios, and windows",
      "Encourages thicker, healthier regrowth",
      "Wildlife-aware checks before cutting during nesting season",
      "No green waste piles left behind",
    ],
    processSteps: [
      { title: "Site & Wildlife Check", detail: "Assess hedge health, access, and check for active nests." },
      { title: "Precision Cutting", detail: "Clean, sharp cuts for straight sides and level tops." },
      { title: "Shaping & Tidying", detail: "Clear beds, gutters, and hardstanding of clippings." },
      { title: "Eco Disposal", detail: "Green waste composted or recycled responsibly." },
    ],
    faqs: [
      {
        q: "How often should hedges be trimmed?",
        a: "Fast-growing hedges like privet and laurel benefit from 2–3 trims per year; slower species like yew usually need just one.",
      },
      {
        q: "Are you insured for working near boundaries and greenhouses?",
        a: "Yes, Bhuvi Private Ltd operates with full public liability insurance for complete peace of mind.",
      },
    ],
    keywords: ["hedge trimming Bilston", "tree pruning Wolverhampton", "hedge cutting Walsall"],
  },
  {
    slug: "garden-lighting",
    title: "Garden Lighting",
    shortTitle: "Garden Lighting",
    category: "Hard Landscaping",
    summary:
      "Warm, energy-efficient low-voltage LED lighting that extends your garden evenings and elevates security.",
    description:
      "Transform your garden after dusk with subtle, layered outdoor lighting. From warm uplights grazing mature trees and pergolas to recessed patio step lights and dusk-to-dawn pathway bollards, we design tasteful schemes with zero harsh glare.",
    heroImage: "/images/service-pond.jpg",
    galleryImages: ["/images/service-pond.jpg", "/images/hero-1.jpg"],
    timeline: "1 – 2 days",
    warranty: "IP65+ weatherproof fittings guaranteed",
    priceGuide: "From £480",
    features: [
      "Tree & feature uplighting, festoon canopies & spike spotlights",
      "Recessed deck, step & retaining-wall LED washers",
      "Low-voltage 12V safe systems & smart app/timer controls",
      "Concealed cabling routed safely beneath mulch or paving",
    ],
    benefits: [
      "Enjoy patios and outdoor dining long after sunset",
      "Highlights architectural plants and stone textures year-round",
      "Improves evening pathway safety and deters intruders",
      "Ultra-low running costs with modern warm-white LEDs",
    ],
    processSteps: [
      { title: "Evening Lighting Plan", detail: "Map focal points, steps, and warm-white colour temperatures." },
      { title: "Discreet Routing", detail: "Lay weatherproof conduit and waterproof junctions neatly." },
      { title: "Fitting & Aiming", detail: "Angle beams carefully to prevent neighbour glare." },
      { title: "Smart Setup", detail: "Configure timers, photocells, or mobile controls." },
    ],
    faqs: [
      {
        q: "Can lighting be added to an already-built garden?",
        a: "Yes — low-voltage 12V plug-and-play systems can be neatly concealed along existing borders with minimal disturbance.",
      },
      {
        q: "Do you work with NICEIC-certified electricians for mains hookups?",
        a: "Yes, any new external mains circuits are signed off by a qualified Part P electrician.",
      },
    ],
    keywords: ["garden lighting Wolverhampton", "outdoor LED lighting Bilston", "patio lighting West Midlands"],
  },
  {
    slug: "water-features-ponds",
    title: "Water Features & Ponds",
    shortTitle: "Water Features",
    category: "Design & Build",
    summary:
      "Tranquil wildlife ponds, natural rockery cascades, and contemporary stone water bowls.",
    description:
      "The gentle sound of moving water brings unmatched calm to any outdoor space and supports vital UK wildlife. We build lined natural ponds, self-contained modern fountains, and cascading rills with quiet, energy-efficient filtration systems.",
    heroImage: "/images/service-pond.jpg",
    galleryImages: ["/images/service-pond.jpg", "/images/hero-1.jpg"],
    timeline: "2 – 7 days",
    warranty: "5-year liner & construction guarantee",
    priceGuide: "From £850",
    features: [
      "Natural wildlife ponds with planted marginal shelves",
      "Contemporary slate blades, stone monoliths & stainless bowls",
      "Quality EPDM liners, protective underlay & quiet eco pumps",
      "Pondless waterfalls — ideal and safe for families with young children",
    ],
    benefits: [
      "Soothing ambient sound softens urban background noise",
      "Attracts frogs, dragonflies, birds, and pollinators",
      "Acts as a striking focal point from indoor windows",
      "Balanced planting keeps water naturally clear",
    ],
    processSteps: [
      { title: "Placement & Style", detail: "Balance sunlight, viewing angles, and safety considerations." },
      { title: "Excavation & Lining", detail: "Sculpt depths, protect with fleece, and fit durable liners." },
      { title: "Stonework & Pumps", detail: "Natural edging, hidden pipework, and whisper-quiet filtration." },
      { title: "Aquatic Planting", detail: "Oxygenators, lilies, and marginal plants for clear water." },
    ],
    faqs: [
      {
        q: "Are water features safe for young children?",
        a: "For family gardens we recommend pondless waterfalls or pebble-covered reservoir fountains with no deep standing water.",
      },
      {
        q: "How much maintenance does a pond need?",
        a: "Once balanced with marginal and oxygenating plants, a quick autumn net and occasional filter rinse is usually enough.",
      },
    ],
    keywords: ["garden ponds Bilston", "water features Wolverhampton", "wildlife pond West Midlands"],
  },
  {
    slug: "driveways",
    title: "Driveways",
    shortTitle: "Driveways",
    category: "Hard Landscaping",
    summary:
      "Durable block paving, resin-bound, and gravel driveways built to SuDS drainage regulations.",
    description:
      "Your driveway sets the tone for your entire home. We install structurally engineered driveways across Bilston, Wolverhampton, and Dudley that resist rutting, pooling, and weed growth — finished with crisp kerbs, recessed inspection covers, and complementary planting.",
    heroImage: "/images/service-patio.jpg",
    galleryImages: ["/images/service-patio.jpg", "/images/garden-after.jpg"],
    timeline: "4 – 10 days",
    warranty: "5-year structural guarantee",
    priceGuide: "From £3,200",
    features: [
      "Block paving, permeable resin-bound & decorative shingle",
      "Deep excavation with heavy-duty compacted MOT Type 1 sub-base",
      "SuDS-compliant permeable drainage & ACO kerb channels",
      "Edging kerbs, brick aprons & matching front garden walls",
    ],
    benefits: [
      "Dramatically lifts kerb appeal and off-road parking space",
      "Engineered to withstand heavy modern SUVs and vans",
      "Permeable designs prevent surface puddling and icing",
      "Clean, low-weed finish built for British weather",
    ],
    processSteps: [
      { title: "Survey & Spec", detail: "Measure footprint, check drainage falls, and choose colours." },
      { title: "Excavate & Sub-base", detail: "Install geotextile membrane and deeply compacted aggregate." },
      { title: "Edging & Surface", detail: "Haunched kerbs and precision laying or trowel-finished resin." },
      { title: "Seal & Handover", detail: "Kiln-dried sand/resin finish and full clean-down." },
    ],
    faqs: [
      {
        q: "Do I need planning permission for a new front driveway?",
        a: "Permeable surfaces like resin-bound gravel or SuDS block paving generally do not require planning permission.",
      },
      {
        q: "How long before we can park on the new drive?",
        a: "Block paving can usually be driven on shortly after sanding; resin-bound drives typically cure in 24–48 hours.",
      },
    ],
    keywords: ["driveways Bilston", "block paving Wolverhampton", "resin driveways Dudley"],
  },
  {
    slug: "regular-garden-maintenance",
    title: "Regular Garden Maintenance",
    shortTitle: "Maintenance Plans",
    category: "Care & Commercial",
    summary:
      "Reliable weekly, fortnightly, or monthly visits to keep your garden pristine in every season.",
    description:
      "Love enjoying a beautiful garden without losing your weekends to weeding and mowing? Our friendly, punctual maintenance team keeps residential gardens across the Black Country tidy, vibrant, and flourishing — with flexible Basic, Standard, and Premium plans.",
    heroImage: "/images/garden-after.jpg",
    galleryImages: ["/images/garden-after.jpg", "/images/hero-1.jpg"],
    timeline: "Weekly, fortnightly, or monthly visits",
    warranty: "Consistent team & satisfaction guarantee",
    priceGuide: "From £65 / month",
    features: [
      "Precision lawn mowing, crisp strimming & half-moon edging",
      "Border weeding, deadheading, pruning & mulching",
      "Hedge trimming, leaf clearance & patio sweeping",
      "Seasonal planting refreshes & green-waste removal",
    ],
    benefits: [
      "Predictable fixed monthly pricing with no surprises",
      "Same familiar, trustworthy team caring for your garden",
      "Spots pests, diseases, or drainage issues early",
      "Tailored checklists around your garden’s unique plants",
    ],
    processSteps: [
      { title: "Walkthrough & Plan", detail: "Review your garden size, priorities, and visit frequency." },
      { title: "Fixed Schedule", detail: "Lock in your regular weekday slot with reminder texts." },
      { title: "Careful Visits", detail: "Mowing, pruning, weeding, and thorough blow-down." },
      { title: "Seasonal Reviews", detail: "Adjust tasks automatically from spring growth to autumn leaf fall." },
    ],
    faqs: [
      {
        q: "Can I pause or change my maintenance plan?",
        a: "Yes — our residential plans are flexible with 14 days' notice, so you're never locked into a rigid contract.",
      },
      {
        q: "Do you bring all your own tools and equipment?",
        a: "Yes, we arrive fully equipped with commercial-grade, well-maintained tools — including quiet battery options.",
      },
    ],
    keywords: ["garden maintenance Bilston", "gardener Wolverhampton", "regular lawn mowing West Midlands"],
  },
  {
    slug: "commercial-landscaping",
    title: "Commercial Landscaping",
    shortTitle: "Commercial",
    category: "Care & Commercial",
    summary:
      "First-impression grounds maintenance and bespoke outdoor schemes for offices, schools, and developments.",
    description:
      "Your exterior grounds reflect the quality of your business. We partner with property managers, landlords, retail parks, care homes, and housing developments across the West Midlands to deliver dependable, fully insured grounds maintenance, planting, and winter-ready site care.",
    heroImage: "/images/service-patio.jpg",
    galleryImages: ["/images/service-patio.jpg", "/images/hero-1.jpg"],
    timeline: "One-off projects or annual SLA contracts",
    warranty: "RAMS documentation & full public liability cover",
    priceGuide: "Custom commercial quote",
    features: [
      "Business park, office & retail frontage maintenance",
      "Housing association, landlord & communal garden contracts",
      "Hard landscaping, car park borders, litter picking & weed control",
      "Risk Assessments, Method Statements (RAMS) & DBS-ready staff",
    ],
    benefits: [
      "Consistent, audit-ready exterior presentation year-round",
      "Single point of contact and consolidated monthly invoicing",
      "Minimal disruption with early-morning or weekend scheduling",
      "Eco-responsible green-waste recycling & pollinator zones",
    ],
    processSteps: [
      { title: "Site Audit", detail: "Walk the grounds, identify safety hazards and visual priorities." },
      { title: "Proposal & SLA", detail: "Clear scope, schedule, RAMS, and transparent pricing." },
      { title: "Scheduled Delivery", detail: "Uniformed, insured team with digital visit sign-offs." },
      { title: "Quarterly Review", detail: "Proactive seasonal improvements and budget planning." },
    ],
    faqs: [
      {
        q: "Can you provide proof of insurance and RAMS before starting?",
        a: "Yes — we supply full insurance certificates, Risk Assessments, and Method Statements as standard for commercial clients.",
      },
      {
        q: "Which commercial areas do you cover?",
        a: "We serve Bilston, Wolverhampton, Dudley, Walsall, West Bromwich, and the wider West Midlands.",
      },
    ],
    keywords: ["commercial landscaping West Midlands", "grounds maintenance Wolverhampton", "business gardening Bilston"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
