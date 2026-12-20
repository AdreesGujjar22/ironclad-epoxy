import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Cog, Hammer, PaintRoller, Plus, Ruler, Timer } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { CtaBand } from "@/components/CtaBand";
import { sameAs, serviceAreas, services, site } from "@/lib/site";
import { brandDescription } from "@/lib/seo";
import { serviceImage } from "@/lib/service-images";

import hero from "@/assets/garage-epoxy.jpg";
import metallicImg from "@/assets/metallic-epoxy.jpg";
import { homeSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const featuredSlugs = [
  "metallic-epoxy-flooring",
  "garage-epoxy-flooring",
  "commercial-epoxy-flooring",
  "industrial-epoxy-flooring",
] as const;

const featuredServices = featuredSlugs
  .map((slug) => services.find((s) => s.slug === slug))
  .filter((s): s is (typeof services)[number] => Boolean(s))
  .slice(0, 4);

const serviceAlt: Record<string, string> = {
  "metallic-epoxy-flooring": "Glossy black and silver metallic epoxy floor installed in a Surrey, BC home",
  "garage-epoxy-flooring": "Grey flake epoxy garage floor coating in a two-car Surrey garage",
  "commercial-epoxy-flooring": "Commercial epoxy floor coating in a Metro Vancouver warehouse with safety line markings",
  "industrial-epoxy-flooring": "Industrial epoxy floor coating in a manufacturing space",
};

const faqs = homeSeo.faq;

const PAGE_DESCRIPTION = homeSeo.metaDescription;
const PAGE_TITLE = homeSeo.metaTitle;

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      {
        name: "description",
        content:
          PAGE_DESCRIPTION,
      },
      { property: "og:title", content: PAGE_TITLE },
      {
        property: "og:description",
        content:
          PAGE_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ironcladepoxy.ca/" },
      { name: "robots", content: "index, follow" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      {
        name: "twitter:description",
        content:
          PAGE_DESCRIPTION,
      },
    ],
    links: [
      { rel: "canonical", href: "https://www.ironcladepoxy.ca/" },
      { rel: "preload", as: "image", href: hero },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          "@id": "https://www.ironcladepoxy.ca/#business",
          name: "Ironclad Epoxy",
          url: "https://www.ironcladepoxy.ca/",
          description:
            "Epoxy flooring contractor serving Surrey, BC and Metro Vancouver. Metallic, flake, and solid epoxy floors for garages, commercial, and industrial spaces.",
          telephone: site.phoneE164,
          email: "hello@ironcladepoxy.ca",
          priceRange: "$$",
          address: {
            "@type": "PostalAddress",
            streetAddress: site.street,
            addressLocality: "Surrey",
            addressRegion: "BC",
            postalCode: site.postalCode,
            addressCountry: "CA",
          },
          geo: { "@type": "GeoCoordinates", latitude: site.latitude, longitude: site.longitude },
          hasMap: site.mapLink,
          openingHoursSpecification: [site.businessHours.schema],
          areaServed: [
            "Surrey",
            "Burnaby",
            "Richmond",
            "Coquitlam",
            "Langley",
            "Delta",
            "White Rock",
            "Abbotsford",
            "Vancouver",
            "Metro Vancouver",
          ].map((name) => ({ "@type": "City", name })),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Epoxy flooring and concrete coating services",
            itemListElement: services.slice(0, 12).map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.title,
                url: `https://www.ironcladepoxy.ca/services/${s.slug}`,
              },
            })),
          },
          sameAs,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  errorComponent: ({ error }) => (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center" role="alert">
      {error.message}
    </main>
  ),
  notFoundComponent: () => <main className="px-4 py-24 text-center">Page not found.</main>,
  component: Home,
});

const steps = [
  { title: "Check the slab", text: "We measure moisture, map cracks and agree the finish with you.", Icon: Ruler },
  { title: "Grind", text: "Diamond grinders open the concrete. Dust is pulled through an extractor.", Icon: Cog },
  { title: "Repair", text: "Cracks, joints and spalls are filled and levelled before any coating goes down.", Icon: Hammer },
  { title: "Coat", text: "Primer, colour or flake, then a clear top coat chosen for how you use the space.", Icon: PaintRoller },
  { title: "Cure and hand over", text: "Foot traffic the next day. Vehicles after about 72 hours.", Icon: Timer },
];

const facts = [
  "Free on-site estimates",
  "Diamond-ground prep on every slab",
  "Written warranty on every job",
  "Homes, shops and industrial floors",
];

const specs = [
  ["Prep", "Diamond ground, dust extracted"],
  ["Systems", "Epoxy, flake, metallic, polyaspartic"],
  ["Back in use", "Walk on it next day, park after 72 hours"],
  ["Warranty", "Written, on every job"],
];

