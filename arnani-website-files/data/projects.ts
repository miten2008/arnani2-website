export type Project = {
  id: string;
  name: string;
  year: string;
  location: string;
  units: string;
  type: string;
  image?: string;
  description: string;
};

export const profileStats = [
  { value: "1983", label: "ARNANI legacy foundation" },
  { value: "9000+", label: "Homes delivered through the group" },
  { value: "2005+", label: "Timeline shown from 2005 onward" },
  { value: "36", label: "Projects showcased in the timeline" }
];

export const featuredProjects: Project[] = [
  {
    id: "nityananta-industrial-park",
    name: "Nityananta Industrial Park",
    year: "2026",
    location: "Kathodra, Kamrej, Surat",
    units: "517 units",
    type: "Industrial park",
    image: "/assets/projects/nityananta-industrial-park.webp",
    description:
      "A 60+ acre industrial park planned with RCC roads, power, drainage, CCTV, worker availability, and business-ready infrastructure."
  },
  {
    id: "pooja-iconic-textile-park",
    name: "Pooja Iconic Textile Park",
    year: "2026",
    location: "Ponsra Village, Kansad-Lajpur Road, Gujarat",
    units: "443 units",
    type: "Textile industrial park",
    image: "/assets/projects/pooja-iconic-textile-park.webp",
    description:
      "A 200+ acre textile park created for rapier loom, power loom, Jacquard, embroidery, packing, engineering, and warehouse use."
  },
  {
    id: "rameshwaram-ville",
    name: "Rameshwaram Ville",
    year: "2026",
    location: "Vada Gam, Gujarat",
    units: "125 villas, 50 shops",
    type: "Villas & road-facing shops",
    image: "/assets/projects/rameshwaram-ville.webp",
    description:
      "A lifestyle villa and retail project with premium 1 BHK villas, road-facing shops, and amenity-led community planning."
  },
  {
    id: "kalp-residence",
    name: "The Kalp Residence",
    year: "2026",
    location: "Vesu, Surat",
    units: "44 units",
    type: "Luxury 4 & 5 BHK homes",
    image: "/assets/projects/kalp-residence.webp",
    description:
      "A luxury residential enclave in Vesu designed around sophistication, eco-conscious living, and premium 4 & 5 BHK residences."
  },
  {
    id: "diamond-iconic",
    name: "Diamond Iconic",
    year: "2026",
    location: "Lajpore, Gujarat",
    units: "225 acres of land",
    type: "Construction and industrial development",
    image: "/assets/projects/diamond-iconic.webp",
    description:
      "A large-format 225 acre development vision positioned around construction, scale, and future-ready infrastructure."
  },
  {
    id: "gtm-diamond",
    name: "GTM Diamond Industrial Park",
    year: "2024",
    location: "Bhestan, Surat",
    units: "Industrial plots",
    type: "Industrial park",
    image: "/assets/projects/gtm-diamond.webp",
    description:
      "An industrial project planned for digital printing, warehouses, garments, engineering, and embroidery-focused business use."
  },
  {
    id: "green-city",
    name: "Green City",
    year: "2014",
    location: "Pal Bhattha Main Road, Surat",
    units: "1350+ units",
    type: "Residential township",
    image: "/assets/projects/green-city.webp",
    description:
      "A landmark ARNANI completed township in Surat with 27 towers, landscaped open spaces, lifestyle amenities, and a strong delivery record."
  },
  {
    id: "swapnabhoomi",
    name: "Swapnabhoomi",
    year: "2024",
    location: "Vesu, Surat",
    units: "416 units",
    type: "Premium residential",
    image: "/assets/projects/swapnabhoomi.webp",
    description:
      "An ARNANI completed residential address with eight magnificent towers, spacious 3 BHK homes, and lifestyle amenities in Vesu."
  },
  {
    id: "vanilla-sky",
    name: "Vanilla Sky",
    year: "2024",
    location: "VIP Road, Vesu, Surat",
    units: "100 units",
    type: "4 & 5 BHK premium homes",
    image: "/assets/projects/vanilla-sky.webp",
    description:
      "An ARNANI completed premium residence designed around opulent amenities, custom living, and a calm urban luxury experience."
  },
  {
    id: "green-tulip-residency",
    name: "Green Tulip Residency",
    year: "2022",
    location: "Surat",
    units: "448 units",
    type: "1 & 2 BHK homes",
    image: "/assets/projects/green-tulip-residency.webp",
    description:
      "An ARNANI completed residential community with club lifestyle planning, family amenities, and modern tower living."
  },
  {
    id: "green-paradise",
    name: "Green Paradise",
    year: "2022",
    location: "Surat",
    units: "572 units",
    type: "1 & 2 BHK homes",
    image: "/assets/projects/green-paradise.webp",
    description:
      "An ARNANI completed residential project focused on accessible comfort, planned circulation, and community-led everyday convenience."
  },
  {
    id: "green-city-gold",
    name: "Green City Gold",
    year: "2021",
    location: "Pal Bhattha, Surat",
    units: "399 units",
    type: "Residential",
    image: "/assets/projects/green-city-gold.webp",
    description:
      "An ARNANI completed residential extension of the Green City township vision, planned with secure living, amenities, and urban landscaping."
  },
  {
    id: "the-bluebell",
    name: "The Bluebell",
    year: "2020",
    location: "Surat",
    units: "210 units",
    type: "2 BHK homes",
    image: "/assets/projects/the-bluebell.webp",
    description:
      "An ARNANI completed affordable-home project with club house, landscape, and child-friendly amenity planning."
  },
  {
    id: "green-fab-tex-house",
    name: "Green Fab Tex House",
    year: "2020",
    location: "Puna, Surat",
    units: "Commercial shops",
    type: "Textile and corporate hub",
    image: "/assets/projects/green-fab-tex-house.webp",
    description:
      "An ARNANI completed commercial hub for textile and business owners, located in Surat's textile zone with transparent shop planning."
  },
  {
    id: "international-fashion-market",
    name: "International Fashion Market",
    year: "2020",
    location: "Punagam, Surat",
    units: "Commercial shops",
    type: "Textile market",
    image: "/assets/projects/international-fashion-market.webp",
    description:
      "An ARNANI completed value-added textile market and commercial complex designed around collective marketing and rental business opportunity."
  }
];

