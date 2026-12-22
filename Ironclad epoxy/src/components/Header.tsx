import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, ExternalLink, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/service-areas", label: "Service areas" },
  { to: "/reviews", label: "Reviews" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

const socials = [
  { href: site.socials.facebook, label: "Facebook", Icon: Facebook },
  { href: site.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: site.socials.instagram, label: "Instagram", Icon: Instagram },
].filter((s) => s.href);

/** Nine-dot menu mark, as on the Alori header. */
function DotsGrid() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true" fill="currentColor">
      {[3, 10, 17].flatMap((y) => [3, 10, 17].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.7" />))}
    </svg>
  );
}

export function Header(_props: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_var(--color-border)]">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-5 py-3">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="px-3.5 py-2 font-display text-[1rem] text-steel transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href={site.phoneHref} className="hidden font-display text-[1.1rem] text-steel hover:text-primary xl:block">
            {site.phone}
          </a>
          {socials.length > 0 && (
            <ul className="hidden items-center gap-3 xl:flex">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-steel transition-colors hover:text-primary">
                    <Icon size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="icon-disc size-11 shrink-0 lg:hidden"
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="icon-disc size-11 shrink-0 lg:hidden shadow-[0_6px_18px_-6px_rgba(255,170,26,0.9)] transition-transform hover:scale-105"
                aria-label="Open menu"
              >
                <DotsGrid />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="z-[120] w-[88vw] max-w-[360px] border-l-0 bg-white p-0 sm:max-w-[360px] [&>button]:hidden">
              <SheetTitle className="sr-only">Site menu</SheetTitle>
              <div className="flex h-full flex-col overflow-y-auto overscroll-contain">
                <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-5 py-3 shadow-[0_1px_0_var(--color-border)]">
                  <Logo />
                  <SheetClose asChild>
                    <button type="button" aria-label="Close menu" className="flex size-10 items-center justify-center rounded-full bg-surface text-steel hover:bg-amber">
                      <X size={20} aria-hidden="true" />
                    </button>
                  </SheetClose>
                </div>
                <nav aria-label="Mobile" className="px-5 py-2">
                  {nav.map((n) => (
                    <Link
                      key={n.to}
                      to={n.to}
                      activeOptions={{ exact: n.to === "/" }}
                      onClick={() => setOpen(false)}
                      className="block border-b border-border py-3 font-display text-lg text-steel hover:text-primary"
                      activeProps={{ className: "block border-b border-border py-3 font-display text-lg text-primary" }}
                    >
                      {n.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto space-y-3 bg-steel px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 text-white">
                  <a href={site.phoneHref} className="flex items-center gap-3 text-lg font-bold">
                    <span className="icon-disc size-9"><Phone className="size-4" aria-hidden="true" /></span>
                    {site.phone}
                  </a>
                  <a href={`mailto:${site.email}`} className="flex min-w-0 items-center gap-3 break-all text-white/85">
                    <span className="icon-disc size-9"><Mail className="size-4" aria-hidden="true" /></span>
                    {site.email}
                  </a>
                  <p className="flex items-center gap-3 text-white/85">
                    <span className="icon-disc size-9"><Clock className="size-4" aria-hidden="true" /></span>
                    {site.businessHours.text}
                  </p>
                  <p className="flex items-start gap-3 text-white/85">
                    <span className="icon-disc size-9 shrink-0"><MapPin className="size-4" aria-hidden="true" /></span>
                    {site.address}
                  </p>
                  {site.gbpUrl && (
                    <a href={site.gbpUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/85">
                      <span className="icon-disc size-9 shrink-0"><ExternalLink className="size-4" aria-hidden="true" /></span>
                      Our Google profile
                    </a>
                  )}
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="chamfer mt-2 block bg-amber px-6 py-3 text-center font-bold text-steel hover:bg-white"
                  >
                    Get a free quote
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
