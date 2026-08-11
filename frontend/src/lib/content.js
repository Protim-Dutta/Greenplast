export const CONTACT = {
  phone: "+91-9695544445",
  phoneHref: "tel:+919695544445",
  email: "sales@indiagreenplast.com",
  emailHref: "mailto:sales@indiagreenplast.com",
  whatsapp: "https://wa.me/919695544445",
  instagram: "https://www.instagram.com/_greenplast_",
  facebook: "https://www.facebook.com/GreenGreenPlast",
  addressLines: ["GREENPLAST INDIA", "C/o JB Oil Industries", "Hardoi Road, Sitapur — 261001", "Uttar Pradesh, India"],
  tagline: "Brighter the Windows, Brighter the Homes",
  descriptor: "Manufacturer of uPVC Windows & Doors",
};

export const LOGO_URL = `${process.env.PUBLIC_URL || ""}/greenplast-logo.png`;

export const IMAGES = {
  heroFacade: "https://images.pexels.com/photos/3837147/pexels-photo-3837147.jpeg",
  slidingDoors: "https://images.unsplash.com/photo-1778731525488-9f5789824278",
  casement: "https://images.unsplash.com/photo-1469981283837-561b3779462f",
  ventilator: "https://images.unsplash.com/photo-1745800058749-9576ce6f3ef0",
  brick: "https://images.pexels.com/photos/12903840/pexels-photo-12903840.jpeg",
  door: "https://images.unsplash.com/photo-1660361338485-c926a27d4eb8",
  interior1: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
  interior2: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg",
  interior3: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg",
  facade2: "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg",
  glass: "https://images.pexels.com/photos/159045/the-interior-of-the-repair-interior-design-159045.jpeg",
  livingLight: "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg",
};

// Homepage manifesto — numbered chapters (original content, referencing Fenesta positioning)
export const MANIFESTO = [
  {
    no: "01",
    title: "Engineered, not carpentered",
    body: "Every GREENPLAST window is scientifically produced in electronically controlled facilities — precision-welded, lead-free uPVC profiles that never warp, rust or need painting. Windows are no longer hand-crafted by carpenters; they are engineered for a lifetime.",
  },
  {
    no: "02",
    title: "Built for Indian weather",
    body: "Monsoon rain, loo winds, coastal salt, city dust — our fully-gasketed sashes and multi-chamber profiles seal your home shut against all of it, so interiors stay clean, quiet and comfortable through every season.",
  },
  {
    no: "03",
    title: "Silence you can feel",
    body: "Double-glazed insulated glass units with acoustic seals cut outside noise by up to 40 decibels. Turn a busy roadside apartment into a calm, restful retreat.",
  },
  {
    no: "04",
    title: "Green by design",
    body: "uPVC is a low-conduction, thermally efficient material. Paired with the right glass it reduces heat gain, lowers air-conditioning loads and helps your home save energy — brighter windows for a brighter planet.",
  },
];

export const STATS = [
  { value: "40dB", label: "Noise reduction" },
  { value: "German", label: "KÖMMERLING profiles" },
  { value: "10yr+", label: "Design life" },
  { value: "100%", label: "Custom engineered" },
];

export const PRODUCTS = [
  {
    slug: "upvc-windows",
    name: "uPVC Windows",
    tag: "Windows",
    image: IMAGES.casement,
    short: "Sliding, casement, tilt & turn and fixed windows engineered for light, air and silence.",
    span: "lg:col-span-8",
    variants: [
      { name: "Sliding Windows", desc: "Space-saving sashes that glide effortlessly on precision rollers — ideal for balconies and compact rooms." },
      { name: "Casement Windows", desc: "Outward or inward opening sashes with multi-point locking for maximum ventilation and security." },
      { name: "Tilt & Turn Windows", desc: "Dual-action European hardware — tilt for trickle ventilation, turn for full opening and easy cleaning." },
      { name: "Fixed Windows", desc: "Uninterrupted glass panels that flood interiors with daylight while sealing out weather." },
      { name: "Ventilators", desc: "Compact top-hung or louvered units for kitchens and bathrooms." },
    ],
  },
  {
    slug: "upvc-doors",
    name: "uPVC Doors",
    tag: "Doors",
    image: IMAGES.slidingDoors,
    short: "Sliding, French and casement doors that frame your view and secure your home.",
    span: "lg:col-span-4",
    variants: [
      { name: "Sliding Doors", desc: "Large-format panels that dissolve the line between indoors and out." },
      { name: "French / Villa Doors", desc: "Elegant twin-leaf doors with slim sightlines and premium hardware." },
      { name: "Casement Doors", desc: "Robust hinged doors with multi-point locks for entrances and utility." },
      { name: "Folding Doors", desc: "Bi-fold systems that open an entire wall to your garden or terrace." },
    ],
  },
  {
    slug: "glass-options",
    name: "Glass Options",
    tag: "Glass",
    image: IMAGES.glass,
    short: "From single glazing to acoustic double-glazed units — the right glass for every wall.",
    span: "lg:col-span-4",
    variants: [
      { name: "Double Glazed (DGU)", desc: "Two panes with an insulating air gap for thermal and acoustic comfort." },
      { name: "Toughened Glass", desc: "Heat-treated safety glass, up to 5x stronger than ordinary glass." },
      { name: "Laminated Glass", desc: "Interlayer bonded glass for security, UV control and sound damping." },
      { name: "Tinted & Frosted", desc: "Solar control and privacy finishes in a range of shades." },
    ],
  },
  {
    slug: "color-options",
    name: "Color Options",
    tag: "Finishes",
    image: IMAGES.interior2,
    short: "Pure white, woodgrain laminates and designer shades — finishes that never need painting.",
    span: "lg:col-span-8",
    variants: [
      { name: "Classic White", desc: "The timeless, high-gloss finish that stays bright for years." },
      { name: "Woodgrain Laminates", desc: "Golden Oak, Mahogany and Walnut textures with the warmth of wood." },
      { name: "Designer Shades", desc: "Anthracite grey, black and custom foils for contemporary facades." },
      { name: "Dual Colour", desc: "Different finishes inside and out to match interior and exterior schemes." },
    ],
  },
];

