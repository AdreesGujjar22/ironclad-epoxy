import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { DetailHero } from "@/components/DetailHero";
import { FaqList } from "@/components/FaqList";
import { QuoteForm } from "@/components/QuoteForm";
import { findService, findServiceArea, sameAs, site, SITE_URL } from "@/lib/site";
import { brandDescription, pageTitle } from "@/lib/seo";
import { serviceImage } from "@/lib/service-images";
import { servicePageCopy } from "@/lib/content";

function cityFaqs(slug: string, area: { slug: string; name: string; neighbourhoods: string[] }) {
  const copy = servicePageCopy(slug, area);
  const service = findService(slug);
  const list = copy ? copy.faqs.slice(0, 2) : [];
  if (service) {
    list.push({
      q: `Where in ${area.name} do you offer ${service.title.toLowerCase()}?`,
      a: `We provide ${service.title.toLowerCase()} across ${area.name}, BC, including ${area.neighbourhoods.join(", ")}. Call ${site.phone} any hour or send the quote form for a free estimate.`,
    });
  }
  return list;
}

export const Route = createFileRoute("/services-in/$citySlug/$serviceSlug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const service = findService(params.serviceSlug);
    const area = findServiceArea(params.citySlug);
    if (!service || !area || area.slug === "langley") throw notFound();
    // "Epoxy Flooring in {City}" already lives at /epoxy-flooring-{city}; avoid a duplicate page.
    if (service.slug === "epoxy-flooring") {
      throw redirect({ to: "/epoxy-flooring-{$slug}", params: { slug: area.slug }, statusCode: 301 });
    }
    return { service, area };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Service Not Found | Ironclad Epoxy" }] };
    const { service, area } = loaderData;
    const title = pageTitle(`${service.title} in ${area.name}, BC`);
    const copy = servicePageCopy(service.slug, area);
    const description = copy ? copy.meta : brandDescription(`${service.title} in ${area.name}, BC.`);
    const url = `${SITE_URL}/services-in/${area.slug}/${service.slug}`;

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
            name: `${service.title} in ${area.name}`,
            serviceType: service.title,
            description,
            url,
            areaServed: { "@type": "City", name: area.region },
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
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbSchema([
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title, href: `/services/${service.slug}` },
              { label: area.name },
            ]),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: cityFaqs(service.slug, area).map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold">Service not found</h1>
        <Link to="/services" className="mt-6 inline-block text-primary">View all services</Link>
      </main>
      <Footer />
    </>
  ),
  component: ServiceCityPage,
});

function ServiceCityPage() {
  const { service, area } = Route.useLoaderData();
  const copy = servicePageCopy(service.slug, area);
  const faqs = cityFaqs(service.slug, area);
  const nb = area.neighbourhoods.slice(0, 6).join(", ");

  return (
    <>
      <Header />
      <main>
        <DetailHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title, href: `/services/${service.slug}` },
            { label: area.name },
          ]}
          image={serviceImage(service)}
          eyebrow={`${service.title} · ${area.region}`}
          title={`${service.title} in ${area.name}, BC`}
          quoteHeading={`Get a ${area.name} ${service.title.toLowerCase()} quote`}
          actions={
            <>
              <a href={site.phoneHref} className="chamfer bg-steel px-8 py-4 font-bold text-white transition-colors hover:bg-primary">
                Call {site.phone}
              </a>
              <Link to="/epoxy-flooring-{$slug}" params={{ slug: area.slug }} className="rounded-[3px] border-2 border-white px-8 py-[0.875rem] font-bold text-white transition-colors hover:bg-white hover:text-steel">
                Epoxy Flooring {area.name}
              </Link>
            </>
          }
        >
          <p>{copy?.lead ?? service.intro}</p>
          <p>{copy?.local} {copy?.detail}</p>
          {copy?.secondary && <p className="text-base text-white/65">{copy.secondary}</p>}
          <p className="text-base text-white/65">Areas covered in {area.name}: {nb}.</p>
        </DetailHero>

        <FaqList heading={`${service.title} in ${area.name}, BC: FAQs`} faqs={faqs} />

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
