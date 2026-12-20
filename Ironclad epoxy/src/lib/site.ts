/**
 * ONE place for every business detail. Replace the values marked REPLACE with the
 * real Ironclad Epoxy details before launch. Every page, schema block and the footer reads from here.
 */
export const SITE_URL = "https://www.ironcladepoxy.ca"; // REPLACE with the real domain

export const site = {
  name: "Ironclad Epoxy",
  tagline: "Epoxy and concrete floor coatings",
  // REPLACE: phone, email, address and hours are placeholders.
  phone: "(604) 555-0142",
  phoneHref: "tel:+16045550142",
  phoneE164: "+1-604-555-0142",
  whatsappHref: "https://wa.me/16045550142",
  email: "hello@ironcladepoxy.ca",
  street: "1200 Foundry Road",
  city: "Surrey",
  region: "BC",
  postalCode: "V3W 0A1",
  country: "CA",
  latitude: 49.1776865, // from the Google Business Profile map pin
  longitude: -122.482928,
  address: "1200 Foundry Road, Surrey, BC V3W 0A1, Canada",
  businessHours: {
    text: "Mon to Sat: 7:00 AM – 6:00 PM",
    schema: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "18:00",
    },
  },
  // REPLACE with the Google Business Profile map embed / link once the profile exists.
  mapEmbed: "https://maps.google.com/maps?cid=16911270914464259740&output=embed",
  mapLink: "https://maps.app.goo.gl/j28YL7CrdJ2XrVbD9",
  /** Leave "" until the Google Business Profile has reviews. The floating reviews badge only shows when this is set. */
  googleReviewsUrl: "",
  /** Google Business Profile (Ironclad Epoxy, Langley). */
  gbpUrl: "https://maps.app.goo.gl/j28YL7CrdJ2XrVbD9",
  /** Leave "" to switch these off. Never reuse another site's IDs. */
  googleAnalyticsId: "",
  googleSiteVerification: "",
  socials: {
    instagram: "https://www.instagram.com/ironcladepoxy",
    facebook: "https://www.facebook.com/ironcladepoxy",
    linkedin: "https://www.linkedin.com/company/ironcladepoxy",
    tiktok: "https://www.tiktok.com/@ironcladepoxy",
    youtube: "https://www.youtube.com/@ironcladepoxy",
    google: "",
  },
};

export const sameAs = [
  site.socials.instagram,
  site.socials.facebook,
  site.socials.linkedin,
  site.socials.tiktok,
  site.socials.youtube,
  site.socials.google,
  site.gbpUrl,
].filter(Boolean);

export { services, findService, serviceGroups, metaTitle } from "./services";

export type { Service } from "./services";


export type ServiceArea = {
  slug: string;
  name: string;
  region: string;
  blurb: string;
  neighbourhoods: string[];
};