export const SERVICES = [
  { no: "01", title: "Site Survey & Consultation", desc: "Our specialists measure openings, study orientation and recommend the right system, glass and finish for your space." },
  { no: "02", title: "Custom Manufacturing", desc: "Profiles are cut, welded and assembled to the millimetre in an electronically controlled facility for a perfect fit." },
  { no: "03", title: "Professional Installation", desc: "Trained teams fit and seal every unit for weathertight, plumb, long-lasting performance." },
  { no: "04", title: "After-Sales & Warranty", desc: "Backed by profile and hardware warranties, with responsive service you can count on." },
];

export const BENEFITS = [
  { title: "Weatherproof", desc: "Sealed against monsoon, dust and wind." },
  { title: "Soundproof", desc: "Up to 40dB of outside noise cut out." },
  { title: "Energy Saving", desc: "Low thermal conduction lowers cooling loads." },
  { title: "Zero Maintenance", desc: "No rust, no rot, no repainting — ever." },
  { title: "Termite Proof", desc: "uPVC is impervious to insects and moisture." },
  { title: "Secure", desc: "Multi-point locking and toughened glass." },
];

export const ABOUT = {
  jbGroup:
    "GREENPLAST INDIA is a venture of the JB Group, a diversified enterprise based in Sitapur, Uttar Pradesh, with deep roots in manufacturing through JB Oil Industries. Building on decades of industrial credibility, the group entered the fenestration business to bring world-class, engineered windows and doors to the Indian home.",
  mission:
    "To be a leading manufacturer and provider of a wide range of custom-made, engineered uPVC window and door solutions — specialising in design, installation and excellent service — that make every Indian home brighter, quieter and more comfortable.",
  vision:
    "A future where every building breathes daylight and fresh air while staying sealed against weather, noise and dust — where windows actively contribute to saving energy and the environment.",
  benefitsIntro:
    "Windows have long been used in buildings for daylighting and ventilation. In today's world a window must do far more — protect against every weather condition, keep noise away, and contribute to green, energy-saving construction. That is exactly what uPVC delivers.",
  kommerling:
    "To provide better home solutions, GREENPLAST INDIA works in association with KÖMMERLING — German technology and profile partner. Modern-age uPVC doors and windows are no longer hand-crafted by carpenters but are scientifically produced in electronically controlled, sophisticated manufacturing facilities, specifically crafted for the Indian consumer.",
};

export const CLIENTELE = {
  intro:
    "From homeowners to builders, institutions and marquee brands, GREENPLAST windows and doors are trusted across residential, commercial, government and hospitality projects.",
};

