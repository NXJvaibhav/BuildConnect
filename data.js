// Illustrative demonstration marketplace dataset for BuildConnect — Premium Experience 2.0

export const DEMO_STATS = [
  { label: 'Professionals', target: 12500, suffix: '+', note: 'Illustrative demo metric' },
  { label: 'Projects', target: 8200, suffix: '+', note: 'Illustrative demo metric' },
  { label: 'Service categories', target: 35, suffix: '+', note: 'Illustrative demo metric' },
  { label: 'Cities', target: 40, suffix: '+', note: 'Illustrative demo metric' }
];

export const SERVICE_CATEGORIES = [
  {
    id: 'interiors',
    title: 'Interior Renovation',
    description: 'Turnkey living spaces, acoustic paneling, custom lighting & spatial redesign.',
    servicesCount: 48,
    image: './assets/cat-interiors.jpg',
    popularTag: 'Most Requested'
  },
  {
    id: 'architecture',
    title: 'Architectural Design',
    description: 'Custom residences, structural blueprints, 3D BIM modeling & permit drawings.',
    servicesCount: 34,
    image: './assets/cat-architecture.jpg',
    popularTag: '3D Ready'
  },
  {
    id: 'kitchen',
    title: 'Bespoke Kitchens & Joinery',
    description: 'Modular cabinetry, natural stone islands, concealed appliances & millwork.',
    servicesCount: 29,
    image: './assets/cat-kitchen.jpg',
    popularTag: 'High Demand'
  },
  {
    id: 'painting',
    title: 'Precision Painting & Finishes',
    description: 'Micro-cement, limewash textures, zero-VOC interior & weatherproof exterior coats.',
    servicesCount: 41,
    image: './assets/hero-architecture.jpg',
    popularTag: 'Quick Turnaround'
  },
  {
    id: 'flooring',
    title: 'Flooring & Stonework',
    description: 'Herringbone engineered oak, Italian marble laying & seamless terrazzo pours.',
    servicesCount: 26,
    image: './assets/reno-after.jpg',
    popularTag: 'Craft Verified'
  },
  {
    id: 'turnkey',
    title: 'General Contracting',
    description: 'End-to-end civil construction, MEP coordination & milestone-tracked delivery.',
    servicesCount: 37,
    image: './assets/reno-before.jpg',
    popularTag: 'Escrow Supported'
  }
];

export const POPULAR_SEARCHES = [
  'Interior renovation · Baner',
  'Modern kitchen remodel',
  'Herringbone oak flooring',
  'Architectural 3D visualization',
  'Limewash & interior painting',
  'Full villa construction · Koregaon Park'
];

export const LOCATION_SUGGESTIONS = [
  'All Locations',
  'Baner, Pune',
  'Wakad, Pune',
  'Koregaon Park, Pune',
  'Bandra West, Mumbai',
  'Indiranagar, Bengaluru'
];

