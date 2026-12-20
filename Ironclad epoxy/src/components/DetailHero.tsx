import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";

type DetailHeroProps = {
  crumbs: Crumb[];
  image: string;
  eyebrow: string;
  title: ReactNode;
  quoteHeading: string;
  imageAlt?: string;
  children?: ReactNode;
  actions?: ReactNode;
};

/** Service and location pages: dark steel band, copy at left, quote plate at right. */
export function DetailHero({ crumbs, image, eyebrow, title, quoteHeading, imageAlt = "", children, actions }: DetailHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-steel text-white">
      <img
        src={image}
        alt={imageAlt}
        aria-hidden={!imageAlt}
        fetchPriority="high"
        decoding="async"
        width={1200}
        height={800}
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25 grayscale"
      />
      <div className="absolute inset-y-0 left-0 -z-10 w-2 bg-primary" aria-hidden="true" />
      <div className="mx-auto max-w-[1240px] px-5 py-12 sm:py-16">
        <Breadcrumbs crumbs={crumbs} tone="dark" />
        <div className="mt-8 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-pretty">
            <p className="eyebrow eyebrow-light">{eyebrow}</p>
            <h1 className="mt-4 text-[2.6rem] text-white sm:text-6xl">{title}</h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8 text-white/80 [&_a]:text-forge [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-white">{children}</div>
            {actions && <div className="mt-8 flex flex-wrap items-center gap-4">{actions}</div>}
          </div>
          <QuoteForm heading={quoteHeading} />
        </div>
      </div>
    </section>
  );
}
