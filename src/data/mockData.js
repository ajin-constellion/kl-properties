/* ============================================================
   KL Properties clone — mock data layer
   All imagery uses verified Unsplash URLs; every <SmartImage>
   still renders a graceful gradient + SVG fallback on error.
   ============================================================ */

const img = (id, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ------------------------------------------------------------------ */
/*  Hero banner carousel                                               */
/* ------------------------------------------------------------------ */
export const heroSlides = [
  {
    id: 'skyline-marine-drive',
    developer: 'Skyline Builders',
    badge: 'Official Launch Partner',
    project: 'Skyline Marine Drive',
    headline: 'Waterfront residences overlooking the Kochi backwaters',
    location: 'Marine Drive, Kochi',
    config: '3 & 4 BHK Apartments',
    price: '₹1.35 Cr* onwards',
    rera: 'K-RERA/PRJ/ER/012/2026',
    tag: 'New Launch',
    image: img('1545324418-cc1a3fa10c00', 1800),
    imageAlt: 'Skyline Marine Drive waterfront apartments by Skyline Builders, Kochi',
    query: 'Skyline Marine Drive Skyline Builders Kochi',
  },
  {
    id: 'artech-kaveri',
    developer: 'Artech Realtors',
    badge: 'K-RERA Registered',
    project: 'Artech Kaveri',
    headline: 'Smart 2, 3 & 4 BHK residences near Technopark',
    location: 'Kazhakootam, Thiruvananthapuram',
    config: '2, 3 & 4 BHK Apartments',
    price: '₹1.10 Cr* onwards',
    rera: 'K-RERA/PRJ/TVM/045/2026',
    tag: 'Featured Launch',
    image: img('1600596542815-ffad4c1539a9', 1800),
    imageAlt: 'Artech Kaveri apartments in Kazhakootam, Thiruvananthapuram',
    query: 'Artech Kaveri Artech Realtors Kazhakootam Thiruvananthapuram',
  },
  {
    id: 'sobha-emerald',
    developer: 'Sobha Limited',
    badge: 'Exclusive Pre-launch',
    project: 'Sobha Emerald',
    headline: 'Expansive homes overlooking a 12-acre green belt in Thrissur',
    location: 'Puzhakkal, Thrissur',
    config: '3 & 4 BHK Apartments',
    price: '₹1.28 Cr* onwards',
    rera: 'K-RERA/PRJ/TSR/078/2026',
    tag: 'Pre-launch',
    image: img('1613490493576-7fde63acd811', 1800),
    imageAlt: 'Sobha Emerald high-rise residences in Puzhakkal, Thrissur',
    query: 'Sobha Emerald Puzhakkal Thrissur',
  },
];

/* ------------------------------------------------------------------ */
/*  Search: rotating placeholders, tabs and filter configuration       */
/* ------------------------------------------------------------------ */
export const rotatingPlaceholders = [
  'Enter Locality, Project or City',
  'Try "3 BHK for sale in Kakkanad, Kochi"',
  'Try "Kazhakootam, Trivandrum"',
  'Try "Beach view villa in Kozhikode"',
  'Try "10 Cent plot in Thrissur"',
  'Try "Office space in Infopark, Kochi"',
];

export const residentialTypes = [
  'Apartment',
  'Independent House / Villa',
  'Builder Floor',
  'Studio Apartment',
  'Penthouse',
  'Farm House',
  'Serviced Apartment',
  'Residential Plot',
];

export const commercialTypes = [
  'Office Space',
  'Retail / Showroom',
  'Co-working Space',
  'Warehouse / Godown',
  'Industrial Building',
  'Commercial Land',
  'Hotel / Guest House',
  'Cold Storage',
];

export const plotTypes = [
  'Residential Plot',
  'Commercial Plot',
  'Agricultural Land',
  'Industrial Land',
  'Farm Land',
  'Corner Plot',
  'Gated Township Plot',
  'Plot with Construction',
];

export const budgetOptions = {
  sale: ['No min', '₹10 L', '₹25 L', '₹50 L', '₹75 L', '₹1 Cr', '₹1.5 Cr', '₹2 Cr', '₹3 Cr', '₹5 Cr', '₹10 Cr'],
  rent: ['No min', '₹5,000', '₹10,000', '₹15,000', '₹20,000', '₹30,000', '₹50,000', '₹75,000', '₹1 L'],
};

const padMax = (list) => list.map((v, i) => (i === 0 ? 'No max' : v));

export const budgetMaxOptions = {
  sale: padMax(budgetOptions.sale),
  rent: padMax(budgetOptions.rent),
};

const BED_OPTIONS = ['Any', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'];
const WASH_OPTIONS = ['Any', '1+', '2+', '3+', '4+'];
const POSTED_BY = ['Any', 'Owner', 'Agent', 'Builder'];

const residentialTabBase = {
  filterTypes: residentialTypes,
  filterLabel: 'Property Type',
  filterHint: 'Select the property types you want to explore',
  budgetKey: 'sale',
  bedLabel: 'Bedroom',
  bedOptions: BED_OPTIONS,
  statusLabel: 'Construction Status',
  statusOptions: ['Any', 'New Launch', 'Under Construction', 'Ready to Move'],
  postedBy: POSTED_BY,
  switchTo: 'commercial',
  switchText: 'Looking for office or retail spaces?',
  switchCta: 'Switch to Commercial',
};

export const searchTabs = [
  {
    ...residentialTabBase,
    id: 'buy',
    label: 'Buy',
    icon: 'Home',
    placeholders: [
      'Enter Locality, Project or City',
      'Try "3 BHK for sale in Kakkanad, Kochi"',
      'Try "Villa in Kazhakootam, Trivandrum"',
      'Try "New homes in Panampilly Nagar, Kochi"',
    ],
    dropdowns: [
      {
        id: 'ptype',
        label: 'All Residential',
        options: ['All Residential', ...residentialTypes],
        action: 'drawer',
      },
    ],
  },
  {
    ...residentialTabBase,
    id: 'rent',
    label: 'Rent',
    icon: 'KeyRound',
    budgetKey: 'rent',
    placeholders: [
      'Enter Locality, Project or City',
      'Try "2 BHK for rent in Kakkanad, Kochi"',
      'Try "Furnished flats in Technopark, Trivandrum"',
      'Try "Family flats near Infopark, Kochi"',
    ],
    dropdowns: [
      {
        id: 'ptype',
        label: 'All Residential',
        options: ['All Residential', ...residentialTypes],
        action: 'drawer',
      },
      {
        id: 'rental',
        label: 'All Rental Properties',
        options: [
          'All Rental Properties',
          'Owner Properties',
          'Brokerage-free',
          'Immediately Available',
          'Family Friendly',
          'Bachelor Friendly',
        ],
        action: 'menu',
      },
    ],
  },
  {
    ...residentialTabBase,
    id: 'newLaunch',
    label: 'New Launch',
    icon: 'Sparkles',
    dot: true,
    placeholders: [
      'Enter Locality, Project or City',
      'Try "New launch projects in Kochi"',
      'Try "K-RERA registered projects in Thiruvananthapuram"',
      'Try "Pre-launch homes in Thrissur"',
    ],
    dropdowns: [
      {
        id: 'ptype',
        label: 'All Residential',
        options: ['All Residential', ...residentialTypes],
        action: 'drawer',
      },
    ],
  },
  {
    ...residentialTabBase,
    id: 'commercial',
    label: 'Commercial',
    icon: 'Building2',
    filterTypes: commercialTypes,
    filterLabel: 'Commercial Type',
    filterHint: 'Choose the commercial spaces you need',
    bedLabel: 'Washrooms',
    bedOptions: WASH_OPTIONS,
    statusOptions: ['Any', 'New Launch', 'Under Construction', 'Ready to Move', 'Fully Furnished'],
    switchTo: 'buy',
    switchText: 'Looking for a home instead?',
    switchCta: 'Switch to Residential',
    placeholders: [
      'Enter Locality, Project or City',
      'Try "Office space in Infopark, Kochi"',
      'Try "Shops for rent in MG Road, Kochi"',
      'Try "Warehouses near Alappuzha"',
    ],
    dropdowns: [
      { id: 'deal', label: 'Buy', options: ['Buy', 'Lease'], action: 'menu' },
      {
        id: 'ptype',
        label: 'All Commercial',
        options: ['All Commercial', ...commercialTypes],
        action: 'drawer',
      },
    ],
  },
  {
    ...residentialTabBase,
    id: 'plots',
    label: 'Plots/Land',
    icon: 'LandPlot',
    filterTypes: plotTypes,
    filterLabel: 'Plot / Land Type',
    filterHint: 'Pick the land categories you are interested in',
    statusOptions: ['Any', 'New Launch', 'Under Development', 'Ready for Registration'],
    switchTo: 'commercial',
    switchText: 'Looking for built-up commercial spaces?',
    switchCta: 'Switch to Commercial',
    placeholders: [
      'Enter Locality, Project or City',
      'Try "Residential plots in Kakkanad"',
      'Try "DTCP approved plots near Thrissur"',
      'Try "Farm land near Palakkad"',
    ],
    dropdowns: [
      {
        id: 'ptype',
        label: 'All Plots / Land',
        options: ['All Plots / Land', ...plotTypes],
        action: 'drawer',
      },
    ],
  },
  {
    ...residentialTabBase,
    id: 'projects',
    label: 'Projects',
    icon: 'FolderKanban',
    placeholders: [
      'Enter Locality, Project or City',
      'Try "Skyline projects in Kochi"',
      'Try "Sobha projects in Thrissur"',
      'Try "Artech projects in Thiruvananthapuram"',
    ],
    dropdowns: [
      {
        id: 'projectType',
        label: 'Residential Project',
        options: ['Residential Project', 'Commercial Project', 'Plotted Development', 'Mixed-Use Project'],
        action: 'menu',
      },
      {
        id: 'ptype',
        label: 'All Residential',
        options: ['All Residential', ...residentialTypes],
        action: 'drawer',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Cities (used by header popover, autocomplete, Top Cities)          */
/* ------------------------------------------------------------------ */
export const cities = [
  {
    id: 'kochi',
    name: 'Kochi',
    label: 'Kochi',
    landmark: 'Marine Drive, Kochi',
    total: '48,600+ Properties',
    counts: { buy: '42,800+', rent: '16,400+', plots: '3,200+', pg: '2,600+', commercial: '5,400+' },
    localities: ['Kakkanad', 'Marine Drive', 'Panampilly Nagar', 'Edappally', 'Fort Kochi', 'Aluva'],
    image: img('1587474260584-136574528ed5', 900),
  },
  {
    id: 'thiruvananthapuram',
    name: 'Thiruvananthapuram',
    label: 'Thiruvananthapuram',
    landmark: 'Padmanabhaswamy Temple, Thiruvananthapuram',
    total: '36,400+ Properties',
    counts: { buy: '32,100+', rent: '12,800+', plots: '2,400+', pg: '2,100+', commercial: '3,600+' },
    localities: ['Kazhakootam', 'Technopark', 'Kowdiar', 'Vazhuthacaud', 'Pattom', 'Sreekariyam'],
    image: img('1570168007204-dfb528c6958f', 900),
  },
  {
    id: 'kozhikode',
    name: 'Kozhikode',
    label: 'Kozhikode',
    landmark: 'Kozhikode Beach, Kozhikode',
    total: '24,800+ Properties',
    counts: { buy: '22,300+', rent: '8,600+', plots: '1,800+', pg: '1,100+', commercial: '2,400+' },
    localities: ['Mavoor Road', 'Nadakkavu', 'Kannur Road', 'Beypore', 'Thondayad', 'Chevayur'],
    image: img('1598324789736-4861f89564a0', 900),
  },
  {
    id: 'thrissur',
    name: 'Thrissur',
    label: 'Thrissur',
    landmark: 'Vadakkunnathan Temple, Thrissur',
    total: '19,600+ Properties',
    counts: { buy: '17,900+', rent: '6,200+', plots: '1,900+', pg: '800+', commercial: '1,700+' },
    localities: ['Puzhakkal', 'Thrissur Round', 'East Fort', 'Sobha City', 'Ollur', 'Viyyur'],
    image: img('1571536802807-30451e3955d8', 900),
  },
  {
    id: 'kottayam',
    name: 'Kottayam',
    label: 'Kottayam',
    landmark: 'Kumarakom Backwaters, Kottayam',
    total: '12,400+ Properties',
    counts: { buy: '11,200+', rent: '3,800+', plots: '1,500+', pg: '600+', commercial: '1,100+' },
    localities: ['Ettumanoor', 'Kanjirampara', 'Kumarakom', 'Nattakom', 'Pala Road', 'Thellakom'],
    image: img('1596176530529-78163a4f7af2', 900),
  },
  {
    id: 'kannur',
    name: 'Kannur',
    label: 'Kannur',
    landmark: 'Payyambalam Beach, Kannur',
    total: '10,900+ Properties',
    counts: { buy: '9,800+', rent: '3,100+', plots: '1,300+', pg: '500+', commercial: '900+' },
    localities: ['Payyambalam', 'Taliparamba', 'Thalassery', 'Kannur Town', 'Chalode', 'Edakkad'],
    image: img('1558431382-27e303142255', 900),
  },
  {
    id: 'kollam',
    name: 'Kollam',
    label: 'Kollam',
    landmark: 'Ashtamudi Lake, Kollam',
    total: '11,700+ Properties',
    counts: { buy: '10,600+', rent: '3,400+', plots: '1,400+', pg: '550+', commercial: '1,000+' },
    localities: ['Asramam', 'Kilikollur', 'Kollam Beach', 'Chinnakada', 'Ayathil', 'Kadappakada'],
    image: img('1582510003544-4d00b7f74220', 900),
  },
  {
    id: 'palakkad',
    name: 'Palakkad',
    label: 'Palakkad',
    landmark: 'Palakkad Fort, Palakkad',
    total: '8,900+ Properties',
    counts: { buy: '8,100+', rent: '2,400+', plots: '1,600+', pg: '400+', commercial: '750+' },
    localities: ['Sekharipuram', 'Kalmandapam', 'Coimbatore Road', 'Chittur', 'Ottapalam', 'Mannarkkad'],
    image: img('1590050752117-238cb0fb12b1', 900),
  },
];

export const topCities = cities.map((city) => ({
  id: city.id,
  name: city.name,
  landmark: city.landmark,
  count: city.counts.buy,
  image: city.image,
}));

export const cityTabs = [
  { id: 'buy', label: 'Buy', countKey: 'buy', verb: 'Properties to buy' },
  { id: 'rent', label: 'Rent / Lease', countKey: 'rent', verb: 'Rental homes' },
  { id: 'plots', label: 'Plots/Land', countKey: 'plots', verb: 'Plots & land' },
  { id: 'pg', label: 'PG / Co-living', countKey: 'pg', verb: 'PG & co-living spaces' },
];

/* ------------------------------------------------------------------ */
/*  Explore options carousel (9 cards)                                  */
/* ------------------------------------------------------------------ */
export const exploreOptions = [
  { id: 'apartments-kochi', title: 'Apartments in Kochi', count: '8,420+ options', image: img('1545324418-cc1a3fa10c00', 600) },
  { id: 'villas-trivandrum', title: 'Villas in Thiruvananthapuram', count: '1,240+ options', image: img('1613490493576-7fde63acd811', 600) },
  { id: 'homes-thrissur', title: 'Independent Homes in Thrissur', count: '3,650+ options', image: img('1600596542815-ffad4c1539a9', 600) },
  { id: 'offices-kochi', title: 'Office Spaces in Kochi', count: '940+ options', image: img('1497366754035-f200968a6e72', 600) },
  { id: 'plots-thrissur', title: 'Plots in Thrissur', count: '1,760+ options', image: img('1500382017468-9049fed747ef', 600) },
  { id: 'pg-kochi', title: 'PG & Co-living in Kochi', count: '2,300+ options', image: img('1555854877-bab0e564b8d5', 600) },
  { id: 'farmhouses-palakkad', title: 'Farm Houses in Palakkad', count: '310+ options', image: img('1580587771525-78b9dba3b914', 600) },
  { id: 'retail-kozhikode', title: 'Shops & Showrooms in Kozhikode', count: '680+ options', image: img('1441986300917-64674bd600d8', 600) },
  { id: 'newlaunch-trivandrum', title: 'New Launch Projects in Thiruvananthapuram', count: '520+ options', image: img('1486406146926-c627a92ad1ab', 600) },
];

/* ------------------------------------------------------------------ */
/*  Newly launched projects (7)                                         */
/* ------------------------------------------------------------------ */
export const newlyLaunchedProjects = [
  {
    id: 'asset-signature',
    name: 'Asset Signature',
    developer: 'Asset Homes',
    location: 'Kakkanad, Kochi',
    config: '2, 3 & 4 BHK Apartments',
    price: '₹1.18 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/ER/021/2026',
    possession: 'Dec 2028',
    tag: 'NEW LAUNCH',
    zeroBrokerage: true,
    image: img('1600596542815-ffad4c1539a9', 700),
    phone: '+91 98470 41280',
    highlights: ['5 mins to Infopark Phase 1', 'Rooftop infinity pool & sky lounge', 'EV-ready covered parking'],
  },
  {
    id: 'skyline-marine-drive',
    name: 'Skyline Marine Drive',
    developer: 'Skyline Builders',
    location: 'Marine Drive, Kochi',
    config: '3 & 4 BHK Apartments',
    price: '₹1.35 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/ER/012/2026',
    possession: 'Jun 2028',
    tag: 'NEW LAUNCH',
    zeroBrokerage: true,
    image: img('1545324418-cc1a3fa10c00', 700),
    phone: '+91 98950 77310',
    highlights: ['Backwater-facing balconies', 'Marine Drive walkway at doorstep', 'Metro station in 5 mins'],
  },
  {
    id: 'confident-willow-heights',
    name: 'Confident Willow Heights',
    developer: 'Confident Group',
    location: 'Kakkanad, Kochi',
    config: '2 & 3 BHK Apartments',
    price: '₹98 L*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/ER/034/2026',
    possession: 'Dec 2027',
    tag: 'NEW LAUNCH',
    zeroBrokerage: true,
    image: img('1580587771525-78b9dba3b914', 700),
    phone: '+91 98460 55240',
    highlights: ['Gated community with 3-acre greens', 'Clubhouse with 30+ amenities', 'Close to SmartCity & Infopark'],
  },
  {
    id: 'desai-lakeview-residences',
    name: 'Desai Lakeview Residences',
    developer: 'Desai Homes',
    location: 'Panampilly Nagar, Kochi',
    config: '3 & 4 BHK Sky Residences',
    price: '₹1.52 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/ER/047/2026',
    possession: 'Jun 2029',
    tag: 'NEW LAUNCH',
    zeroBrokerage: true,
    image: img('1600566753190-17f0baa2a6c3', 700),
    phone: '+91 97440 63915',
    highlights: ['Lake-facing residences', 'Private lift lobbies', 'Rooftop deck with backwater views'],
  },
  {
    id: 'artech-kaveri',
    name: 'Artech Kaveri',
    developer: 'Artech Realtors',
    location: 'Kazhakootam, Thiruvananthapuram',
    config: '2, 3 & 4 BHK Apartments',
    price: '₹1.10 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/TVM/045/2026',
    possession: 'Dec 2028',
    tag: 'NEW LAUNCH',
    zeroBrokerage: true,
    image: img('1600047509807-ba8f99d2cdde', 700),
    phone: '+91 94470 71452',
    highlights: ['Walk to Technopark Phase 1', '3-level clubhouse', 'Solar-powered common areas'],
  },
  {
    id: 'kalyan-grandeur',
    name: 'Kalyan Grandeur',
    developer: 'Kalyan Developers',
    location: 'Kowdiar, Thiruvananthapuram',
    config: '3 & 4 BHK Apartments',
    price: '₹1.75 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/TVM/056/2026',
    possession: 'Jun 2029',
    tag: 'NEW LAUNCH',
    zeroBrokerage: true,
    image: img('1512917774080-9991f1c4c750', 700),
    phone: '+91 98470 33281',
    highlights: ['Tree-lined avenues & central park', '45,000 sq.ft. clubhouse', '10 mins to Trivandrum city centre'],
  },
  {
    id: 'sobha-emerald',
    name: 'Sobha Emerald',
    developer: 'Sobha Limited',
    location: 'Puzhakkal, Thrissur',
    config: '3 & 4 BHK Apartments',
    price: '₹1.28 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/TSR/078/2026',
    possession: 'Dec 2028',
    tag: 'NEW LAUNCH',
    zeroBrokerage: true,
    image: img('1613490493576-7fde63acd811', 700),
    phone: '+91 98950 88123',
    highlights: ['12-acre green belt frontage', 'Backwater-themed landscape', '3-level clubhouse'],
  },
];

/* ------------------------------------------------------------------ */
/*  Handpicked residential projects (4 featured cards)                   */
/* ------------------------------------------------------------------ */
export const handpickedProjects = [
  {
    id: 'skyline-waterfront',
    name: 'Skyline Waterfront',
    developer: 'Skyline Builders',
    location: 'Marine Drive, Kochi',
    config: '3 & 4 BHK Apartments',
    price: '₹2.10 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/ER/014/2025',
    possession: 'Dec 2028',
    image: img('1564013799919-ab600027ffc6', 800),
    phone: '+91 98950 71205',
    highlights: ['3-acre waterfront township', '1.2 lakh sq.ft. clubhouse', 'International curriculum school inside'],
  },
  {
    id: 'vkl-emerald-heights',
    name: 'VKL Emerald Heights',
    developer: 'VKL Builders',
    location: 'Thellakom, Kottayam',
    config: '3 & 4 BHK Villas',
    price: '₹1.15 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/KTM/063/2025',
    possession: 'Dec 2027',
    image: img('1605146769289-440113cc3d00', 800),
    phone: '+91 98470 90431',
    highlights: ['Gated villa community near Kumarakom road', 'Rainwater harvesting & solar common areas', 'Clubhouse with Ayurvedic spa'],
  },
  {
    id: 'confident-marina',
    name: 'Confident Marina',
    developer: 'Confident Group',
    location: 'Beypore, Kozhikode',
    config: '2 & 3 BHK Residences',
    price: '₹1.65 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/KKD/052/2025',
    possession: 'Dec 2028',
    image: img('1613977257363-707ba9348227', 800),
    phone: '+91 98460 63117',
    highlights: ['Arabian Sea views', '10-acre lifestyle precinct', 'Private beach club & spa'],
  },
  {
    id: 'asset-aurum',
    name: 'Asset Aurum',
    developer: 'Asset Homes',
    location: 'Kazhakootam, Thiruvananthapuram',
    config: '3 & 4 BHK Apartments',
    price: '₹2.40 Cr*',
    priceNote: 'onwards',
    rera: 'K-RERA/PRJ/TVM/049/2025',
    possession: 'Jun 2029',
    image: img('1602343168117-bb8ffe3e2e9f', 800),
    phone: '+91 98470 88124',
    highlights: ['6.5-acre landscaped gardens', '50,000 sq.ft. clubhouse', 'Near Technopark & NH 66'],
  },
];

/* ------------------------------------------------------------------ */
/*  Upcoming projects showcase (3 slides)                               */
/* ------------------------------------------------------------------ */
export const upcomingProjects = [
  {
    id: 'kalyan-solitaire',
    name: 'Kalyan Solitaire',
    developer: 'Kalyan Developers',
    location: 'Kowdiar, Thiruvananthapuram',
    config: '2 & 3 BHK Apartments',
    price: '₹92 L*',
    priceNote: 'early-bird price onwards',
    rera: 'K-RERA/PRJ/TVM/082/2026',
    possession: 'Dec 2028',
    badge: 'Upcoming · Early Bird',
    image: img('1568605114967-8130f3a36994', 1800),
    imageAlt: 'Kalyan Solitaire upcoming residences in Kowdiar, Thiruvananthapuram',
    benefits: [
      'Pre-launch price advantage — save up to ₹8 L*',
      'Pick your floor plan before the public launch',
      'Zero pre-EMI till possession*',
      'Priority allotment for KL Properties users',
    ],
    phone: '+91 98470 44217',
  },
  {
    id: 'vkl-riverfront-villas',
    name: 'VKL Riverfront Villas',
    developer: 'VKL Builders',
    location: 'Nattakom, Kottayam',
    config: '3 & 4 BHK Villas',
    price: '₹1.35 Cr*',
    priceNote: 'early-bird price onwards',
    rera: 'K-RERA/PRJ/KTM/084/2026',
    possession: 'Jun 2029',
    badge: 'Upcoming · Early Bird',
    image: img('1600607687920-4e2a09cf159d', 1800),
    imageAlt: 'VKL Riverfront Villas upcoming residences in Nattakom, Kottayam',
    benefits: [
      'Exclusive pre-launch inventory for KL Properties buyers',
      'Flexible payment plan — 20:40:40',
      'Complimentary club membership for first 100 bookings',
      'Assured best price at launch',
    ],
    phone: '+91 98460 27834',
  },
  {
    id: 'confident-skyline',
    name: 'Confident Skyline',
    developer: 'Confident Group',
    location: 'Taliparamba, Kannur',
    config: '2, 3 & 4 BHK Apartments',
    price: '₹1.42 Cr*',
    priceNote: 'early-bird price onwards',
    rera: 'K-RERA/PRJ/KNR/086/2026',
    possession: 'Dec 2028',
    badge: 'Upcoming · Early Bird',
    image: img('1600573472592-401b489a3cdc', 1800),
    imageAlt: 'Confident Skyline upcoming residences in Taliparamba, Kannur',
    benefits: [
      'Founder-member pricing for the first 50 buyers',
      'EV charging point with every covered parking',
      'Rooftop infinity pool & sky gym',
      'Zero maintenance for the first year*',
    ],
    phone: '+91 98470 56192',
  },
];

/* ------------------------------------------------------------------ */
/*  Split feature sections + categorized articles                       */
/* ------------------------------------------------------------------ */
const ARTICLE_TAB_META = [
  { id: 'news', label: 'News' },
  { id: 'legal', label: 'Tax & Legal' },
  { id: 'guides', label: 'Help Guides' },
  { id: 'investment', label: 'Investment' },
];

const ARTICLE_DATES = ['18 Dec 2026', '11 Dec 2026', '04 Dec 2026', '27 Nov 2026', '20 Nov 2026'];

const buildArticleTabs = (prefix, titlesByTab, images) =>
  ARTICLE_TAB_META.map((tab, tabIndex) => ({
    ...tab,
    articles: titlesByTab[tab.id].map((title, idx) => ({
      id: `${prefix}-${tab.id}-${idx}`,
      title,
      readTime: `${3 + ((idx * 2 + tabIndex) % 6)} min read`,
      date: ARTICLE_DATES[(idx + tabIndex) % ARTICLE_DATES.length],
      image: images[(idx + tabIndex) % images.length],
      category: tab.label,
    })),
  }));

const buyHomeArticles = {
  news: [
    'Kerala housing sales hit a record high in 2026: Kochi and Trivandrum lead',
    'RBI holds repo rate at 6.5%: what it means for your Kerala home loan EMI',
    'Kochi and Kozhikode lead affordable housing demand in Kerala',
    'Kerala stamp duty and registration charges revised: what buyers should know',
    'Ready-to-move inventory tightens as new launches rise across Kerala',
  ],
  legal: [
    'Kerala stamp duty and registration charges: complete buyer guide',
    'All you need to know about K-RERA provisions for Kerala home buyers',
    'TDS on property purchase: Section 194-IA explained with Kerala examples',
    'Title check to sale deed: 8 legal documents every Kerala buyer must verify',
    'Can you claim both Section 80C and 24(b) benefits on a home loan?',
  ],
  guides: [
    'How to choose the right Kerala locality: a 10-point checklist',
    'Home loan eligibility: how much can you borrow on your salary?',
    'Carpet area vs built-up area vs super built-up area explained',
    'First-time home buyer guide to GST on under-construction homes in Kerala',
    'Vastu tips for choosing the right apartment direction',
  ],
  investment: [
    'Rental yield in Kerala’s top cities: where should you invest?',
    'Under-construction vs ready-to-move: which offers better returns in Kerala?',
    '5 emerging Kerala micro-markets poised for growth in 2027',
    'How to evaluate a Kerala builder’s delivery track record before investing',
    'Why K-RERA-registered projects are a safer bet for Kerala investors',
  ],
};

const rentHomeArticles = {
  news: [
    'Average rent in Kochi rises 12% year-on-year on Infopark demand',
    'Kerala rent control reform: what tenants should expect',
    'Top 6 localities for renting in Trivandrum under ₹25,000',
    'Kochi rental market sees record absorption in Kakkanad and Marine Drive',
    'Why furnished rentals are seeing a post-pandemic surge in Kerala',
  ],
  legal: [
    'Rent agreement vs leave and license: key differences for Kerala tenants',
    'How to draft a Kerala rent agreement that protects both parties',
    'Kerala security deposit rules: how much can a landlord charge?',
    'Is your landlord liable to pay for major repairs in Kerala? Know your rights',
    'Stamp duty and e-registration for rent agreements in Kerala in 2026',
  ],
  guides: [
    'House hunting checklist: 12 things to inspect before you rent in Kerala',
    'How to negotiate rent with your Kerala landlord',
    'Renting for the first time in Kochi? Here is how to build your budget',
    'Society charges vs maintenance charges: who pays what in Kerala?',
    'Moving to Trivandrum for work: a quick guide to shortlisting rentals',
  ],
  investment: [
    'Buy vs rent in Kerala: which makes more financial sense in 2026?',
    'Rent-to-own models in Kerala: how do they work?',
    'How Kerala landlords can maximise rental income from a property',
    'Understanding rent escalation clauses and annual hikes in Kerala',
    'Rental yield check: is your Kochi rent priced right?',
  ],
};

const plotsLandArticles = {
  news: [
    'Plot prices in Kochi’s eastern corridor rise 18% in two years',
    'Residential plot vs agricultural land in Kerala: what buyers need to know',
    'Thrissur corporation releases new residential plot scheme',
    'Palakkad bypass corridor triggers land demand in fringe areas',
    'Why gated plotted developments are booming across Kerala',
  ],
  legal: [
    'Title verification for Kerala land: 7 documents you must check',
    'What is a Kerala land conversion certificate and why is it needed?',
    'Kerala zoning laws: can you build a house on agricultural land?',
    'Encumbrance certificate in Kerala: how to obtain it and why it matters',
    'Property mutation in Kerala: meaning, process and importance',
  ],
  guides: [
    'How to buy a plot in Kerala: step-by-step guide for first-timers',
    'Plot loan eligibility in Kerala: interest rates and documents needed',
    'Plot vs apartment in Kerala: which is a better long-term choice?',
    'Vaastu tips for plot selection and orientation',
    'Approved layout vs unapproved layout in Kerala: key checks before buying',
  ],
  investment: [
    'Best Kerala districts to buy land plots for long-term appreciation',
    'How to assess the growth potential of an emerging Kerala plot corridor',
    'Land banking in Kerala: meaning, benefits and risks for investors',
    'Gated plotted communities: the new favourite of Kerala investors',
    'Holding period and capital gains on Kerala land: a quick guide',
  ],
};

const ownerPromoArticles = {
  news: [
    'Onam season spurs home sales in Kerala: best time to list your property',
    'Kerala property sellers report 2x more enquiries through verified listings',
    'Kochi and Trivandrum top markets for resale home demand in Kerala',
    'Why Kerala NRIs are reinvesting in property back home',
    'Revised fair value rates boost resale demand in Kerala towns',
  ],
  legal: [
    'How to sell an inherited property in Kerala: legal checklist',
    'Power of attorney for property sale: rules Kerala NRIs must know',
    'Sale deed registration in Kerala: documents, charges and process',
    'Capital gains tax on property sale in Kerala and how to save it',
    'Important clauses to include in your Kerala rent agreement',
  ],
  guides: [
    'How to price your Kerala home right: valuation factors explained',
    '10 home staging tips that sell a Kerala property faster',
    'How to write a winning Kerala property listing description',
    'Documents needed to sell a flat in a Kerala housing society',
    'How to screen tenants and avoid rental fraud in Kerala',
  ],
  investment: [
    'Should you sell now or hold? A Kerala landlord decision guide',
    'Home improvement spends that actually add resale value in Kerala',
    'Lease vs rent out: which works better for commercial owners in Kerala?',
    'How to calculate the fair rental value of your Kerala property',
    'Tax benefits Kerala landlords can claim on rental income',
  ],
};

const pgColivingArticles = {
  news: [
    'Co-living demand rebounds in Kochi as Infopark offices call employees back',
    'Kochi and Trivandrum lead co-living supply growth in Kerala',
    'Student housing demand peaks ahead of new academic session in Kerala',
    'Why women-only PGs are in high demand in Kerala’s IT hubs',
    'Co-living operators expand into Tier-2 Kerala cities like Thrissur and Kannur',
  ],
  legal: [
    'Rent agreement for PG accommodation in Kerala: key clauses to check',
    'Rules for running a PG in Kerala residential societies explained',
    'Security deposit and notice period norms in Kerala co-living spaces',
    'What to do if a PG operator in Kerala refuses to refund your deposit',
    'GST on co-living and PG rent in Kerala: who pays and when?',
  ],
  guides: [
    'How to choose a safe PG in Kochi or Trivandrum',
    'PG vs co-living vs paying guest: what is the difference?',
    'PG room hunting checklist: 10 questions to ask the operator',
    'Monthly budget for students living in a Kerala PG',
    'Food, Wi-Fi and laundry: what is usually included in PG rent?',
  ],
  investment: [
    'Is investing in a PG property in Kerala profitable? A yield analysis',
    'Co-living as an asset class in Kerala: emerging opportunities for investors',
    'How to convert a large Kerala apartment into a profitable co-living unit',
    'Occupancy rates and ROI: what Kerala landlords should track',
    'Student housing investments near top Kerala universities',
  ],
};

export const splitSections = [
  {
    id: 'buy-home',
    theme: 'blue',
    reverse: false,
    eyebrow: 'Buying made simple',
    title: 'Buy a Home in Kerala',
    copy:
      'Explore verified listings, K-RERA-registered projects and zero-brokerage homes across Kerala’s top cities. Compare prices, check locality insights and move in with confidence.',
    points: ['Verified listings', 'K-RERA-checked projects', 'Zero brokerage options'],
    cta: 'Explore Homes',
    ctaQuery: 'Apartments for sale in Kerala',
    image: img('1600596542815-ffad4c1539a9', 1000),
    imageAlt: 'Modern independent home with a landscaped garden',
    stat: { value: '8.5 Lakh+', label: 'Verified listings' },
    articleTabs: buildArticleTabs('buy', buyHomeArticles, [
      img('1600585154340-be6161a56a0c', 500),
      img('1600566753190-17f0baa2a6c3', 500),
      img('1600047509807-ba8f99d2cdde', 500),
      img('1512917774080-9991f1c4c750', 500),
    ]),
  },
  {
    id: 'rent-home',
    theme: 'green',
    reverse: true,
    eyebrow: 'Renting made easy',
    title: 'Rent a Home',
    copy:
      'Find verified rental homes with zero brokerage, no spam calls and flexible rental options. Filter by furnished status, preferred tenants and move-in date.',
    points: ['Zero brokerage rentals', 'Verified owners', 'Flexible move-in dates'],
    cta: 'Explore Rentals',
    ctaQuery: 'Flats for rent in Kerala',
    image: img('1600607687939-ce8a6c25118c', 1000),
    imageAlt: 'Bright, furnished living room in a rental apartment',
    stat: { value: '3.2 Lakh+', label: 'Rental homes' },
    articleTabs: buildArticleTabs('rent', rentHomeArticles, [
      img('1522708323590-d24dbb6b0267', 500),
      img('1502672260266-1c1ef2d93688', 500),
      img('1493809842364-78817add7ffb', 500),
      img('1560448204-e02f11c3d0e2', 500),
    ]),
  },
  {
    id: 'plots-land',
    theme: 'amber',
    reverse: false,
    eyebrow: 'Land & plots',
    title: 'Buy Plots & Land',
    copy:
      'Own a piece of land with clear titles and verified approvals. Browse residential, commercial and investment plots in fast-growing corridors across Kerala.',
    points: ['Clear-title plots', 'Approved layouts', 'High-growth corridors'],
    cta: 'Explore Plots',
    ctaQuery: 'Residential plots for sale in Kerala',
    image: img('1500382017468-9049fed747ef', 1000),
    imageAlt: 'Open green land parcel ready for development',
    stat: { value: '45,000+', label: 'Plots & land parcels' },
    articleTabs: buildArticleTabs('plots', plotsLandArticles, [
      img('1500530855697-b586d89ba3ee', 500),
      img('1464226184884-fa280b87c399', 500),
      img('1625602812206-5ec545ca1231', 500),
      img('1541888946425-d81bb19240f5', 500),
    ]),
  },
  {
    id: 'owner-promo',
    theme: 'purple',
    reverse: true,
    eyebrow: 'For owners',
    title: 'Sell or rent faster',
    copy:
      'List your property for FREE and connect with thousands of genuine buyers and tenants across Kerala. Get valuation insights, verified leads and priority visibility from day one.',
    points: ['FREE property listing', 'Verified buyer leads', 'Valuation insights'],
    cta: 'Post Property FREE',
    ctaKind: 'post-property',
    ctaQuery: 'Post your property FREE',
    image: img('1560518883-ce09059eeffa', 1000),
    imageAlt: 'House keys and property documents on a desk',
    stat: { value: '₹0', label: 'Listing fee — post FREE' },
    articleTabs: buildArticleTabs('owner', ownerPromoArticles, [
      img('1580587771525-78b9dba3b914', 500),
      img('1564013799919-ab600027ffc6', 500),
      img('1568605114967-8130f3a36994', 500),
      img('1570129477492-45c003edd2be', 500),
    ]),
  },
  {
    id: 'pg-coliving',
    theme: 'pink',
    reverse: false,
    eyebrow: 'PG, hostels & co-living',
    title: 'Rent a PG or Co-living Space',
    copy:
      'Discover fully furnished PGs, hostels and co-living homes across Kerala with meals, Wi-Fi and housekeeping included. Zero brokerage and flexible stays for students and professionals.',
    points: ['Fully furnished rooms', 'Meals & Wi-Fi included', 'Flexible stay plans'],
    cta: 'Explore PG & Co-living',
    ctaQuery: 'PG and co-living spaces in Kerala',
    image: img('1555854877-bab0e564b8d5', 1000),
    imageAlt: 'Modern co-living common area with seating',
    stat: { value: '18,000+', label: 'PG & co-living homes' },
    articleTabs: buildArticleTabs('pg', pgColivingArticles, [
      img('1522771739844-6a9f6d5f14af', 500),
      img('1611892440504-42a792e24d32', 500),
      img('1618773928121-c32242e63f39', 500),
      img('1566665797739-1674de7a421a', 500),
    ]),
  },
];

/* ------------------------------------------------------------------ */
/*  Newly launched value props                                          */
/* ------------------------------------------------------------------ */
export const newlyLaunchedBenefits = [
  'Only K-RERA-registered projects with verified approvals',
  'Assured zero brokerage on every booking',
  'Exclusive pre-launch offers & price benefits',
  'Free site visits with dedicated relationship managers',
  'Home loan assistance at preferred bank rates',
];

/* ------------------------------------------------------------------ */
/*  Owner services (cream 512px card)                                   */
/* ------------------------------------------------------------------ */
export const ownerServices = {
  eyebrow: 'KL Properties for owners',
  title: 'Everything an owner needs, in one place',
  text:
    'From pricing your home to signing the rent agreement, get expert help at every step — without visiting a single office.',
  cta: 'Explore now',
  items: [
    {
      icon: 'BadgeIndianRupee',
      title: 'Free property valuation',
      text: 'Get a data-backed price estimate for your home in minutes.',
    },
    {
      icon: 'FileSignature',
      title: 'Rent agreement & e-stamping',
      text: 'Draft, e-stamp and deliver agreements without stepping out.',
    },
    {
      icon: 'UserCheck',
      title: 'Tenant verification',
      text: 'Background-verified tenants so you can rent with confidence.',
    },
    {
      icon: 'Wallet',
      title: 'Rent collection & tracking',
      text: 'Automated reminders and digital receipts every month.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Commercial spaces (two 512 x 450 visual cards)                      */
/* ------------------------------------------------------------------ */
export const commercialSpaces = [
  {
    id: 'offices',
    theme: 'cool',
    eyebrow: 'For business',
    title: 'Office spaces that work as hard as you',
    text:
      'Grade-A offices, co-working floors and managed suites across Kerala’s top business districts — ready to move in.',
    cta: 'Explore Office Spaces',
    query: 'Office spaces for lease in Kerala',
    chips: ['Grade-A offices', 'Co-working', 'Managed offices', 'Warm shell'],
    stats: [
      { value: '12,400+', label: 'Office listings' },
      { value: '14', label: 'Business hubs' },
    ],
  },
  {
    id: 'retail',
    theme: 'warm',
    eyebrow: 'High-street & industrial',
    title: 'Retail, warehousing & co-working',
    text:
      'High-street shops, showrooms, fulfilment centres and flexible co-working spaces in high-growth corridors.',
    cta: 'Explore Commercial Spaces',
    query: 'Retail shops and warehouses in Kerala',
    chips: ['Showrooms', 'High-street retail', 'Warehouses', 'Co-working'],
    stats: [
      { value: '6,800+', label: 'Retail & warehousing' },
      { value: '14', label: 'Districts covered' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Why KL Properties — 3-column numbered benefits                      */
/* ------------------------------------------------------------------ */
export const benefits = [
  {
    no: '01.',
    icon: 'ShieldCheck',
    title: 'Verified listings you can trust',
    text:
      'Every project and listing goes through RERA checks, on-ground verification and document review before it goes live.',
    link: 'Know how we verify',
    query: 'K-RERA registered projects in Kerala',
  },
  {
    no: '02.',
    icon: 'HandCoins',
    title: 'Zero brokerage, transparent deals',
    text:
      'Connect directly with owners and builders. No hidden charges, no middlemen — just clear prices and honest advice.',
    link: 'Explore zero-brokerage homes',
    query: 'Zero brokerage properties in Kerala',
  },
  {
    no: '03.',
    icon: 'Headset',
    title: 'Expert help at every step',
    text:
      'From shortlisting to registration, our relationship managers and legal experts help you make confident decisions.',
    link: 'Talk to an expert',
    query: 'Home buying assistance',
  },
];

/* ------------------------------------------------------------------ */
/*  Testimonials (5)                                                    */
/* ------------------------------------------------------------------ */
export const testimonials = [
  {
    id: 't1',
    quote:
      'We shortlisted three projects in Kochi over a weekend, compared K-RERA details side by side and booked our 3 BHK without paying a single rupee in brokerage. The entire process felt transparent from day one.',
    name: 'Anjali & Rahul Nair',
    role: 'Homeowners',
    meta: 'Skyline Marine Drive, Kochi',
    rating: 5,
    initials: 'AN',
    tone: 'blue',
  },
  {
    id: 't2',
    quote:
      'I listed my 2 BHK on Mavoor Road on a Sunday evening and had five verified tenant enquiries by Tuesday. The rent agreement service saved me two trips to the stamp office.',
    name: 'Vikram Menon',
    role: 'Owner',
    meta: 'Mavoor Road, Kozhikode',
    rating: 5,
    initials: 'VM',
    tone: 'green',
  },
  {
    id: 't3',
    quote:
      'As a developer, lead quality is everything. KL Properties has consistently delivered serious, site-visit-ready buyers for Skyline Marine Drive — our launch quarter closed 38% ahead of target.',
    name: 'Sandeep Nair',
    role: 'Director, Skyline Builders',
    meta: 'Skyline Marine Drive, Kochi',
    rating: 5,
    initials: 'SN',
    tone: 'purple',
  },
  {
    id: 't4',
    quote:
      'Moving to Trivandrum for work was stressful until I found a verified PG near Technopark with zero brokerage. No spam calls, real photos and the rent was exactly what was listed.',
    name: 'Lakshmi Pillai',
    role: 'Tenant',
    meta: 'Technopark, Thiruvananthapuram',
    rating: 4,
    initials: 'LP',
    tone: 'pink',
  },
  {
    id: 't5',
    quote:
      'I bought a flat in Thrissur from Dubai. Video tours, K-RERA documents and a dedicated relationship manager made a cross-border purchase feel completely safe.',
    name: 'Arun Menon',
    role: 'NRI Investor',
    meta: 'Puzhakkal, Thrissur',
    rating: 5,
    initials: 'AM',
    tone: 'amber',
  },
];

/* ------------------------------------------------------------------ */
/*  Quick links SEO directory                                           */
/* ------------------------------------------------------------------ */
export const quickLinks = [
  {
    id: 'buy',
    label: 'Buy',
    groups: [
      {
        title: 'Popular Property Searches',
        links: [
          'Flats for sale in Kochi',
          'Apartments for sale in Thiruvananthapuram',
          'Villas for sale in Kozhikode',
          'Builder floors in Thrissur',
          'Independent houses in Kottayam',
          'Penthouse for sale in Kannur',
        ],
      },
      {
        title: 'Property by City',
        links: [
          'Property in Kochi',
          'Property in Thiruvananthapuram',
          'Property in Kozhikode',
          'Property in Thrissur',
          'Property in Kottayam',
          'Property in Kannur',
        ],
      },
      {
        title: 'Homes by Budget',
        links: [
          'Flats under ₹50 Lakh',
          'Homes between ₹50 L – ₹1 Cr',
          'Homes between ₹1 Cr – ₹2 Cr',
          'Luxury homes above ₹2 Cr',
          'Affordable homes in Kozhikode',
          'Ready-to-move homes in Kochi',
        ],
      },
      {
        title: 'Top Localities',
        links: [
          'Property in Kakkanad, Kochi',
          'Property in Kazhakootam, Thiruvananthapuram',
          'Property in Mavoor Road, Kozhikode',
          'Property in Puzhakkal, Thrissur',
          'Property in Thellakom, Kottayam',
          'Property in Taliparamba, Kannur',
        ],
      },
      {
        title: 'Explore More',
        links: [
          'New launch projects in Kerala',
          'Zero-brokerage homes',
          'K-RERA registered projects',
          'Gated communities in Kochi',
          'Farm houses in Palakkad',
          'Studio apartments in Thiruvananthapuram',
        ],
      },
    ],
  },
  {
    id: 'rent',
    label: 'Rent / Lease',
    groups: [
      {
        title: 'Popular Rental Searches',
        links: [
          'Flats for rent in Kochi',
          'Furnished flats for rent in Thiruvananthapuram',
          '2 BHK for rent in Kozhikode',
          'Independent houses for rent in Thrissur',
          'PG in Kochi',
          'Co-living spaces in Thiruvananthapuram',
        ],
      },
      {
        title: 'Rent by City',
        links: [
          'Rent in Kochi',
          'Rent in Thiruvananthapuram',
          'Rent in Kozhikode',
          'Rent in Thrissur',
          'Rent in Kottayam',
          'Rent in Kannur',
        ],
      },
      {
        title: 'Rent by Budget',
        links: [
          'Rentals under ₹15,000',
          'Rentals between ₹15,000 – ₹30,000',
          'Rentals between ₹30,000 – ₹50,000',
          'Rentals between ₹50,000 – ₹1 Lakh',
          'Luxury rentals above ₹1 Lakh',
          'Owner properties for rent',
        ],
      },
      {
        title: 'Top Rental Localities',
        links: [
          'Flats for rent in Kakkanad',
          'Flats for rent in Kazhakootam',
          'Flats for rent in Mavoor Road',
          'Flats for rent in Puzhakkal',
          'Flats for rent in Asramam, Kollam',
          'Flats for rent in Taliparamba',
        ],
      },
      {
        title: 'Rental Services',
        links: [
          'Rent agreement drafting',
          'Online rent payment',
          'Tenant verification',
          'Rent receipt generator',
          'Rent calculator',
          'Zero-brokerage rentals',
        ],
      },
    ],
  },
  {
    id: 'list',
    label: 'List your Property',
    groups: [
      {
        title: 'Post Your Property',
        links: [
          'Post residential property for FREE',
          'Post commercial property for FREE',
          'Post plot or land for FREE',
          'Post PG or co-living for FREE',
          'List as an owner',
          'List as a dealer or builder',
        ],
      },
      {
        title: 'Owner Services',
        links: [
          'Free property valuation',
          'Rent agreement & e-stamping',
          'Tenant verification',
          'Rent collection & tracking',
          'Owner dashboard',
          'Priority listing plans',
        ],
      },
      {
        title: 'Seller Guides',
        links: [
          'How to price your home',
          'Documents needed to sell a flat',
          'Capital gains tax on property sale',
          'Home staging tips',
          'How to screen tenants',
          'NRI selling guide',
        ],
      },
      {
        title: 'Builder & Partner Solutions',
        links: [
          'List a new project',
          'Builder branding solutions',
          'Lead management suite',
          'Market intelligence reports',
          'Advertise with KL Properties',
          'Partner success stories',
        ],
      },
      {
        title: 'Popular Owner Searches',
        links: [
          'Post property in Kochi',
          'Post property in Thiruvananthapuram',
          'Post property in Kozhikode',
          'Post property in Thrissur',
          'Post property in Kottayam',
          'Post property in Kannur',
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Header mega menus                                                   */
/* ------------------------------------------------------------------ */
export const megaMenus = [
  {
    id: 'buyers',
    label: 'For Buyers',
    columns: [
      {
        title: 'Properties',
        links: ['Apartments', 'Independent Houses & Villas', 'Builder Floors', 'Studio Apartments', 'Penthouses', 'Farm Houses'],
      },
      {
        title: 'Top Cities',
        links: ['Property in Kochi', 'Property in Thiruvananthapuram', 'Property in Kozhikode', 'Property in Thrissur', 'Property in Kottayam', 'Property in Kannur'],
      },
      {
        title: 'Budget Homes',
        links: ['Homes under ₹50 Lakh', 'Homes between ₹50 L – ₹1 Cr', 'Homes between ₹1 Cr – ₹2 Cr', 'Luxury homes above ₹2 Cr', 'Affordable new launches', 'Ready-to-move homes'],
      },
    ],
    spotlight: {
      badge: 'NEW LAUNCH',
      title: 'Skyline Marine Drive by Skyline Builders',
      text: '3 & 4 BHK waterfront residences in Marine Drive, Kochi. K-RERA registered with zero brokerage.',
      cta: 'Explore Skyline Marine Drive',
      query: 'Skyline Marine Drive Kochi',
      image: img('1545324418-cc1a3fa10c00', 500),
    },
    footer: ['RERA-registered projects', 'Zero-brokerage homes', 'Home loan offers', 'Property valuation'],
  },
  {
    id: 'tenants',
    label: 'For Tenants',
    columns: [
      {
        title: 'Rentals',
        links: ['Flats for Rent', 'Independent Houses for Rent', 'PG & Hostels', 'Co-living Spaces', 'Furnished Rentals', 'Short-term Stays'],
      },
      {
        title: 'Top Rental Cities',
        links: ['Rent in Kochi', 'Rent in Thiruvananthapuram', 'Rent in Kozhikode', 'Rent in Thrissur', 'Rent in Kottayam', 'Rent in Kannur'],
      },
      {
        title: 'Tenant Favourites',
        links: ['Owner properties', 'Zero-brokerage rentals', 'Family-friendly homes', 'Bachelor-friendly PGs', 'Immediately available', 'Pet-friendly rentals'],
      },
    ],
    footer: ['Rent agreement drafting', 'Tenant verification', 'Rent receipt generator', 'Rent calculator'],
  },
  {
    id: 'owners',
    label: 'For Owners',
    columns: [
      {
        title: 'List for FREE',
        links: ['Post Residential Property', 'Post Commercial Property', 'Post Plot or Land', 'Post PG / Co-living', 'Tenant Screening', 'Rent Agreement'],
      },
      {
        title: 'Owner Tools',
        links: ['Property Valuation', 'Rent Calculator', 'Owner Dashboard', 'Rent Collection', 'Tenant Verification', 'Priority Listing'],
      },
      {
        title: 'Learn',
        links: ['How to price your home', 'Home staging tips', 'Documents to sell a flat', 'Capital gains on sale', 'NRI selling guide', 'Tax on rental income'],
      },
    ],
    spotlight: {
      badge: 'FOR OWNERS',
      title: 'Sell or rent faster',
      text: 'List your property FREE and reach thousands of genuine buyers and tenants across Kerala every month.',
      cta: 'Post Property FREE',
      query: 'Post your property FREE',
      image: img('1560518883-ce09059eeffa', 500),
    },
    footer: ['FREE property valuation', 'Rent agreement & e-stamping', 'Verified tenant leads'],
  },
  {
    id: 'dealers',
    label: 'For Dealers / Builders',
    columns: [
      {
        title: 'Grow Your Business',
        links: ['Post a Project', 'List Inventory', 'Dealer Plans', 'Builder Plans', 'Lead Management', 'Brand Solutions'],
      },
      {
        title: 'Sales Tools',
        links: ['Pricing Intelligence', 'Market Reports', 'Project Microsites', 'Virtual Tours', 'Buyer Outreach', 'CRM Integrations'],
      },
      {
        title: 'Resources',
        links: ['Real Estate Trends', 'City Price Index', 'New Launch Calendar', 'RERA Updates', 'Partner Success Stories', 'Advertise with Us'],
      },
    ],
    spotlight: {
      badge: 'FOR BUSINESS',
      title: 'Reach high-intent buyers',
      text: 'Showcase your projects to verified buyers across Kerala with targeted visibility and qualified leads.',
      cta: 'Talk to sales',
      query: 'New launch projects in Kerala',
      image: img('1486406146926-c627a92ad1ab', 500),
    },
    footer: ['List a new project', 'Builder branding solutions', 'Lead management suite'],
  },
  {
    id: 'insights',
    label: 'Insights',
    badge: 'NEW',
    columns: [
      {
        title: 'News',
        links: ['Housing Market News', 'Policy Updates', 'City Price Trends', 'Infrastructure Watch', 'NRI Investment News', 'Weekly Roundup'],
      },
      {
        title: 'Guides',
        links: ['Home Buying 101', 'Renting Guide', 'Home Loans & EMI', 'Vastu & Design', 'Tax & Legal', 'Investment 101'],
      },
      {
        title: 'Tools',
        links: ['EMI Calculator', 'Rent Calculator', 'Stamp Duty Calculator', 'Area Converter', 'Property Valuation', 'Rent Receipt Generator'],
      },
    ],
    spotlight: {
      badge: 'NEW',
      title: 'Top articles, updated daily',
      text: 'Expert explainers on buying, renting and investing — with data from across Kerala’s top property markets.',
      cta: 'Read insights',
      query: 'Top real estate articles',
      image: img('1502672260266-1c1ef2d93688', 500),
    },
    footer: ['Top articles', 'Tax & Legal', 'Help Guides', 'Investment'],
  },
];

/* ------------------------------------------------------------------ */
/*  Mobile drawer menus                                                 */
/* ------------------------------------------------------------------ */
export const drawerMenus = [
  {
    id: 'buy',
    title: 'Buy',
    icon: 'Home',
    links: ['Apartments', 'Villas & Independent Houses', 'Builder Floors', 'New Launch Projects', 'Residential Plots', 'Luxury Homes'],
  },
  {
    id: 'rent',
    title: 'Rent',
    icon: 'KeyRound',
    links: ['Flats for Rent', 'Independent Houses', 'PG & Co-living', 'Furnished Rentals', 'Owner Properties', 'Rent Agreement Help'],
  },
  {
    id: 'newLaunch',
    title: 'New Launch',
    icon: 'Sparkles',
    links: ['Skyline Marine Drive, Kochi', 'Artech Kaveri, Thiruvananthapuram', 'Sobha Emerald, Thrissur', 'Asset Signature, Kochi', 'Confident Marina, Kozhikode'],
  },
  {
    id: 'commercial',
    title: 'Commercial',
    icon: 'Building2',
    links: ['Office Spaces', 'Retail & Showrooms', 'Co-working Spaces', 'Warehouses & Industrial', 'Commercial Land'],
  },
  {
    id: 'plots',
    title: 'Plots / Land',
    icon: 'LandPlot',
    links: ['Residential Plots', 'Agricultural Land', 'Commercial Plots', 'Farm Land', 'Plotted Developments'],
  },
  {
    id: 'insights',
    title: 'Insights',
    icon: 'TrendingUp',
    badge: 'NEW',
    links: ['News', 'Tax & Legal', 'Help Guides', 'Investment'],
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: 'FolderKanban',
    links: ['Residential Projects', 'Commercial Projects', 'Plotted Developments', 'Mixed-Use Projects'],
  },
];

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */
export const footerData = {
  about:
    'KL Properties is Kerala’s leading real estate portal, connecting home buyers, tenants, owners, dealers and builders across all 14 districts with verified listings, K-RERA-checked projects and zero-brokerage options.',
  company: ['About Us', 'Careers', 'Our Team', 'Contact Us', 'Press & Media', 'Investor Relations'],
  partners: ['KL Home Loans', 'KL Interiors', 'KL Legal Assist', 'KL Movers & Packing', 'KL Property Care', 'KL Insurance'],
  contact: {
    company: 'KL Properties Pvt. Ltd.',
    address: ['KL Properties House, 2nd Floor,', 'Marine Drive Road, Kochi,', 'Ernakulam, Kerala 682031'],
    phone: '1800 41 55055',
    email: 'feedback@klproperties.com',
    hours: 'Mon – Sat, 9:00 AM – 7:00 PM IST',
  },
  legal:
    'Disclaimer: KL Properties (klproperties.com) is only an intermediary offering its platform to advertise properties of sellers/lessors and buyers/lessees for a commission. All prices, specifications, RERA numbers, offers and images shown on this page are indicative, illustrative and for demonstration purposes only. Prospective buyers and tenants are advised to verify project details, approvals and RERA registration independently before making any payment or taking any decision.',
  copyright: 'All trademarks, logos and names are properties of their respective owners. All Rights Reserved. © Copyright 2026 KL Properties Pvt. Ltd.',
  legalLinks: ['Terms of Use', 'Privacy Policy', 'Cookie Policy', 'Sitemap'],
};

/* ------------------------------------------------------------------ */
/*  Voice search demo phrases                                           */
/* ------------------------------------------------------------------ */
export const voiceSamples = [
  '2 BHK apartment in Kakkanad, Kochi',
  'Office space in Infopark, Kochi',
  '3 BHK new launch project in Thiruvananthapuram',
  'PG for women near Technopark, Thiruvananthapuram',
  'Residential plot in Puzhakkal, Thrissur',
];
