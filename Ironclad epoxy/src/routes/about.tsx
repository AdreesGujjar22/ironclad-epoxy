import { createFileRoute } from "@tanstack/react-router";
import { Check, Eye, Layers, ShieldCheck } from "lucide-react";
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
    Icon: Layers,
    title: "Preparation first",
    text: "Lasting adhesion begins with sound, open and clean concrete.",
  },
  {
    Icon: Eye,
    title: "Attention to detail",
    text: "Corners and transitions receive patient hand work.",
  },
  {
    Icon: ShieldCheck,
    title: "No shortcuts",
    text: "We explain choices plainly and stand in front of our workmanship.",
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
          title="Meet Your Langley Floor Crew"
          description={<>{mainSeo["about"].paras.map((para) => (<span key={para} className="block [&:not(:first-child)]:mt-4"><RichText text={para} /></span>))}</>}
        />

        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 lg:grid-cols-2">
            <div className="relative">
              <div className="dot-grid absolute -bottom-6 -left-6 hidden h-36 w-40 sm:block" aria-hidden="true" />
              <div className="relative border-[10px] border-white shadow-[0_20px_50px_-15px_rgba(20,20,20,0.3)]">
                <img
                  src={flake}
                  alt="Finished flake epoxy floor by Ironclad Epoxy in Langley"
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="text-pretty">
              <p className="eyebrow">Who we are</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">A Langley Crew That Listens First</h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                Good flooring starts with listening to what you park, spill, lift and clean.
              </p>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Homeowners and businesses can ask us for colour samples, repair advice and a clear written plan.
              </p>
              <ul className="mt-7 space-y-3">
                {["Free on-site estimates", "Written quote before work begins", "Diamond-ground preparation on every slab"].map((t) => (
                  <li key={t} className="flex items-center gap-3 bg-cream px-4 py-3 font-semibold text-steel">
                    <span className="icon-disc size-7 shrink-0"><Check className="size-4" aria-hidden="true" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 sm:pb-24">
          <div className="mx-auto max-w-[1240px] rounded-[4px] bg-amber px-6 py-14 text-center text-steel sm:px-14 sm:py-20">
            <p className="font-semibold">Our mission</p>
            <p className="mx-auto mt-4 max-w-3xl font-display text-2xl font-bold leading-snug sm:text-4xl">
              To leave each customer with a surface they enjoy using, at a price agreed in advance.
            </p>
          </div>
        </section>

        <section className="band-cream py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <h2 className="mx-auto max-w-xl text-center text-4xl sm:text-5xl">Why people choose us</h2>
            <ul className="mt-14 grid gap-7 md:grid-cols-3">
              {principles.map((pr) => (
                <li key={pr.title} className="plate p-8 text-center">
                  <span className="icon-disc mx-auto size-16"><pr.Icon className="size-7" strokeWidth={1.6} aria-hidden="true" /></span>
                  <h3 className="mt-6 text-2xl">{pr.title}</h3>
                  <p className="mt-3 text-muted-foreground">{pr.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-5 lg:grid-cols-2">
            <div className="text-pretty">
              <p className="eyebrow">Contact us</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">Ready to start? Tell us about your project.</h2>
            </div>
            <QuoteForm heading="Get your free quote" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
