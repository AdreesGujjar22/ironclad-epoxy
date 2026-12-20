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

/** Inner-page header: text on concrete at left, photo on a steel offset block at right. */
export function PageHero({ image, imageWidth, imageHeight, imageAlt = "", eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="text-pretty">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-[2.75rem] sm:text-6xl lg:text-[4.25rem]">{title}</h1>
          {description && <div className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</div>}
          {children}
        </div>
        <div className="relative lg:pr-4 lg:pb-4">
          <div className="absolute inset-0 hidden translate-x-4 translate-y-4 bg-steel lg:block" aria-hidden="true" />
          <img
            src={image}
            fetchPriority="high"
            decoding="async"
            width={imageWidth}
            height={imageHeight}
            alt={imageAlt}
            aria-hidden={!imageAlt}
            className="relative aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
