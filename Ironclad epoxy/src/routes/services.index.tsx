import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { services, serviceGroups, SITE_URL } from "@/lib/site";
import { brandDescription, pageTitle } from "@/lib/seo";
import { serviceImage } from "@/lib/service-images";
import metallic from "@/assets/metallic-epoxy.jpg";
import { PageHero } from "@/components/PageHero";
import { mainSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const TITLE = mainSeo["services"].metaTitle;
const DESCRIPTION = mainSeo["services"].metaDescription;

export const Route = createFileRoute("/services/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/services` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Flooring Services and Epoxy Flooring Services",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.title,
            url: `${SITE_URL}/services/${s.slug}`,
          })),
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const featured = services.slice(0, 6);

  return (
    <>
      <Header />
      <main>
        <PageHero
          image={metallic}
          imageWidth={800}
          imageHeight={1200}
          imageAlt="Metallic epoxy flooring finish"
          eyebrow="Our services"
          title="Epoxy Flooring Services in Surrey, BC"
          description={<>{mainSeo["services"].paras.map((para) => (<span key={para} className="mt-4 block first:mt-0"><RichText text={para} /></span>))}</>}
        >
          <div className="mt-8">
            <Breadcrumbs
              crumbs={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
              ]}
            />
          </div>
        </PageHero>

        <section className="bg-steel py-16 text-white sm:py-20">
          <div className="mx-auto max-w-[1240px] px-5">
            <p className="eyebrow eyebrow-light">Most requested</p>
            <h2 className="mt-3 text-4xl text-white sm:text-5xl">Six floors we install every week</h2>
            <ol className="mt-12 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((s, i) => (
                <li key={s.slug} className="bg-steel">
                  <Link to="/services/$slug" params={{ slug: s.slug }} className="group flex h-full flex-col">
                    <img
                      src={serviceImage(s)}
                      alt={`${s.title} in Surrey, BC`}
                      loading="lazy"
                      decoding="async"
                      width={1200}
                      height={800}
                      className="aspect-[3/2] w-full object-cover transition-opacity group-hover:opacity-85"
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <span className="font-display text-sm font-extrabold tracking-widest text-forge">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="mt-2 text-3xl text-white group-hover:text-forge">{s.title}</h3>
                      <p className="mt-3 flex-1 text-base leading-7 text-white/70">{s.short}</p>
                      <span className="mt-5 font-bold text-forge">See the details →</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-5">
            <p className="eyebrow">Full list</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Flooring services and epoxy flooring services</h2>
            <div className="mt-12 grid gap-12 md:grid-cols-2">
              {serviceGroups.map((group) => (
                <div key={group}>
                  <h3 className="border-b-2 border-steel pb-3 text-2xl">{group}</h3>
                  <ul>
                    {services
                      .filter((s) => s.group === group)
                      .map((s) => (
                        <li key={s.slug} className="border-b border-border">
                          <Link to="/services/$slug" params={{ slug: s.slug }} className="group block py-4">
                            <span className="flex items-center justify-between gap-4 font-bold text-steel transition-colors group-hover:text-primary">
                              {s.title}
                              <span aria-hidden="true" className="text-primary transition-transform group-hover:translate-x-1">→</span>
                            </span>
                            <span className="mt-1 block text-base leading-7 text-muted-foreground">{s.short}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-5 lg:grid-cols-2">
            <div className="text-pretty">
              <p className="eyebrow">Free estimate</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">Not sure which system your floor needs? We will tell you straight.</h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                Tell us what the floor is used for and we will match it to a coating that holds up, with a written price.
              </p>
            </div>
            <QuoteForm heading="Get your free quote" />
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
