import data from "@/data/seo-pages.json";

export type SeoPage = {
  heading: string;
  metaTitle: string;
  metaDescription: string;
  paras: string[];
  bullets?: string[];
  faqs?: { q: string; a: string }[];
};

export type HomeSeo = {
  metaTitle: string;
  metaDescription: string;
  sections: { heading: string; paras: string[] }[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  ctaHeading: string;
  ctaParas: string[];
};

export const homeSeo = data.home as HomeSeo;
export const mainSeo = data.main as Record<
  "about" | "services" | "service-areas" | "reviews" | "blog" | "contact",
  SeoPage
>;
export const serviceSeo = data.services as Record<string, SeoPage>;
export const areaSeo = data.areas as Record<string, SeoPage>;
export const neighbourhoodSeo = data.neighbourhoods as Record<string, SeoPage>;
