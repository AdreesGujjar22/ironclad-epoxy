import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { DetailHero } from "@/components/DetailHero";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { findService, findServiceArea, serviceAreas, sameAs, site, SITE_URL } from "@/lib/site";
import { brandDescription, pageTitle } from "@/lib/seo";
import { serviceImage } from "@/lib/service-images";
import { servicePageCopy } from "@/lib/content";
import { serviceSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

export const Route = createFileRoute("/services/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const service = findService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service Not Found | Ironclad Epoxy" }] };
    }
    const { service } = loaderData;
    const seo = serviceSeo[service.slug];
    const title = seo?.metaTitle ?? pageTitle(`${service.title} in Langley, BC`);
    const langley = findServiceArea("langley")!;
    const copy = servicePageCopy(service.slug, langley);
    const description = seo?.metaDescription ?? brandDescription(copy ? copy.meta : `${service.title} in Langley, BC: ${service.short}`);
    const url = `${SITE_URL}/services/${params.slug}`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: site.name },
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
            "@type": "Service",
            name: service.title,
            serviceType: service.title,
            description,
            url,
            areaServed: [
              { "@type": "City", name: "Langley, British Columbia" },
              { "@type": "AdministrativeArea", name: "Metro Vancouver, British Columbia" },
            ],
            provider: {
              "@type": "LocalBusiness",
              name: site.name,
              telephone: site.phoneE164,
              email: site.email,
              url: SITE_URL,
              address: {
                "@type": "PostalAddress",
                streetAddress: site.street,
                addressLocality: "Langley",
                addressRegion: "BC",
                postalCode: site.postalCode,
                addressCountry: "CA",
              },
              openingHoursSpecification: [site.businessHours.schema],
              sameAs,
            },
            offers: { "@type": "Offer", availability: "https://schema.org/InStock", priceCurrency: "CAD" },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbSchema([
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title, href: `/services/${service.slug}` },
            ]),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: (servicePageCopy(service.slug, findServiceArea("langley")!)?.faqs ?? service.faqs).map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-5xl">Service not found</h1>
        <Link to="/services" className="chamfer mt-8 inline-block bg-primary px-8 py-4 font-bold text-white">
          View all services →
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
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const seo = serviceSeo[service.slug];
  const langley = findServiceArea("langley")!;
  const copy = servicePageCopy(service.slug, langley);
  const faqs = copy?.faqs ?? service.faqs;
  const nearby = serviceAreas.filter((area) => area.slug !== "langley");

  return (
    <>
      <Header />
      <main>
        <DetailHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title, href: `/services/${service.slug}` },
          ]}
          image={serviceImage(service)}
          eyebrow={`${service.title} · Langley, BC`}
          title={seo?.heading ?? `${service.title} in Langley, BC`}
          quoteHeading={`Get a ${service.title.toLowerCase()} quote in Langley`}
          actions={
            <>
              <Link to="/contact" className="chamfer bg-steel px-8 py-4 font-bold text-white transition-colors hover:bg-primary">
                Book a free estimate
              </Link>
              <a href={site.phoneHref} className="rounded-[3px] border-2 border-white px-8 py-[0.875rem] font-bold text-white transition-colors hover:bg-white hover:text-steel">
                Call {site.phone}
              </a>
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
              <p>{copy?.lead ?? service.intro}</p>
              <p>{copy?.detail}</p>
              {copy?.secondary && <p className="text-base text-white/65">{copy.secondary}</p>}
            </>
          )}
        </DetailHero>

        <FaqList heading={`${service.title} in Langley, BC: FAQs`} faqs={faqs} />

        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-5">
            <p className="eyebrow">Beyond Langley</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">{service.title} near Langley</h2>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map((area) => (
                <li key={area.slug} className="border-b border-border">
                  <Link
                    to="/services-in/$citySlug/$serviceSlug"
                    params={{ citySlug: area.slug, serviceSlug: service.slug }}
                    className="group flex items-center justify-between gap-4 py-4 font-semibold text-steel transition-colors hover:text-primary"
                  >
                    <span>{service.title} in {area.name}, BC</span>
                    <span aria-hidden="true" className="text-primary transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