export const CLIENTS = [
  { name: "SHRI Group", note: "Real estate & infrastructure developer — 'Prosperity for All'.", logo: "/clients/logo-00.png" },
  { name: "Ekaanta", note: "Luxury wellness retreat on the banks of the Ganges.", logo: "/clients/logo-01.png" },
  { name: "Alstom", note: "Global leader in rail transport & mobility solutions.", logo: "/clients/logo-02.png" },
  { name: "IIT Kanpur", note: "Premier engineering & technology institute of national importance.", logo: "/clients/logo-03.png" },
  { name: "Indian Railways", note: "The national railway network of India.", logo: "/clients/logo-04.png" },
  { name: "Kumaon Mandal Vikas Nigam", note: "Uttarakhand government tourism & development corporation, Nainital.", logo: "/clients/logo-05.png" },
  { name: "Power Grid Corporation of India", note: "India's central electricity transmission utility.", logo: "/clients/logo-06.png" },
  { name: "U.P. Co-operative Bank", note: "Apex cooperative banking institution of Uttar Pradesh.", logo: "/clients/logo-07.png" },
  { name: "Shalimar", note: "Renowned real estate & township developer.", logo: "/clients/logo-08.png" },
  { name: "Ratan Housing Development Ltd.", note: "ISO-certified housing & real estate developer.", logo: "/clients/logo-09.png" },
  { name: "Sahu Group", note: "Diversified enterprise across construction & trade.", logo: "/clients/logo-10.png" },
  { name: "Ritu Housing", note: "Residential real estate & housing projects.", logo: "/clients/logo-11.png" },
  { name: "Flipkart", note: "One of India's largest e-commerce companies.", logo: "/clients/logo-12.png" },
  { name: "M.I. Group", note: "Real estate & infrastructure development group.", logo: "/clients/logo-13.png" },
  { name: "ITC Hotels Group", note: "Luxury hospitality chain by ITC Limited.", logo: "/clients/logo-14.png" },
  { name: "Fortune Hotels", note: "Full-service hotels, member of ITC's hotel group.", logo: "/clients/logo-15.png" },
  { name: "Sankara Eye Foundation", note: "Non-profit network of super-speciality eye hospitals.", logo: "/clients/logo-16.png" },
  { name: "GE T&D India Limited", note: "Power transmission & distribution solutions.", logo: "/clients/logo-17.png" },
  { name: "NABARD", note: "National Bank for Agriculture & Rural Development.", logo: "/clients/logo-18.png" },
  { name: "CSIR India", note: "Council of Scientific & Industrial Research.", logo: "/clients/logo-19.png" },
  { name: "U.P. State Road Transport Corp.", note: "State public bus transport corporation of Uttar Pradesh.", logo: "/clients/logo-20.png" },
];

export const NAV = [
  { label: "Home", to: "/" },
  {
    label: "About Us",
    to: "/about",
    children: [
      { label: "JB Group", to: "/about#jb-group" },
      { label: "Mission & Vision", to: "/about#mission-vision" },
      { label: "uPVC & its Benefits", to: "/about#upvc-benefits" },
      { label: "Why Greenplast Windows?", to: "/about#why-greenplast" },
      { label: "Certifications", to: "/certificates" },
    ],
  },
  { label: "Services", to: "/services" },
  {
    label: "Products",
    to: "/products",
    children: [
      { label: "uPVC Windows", to: "/products#upvc-windows" },
      { label: "uPVC Doors", to: "/products#upvc-doors" },
      { label: "Glass Options", to: "/products#glass-options" },
      { label: "Color Options", to: "/products#color-options" },
    ],
  },
  { label: "Gallery", to: "/gallery" },
  { label: "Certificates", to: "/certificates" },
  { label: "Clientele", to: "/clientele" },
  { label: "Contact", to: "/contact" },
];

export const CERTIFICATES = [
  {
    label: "Certificate - 1",
    thumb: `${process.env.PUBLIC_URL || ""}/certs/cert-1.png`,
    url: "https://customer-assets-agu9un31.emergentagent.net/job_india-green-plast/artifacts/1zpxsc6x_KOEMMERLING-Most-Loved-Brand-of-the-Year-2018_copy.pdf",
  },
  {
    label: "Certificate - 2",
    thumb: `${process.env.PUBLIC_URL || ""}/certs/cert-2.png`,
    url: "https://customer-assets-agu9un31.emergentagent.net/job_india-green-plast/artifacts/id6oolek_BSI_ISO_9001_2015_copy.pdf",
  },
  {
    label: "Certificate - 3",
    thumb: `${process.env.PUBLIC_URL || ""}/certs/cert-3.png`,
    url: "https://customer-assets-agu9un31.emergentagent.net/job_india-green-plast/artifacts/ji2eogs1_BIS_Certificate_copy.pdf",
  },
  {
    label: "Certificate - 4",
    thumb: `${process.env.PUBLIC_URL || ""}/certs/cert-4.png`,
    url: "https://customer-assets-agu9un31.emergentagent.net/job_india-green-plast/artifacts/cylfwfr6_BIS_Test_Reports_Compiled_copy.pdf",
  },
  {
    label: "Certificate - 5",
    thumb: `${process.env.PUBLIC_URL || ""}/certs/cert-5.png`,
    url: "https://customer-assets-agu9un31.emergentagent.net/job_india-green-plast/artifacts/0pdys1eh_ATMY_RoHS_Report_copy.pdf",
  },
];

export const GALLERY = [
  { src: IMAGES.heroFacade, title: "Contemporary facade", cat: "Windows" },
  { src: IMAGES.slidingDoors, title: "Sliding door system", cat: "Doors" },
  { src: IMAGES.casement, title: "Casement grid", cat: "Windows" },
  { src: IMAGES.interior1, title: "Bright living room", cat: "Interiors" },
  { src: IMAGES.door, title: "Minimal entrance", cat: "Doors" },
  { src: IMAGES.ventilator, title: "Framed greenery", cat: "Windows" },
  { src: IMAGES.brick, title: "Ordered openings", cat: "Facades" },
  { src: IMAGES.interior2, title: "Warm interior", cat: "Interiors" },
  { src: IMAGES.livingLight, title: "Daylight-filled home", cat: "Interiors" },
];