export const legacyProjects: Project[] = [
  {
    id: "punyabhoomi",
    name: "Punyabhoomi",
    year: "2020",
    location: "Vesu, Surat",
    units: "476 residential units",
    type: "Residential",
    image: "/assets/projects/punyabhoomi.webp",
    description: "3 & 4 BHK apartments and penthouses across eight towers."
  },
  {
    id: "green-aristo-residency",
    name: "Green Aristo Residency",
    year: "2020",
    location: "Jahangirabad, Surat",
    units: "106 residential, 177 commercial",
    type: "Residential cum commercial",
    image: "/assets/projects/green-aristo-residency.webp",
    description: "A premium residential cum commercial development."
  },
  {
    id: "rameshwaram-hills",
    name: "Rameshwaram Hills",
    year: "2016",
    location: "Althan, Surat",
    units: "676 residential, 20 commercial",
    type: "Residential & commercial",
    image: "/assets/projects/rameshwaram-hills.webp",
    description: "Five towers with 210 luxury apartments and commercial spaces."
  },
  {
    id: "green-orion",
    name: "Green Orion",
    year: "2016",
    location: "Jahangirabad, Surat",
    units: "246 residential, 38 commercial",
    type: "Residential & commercial",
    image: "/assets/projects/green-orion.webp",
    description: "Modern convenience with traditional architectural comfort."
  },
  {
    id: "rajgreen-hills",
    name: "Rajgreen Hills",
    year: "2016",
    location: "Pal, Adajan, Surat",
    units: "68 residential units",
    type: "Residential",
    image: "/assets/projects/rajgreen-hills.webp",
    description: "A 4 BHK luxury riverside residential tower community."
  },
  {
    id: "rameshwaram-green",
    name: "Rameshwaram Green",
    year: "2016",
    location: "Bamroli, Vesu, Surat",
    units: "520 residential units",
    type: "Residential",
    image: "/assets/projects/rameshwaram-green.webp",
    description: "A residential enclave with green open spaces and family planning."
  },
  {
    id: "rajgreen-heights",
    name: "Rajgreen Heights",
    year: "2015",
    location: "Jahangirpura, Surat",
    units: "91 residential, 48 commercial",
    type: "Residential & commercial",
    image: "/assets/projects/rajgreen-heights.webp",
    description: "A mixed-use project with 2 & 3 BHK apartments."
  },
  {
    id: "high-field-ascot",
    name: "High Field Ascot",
    year: "2015",
    location: "Vesu, Surat",
    units: "246 commercial units",
    type: "Commercial",
    image: "/assets/projects/high-field-ascot.webp",
    description: "A retail and office complex for modern business use."
  },
  {
    id: "rameshwaram-palace",
    name: "Rameshwaram Palace",
    year: "2015",
    location: "Vesu, Surat",
    units: "72 residential units",
    type: "Residential",
    image: "/assets/projects/rameshwaram-palace.webp",
    description: "A completed residential address with architectural detailing."
  },
  {
    id: "rajhans-residency",
    name: "Rajhans Residency",
    year: "2014",
    location: "Jahangirpura, Surat",
    units: "380 residential units",
    type: "Residential",
    image: "/assets/projects/rajhans-residency.webp",
    description: "A ready-to-move residential society."
  },
  {
    id: "green-city-phase-i",
    name: "Green City Phase I",
    year: "2014",
    location: "Bhatha, Surat",
    units: "1391 residential units",
    type: "Residential",
    image: "/assets/projects/green-city-phase-i.webp",
    description: "An integrated township phase with residential and commercial spaces."
  },
  {
    id: "green-residency",
    name: "Green Residency",
    year: "2011",
    location: "Adajan, Surat",
    units: "206 residential units",
    type: "Residential",
    image: "/assets/projects/green-residency.webp",
    description: "Six high-rise towers completed with thoughtful amenities."
  },
  {
    id: "green-hills",
    name: "Green Hills",
    year: "2010",
    location: "Adajan, Surat",
    units: "62 residential units",
    type: "Residential",
    image: "/assets/projects/green-hills.webp",
    description: "A residential project near the Tapi riverfront."
  },
  {
    id: "green-arcade",
    name: "Green Arcade",
    year: "2009",
    location: "L.P. Savani Road, Adajan, Surat",
    units: "138 residential, 22 commercial",
    type: "Residential & commercial",
    image: "/assets/projects/green-arcade.webp",
    description: "A residence complex with shops and urban convenience."
  },
  {
    id: "green-plaza",
    name: "Green Plaza",
    year: "2008",
    location: "L.P. Savani Road, Adajan, Surat",
    units: "111 commercial units",
    type: "Commercial",
    image: "/assets/projects/green-plaza.webp",
    description: "A commercial project located in Adajan."
  },
  {
    id: "green-enclave",
    name: "Green Enclave",
    year: "2007",
    location: "Gujarat Gas Circle, Surat",
    units: "134 residential, 22 commercial, 32 row houses",
    type: "Residential & commercial",
    image: "/assets/projects/green-enclave.webp",
    description: "A mixed-use residential project built around family convenience."
  },
  {
    id: "green-terrace",
    name: "Green Terrace",
    year: "2007",
    location: "Adajan, Surat",
    units: "32 residential, 24 commercial",
    type: "Residential & commercial",
    image: "/assets/projects/green-terrace.webp",
    description: "2 & 3 BHK apartments with commercial shops."
  },
  {
    id: "green-avenue",
    name: "Green Avenue",
    year: "2006",
    location: "Adajan, Surat",
    units: "198 residential, 37 commercial",
    type: "Residential & commercial",
    image: "/assets/projects/green-avenue.webp",
    description: "A family residential project with commercial units."
  },
  {
    id: "green-valley",
    name: "Green Valley",
    year: "2005",
    location: "Adajan, Surat",
    units: "124 residential, 25 commercial, 24 row houses",
    type: "Residential & commercial",
    image: "/assets/projects/green-valley.webp",
    description: "A mixed community with apartments, villas, shops, and plots."
  },
  {
    id: "maha-laxmi-arcade",
    name: "Maha Laxmi Arcade",
    year: "2005",
    location: "Adajan, Surat",
    units: "80 residential, 19 commercial",
    type: "Residential & commercial",
    image: "/assets/projects/maha-laxmi-arcade.webp",
    description: "A residential and commercial project in Adajan."
  },
  {
    id: "sneh-mudra",
    name: "Sneh Mudra",
    year: "2005",
    location: "Mota Varachha, Surat",
    units: "62 residential row houses",
    type: "Residential",
    image: "/assets/projects/sneh-mudra.webp",
    description: "A row-house project designed for family living."
  }
];