export const PROFESSIONALS = [
  {
    id: 'studio-kora',
    name: 'Studio Kora Architecture & Interiors',
    shortName: 'Studio Kora',
    initials: 'SK',
    category: 'interiors',
    categoryLabel: 'Interior Renovation',
    location: 'Baner, Pune',
    coords: { x: 32, y: 38 },
    experienceYears: 8,
    rating: 4.8,
    reviewsCount: 64,
    portfolioCount: 24,
    baseQuotation: 45000,
    quotationDisplay: '₹45,000',
    responseTime: '< 2 hrs',
    verified: true,
    badges: ['Identity Verified', 'Insured Studio', '3D BIM Enabled'],
    coverImage: './assets/cat-interiors.jpg',
    tagline: 'Minimalist warm-modern residences engineered with architectural lighting and tactile natural finishes.',
    about: 'Founded in Pune, Studio Kora specializes in end-to-end apartment and villa transformations. Every project ships with interactive 3D walkthroughs, itemized milestone BOQs, and weekly photo progress logs inside BuildConnect.',
    highlights: ['Transparent BOQ breakdown', 'Dedicated site supervisor', '5-year structural workmanship warranty'],
    portfolio: [
      { id: 'p1', title: 'Baner Horizon Penthouse', category: 'Living Room', year: '2026', area: '2,450 sq.ft', duration: '11 weeks', image: './assets/cat-interiors.jpg', summary: 'Full structural reconfiguration with recessed cove illumination and oak millwork.' },
      { id: 'p2', title: 'Aundh Courtyard Residence', category: 'Full Home', year: '2026', area: '3,100 sq.ft', duration: '16 weeks', image: './assets/hero-architecture.jpg', summary: 'Indoor-outdoor pavilion integrating raw concrete soffits with floor-to-ceiling glazing.' },
      { id: 'p3', title: 'Kothrud Herringbone Loft', category: 'Flooring', year: '2025', area: '1,680 sq.ft', duration: '7 weeks', image: './assets/reno-after.jpg', summary: 'Acoustic subfloor leveling and European white oak herringbone installation.' }
    ],
    hasBeforeAfter: true,
    beforeImage: './assets/reno-before.jpg',
    afterImage: './assets/reno-after.jpg'
  },
  {
    id: 'atelier-verma',
    name: 'Atelier Verma & Associates',
    shortName: 'Atelier Verma',
    initials: 'AV',
    category: 'architecture',
    categoryLabel: 'Architectural Design',
    location: 'Koregaon Park, Pune',
    coords: { x: 64, y: 48 },
    experienceYears: 11,
    rating: 4.9,
    reviewsCount: 91,
    portfolioCount: 38,
    baseQuotation: 62000,
    quotationDisplay: '₹62,000',
    responseTime: '< 3 hrs',
    verified: true,
    badges: ['COA Licensed', 'Sustainability Certified', 'Award Finalist'],
    coverImage: './assets/cat-architecture.jpg',
    tagline: 'Climate-responsive residential architecture, cantilevered concrete volumes, and turnkey execution.',
    about: 'Atelier Verma delivers passive-cooled custom villas and boutique commercial spaces across Pune and Mumbai. Clients review structural models in real-time 3D before breaking ground.',
    highlights: ['Passive daylight simulation', 'PMC & municipal approvals', 'Structural engineer in-house'],
    portfolio: [
      { id: 'p4', title: 'Koregaon Cantilever Villa', category: 'Exterior', year: '2026', area: '4,800 sq.ft', duration: '10 months', image: './assets/cat-architecture.jpg', summary: 'Post-tensioned roof slab with travertine facade and rainwater courtyard.' },
      { id: 'p5', title: 'Viman Nagar Glass Studio', category: 'Pavilion', year: '2025', area: '2,200 sq.ft', duration: '5 months', image: './assets/hero-architecture.jpg', summary: 'Low-E double-glazed studio workspace surrounded by native bamboo planters.' }
    ],
    hasBeforeAfter: false,
    beforeImage: './assets/reno-before.jpg',
    afterImage: './assets/reno-after.jpg'
  },
  {
    id: 'nordic-craft',
    name: 'NordicCraft Modular & Joinery',
    shortName: 'NordicCraft',
    initials: 'NC',
    category: 'kitchen',
    categoryLabel: 'Bespoke Kitchens & Joinery',
    location: 'Wakad, Pune',
    coords: { x: 20, y: 24 },
    experienceYears: 5,
    rating: 4.6,
    reviewsCount: 47,
    portfolioCount: 18,
    baseQuotation: 42000,
    quotationDisplay: '₹42,000',
    responseTime: '< 1 hr',
    verified: true,
    badges: ['Factory Finish', 'On-Time SLA', 'Blum Partner'],
    coverImage: './assets/cat-kitchen.jpg',
    tagline: 'Precision CNC-crafted kitchens, monolithic stone islands, and concealed architectural wardrobes.',
    about: 'NordicCraft pairs German hardware with moisture-resistant marine ply and quartz craftsmanship. Every cabinet elevation is approved in 3D before factory fabrication begins.',
    highlights: ['18-day installation guarantee', '10-year hardware warranty', 'Zero-dust site assembly'],
    portfolio: [
      { id: 'p6', title: 'Wakad Navy Marble Kitchen', category: 'Kitchen', year: '2026', area: '340 sq.ft', duration: '3 weeks', image: './assets/cat-kitchen.jpg', summary: 'Matte marine-blue PU shutters paired with Statuario waterfall island.' },
      { id: 'p7', title: 'Bavdhan Minimalist Suite', category: 'Joinery', year: '2025', area: '1,900 sq.ft', duration: '5 weeks', image: './assets/cat-interiors.jpg', summary: 'Floor-to-ceiling fluted oak wardrobes and integrated media wall.' }
    ],
    hasBeforeAfter: true,
    beforeImage: './assets/reno-before.jpg',
    afterImage: './assets/cat-kitchen.jpg'
  },
  {
    id: 'surface-lab',
    name: 'SurfaceLab Finishes & Flooring',
    shortName: 'SurfaceLab',
    initials: 'SL',
    category: 'flooring',
    categoryLabel: 'Flooring & Stonework',
    location: 'Bandra West, Mumbai',
    coords: { x: 48, y: 70 },
    experienceYears: 7,
    rating: 4.7,
    reviewsCount: 53,
    portfolioCount: 29,
    baseQuotation: 38000,
    quotationDisplay: '₹38,000',
    responseTime: '< 2 hrs',
    verified: true,
    badges: ['Master Applicator', 'Zero-VOC Materials'],
    coverImage: './assets/reno-after.jpg',
    tagline: 'Seamless micro-cement walls, herringbone timber flooring, and architectural stone honing.',
    about: 'SurfaceLab brings museum-grade surface precision to residential renovations. Our moisture-tested subfloor prep and laser-leveled stone laying eliminate lippage and cracking.',
    highlights: ['Laser floor-leveling verification', 'Eco-certified sealants', 'Dust-extracted sanding'],
    portfolio: [
      { id: 'p8', title: 'Pali Hill Herringbone Loft', category: 'Flooring', year: '2026', area: '2,100 sq.ft', duration: '4 weeks', image: './assets/reno-after.jpg', summary: 'Hand-oiled engineered oak planks with flush brass transition strips.' },
      { id: 'p9', title: 'Bandra Micro-Cement Gallery', category: 'Finishes', year: '2025', area: '1,450 sq.ft', duration: '3 weeks', image: './assets/cat-interiors.jpg', summary: 'Seamless mineral plaster walls and matte polyurethane sealing.' }
    ],
    hasBeforeAfter: true,
    beforeImage: './assets/reno-before.jpg',
    afterImage: './assets/reno-after.jpg'
  },
  {
    id: 'prism-coatings',
    name: 'Prism Architectural Coatings',
    shortName: 'Prism Coatings',
    initials: 'PC',
    category: 'painting',
    categoryLabel: 'Precision Painting & Finishes',
    location: 'Indiranagar, Bengaluru',
    coords: { x: 78, y: 28 },
    experienceYears: 6,
    rating: 4.8,
    reviewsCount: 72,
    portfolioCount: 31,
    baseQuotation: 29500,
    quotationDisplay: '₹29,500',
    responseTime: '< 90 mins',
    verified: true,
    badges: ['Color Consultant', 'Dust-Free Prep'],
    coverImage: './assets/hero-architecture.jpg',
    tagline: 'Bespoke limewash, architectural matte paints, and mechanized sanding with zero mess.',
    about: 'Prism Coatings combines spectrometer color matching with vacuum-assisted sanding and clean masking protocols for occupied or newly renovated homes.',
    highlights: ['Digital area laser measurement', 'Same-day color sample boards', 'Full furniture protection'],
    portfolio: [
      { id: 'p10', title: '100ft Road Pavilion Refresh', category: 'Painting', year: '2026', area: '2,900 sq.ft', duration: '12 days', image: './assets/hero-architecture.jpg', summary: 'Breathable mineral limewash across double-height living walls.' }
    ],
    hasBeforeAfter: false,
    beforeImage: './assets/reno-before.jpg',
    afterImage: './assets/hero-architecture.jpg'
  },
  {
    id: 'structline-build',
    name: 'StructLine Turnkey Contracting',
    shortName: 'StructLine',
    initials: 'ST',
    category: 'turnkey',
    categoryLabel: 'General Contracting',
    location: 'Baner, Pune',
    coords: { x: 56, y: 20 },
    experienceYears: 12,
    rating: 4.9,
    reviewsCount: 108,
    portfolioCount: 44,
    baseQuotation: 78000,
    quotationDisplay: '₹78,000',
    responseTime: '< 4 hrs',
    verified: true,
    badges: ['ISO 9001 Process', 'Escrow Milestone Ready', 'Structural Audit'],
    coverImage: './assets/reno-before.jpg',
    tagline: 'Disciplined civil contracting, structural retrofits, and MEP engineering on strict schedules.',
    about: 'StructLine executes complex structural renovations and ground-up homes with daily site checklists, digital RFIs, and stage-gated milestone sign-offs.',
    highlights: ['Daily site photo reports', 'MEP clash detection', 'Fixed-price milestone contracts'],
    portfolio: [
      { id: 'p11', title: 'Baner Structural Remodel', category: 'Turnkey', year: '2026', area: '3,400 sq.ft', duration: '18 weeks', image: './assets/reno-after.jpg', summary: 'Complete wall removal, steel beam insertion, electrical rewiring, and finishing.' }
    ],
    hasBeforeAfter: true,
    beforeImage: './assets/reno-before.jpg',
    afterImage: './assets/reno-after.jpg'
  }
];

