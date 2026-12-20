import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import installer from "@/assets/installer.jpg";
import flake from "@/assets/flake-epoxy.jpg";
import { PageHero } from "@/components/PageHero";
import { brandDescription, pageTitle } from "@/lib/seo";
import { mainSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const PAGE_DESCRIPTION = mainSeo["about"].metaDescription;

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: mainSeo["about"].metaTitle },
      {
        name: "description",
        content:
          PAGE_DESCRIPTION,
      },
      { property: "og:title", content: mainSeo["about"].metaTitle },
      {
        property: "og:description",
        content: PAGE_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ironcladepoxy.ca/about" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: mainSeo["about"].metaTitle },
      {
        name: "twitter:description",
        content: PAGE_DESCRIPTION,
      },
    ],
    links: [{ rel: "canonical", href: "https://www.ironcladepoxy.ca/about" }],
  }),
  component: About,
});

const principles = [
  {
    title: "Preparation first",
    text: "A floor is only as strong as the surface it is bonded to. We grind, repair and clean the slab before a single coat goes on.",
  },
  {
    title: "Attention to detail",
    text: "Edges, joints, drains and door thresholds get the same care as the open floor, because that is where coatings fail first.",
  },
  {
    title: "No shortcuts",
    text: "We do not rush or skip steps. Every floor we hand over is one we are happy to put our name on.",
  },
];

function About() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          image={installer}
          imageWidth={1920}
          imageHeight={1181}
          imageAlt="Epoxy-coated floor finished by the Ironclad Epoxy crew"
          eyebrow="About Ironclad Epoxy"
          title="Epoxy Flooring Company in Surrey, BC"
          description={<>{mainSeo["about"].paras.map((para) => (<span key={para} className="block [&:not(:first-child)]:mt-4"><RichText text={para} /></span>))}</>}
        />

        <section className="bg-surface py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 lg:grid-cols-2">
            <img
              src={flake}
              alt="Finished flake epoxy floor in a Surrey basement"
              loading="lazy"
              width={1200}
              height={800}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="text-pretty">
              <h2 className="text-4xl sm:text-5xl">Who we are</h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                We are a crew of floor installers who care about surface preparation, clean finishing and floors that
                keep performing years after the job is done.
              </p>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                We work on garages, basements, workshops, showrooms, and commercial and industrial spaces for clients who
                want a higher standard of workmanship and a finish that is built to last.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-steel py-20 text-white sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 text-pretty">
            <h2 className="text-4xl text-white sm:text-5xl">Our mission</h2>
            <p className="mt-6 max-w-3xl font-display text-3xl font-bold leading-tight text-white/95 sm:text-4xl">
              Premium flooring with quality materials, proper preparation and a result that looks polished and performs
              reliably from the first day.
            </p>
          </div>
        </section>

        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <h2 className="max-w-xl text-4xl sm:text-5xl">Why people choose us</h2>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {principles.map((pr) => (
                <li key={pr.title} className="plate p-8">
                  <h3 className="text-3xl">{pr.title}</h3>
                  <p className="mt-3 text-muted-foreground">{pr.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-surface py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 lg:grid-cols-2">
            <div className="text-pretty">
              <h2 className="text-4xl sm:text-5xl">Ready to start? Tell us about your project.</h2>
              <ul className="mt-8 space-y-4 text-lg font-semibold">
                {["Free on-site estimates", "Written warranty on every job", "Diamond-ground prep on every slab"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="size-2.5 shrink-0 bg-primary" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <QuoteForm heading="Get your free quote" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
