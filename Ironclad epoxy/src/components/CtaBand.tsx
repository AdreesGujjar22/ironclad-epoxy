import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";
import commercial from "@/assets/commercial-epoxy.jpg";

/** Full-width photo band, centred copy, one pill button. Mirrors the Alori "Schedule a free case evaluation" band. */
export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-steel text-center text-white">
      <img
        src={commercial}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={1200}
        height={800}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-steel/75" aria-hidden="true" />
      <div className="mx-auto max-w-3xl px-5 py-20 sm:py-24">
        <h2 className="text-3xl text-white sm:text-5xl">Book a free estimate, or call us at{" "}
          <a href={site.phoneHref} className="whitespace-nowrap text-amber hover:text-white">{site.phone}</a>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/80">
          We bring the moisture meter. After the visit you get the slab readings, the system we recommend and a written price.
        </p>
        <Link to="/contact" className="chamfer mt-9 inline-block bg-white px-9 py-3.5 font-bold text-steel transition-colors hover:bg-amber">
          Contact us
        </Link>
      </div>
    </section>
  );
}
