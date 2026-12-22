import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { brandDescription, pageTitle } from "@/lib/seo";
import { mainSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const PAGE_DESCRIPTION = mainSeo["contact"].metaDescription;

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: mainSeo["contact"].metaTitle },
      {
        name: "description",
        content:
          PAGE_DESCRIPTION,
      },
      { property: "og:title", content: mainSeo["contact"].metaTitle },
      {
        property: "og:description",
        content: PAGE_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ironcladepoxy.ca/contact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: mainSeo["contact"].metaTitle },
      {
        name: "twitter:description",
        content: PAGE_DESCRIPTION,
      },
    ],
    links: [{ rel: "canonical", href: "https://www.ironcladepoxy.ca/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <Header />
      <main>
        <section itemScope itemType="https://schema.org/LocalBusiness" className="bg-background">
          <meta itemProp="name" content={site.name} />
          <meta
            itemProp="openingHours"
            content={`Mo-Su ${site.businessHours.schema.opens}-${site.businessHours.schema.closes}`}
          />
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1fr_1.1fr]">
            <div className="text-pretty">
              <p className="eyebrow">Contact us</p>
              <h1 className="mt-4 text-[2.75rem] sm:text-6xl">{mainSeo["contact"].heading}</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                <RichText text={mainSeo["contact"].paras[0] ?? ""} />
              </p>
              <dl className="mt-10 grid gap-5 sm:grid-cols-2">
                <div className="rounded-[3px] bg-surface p-5">
                  <dt className="flex items-center gap-2 font-bold text-steel"><span className="icon-disc size-9 shrink-0"><Phone className="size-4" aria-hidden="true" /></span>Phone</dt>
                  <dd className="mt-2">
                    <a itemProp="telephone" href={site.phoneHref} className="text-xl font-bold hover:text-primary">{site.phone}</a>
                  </dd>
                </div>
                <div className="rounded-[3px] bg-surface p-5">
                  <dt className="flex items-center gap-2 font-bold text-steel"><span className="icon-disc size-9 shrink-0"><Mail className="size-4" aria-hidden="true" /></span>Email</dt>
                  <dd className="mt-2 break-all">
                    <a itemProp="email" href={`mailto:${site.email}`} className="text-lg font-bold hover:text-primary">{site.email}</a>
                  </dd>
                </div>
                <div className="rounded-[3px] bg-surface p-5">
                  <dt className="flex items-center gap-2 font-bold text-steel"><span className="icon-disc size-9 shrink-0"><MapPin className="size-4" aria-hidden="true" /></span>Address</dt>
                  <dd className="mt-2">
                    <address itemProp="address" itemScope itemType="https://schema.org/PostalAddress" className="font-semibold not-italic">
                      {site.street && (<><span itemProp="streetAddress">{site.street}</span>,{" "}</>)}
                      <span itemProp="addressLocality">{site.city}</span>,{" "}
                      <span itemProp="addressRegion">{site.region}</span>{" "}
                      {site.postalCode && (<><span itemProp="postalCode">{site.postalCode}</span>,{" "}</>)}
                      <span itemProp="addressCountry">Canada</span>
                    </address>
                  </dd>
                </div>
                <div className="rounded-[3px] bg-surface p-5">
                  <dt className="flex items-center gap-2 font-bold text-steel"><span className="icon-disc size-9 shrink-0"><Clock className="size-4" aria-hidden="true" /></span>Hours</dt>
                  <dd className="mt-2 font-semibold">{site.businessHours.text}</dd>
                </div>
              </dl>
            </div>
            <QuoteForm
              heading="Request a free quote"
              intro="Describe the space you want transformed."
              withMessage
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