export const serviceAreas: ServiceArea[] = [
  {
    slug: "surrey",
    name: "Surrey",
    region: "Surrey, BC",
    blurb:
      "Our home base. From Newton garages to Campbell Heights warehouses, we install metallic, flake, and solid epoxy floors across Surrey every week.",
    neighbourhoods: [
      "Newton",
      "Guildford",
      "Fleetwood",
      "Cloverdale",
      "South Surrey",
      "Whalley / City Centre",
      "Panorama Ridge",
      "Campbell Heights",
      "Port Kells",
      "Fraser Heights",
    ],
  },
  {
    slug: "vancouver",
    name: "Vancouver",
    region: "Vancouver, BC",
    blurb:
      "Durable garage, commercial, and specialty floor coatings across Vancouver, installed with careful slab preparation and clean, dust-controlled equipment.",
    neighbourhoods: [
      "Downtown",
      "Kitsilano",
      "Mount Pleasant",
      "Kerrisdale",
      "East Vancouver",
      "South Vancouver",
      "Marpole",
      "Hastings-Sunrise",
    ],
  },
  {
    slug: "burnaby",
    name: "Burnaby",
    region: "Burnaby, BC",
    blurb:
      "Residential garages, strata parkades, and light-industrial shops across Burnaby get the same diamond-ground prep and long-life coatings.",
    neighbourhoods: [
      "Brentwood",
      "Metrotown",
      "Edmonds",
      "Burnaby Heights",
      "Big Bend",
      "Lougheed",
      "Capitol Hill",
      "Deer Lake",
    ],
  },
  {
    slug: "richmond",
    name: "Richmond",
    region: "Richmond, BC",
    blurb:
      "Moisture-aware systems built for Richmond's slab conditions, from Steveston garages to Bridgeport warehouse floors.",
    neighbourhoods: [
      "Steveston",
      "Brighouse",
      "Bridgeport",
      "Hamilton",
      "Terra Nova",
      "Ironwood",
      "East Cambie",
      "Riverport",
    ],
  },
  {
    slug: "coquitlam",
    name: "Coquitlam",
    region: "Coquitlam, BC",
    blurb:
      "Garage and basement coatings across Coquitlam, Port Coquitlam, and Port Moody with clean, dust-controlled installs.",
    neighbourhoods: [
      "Burke Mountain",
      "Westwood Plateau",
      "Maillardville",
      "Austin Heights",
      "Eagle Ridge",
      "Port Coquitlam",
      "Port Moody",
    ],
  },
  {
    slug: "langley",
    name: "Langley",
    region: "Langley, BC",
    blurb:
      "Shops, hobby garages, and acreage outbuildings throughout Langley City and Township, finished with tough flake and solid systems.",
    neighbourhoods: [
      "Willoughby",
      "Walnut Grove",
      "Brookswood",
      "Murrayville",
      "Fort Langley",
      "Aldergrove",
      "Langley City",
    ],
  },
  {
    slug: "delta",
    name: "Delta",
    region: "Delta, BC",
    blurb:
      "North Delta, Ladner, and Tsawwassen homeowners and Tilbury businesses trust us for slip-resistant, easy-clean floors.",
    neighbourhoods: ["North Delta", "Ladner", "Tsawwassen", "Tilbury", "Sunshine Hills", "Annieville"],
  },
  {
    slug: "white-rock",
    name: "White Rock",
    region: "White Rock, BC",
    blurb:
      "Coastal homes and small businesses in White Rock get sealed concrete and metallic finishes that stand up to salt air and moisture.",
    neighbourhoods: ["East Beach", "West Beach", "Hillside", "Marine Drive", "Ocean Park", "Crescent Beach"],
  },
  {
    slug: "new-westminster",
    name: "New Westminster",
    region: "New Westminster, BC",
    blurb:
      "Older slabs are our specialty — crack repair, grinding, and coatings for heritage garages and Queensborough shops.",
    neighbourhoods: ["Queensborough", "Sapperton", "Uptown", "Downtown", "West End", "Connaught Heights"],
  },
  {
    slug: "maple-ridge",
    name: "Maple Ridge",
    region: "Maple Ridge, BC",
    blurb:
      "Maple Ridge and Pitt Meadows garages, workshops, and equipment bays finished with heavy-duty coatings.",
    neighbourhoods: ["Albion", "Silver Valley", "Hammond", "Websters Corners", "Pitt Meadows", "Whonnock"],
  },
  {
    slug: "abbotsford",
    name: "Abbotsford",
    region: "Abbotsford, BC",
    blurb:
      "Large shops, agricultural buildings, and family garages across Abbotsford, installed on schedule with clear pricing.",
    neighbourhoods: ["Clearbrook", "Sumas Prairie", "Matsqui", "West Abbotsford", "Auguston", "Sandy Hill"],
  },
];

export function findServiceArea(slug: string): ServiceArea | undefined {
  return serviceAreas.find((a) => a.slug === slug);
}

export const serviceNeighbourhoods = serviceAreas.flatMap((area) =>
  area.neighbourhoods.map((name) => ({
    name,
    slug: `${name
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}-${area.slug}`,
    area,
  })),
);

export function findServiceNeighbourhood(slug: string) {
  return serviceNeighbourhoods.find((neighbourhood) => neighbourhood.slug === slug);
}