export const INITIAL_KANBAN_PROJECTS = [
  {
    id: 'PRJ-204',
    title: 'Baner 3BHK Living & Dining Renovation',
    location: 'Baner, Pune',
    category: 'Interior Renovation',
    proName: 'Studio Kora',
    customerName: 'Aarav Mehta',
    estimate: '₹6,40,000 (Est.)',
    stage: 'New',
    dueDate: 'Dec 18',
    progress: 10
  },
  {
    id: 'PRJ-201',
    title: 'Modular Statuario Kitchen Upgrade',
    location: 'Wakad, Pune',
    category: 'Kitchen & Joinery',
    proName: 'NordicCraft',
    customerName: 'Riya Deshmukh',
    estimate: '₹3,85,000 (Est.)',
    stage: 'Quotation pending',
    dueDate: 'Dec 14',
    progress: 25
  },
  {
    id: 'PRJ-198',
    title: 'Herringbone Oak Flooring · Master Suite',
    location: 'Bandra West, Mumbai',
    category: 'Flooring & Stonework',
    proName: 'SurfaceLab',
    customerName: 'Kabir Malhotra',
    estimate: '₹2,15,000 (Est.)',
    stage: 'Scheduled',
    dueDate: 'Dec 10',
    progress: 45
  },
  {
    id: 'PRJ-194',
    title: 'Cantilever Terrace & Courtyard Extension',
    location: 'Koregaon Park, Pune',
    category: 'Architectural Design',
    proName: 'Atelier Verma',
    customerName: 'Neha Kulkarni',
    estimate: '₹14,50,000 (Est.)',
    stage: 'In progress',
    dueDate: 'Jan 08',
    progress: 72
  },
  {
    id: 'PRJ-189',
    title: 'Zero-VOC Limewash & Acoustic Paneling',
    location: 'Indiranagar, Bengaluru',
    category: 'Precision Painting',
    proName: 'Prism Coatings',
    customerName: 'Vikram Rao',
    estimate: '₹1,48,000 (Est.)',
    stage: 'Completed',
    dueDate: 'Nov 29',
    progress: 100
  }
];

