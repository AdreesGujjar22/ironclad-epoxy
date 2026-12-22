import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { DetailHero } from "@/components/DetailHero";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/CtaBand";
import { QuoteForm } from "@/components/QuoteForm";
import {
  findServiceArea,
  findServiceNeighbourhood,
  serviceNeighbourhoods,
  services,
  site,
} from "@/lib/site";
import { brandDescription, pageTitle } from "@/lib/seo";
import { areaCopy, areaSecondarySentence, neighbourhoodCopy, nbHead } from "@/lib/content";
import hero from "@/assets/hero-garage.jpg";
import { areaSeo, neighbourhoodSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const BASE = "https://www.ironcladepoxy.ca";

export const Route = createFileRoute("/epoxy-flooring-{$slug}")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const area = findServiceArea(params.slug);
    if (area) return { area, neighbourhood: null };
    const neighbourhood = findServiceNeighbourhood(params.slug);
    if (!neighbourhood) throw notFound();
    return { area: neighbourhood.area, neighbourhood };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Area Not Found | Ironclad Epoxy" }] };
    }
    const { area, neighbourhood } = loaderData;
    const locationName = neighbourhood ? `${neighbourhood.name}, ${area.name}` : area.name;
    const seo = neighbourhood ? neighbourhoodSeo[neighbourhood.slug] : areaSeo[area.slug];
    const title = seo?.metaTitle ?? pageTitle(neighbourhood ? nbHead(neighbourhood.name, area.name) : `${area.name} Floor Coatings, BC`);
    const description = seo?.metaDescription ?? brandDescription(
      neighbourhood
        ? `${nbHead(neighbourhood.name, area.name)}. Send photos to Ironclad Epoxy for a free estimate.`
        : areaCopy[area.slug]?.intro ?? area.blurb,
    );
    const url = `${BASE}/epoxy-flooring-${neighbourhood?.slug ?? area.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: `${site.name} — ${locationName}`,
            description,
            telephone: site.phoneE164,
            email: site.email,
            url,
            openingHoursSpecification: [site.businessHours.schema],
            address: {
              "@type": "PostalAddress",
              streetAddress: site.street,
              addressLocality: "Langley",
              addressRegion: "BC",
              postalCode: site.postalCode,
              addressCountry: "CA",
            },
            areaServed: neighbourhood
              ? { "@type": "Place", name: `${neighbourhood.name}, ${area.name}, BC` }
              : [
                  { "@type": "City", name: `${area.name}, British Columbia` },
                  ...area.neighbourhoods.map((name) => ({ "@type": "Place", name: `${name}, ${area.name}, BC` })),
                ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: (seo?.faqs ?? (neighbourhood
              ? neighbourhoodCopy(
                  neighbourhood.name,
                  area.name,
                  serviceNeighbourhoods.filter((n) => n.area.slug === area.slug).findIndex((n) => n.slug === neighbourhood.slug),
                  area.neighbourhoods,
                ).faqs
              : (areaCopy[area.slug]?.faqs ?? []))
            ).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-5xl">Service area not found</h1>
        <Link to="/service-areas" className="chamfer mt-8 inline-block bg-primary px-8 py-4 font-bold text-white">
          View all service areas
        </Link>
      </main>
      <Footer />
    </>
  ),
  errorComponent: ({ error }) => (
    <main className="mx-auto max-w-3xl px-5 py-24 text-center text-lg" role="alert">
      {error.message}
    </main>
  ),
  component: AreaPage,
});

function AreaPage() {
  const { area, neighbourhood } = Route.useLoaderData();
  const seo = neighbourhood ? neighbourhoodSeo[neighbourhood.slug] : areaSeo[area.slug];
  const locationName = neighbourhood ? `${neighbourhood.name}, ${area.name}` : area.name;
  const areaNeighbourhoods = serviceNeighbourhoods.filter((item) => item.area.slug === area.slug);
  const ac = areaCopy[area.slug];
  const nbIndex = neighbourhood ? areaNeighbourhoods.findIndex((n) => n.slug === neighbourhood.slug) : -1;
  const nbCopy = neighbourhood
    ? neighbourhoodCopy(neighbourhood.name, area.name, nbIndex, area.neighbourhoods)
    : null;
  const faqs = seo?.faqs ?? (nbCopy ? nbCopy.faqs : (ac?.faqs ?? []));
  const featured = services.filter((s) =>
    ["garage-epoxy-flooring", "metallic-epoxy-flooring", "flake-epoxy-flooring", "commercial-epoxy-flooring", "industrial-epoxy-flooring", "epoxy-floor-coatings"].includes(s.slug),
  );

  return (
    <>
      <Header />
      <main>
        <DetailHero
          crumbs={
            neighbourhood
              ? [
                  { label: "Home", href: "/" },
                  { label: "Service areas", href: "/service-areas" },
                  { label: area.name, href: `/epoxy-flooring-${area.slug}` },
                  { label: neighbourhood.name },
                ]
              : [
                  { label: "Home", href: "/" },
                  { label: "Service areas", href: "/service-areas" },
                  { label: area.name },
                ]
          }
          image={hero}
          imageAlt={`Epoxy flooring in ${locationName}, BC`}
          eyebrow={`Epoxy flooring contractor · ${locationName}, BC`}
          title={seo?.heading ?? (neighbourhood ? nbHead(neighbourhood.name, area.name) : `${area.name} Floor Coatings, BC`)}
          quoteHeading={`Free epoxy flooring quote in ${neighbourhood ? neighbourhood.name : area.name}`}
          actions={
            <>
              <a href={site.phoneHref} className="chamfer bg-steel px-8 py-4 font-bold text-white transition-colors hover:bg-primary">
                Call {site.phone}
              </a>
              {neighbourhood && (
                <Link to="/epoxy-flooring-{$slug}" params={{ slug: area.slug }} className="rounded-[3px] border-2 border-white px-8 py-[0.875rem] font-bold text-white transition-colors hover:bg-white hover:text-steel">
                  Epoxy Flooring {area.name}
                </Link>
              )}
            </>
          }
        >
          {seo ? (
            seo.paras.map((para) => (
              <p key={para}>
                <RichText text={para} />
              </p>
            ))
          ) : (
            <>
              <p>{nbCopy ? `${nbCopy.intro} ${nbCopy.detail}` : ac?.intro ?? area.blurb}</p>
              <p className="text-base text-white/65">
                {nbCopy ? `${nbCopy.secondary} ${nbCopy.nearby}` : `${ac?.local}. ${areaSecondarySentence(area.slug)}`}
              </p>
            </>
          )}
        </DetailHero>

        {!neighbourhood && (
          <section className="bg-surface py-16 sm:py-20">
            <div className="mx-auto max-w-[1240px] px-5">
              <p className="eyebrow">What we install</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">Epoxy floor services in {area.name}, BC</h2>
              <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((service) => (
                  <li key={service.slug} className="border-b border-border">
                    {area.slug === "langley" ? (
                      <Link
                        to="/services/$slug"
                        params={{ slug: service.slug }}
                        className="group flex items-center justify-between gap-4 py-4 font-semibold text-steel transition-colors hover:text-primary"
                      >
                        <span>{service.title} in Langley, BC</span>
                        <span aria-hidden="true" className="text-primary transition-transform group-hover:translate-x-1">→</span>
                      </Link>
                    ) : (
                      <Link
                        to="/services-in/$citySlug/$serviceSlug"
                        params={{ citySlug: area.slug, serviceSlug: service.slug }}
                        className="group flex items-center justify-between gap-4 py-4 font-semibold text-steel transition-colors hover:text-primary"
                      >
                        <span>{service.title} in {area.name}, BC</span>
                        <span aria-hidden="true" className="text-primary transition-transform group-hover:translate-x-1">→</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <h2 className="mt-16 text-3xl sm:text-4xl">Epoxy flooring near {area.name} neighbourhoods</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {areaNeighbourhoods.map((item) => (
                  <Link
                    key={item.slug}
                    to="/epoxy-flooring-{$slug}"
                    params={{ slug: item.slug }}
                    className="rounded-[3px] border-2 border-steel px-4 py-2 text-sm font-bold text-steel transition-colors hover:bg-steel hover:text-white"
                  >
                    Epoxy Flooring {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <FaqList heading={`Epoxy flooring in ${locationName}, BC: FAQs`} faqs={faqs} />

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
