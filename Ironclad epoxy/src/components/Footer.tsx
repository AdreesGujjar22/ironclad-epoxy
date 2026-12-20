import { Link } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Music2, Phone, Youtube } from "lucide-react";
import { Logo } from "./Logo";
import { services, serviceAreas, site } from "@/lib/site";

const popular = services.slice(0, 8);

const socialLinks = [
  { href: site.socials.instagram, label: "Instagram", Icon: Instagram },
  { href: site.socials.facebook, label: "Facebook", Icon: Facebook },
  { href: site.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: site.socials.tiktok, label: "TikTok", Icon: Music2 },
  { href: site.socials.youtube, label: "YouTube", Icon: Youtube },
].filter((s) => s.href);

const linkClass = "text-white/75 transition-colors hover:text-forge";

export function Footer() {
  return (
    <footer className="bg-steel text-white">
      <div className="hazard h-2.5" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-xs leading-7 text-white/75">
            Epoxy, polyaspartic and sealed concrete floors for garages, shops and commercial spaces. Ground, repaired and coated by our own crew.
          </p>
          {socialLinks.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-[3px] border border-white/25 text-white transition-colors hover:border-forge hover:bg-forge hover:text-steel"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Services">
          <h2 className="font-display text-2xl text-white">Services</h2>
          <ul className="mt-5 space-y-2.5">
            {popular.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link to="/services" className="font-bold text-forge hover:underline">
                See all services
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="font-display text-2xl text-white">Company</h2>
          <ul className="mt-5 space-y-2.5">
            <li><Link to="/about" className={linkClass}>About us</Link></li>
            <li><Link to="/service-areas" className={linkClass}>Service areas</Link></li>
            <li><Link to="/reviews" className={linkClass}>Reviews</Link></li>
            <li><Link to="/blog" search={{ page: undefined }} className={linkClass}>Blog</Link></li>
            <li><Link to="/contact" className={linkClass}>Contact</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-2xl text-white">Talk to us</h2>
          <ul className="mt-5 space-y-4 text-white/85">
            <li className="flex gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-forge" aria-hidden="true" />
              <a href={site.phoneHref} className="text-lg font-bold text-white hover:text-forge">{site.phone}</a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-4 shrink-0 text-forge" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-4 shrink-0 text-forge" aria-hidden="true" />
              <span>{site.businessHours.text}</span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-forge" aria-hidden="true" />
              <a href={site.mapLink} target="_blank" rel="noreferrer" className={linkClass}>{site.address}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto max-w-[1240px] px-5 py-6">
          <p className="text-sm text-white/60">
            Floors installed in{" "}
            {serviceAreas.map((a, i) => (
              <span key={a.slug}>
                <Link to="/epoxy-flooring-{$slug}" params={{ slug: a.slug }} className="text-white/80 hover:text-forge">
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
  );
}
