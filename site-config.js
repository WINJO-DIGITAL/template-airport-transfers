/* =====================================================================
   WINJO DIGITAL — AIRPORT TRANSFERS & EXECUTIVE CHAUFFEUR TEMPLATE
   site-config.js  ·  THE ONLY FILE YOU NEED TO EDIT FOR A NEW CLIENT
   ---------------------------------------------------------------------
   Change the values below, save, and refresh the page.
   Colours are applied as CSS variables automatically.
   Set any feature flag to false to hide that section.
   NOTE: everything here is EXAMPLE / TEMPLATE data.
   ===================================================================== */

window.SITE_CONFIG = {
  /* ---------- Template notice ---------- */
  templateNotice: {
    show: true,
    text: "WINJO Digital Template Preview — all business details, fares and reviews on this page are example data."
  },

  /* ---------- Business details ---------- */
  business: {
    name: "Crownline Executive Transfers",
    shortName: "Crownline",
    tagline: "Airport transfers & executive chauffeur services across Manchester, Liverpool & UK airports.",
    legalName: "Crownline Executive Transfers (Example)",
    region: "North West & UK Airports",
    locality: "Manchester",
    postcode: "M1 1AA",
    phone: "01253 496009",          // display format (Ofcom UK drama number — example only)
    phoneDial: "+441253496009",    // tel: link format
    whatsapp: "07700 900109",      // display format (Ofcom UK drama mobile — example only)
    whatsappIntl: "447700900109",  // wa.me format (44 + number without leading 0)
    email: "bookings@example.com",
    hours: "24 hours a day · 7 days a week",
    siteUrl: "https://template-airport-transfers.vercel.app/",
    licenceNote: "Template claim — replace with the client's council licence details",
    priceRange: "££"
  },

  /* ---------- Brand colours (CSS variables) ---------- */
  colours: {
    obsidian: "#0B0E14",
    platinum: "#F4F6F9",
    gold: "#D4AF37"
  },

  /* ---------- Feature toggles ---------- */
  features: {
    quoteForm: true,
    trustBar: true,
    fleet: true,
    routes: true,
    process: true,
    corporate: true,
    reviews: true,
    areas: true,
    faq: true,
    stickyMobileBar: true,
    whatsapp: true
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Airport transfers · Executive chauffeur · Manchester & Liverpool",
    headline: "Arrive relaxed.",
    headlineAccent: "Travel first class, every mile.",
    sub: "Punctual, licensed chauffeurs, flight tracking and meet & greet as standard. Fixed fares quoted upfront — no meters, no surprises.",
    image: "assets/images/hero-executive-s-class.jpg",
    imageAlt: "Black executive saloon used for airport transfers (example photo)",
    points: [
      "Fixed fares, confirmed before you travel",
      "Flight tracking & free waiting on delays",
      "Clean executive vehicles, DBS-checked drivers"
    ]
  },

  /* ---------- Quote form ---------- */
  quoteForm: {
    title: "Get an Instant Transfer Quote",
    subtitle: "Takes under a minute. We'll confirm your fixed fare.",
    airports: [
      "Manchester Airport (MAN)",
      "Liverpool John Lennon (LPL)",
      "Leeds Bradford (LBA)",
      "London Heathrow (LHR)",
      "London Gatwick (LGW)",
      "Other / Custom"
    ],
    vehicles: ["Executive Saloon", "Luxury MPV / 8-Seater", "Electric Executive"],
    submitLabel: "Request My Quote",
    whatsappLabel: "Send via WhatsApp Instead",
    endpoint: "/api/enquiry",          // Vercel function that emails the lead (see api/enquiry.js)
    successTitle: "Thank you — your quote request has been received.",
    successText: "We'll confirm your fixed fare shortly. Need a faster answer? Call or WhatsApp us.",
    privacyNote: "Your details are only used to quote for your journey. (Template wording — link your privacy policy.)"
  },

  /* ---------- Trust bar ---------- */
  trustBar: [
    { icon: "plane", label: "Live Flight Tracking", note: "We adjust pickup to your landing time" },
    { icon: "greet", label: "Meet & Greet Included", note: "Driver waits in arrivals with a name board" },
    { icon: "shield", label: "Council Licensed & DBS Checked", note: "Professional, vetted chauffeurs" },
    { icon: "clock", label: "Free Waiting Time on Delays", note: "No charge while we track your flight" }
  ],

  /* ---------- Fleet ---------- */
  fleet: [
    {
      id: "saloon", type: "saloon", name: "Executive Saloon",
      image: "assets/images/fleet-executive-saloon.jpg", imageAlt: "Black Mercedes-Benz E-Class executive saloon (example photo)",
      example: "e.g. Mercedes-Benz E-Class or similar",
      desc: "Quiet, comfortable and ideal for business travellers, couples and airport runs.",
      passengers: 3, suitcases: 2, handLuggage: 2,
      features: ["Leather seats", "Phone chargers", "Bottled water"]
    },
    {
      id: "mpv", type: "mpv", name: "Luxury MPV / 8-Seater",
      image: "assets/images/fleet-luxury-mpv.jpg", imageAlt: "Black Mercedes-Benz V-Class luxury MPV (example photo)",
      example: "e.g. Mercedes-Benz V-Class or similar",
      desc: "Extra space for families, groups and golf bags, with room for plenty of luggage.",
      passengers: 8, suitcases: 8, handLuggage: 4,
      features: ["Flexible seating", "Child seats on request", "Group friendly"]
    },
    {
      id: "electric", type: "electric", name: "Electric Executive",
      image: "assets/images/fleet-electric-executive.jpg", imageAlt: "Mercedes-Benz EQE electric executive saloon (example photo)",
      example: "e.g. Tesla Model S / Mercedes EQE or similar",
      desc: "Silent, zero-emission travel for eco-conscious clients and corporate ESG policies.",
      passengers: 3, suitcases: 2, handLuggage: 2,
      features: ["Zero tailpipe emissions", "Ultra-quiet cabin", "Premium comfort"]
    }
  ],

  /* ---------- Popular routes (EXAMPLE fares — customise) ---------- */
  routesNote: "Example routes and fares for this template only. Replace with the client's own fixed fares.",
  routes: [
    { from: "Manchester City Centre", to: "Manchester Airport", time: "Approx. 30 min", fare: "from £35" },
    { from: "Liverpool City Centre", to: "Liverpool John Lennon", time: "Approx. 25 min", fare: "from £30" },
    { from: "Preston", to: "Manchester Airport", time: "Approx. 60 min", fare: "from £65" },
    { from: "Blackpool", to: "Manchester Airport", time: "Approx. 70 min", fare: "from £75" },
    { from: "Leeds", to: "Leeds Bradford Airport", time: "Approx. 25 min", fare: "from £35" },
    { from: "Manchester", to: "London Heathrow", time: "Approx. 4 hrs", fare: "from £280" }
  ],

  /* ---------- 4-step process ---------- */
  process: [
    { title: "Book in under a minute", text: "Send your journey details by form, WhatsApp or phone and get a fixed fare." },
    { title: "We track your flight", text: "Your chauffeur monitors arrivals and adjusts pickup automatically for delays." },
    { title: "Meet & greet on arrival", text: "Your driver waits in arrivals with a name board and helps with your luggage." },
    { title: "Relax and arrive on time", text: "Sit back in a clean executive vehicle and enjoy a smooth, comfortable journey." }
  ],

  /* ---------- Corporate accounts ---------- */
  corporate: {
    eyebrow: "For businesses",
    title: "Corporate Accounts & Executive Travel",
    text: "Priority booking, monthly invoicing and consistent chauffeur standards for companies, hotels and travel managers.",
    benefits: ["Monthly invoicing", "Priority dispatch", "Dedicated account contact", "Detailed journey receipts"],
    cta: "Open a Corporate Account"
  },

  /* ---------- Reviews (EXAMPLE) ---------- */
  reviewsNote: "Example reviews for this template. Replace with genuine, permissioned customer reviews.",
  reviews: [
    { name: "Example Customer A", trip: "Manchester Airport transfer", rating: 5, text: "Driver was early, car was spotless and the fare was exactly as quoted. Couldn't ask for more." },
    { name: "Example Customer B", trip: "Heathrow to Liverpool", rating: 5, text: "Our flight was delayed two hours and the driver was still waiting with a smile. Brilliant service." },
    { name: "Example Customer C", trip: "Corporate booking", rating: 5, text: "We use them for client pickups. Professional, reliable and easy monthly invoicing." }
  ],

  /* ---------- Areas & airports covered ---------- */
  airportsCovered: [
    "Manchester Airport", "Liverpool John Lennon", "Leeds Bradford", "East Midlands",
    "Birmingham", "London Heathrow", "London Gatwick", "London Stansted", "London Luton", "London City"
  ],
  areas: [
    "Manchester", "Salford", "Stockport", "Bolton", "Wigan", "Warrington", "Liverpool", "Wirral",
    "Southport", "Preston", "Blackpool", "Lytham St Annes", "Lancaster", "Chester", "Leeds", "Bradford"
  ],

  /* ---------- FAQ ---------- */
  faq: [
    { q: "How much does an airport transfer cost?", a: "Fares are fixed and quoted upfront based on pickup, destination, vehicle and passengers. Send your journey details for an exact price — example route fares are shown on this page." },
    { q: "What happens if my flight is delayed?", a: "We track your flight live and adjust the pickup time automatically, with free waiting time for delays on airport pickups." },
    { q: "Will the driver meet me inside the airport?", a: "Yes. Meet & greet is included on airport pickups — your chauffeur waits in arrivals with a name board and helps with luggage." },
    { q: "How many passengers and suitcases can you take?", a: "Our Executive Saloon takes up to 3 passengers with 2 large suitcases. The Luxury MPV / 8-Seater takes up to 8 passengers with 8 suitcases. Tell us your luggage and we'll recommend the right vehicle." },
    { q: "Do you provide child seats?", a: "Child and booster seats can be provided on request — just mention it when booking." },
    { q: "Can I book a return journey?", a: "Yes. Choose 'Return' in the quote form and add your return date and time." },
    { q: "Do you offer corporate accounts?", a: "Yes. Businesses can open a corporate account with monthly invoicing, priority dispatch and detailed receipts." },
    { q: "How far in advance should I book?", a: "Booking at least 24 hours ahead is recommended, but last-minute transfers are often possible — call or WhatsApp to check availability." }
  ],

  /* ---------- Footer ---------- */
  footer: {
    about: "Premium airport transfers and executive chauffeur services for business and leisure travellers.",
    credit: "Template by WINJO Digital",
    photoCredits: "Example photos: Dinkun Chen, Alexander Migl & Ethan Llamas via Wikimedia Commons (CC BY-SA 4.0)"
  }
};
