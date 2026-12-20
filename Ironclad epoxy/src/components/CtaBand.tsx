import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import commercial from "@/assets/commercial-epoxy.jpg";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-20">
      <div className="grid overflow-hidden rounded-[3px] bg-steel text-white lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-8 sm:p-14">
          <h2 className="max-w-lg text-4xl text-white sm:text-5xl">Send us your floor. We will bring the moisture meter and a firm quote.</h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-white/75">
            After the visit you get the slab readings, the system we recommend and a written price.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to="/contact" className="chamfer bg-primary px-8 py-4 font-bold text-white transition-colors hover:bg-[#a53509]">
              Book a free estimate
            </Link>
            <a href={site.phoneHref} className="flex items-center gap-2 text-xl font-bold text-white hover:text-forge">
              <Phone className="size-5 text-forge" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </div>
        <img
          src={commercial}
          alt="Smooth grey epoxy floor with yellow safety lines in a commercial warehouse"
          loading="lazy"
          width={1200}
          height={800}
          className="h-64 w-full object-cover lg:h-full"
        />
      </div>
    </section>
  );
}
