import { Link } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Music2, Phone, Youtube } from "lucide-react";
import { Logo } from "./Logo";
import { services, serviceAreas, site } from "@/lib/site";
import { GbpMap } from "./GbpMap";

const popular = services.slice(0, 6);

const socialLinks = [
  { href: site.socials.facebook, label: "Facebook", Icon: Facebook },
  { href: site.socials.instagram, label: "Instagram", Icon: Instagram },
  { href: site.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: site.socials.tiktok, label: "TikTok", Icon: Music2 },
  { href: site.socials.youtube, label: "YouTube", Icon: Youtube },
].filter((s) => s.href);

const linkClass = "text-white/75 transition-colors hover:text-amber";

export function Footer() {
  return (
    <>
    <GbpMap />
    <footer className="relative isolate overflow-hidden bg-steel text-white">
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-72 bg-[radial-gradient(40rem_16rem_at_20%_100%,rgba(255,170,26,0.22),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 pb-14 pt-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-xs leading-7 text-white/75">
            Langley epoxy flooring contractor, reachable 24 hours a day for garage, home and commercial floors.
          </p>
          <address className="mt-5 not-italic leading-7 text-white/85">
            <a href={site.mapLink} target="_blank" rel="noreferrer" className={linkClass}>{site.address}</a>
          </address>
          <a href={`mailto:${site.email}`} className={`mt-2 inline-block ${linkClass}`}>{site.email}</a>
        </div>

        <nav aria-label="Services">
          <h2 className="text-2xl text-white">Services</h2>
          <ul className="mt-5 space-y-2.5">
            {popular.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link to="/services" className="font-bold text-amber hover:underline">
                See all services
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <h2 className="text-2xl text-white">Quick links</h2>
          <ul className="mt-5 space-y-2.5">
            <li><Link to="/contact" className={linkClass}>Contact</Link></li>
            <li><Link to="/about" className={linkClass}>Our story</Link></li>
            <li><Link to="/service-areas" className={linkClass}>Service areas</Link></li>
            <li><Link to="/reviews" className={linkClass}>Reviews</Link></li>
            <li><Link to="/blog" search={{ page: undefined }} className={linkClass}>Blog</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-2xl text-white">Get in touch</h2>
          <ul className="mt-5 space-y-4 text-white/85">
            <li className="flex items-center gap-3">
              <span className="icon-disc size-9 shrink-0"><Phone className="size-4" aria-hidden="true" /></span>
              <a href={site.phoneHref} className="text-lg font-bold text-white hover:text-amber">{site.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="icon-disc size-9 shrink-0"><Mail className="size-4" aria-hidden="true" /></span>
              <a href={`mailto:${site.email}`} className={`break-all ${linkClass}`}>{site.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="icon-disc size-9 shrink-0"><Clock className="size-4" aria-hidden="true" /></span>
              <span>{site.businessHours.text}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="icon-disc size-9 shrink-0"><MapPin className="size-4" aria-hidden="true" /></span>
              <span>{site.city}, {site.region}</span>
            </li>
          </ul>
          {socialLinks.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {socialLinks.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full bg-white text-steel transition-colors hover:bg-amber"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto max-w-[1240px] px-5 py-6">
          <p className="text-sm text-white/60">
            We serve{" "}
            {serviceAreas.map((a, i) => (
              <span key={a.slug}>
                <Link to="/epoxy-flooring-{$slug}" params={{ slug: a.slug }} className="text-white/80 hover:text-amber">
                  {a.name}
                </Link>
                {i < serviceAreas.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-white/60">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <a
              href="https://www.metrovalleydigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <span>Powered by</span>
              <img src="/developer_site_logo.png" alt="" width={24} height={24} className="h-6 w-6 object-contain" />
              <span>Metro Valley Digital</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
