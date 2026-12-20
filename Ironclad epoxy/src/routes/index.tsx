import { createFileRoute, Link } from "@tanstack/react-router";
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
  { title: "Check the slab", text: "We measure moisture, map cracks and agree the finish with you." },
  { title: "Grind", text: "Diamond grinders open the concrete. Dust is pulled through an extractor." },
  { title: "Repair", text: "Cracks, joints and spalls are filled and levelled before any coating goes down." },
  { title: "Coat", text: "Primer, colour or flake, then a clear top coat chosen for how you use the space." },
  { title: "Cure and hand over", text: "Foot traffic the next day. Vehicles after about 72 hours." },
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
  const [lead, ...others] = featuredServices;
  return (
    <>
      <Header />
      <main>
        <section className="bg-background">
          <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 pb-24 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="text-pretty">
              <p className="eyebrow">Epoxy flooring contractor in Surrey, BC</p>
              <h1 className="mt-5 text-[3.1rem] sm:text-7xl lg:text-[5.4rem]">{homeSeo.sections[0]?.heading}</h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
                <RichText text={homeSeo.sections[0]?.paras[0] ?? ""} />
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link to="/contact" className="chamfer bg-primary px-8 py-4 text-base font-bold text-white transition-colors hover:bg-[#a53509]">
                  Get a free quote
                </Link>
                <a href={site.phoneHref} className="text-lg font-bold text-steel underline decoration-primary decoration-[3px] underline-offset-[6px] hover:text-primary">
                  Call {site.phone}
                </a>
              </div>
            </div>

            <div className="relative lg:pb-12 lg:pl-6">
              <div className="relative lg:pr-4 lg:pb-4">
                <div className="absolute inset-0 hidden translate-x-4 translate-y-4 bg-steel lg:block" aria-hidden="true" />
                <img
                  src={hero}
                  fetchPriority="high"
                  alt="Grey flake epoxy garage floor with a clear gloss finish in a Surrey, BC home"
                  decoding="async"
                  width={1200}
                  height={800}
                  className="relative aspect-[5/4] w-full object-cover"
                />
              </div>
              <div className="plate-dark relative mt-5 p-6 text-white lg:absolute lg:-bottom-0 lg:-left-0 lg:mt-0 lg:w-[19rem] lg:shadow-[0_18px_40px_-18px_rgba(19,28,37,0.7)]">
                <p className="font-display text-2xl font-extrabold text-forge">Standard on every floor</p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {specs.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-3 border-t border-white/15 pt-2.5">
                      <dt className="font-bold text-white/60">{k}</dt>
                      <dd className="text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-steel text-white" aria-label="What you get">
          <ul className="mx-auto grid max-w-[1240px] gap-x-8 gap-y-3 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-3 font-semibold">
                <span className="size-2.5 shrink-0 bg-forge" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-surface py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="max-w-2xl text-4xl sm:text-5xl">Epoxy Flooring Services in Surrey, BC</h2>
              <Link to="/services" className="font-bold text-primary underline decoration-2 underline-offset-4 hover:text-[#a53509]">
                See all services
              </Link>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_1fr]">
              {lead && (
                <Link to="/services/$slug" params={{ slug: lead.slug }} className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden bg-steel">
                  <img
                    src={serviceImage(lead)}
                    alt={serviceAlt[lead.slug] ?? `${lead.title} in Surrey, BC`}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="relative bg-steel/95 p-6 text-white sm:p-8">
                    <h3 className="text-3xl text-white sm:text-4xl">{lead.title}</h3>
                    <p className="mt-2 max-w-md text-white/80">{lead.short}</p>
                    <span className="mt-4 inline-block font-bold text-forge group-hover:underline">View this service</span>
                  </div>
                </Link>
              )}
              <div className="grid gap-6">
                {others.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="group grid overflow-hidden border border-border bg-card transition-colors hover:border-primary sm:grid-cols-[0.8fr_1fr]"
                  >
                    <img
                      src={serviceImage(s)}
                      alt={serviceAlt[s.slug] ?? `${s.title} in Surrey, BC`}
                      loading="lazy"
                      width={1200}
                      height={800}
                      className="h-44 w-full object-cover sm:h-full"
                    />
                    <div className="flex flex-col justify-center p-6">
                      <h3 className="text-2xl">{s.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
                      <span className="mt-3 font-bold text-primary group-hover:underline">View this service</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <h2 className="max-w-xl text-4xl sm:text-5xl">How a floor goes in</h2>
            <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((st, i) => (
                <li key={st.title} className="border-t-4 border-steel pt-5">
                  <span className="font-display text-5xl font-black text-primary" aria-hidden="true">{i + 1}</span>
                  <h3 className="mt-2 text-2xl">{st.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-surface py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            {homeSeo.sections.slice(1).map((section) => (
              <article key={section.heading} className="grid gap-4 border-t-2 border-steel py-10 md:grid-cols-[1fr_1.7fr] md:gap-14">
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

        <section className="relative overflow-hidden bg-steel py-20 text-white sm:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 lg:grid-cols-[1fr_1fr]">
            <div className="text-pretty">
              <h2 className="text-4xl text-white sm:text-6xl">Tell us about your floor</h2>
              <p className="mt-5 max-w-md text-lg leading-8 text-white/75">
                Send the form or call. Here is what happens next.
              </p>
              <ul className="mt-8 space-y-4 text-lg">
                {["We reply within one business day.", "We visit, measure and test the slab.", "You get a written quote with the system we recommend."].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="mt-2.5 size-2.5 shrink-0 bg-forge" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <img
                src={metallicImg}
                alt="Blue metallic epoxy floor with swirling pigment"
                loading="lazy"
                width={1200}
                height={800}
                className="mt-10 hidden aspect-[16/7] w-full max-w-md object-cover lg:block"
              />
            </div>
            <QuoteForm heading="Get a free quote" />
          </div>
        </section>

        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 lg:grid-cols-[1fr_1.8fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="text-4xl sm:text-5xl">{homeSeo.faqHeading}</h2>
            </div>
            <div className="border-t-2 border-steel">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-border py-5">
                  <summary className="flex list-none items-start justify-between gap-6 text-xl font-bold [&::-webkit-details-marker]:hidden">
                    <h3 className="font-sans text-xl font-bold leading-snug tracking-normal">{f.q}</h3>
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center bg-steel text-xl leading-none text-white group-open:bg-primary" aria-hidden="true">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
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
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {serviceAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    to="/epoxy-flooring-{$slug}"
                    params={{ slug: area.slug }}
                    className="flex items-center justify-between border border-border bg-card px-5 py-4 font-bold text-steel transition-colors hover:border-primary hover:text-primary"
                  >
                    Epoxy flooring in {area.name}, BC
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-background pt-20 sm:pt-24">
          <div className="mx-auto max-w-[1240px] px-5 text-pretty">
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