function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-background">
          <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1fr_1fr]">
            <div className="text-pretty">
              <p className="eyebrow">Epoxy flooring contractor in Surrey, BC</p>
              <h1 className="mt-4 text-[2.5rem] sm:text-6xl lg:text-[4rem]">{homeSeo.sections[0]?.heading}</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                <RichText text={homeSeo.sections[0]?.paras[0] ?? ""} />
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link to="/contact" className="chamfer bg-steel px-9 py-4 text-base font-bold text-white transition-colors hover:bg-primary">
                  Get a free quote
                </Link>
                <a href={site.phoneHref} className="font-display text-xl text-steel hover:text-primary">
                  Call {site.phone}
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="dot-grid absolute -left-6 -top-6 hidden h-40 w-44 sm:block" aria-hidden="true" />
              <img
                src={hero}
                fetchPriority="high"
                alt="Grey flake epoxy garage floor with a clear gloss finish in a Surrey, BC home"
                decoding="async"
                width={1200}
                height={800}
                className="relative aspect-[5/4] w-full rounded-[3px] object-cover"
              />
              <div className="mt-5 border border-steel/15 bg-steel p-6 text-white sm:absolute sm:-bottom-8 sm:left-6 sm:mt-0 sm:w-[19rem] sm:border-white/60 sm:bg-steel/85 sm:backdrop-blur-sm">
                <p className="font-display text-xl text-white">Standard on every floor</p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {specs.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-3 border-t border-white/20 pt-2.5">
                      <dt className="font-bold text-amber">{k}</dt>
                      <dd className="text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="band-cream mt-6 sm:mt-10" aria-label="What you get">
          <ul className="mx-auto grid max-w-[1240px] gap-x-8 gap-y-4 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-3 font-semibold text-steel">
                <span className="icon-disc size-8 shrink-0"><Check className="size-4" aria-hidden="true" /></span>
                {f}
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-4xl sm:text-5xl">Epoxy Flooring Services in Surrey, BC</h2>
              <Link to="/services" className="mt-5 inline-flex items-center gap-2 font-bold text-primary hover:text-steel">
                See all services <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {featuredServices.map((s) => (
                <li key={s.slug}>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className="group plate flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[0_18px_50px_-12px_rgba(20,20,20,0.25)]">
                    <img
                      src={serviceImage(s)}
                      alt={serviceAlt[s.slug] ?? `${s.title} in Surrey, BC`}
                      loading="lazy"
                      width={1200}
                      height={800}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col items-center p-6 text-center">
                      <h3 className="text-2xl group-hover:text-primary">{s.title}</h3>
                      <p className="mt-3 flex-1 text-base leading-7 text-muted-foreground">{s.short}</p>
                      <span className="mt-5 font-bold text-primary group-hover:text-steel">View this service</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band-cream py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <h2 className="mx-auto max-w-2xl text-center text-4xl sm:text-5xl">How a floor goes in</h2>
            <ol className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((st, i) => (
                <li key={st.title} className="text-center">
                  <div className="relative mx-auto flex size-24 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_-10px_rgba(20,20,20,0.18)]">
                    <st.Icon className="size-9 text-steel" strokeWidth={1.4} aria-hidden="true" />
                    <span className="absolute -top-1 left-1 flex size-8 items-center justify-center rounded-full bg-steel font-display text-sm text-white" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl">{st.title}</h3>
                  <p className="mx-auto mt-2 max-w-[16rem] text-sm text-muted-foreground">{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            {homeSeo.sections.slice(1).map((section) => (
              <article key={section.heading} className="grid gap-4 border-t border-border py-10 md:grid-cols-[1fr_1.7fr] md:gap-14">
                <h2 className="text-3xl sm:text-4xl">{section.heading}</h2>
                <div className="max-w-2xl text-pretty">
                  {section.paras.map((para) => (
                    <p key={para} className="text-lg leading-8 text-muted-foreground [&:not(:first-child)]:mt-4">
                      <RichText text={para} />
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="band-cream py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 lg:grid-cols-[1fr_1fr]">
            <div className="text-pretty">
              <p className="eyebrow">Free estimate</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">Tell us about your floor</h2>
              <p className="mt-5 max-w-md text-lg leading-8 text-muted-foreground">
                Send the form or call. Here is what happens next.
              </p>
              <ul className="mt-8 space-y-4 text-lg">
                {["We reply within one business day.", "We visit, measure and test the slab.", "You get a written quote with the system we recommend."].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="icon-disc mt-0.5 size-7 shrink-0"><Check className="size-4" aria-hidden="true" /></span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="relative mt-10 hidden max-w-md lg:block">
                <img
                  src={metallicImg}
                  alt="Blue metallic epoxy floor with swirling pigment"
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="aspect-[16/9] w-full rounded-[3px] object-cover"
                />
              </div>
            </div>
            <QuoteForm heading="Get a free quote" />
          </div>
        </section>

        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 lg:grid-cols-[1fr_1.8fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="text-4xl sm:text-5xl">{homeSeo.faqHeading}</h2>
            </div>
            <div className="border-t border-border">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-border py-5">
                  <summary className="flex list-none items-start justify-between gap-6 text-xl font-bold [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-xl font-bold leading-snug">{f.q}</h3>
                    <span className="icon-disc mt-0.5 size-8 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">
                      <Plus className="size-4" />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-lg leading-8 text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 text-pretty">
            <h2 className="max-w-3xl text-4xl sm:text-5xl">Epoxy Flooring in Surrey and Across Metro Vancouver, BC</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              Our crew installs epoxy floors throughout Surrey and the surrounding cities. Pick your city to see local details.
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {serviceAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    to="/epoxy-flooring-{$slug}"
                    params={{ slug: area.slug }}
                    className="panel flex items-center justify-between px-5 py-4 font-bold text-steel transition-shadow hover:text-primary hover:shadow-[0_14px_40px_-10px_rgba(20,20,20,0.22)]"
                  >
                    Epoxy flooring in {area.name}, BC
                    <span className="icon-disc size-8 shrink-0" aria-hidden="true"><ArrowRight className="size-4" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-background pt-20 sm:pt-24">
          <div className="mx-auto max-w-[1240px] px-5 pb-16 text-pretty sm:pb-20">
            <div className="max-w-3xl">
              <h2 className="text-4xl sm:text-5xl">{homeSeo.ctaHeading}</h2>
              {homeSeo.ctaParas.map((para) => (
                <p key={para} className="mt-5 text-lg leading-8 text-muted-foreground">
                  <RichText text={para} />
                </p>
              ))}
            </div>
          </div>
          <CtaBand />
        </section>
      </main>
      <Footer />
    </>
  );
}
