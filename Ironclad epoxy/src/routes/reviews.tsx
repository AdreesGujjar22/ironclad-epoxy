import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { brandDescription, pageTitle } from "@/lib/seo";
import { reviews } from "@/lib/reviews";
import metallic from "@/assets/metallic-epoxy.jpg";
import { PageHero } from "@/components/PageHero";
import { mainSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const PAGE_DESCRIPTION = mainSeo["reviews"].metaDescription;

export const Route = createFileRoute("/reviews")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: mainSeo["reviews"].metaTitle },
      {
        name: "description",
        content:
          PAGE_DESCRIPTION,
      },
      { property: "og:title", content: mainSeo["reviews"].metaTitle },
      {
        property: "og:description",
        content: PAGE_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ironcladepoxy.ca/reviews" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: mainSeo["reviews"].metaTitle },
      {
        name: "twitter:description",
        content: PAGE_DESCRIPTION,
      },
    ],
    links: [{ rel: "canonical", href: "https://www.ironcladepoxy.ca/reviews" }],
  }),
  errorComponent: ({ error }) => (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center" role="alert">
      {error.message}
    </main>
  ),
  notFoundComponent: () => <main className="px-4 py-24 text-center">No reviews found.</main>,
  component: Reviews,
});

function Reviews() {
  const [featured, ...rest] = reviews;
  return (
    <>
      <Header />
      <main>
        <PageHero
          image={metallic}
          imageWidth={1200}
          imageHeight={800}
          imageAlt="Blue metallic epoxy floor installed by Ironclad Epoxy"
          eyebrow="Customer reviews"
          title="Epoxy Flooring Reviews in Surrey, BC"
          description={<>{mainSeo["reviews"].paras.map((para) => (<span key={para} className="block [&:not(:first-child)]:mt-4"><RichText text={para} /></span>))}</>}
        />

        <section className="bg-surface py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 text-pretty">
            {featured && (
              <figure className="bg-steel p-8 text-white sm:p-12">
                <p className="text-forge" role="img" aria-label={`${featured.rating} out of 5 stars`}>{"★".repeat(Math.round(featured.rating))}</p>
                <blockquote className="mt-4 max-w-4xl font-display text-2xl font-bold leading-snug text-white sm:text-4xl">
                  {featured.text}
                </blockquote>
                <figcaption className="mt-6 font-bold">
                  {featured.name}
                  <span className="block text-sm font-normal text-white/70">{featured.location} · {featured.relativeTime}</span>
                </figcaption>
              </figure>
            )}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {rest.map((r) => (
                <figure key={`${r.name}-${r.relativeTime}`} className="plate p-8">
                  <p className="text-primary" role="img" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(Math.round(r.rating))}</p>
                  <blockquote className="mt-3 leading-7 text-steel">{r.text}</blockquote>
                  <figcaption className="mt-5 font-bold">
                    {r.name}
                    <span className="block text-sm font-normal text-muted-foreground">{r.location} · {r.relativeTime}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-5 lg:grid-cols-2">
            <h2 className="text-4xl sm:text-6xl">Your floor could be next.</h2>
            <QuoteForm heading="Get your free quote" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
