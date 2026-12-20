export type Faq = { q: string; a: string };

/** Two-column FAQ: sticky heading at left, steel-ruled accordion at right. */
export function FaqList({ heading, faqs }: { heading: string; faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 lg:grid-cols-[1fr_1.8fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Straight answers</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">{heading}</h2>
        </div>
        <div className="border-t-2 border-steel">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-border py-5">
              <summary className="flex list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-xl font-bold leading-snug tracking-normal">{f.q}</h3>
                <span
                  className="mt-0.5 flex size-7 shrink-0 items-center justify-center bg-steel text-xl leading-none text-white group-open:bg-primary"
                  aria-hidden="true"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-lg leading-8 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
