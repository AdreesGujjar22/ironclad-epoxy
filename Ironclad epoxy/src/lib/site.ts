/**
 * ONE place for every business detail. Details below match the Ironclad Epoxy Langley Google Business Profile. Every page, schema block and the footer reads from here.
 */
export const SITE_URL = "https://www.ironcladepoxy.ca"; // REPLACE with the real domain

export const site = {
  name: "Ironclad Epoxy",
  tagline: "Langley epoxy flooring contractor",
  // REPLACE: phone, email, address and hours are placeholders.
  phone: "+1 778-685-1032",
  phoneHref: "tel:+17786851032",
  phoneE164: "+1-778-685-1032",
  whatsappHref: "https://wa.me/17786851032",
  email: "hello@ironcladepoxy.ca",
  street: "",
  city: "Langley",
  region: "BC",
  postalCode: "",
  country: "CA",
  latitude: 49.1776865, // from the Google Business Profile map pin
  longitude: -122.482928,
  address: "Langley, BC, Canada",
  businessHours: {
    text: "Open 24 hours, 7 days a week",
    schema: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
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
      "Townhome garages, business units and family homes from Cloverdale to Guildford.",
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
      "Laneway garages, older basements and studio interiors across the city.",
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
      "Hillside homes, tower amenity rooms and Big Bend business space.",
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
      "Moisture-aware coatings for slabs from Steveston to Bridgeport.",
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
      "Upland family homes, basements and Maillardville properties.",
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
      "Our home base: garages, shops, barns and basements from Willoughby to Aldergrove.",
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
      "Ladner, Tsawwassen and North Delta homes, farms and industrial units.",
    neighbourhoods: ["North Delta", "Ladner", "Tsawwassen", "Tilbury", "Sunshine Hills", "Annieville"],
  },
  {
    slug: "white-rock",
    name: "White Rock",
    region: "White Rock, BC",
    blurb:
      "Seaside condos, family garages and Marine Drive businesses.",
    neighbourhoods: ["East Beach", "West Beach", "Hillside", "Marine Drive", "Ocean Park", "Crescent Beach"],
  },
  {
    slug: "new-westminster",
    name: "New Westminster",
    region: "New Westminster, BC",
    blurb:
      "Heritage houses, Quayside condos and Queensborough business units.",
    neighbourhoods: ["Queensborough", "Sapperton", "Uptown", "Downtown", "West End", "Connaught Heights"],
  },
  {
    slug: "maple-ridge",
    name: "Maple Ridge",
    region: "Maple Ridge, BC",
    blurb:
      "Acreage shops, hobby barns and newer family subdivisions.",
    neighbourhoods: ["Albion", "Silver Valley", "Hammond", "Websters Corners", "Pitt Meadows", "Whonnock"],
  },
  {
    slug: "abbotsford",
    name: "Abbotsford",
    region: "Abbotsford, BC",
    blurb:
      "Valley farms, packing sheds, shops and town garages.",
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
