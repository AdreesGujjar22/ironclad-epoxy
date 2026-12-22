import { ExternalLink, MapPin } from "lucide-react";
import { site } from "@/lib/site";

/** Google Business Profile map block, shown above the footer on every page. */
export function GbpMap() {
  return (
    <section className="bg-cream" aria-labelledby="gbp-map-heading">
      <div className="mx-auto max-w-[1240px] px-5 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <MapPin className="size-4" aria-hidden="true" /> Google Business Profile
            </p>
            <h2 id="gbp-map-heading" className="mt-3 text-3xl sm:text-4xl">Find Ironclad Epoxy on the map</h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={site.mapLink} target="_blank" rel="noreferrer" className="font-bold text-primary underline decoration-2 underline-offset-4 hover:text-steel">
              Get directions
            </a>
            {site.gbpUrl && (
              <a
                href={site.gbpUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-primary underline decoration-2 underline-offset-4 hover:text-steel"
              >
                View our Google profile <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <iframe
          title={`${site.name} location map`}
          src={site.mapEmbed}
          className="mt-6 h-[340px] w-full border-0 sm:h-[420px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
