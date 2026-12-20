import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const nav = [
  { to: "/services", label: "Services" },
  { to: "/service-areas", label: "Service areas" },
  { to: "/about", label: "About" },
  { to: "/reviews", label: "Reviews" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header(_props: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface shadow-[0_1px_0_var(--color-border)]">
      <div className="hidden bg-topbar text-topbar-foreground md:block">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 py-2 text-sm">
          <p className="flex items-center gap-2 text-white/80">
            <Clock className="size-4 text-forge" aria-hidden="true" />
            {site.businessHours.text}. Free on-site estimates.
          </p>
          <a href={site.phoneHref} className="flex items-center gap-2 font-bold text-white hover:text-forge">
            <Phone className="size-4 text-forge" aria-hidden="true" />
            {site.phone}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 py-3">
        <Logo />
        <nav aria-label="Main" className="hidden items-stretch gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative px-3.5 py-3 text-[0.95rem] font-semibold text-steel transition-colors hover:text-primary after:absolute after:inset-x-3.5 after:bottom-0 after:h-[3px] after:bg-primary after:opacity-0 after:transition-opacity hover:after:opacity-100"
              activeProps={{ className: "text-primary after:opacity-100" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="chamfer hidden bg-primary px-6 py-3 text-[0.95rem] font-bold text-white transition-colors hover:bg-[#a53509] sm:inline-block"
          >
            Get a free quote
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex size-11 items-center justify-center rounded-[3px] border-2 border-steel text-steel transition-colors hover:bg-steel hover:text-white lg:hidden"
                aria-label="Open menu"
              >
                <Menu size={22} aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="z-[60] w-[320px] border-l-0 bg-surface p-0 [&>button]:hidden">
              <SheetTitle className="sr-only">Site menu</SheetTitle>
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between px-5 py-4 shadow-[0_1px_0_var(--color-border)]">
                  <Logo />
                  <SheetClose asChild>
                    <button type="button" aria-label="Close menu" className="flex size-10 items-center justify-center rounded-[3px] border-2 border-steel text-steel">
                      <X size={20} aria-hidden="true" />
                    </button>
                  </SheetClose>
                </div>
                <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-3">
                  {nav.map((n) => (
                    <Link
                      key={n.to}
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="block border-b border-border py-4 font-display text-2xl font-extrabold text-steel hover:text-primary"
                      activeProps={{ className: "block border-b border-border py-4 font-display text-2xl font-extrabold text-primary" }}
                    >
                      {n.label}
                    </Link>
                  ))}
                </nav>
                <div className="space-y-3 bg-steel px-5 py-6">
                  <a href={site.phoneHref} className="flex items-center gap-2 text-lg font-bold text-white">
                    <Phone className="size-5 text-forge" aria-hidden="true" />
                    {site.phone}
                  </a>
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="chamfer block bg-primary px-6 py-3.5 text-center font-bold text-white"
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
