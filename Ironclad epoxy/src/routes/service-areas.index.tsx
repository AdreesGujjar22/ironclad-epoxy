import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/CtaBand";
import { serviceAreas } from "@/lib/site";
import { brandDescription, pageTitle } from "@/lib/seo";
import hero from "@/assets/hero-garage.jpg";
import { PageHero } from "@/components/PageHero";
import { mainSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const PAGE_DESCRIPTION = mainSeo["service-areas"].metaDescription;

export const Route = createFileRoute("/service-areas/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: mainSeo["service-areas"].metaTitle },
      {
        name: "description",
        content:
          PAGE_DESCRIPTION,
      },
      { property: "og:title", content: mainSeo["service-areas"].metaTitle },
      {
        property: "og:description",
        content: PAGE_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ironcladepoxy.ca/service-areas" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: mainSeo["service-areas"].metaTitle },
      {
        name: "twitter:description",
        content: PAGE_DESCRIPTION,
      },
    ],
    links: [{ rel: "canonical", href: "https://www.ironcladepoxy.ca/service-areas" }],
  }),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          image={hero}
          imageWidth={1280}
          imageHeight={838}
          imageAlt="Epoxy garage flooring in Surrey, BC"
          eyebrow="Local service areas"
          title={mainSeo["service-areas"].heading}
          description={<>{mainSeo["service-areas"].paras.map((para) => (<span key={para} className="block"><RichText text={para} /></span>))}</>}
        >
          <ul className="mt-8 space-y-4 border-l-4 border-primary pl-5 text-base text-muted-foreground">
            <li>
              <strong className="text-foreground">On-site consultations:</strong> we visit commercial, industrial, and residential floor preparation questions directly at your property.
            </li>
            <li>
              <strong className="text-foreground">Fully equipped crews:</strong> our team arrives with professional diamond grinders and dust-free vacuums.
            </li>
            <li>
              <strong className="text-foreground">Regional coverage:</strong> we install across Surrey, BC and throughout Metro Vancouver.
            </li>
          </ul>
        </PageHero>

        <section className="bg-steel py-16 text-white sm:py-20">
          <div className="mx-auto max-w-[1240px] px-5">
            <p className="eyebrow eyebrow-light">Where we work</p>
            <h2 className="mt-3 text-4xl text-white sm:text-5xl">Choose your city</h2>
            <ul className="mt-12 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
              {serviceAreas.map((a) => (
                <li key={a.slug} className="bg-steel">
                  <Link
                    to="/epoxy-flooring-{$slug}"
                    params={{ slug: a.slug }}
                    className="group flex h-full flex-col p-7 transition-colors hover:bg-steel-2"
                  >
                    <h3 className="text-3xl text-white group-hover:text-forge">Flooring services in {a.name}</h3>
                    <p className="mt-3 flex-1 text-base leading-7 text-white/70">{a.blurb}</p>
                    <span className="mt-6 font-bold text-forge">View both service categories in {a.name} →</span>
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