export const INITIAL_ACTIVITY = [
  { id: 'act1', title: 'Quotation submitted', detail: 'Interior renovation · Studio Kora', time: '10 minutes ago', tone: 'blue' },
  { id: 'act2', title: 'New customer message', detail: 'Modular kitchen project · NordicCraft', time: '30 minutes ago', tone: 'orange' },
  { id: 'act3', title: 'Project milestone completed', detail: 'Subfloor laser leveling · SurfaceLab', time: '2 hours ago', tone: 'green' },
  { id: 'act4', title: '3D model revision uploaded', detail: 'Courtyard extension · Atelier Verma', time: 'Yesterday', tone: 'navy' }
];

export const INITIAL_NOTIFICATIONS = [
  { id: 'n1', title: 'Quotation ready for review', body: 'Studio Kora sent an itemized estimate for Baner 3BHK Renovation.', time: '10m ago', unread: true },
  { id: 'n2', title: 'Milestone sign-off requested', body: 'Atelier Verma marked Electrical Conduit Rough-in complete.', time: '2h ago', unread: true },
  { id: 'n3', title: 'New site visit confirmed', body: 'NordicCraft scheduled laser measurements for Dec 10, 11:00 AM.', time: '1d ago', unread: false }
];

export const PROJECT_TIMELINE_MILESTONES = [
  { id: 'm1', phase: '01 · Discovery & Laser Survey', date: 'Nov 12', status: 'done', note: 'Site dimensions & moisture tests verified' },
  { id: 'm2', phase: '02 · 3D Model & Material Sign-off', date: 'Nov 22', status: 'done', note: 'Oak herringbone & matte plaster approved' },
  { id: 'm3', phase: '03 · Civil, MEP & Subfloor Prep', date: 'Dec 06', status: 'active', note: 'Acoustic underlayment & cove wiring 72% complete' },
  { id: 'm4', phase: '04 · Joinery & Stone Installation', date: 'Dec 21', status: 'upcoming', note: 'Factory-finished cabinetry delivery scheduled' },
  { id: 'm5', phase: '05 · Final Snag-list & Handover', date: 'Jan 08', status: 'upcoming', note: 'Quality inspection & warranty issuance' }
];

export const FAQS = [
  {
    q: 'How does BuildConnect verify professionals on the platform?',
    a: 'Every studio and contractor completes identity verification, business registration checks, portfolio project audits, and reference verification before receiving a Verified badge.'
  },
  {
    q: 'Are the cost calculator and comparison figures binding quotes?',
    a: 'No. Smart Cost Estimator outputs and comparison baseline figures are clearly labeled as illustrative estimates to help you plan scope. Formal quotations are issued directly by your chosen professional after reviewing requirements.'
  },
  {
    q: 'Can I manage multiple quotes and project milestones in one place?',
    a: 'Yes. The BuildConnect Workspace combines enquiry tracking, side-by-side professional comparison, milestone timelines, messaging, and file sharing in a unified dashboard for both customers and contractors.'
  },
  {
    q: 'How do interactive 3D models and Before-and-After views work?',
    a: 'Professionals can attach 3D spatial previews and aligned before/after project photographs directly to their portfolios, letting you rotate designs and inspect real transformation craft before shortlisting.'
  },
  {
    q: 'Is BuildConnect built for independent trades as well as design studios?',
    a: 'Yes. Architects, interior studios, modular fabricators, flooring specialists, painters, and turnkey general contractors can all set up a branded storefront and manage leads inside BuildConnect.'
  }
];
