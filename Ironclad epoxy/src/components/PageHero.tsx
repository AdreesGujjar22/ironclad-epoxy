import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type PageHeroProps = {
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

/** Inner-page header: full-width photo banner with the page title and breadcrumb, intro copy on white below. */
export function PageHero({ image, imageWidth, imageHeight, imageAlt = "", eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="bg-background">
      <div className="relative isolate flex min-h-[18rem] items-end overflow-hidden bg-steel text-white sm:min-h-[24rem]">
        <img
          src={image}
          fetchPriority="high"
          decoding="async"
          width={imageWidth}
          height={imageHeight}
          alt={imageAlt}
          aria-hidden={!imageAlt}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-steel/85 via-steel/55 to-steel/35" aria-hidden="true" />
        <div className="mx-auto w-full max-w-[1240px] px-5 pb-10 pt-20 sm:pb-14">
          <h1 className="max-w-4xl text-[2.4rem] text-white sm:text-6xl">{title}</h1>
          <nav aria-label="Breadcrumb" className="mt-4 text-base text-white/90">
            <Link to="/" className="hover:text-amber">Home</Link>
            <span className="mx-1.5 text-white/60" aria-hidden="true">/</span>
            <span aria-current="page">{eyebrow}</span>
          </nav>
        </div>
      </div>
      {(description || children) && (
        <div className="mx-auto max-w-[1240px] px-5 pt-14 sm:pt-16">
          {description && <div className="max-w-3xl text-pretty text-lg leading-8 text-muted-foreground">{description}</div>}
          {children}
        </div>
      )}
    </section>
  );
}
