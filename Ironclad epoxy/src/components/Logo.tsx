import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";

/** Shield with three floor layers (slab, epoxy, clear coat), drawn as inline SVG so it stays sharp at any size. */
export function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 46" className={className} aria-hidden="true" focusable="false">
      <path d="M20 1.5 37.5 7.5v15.2c0 10.4-7.3 17.6-17.5 21.8C9.8 40.3 2.5 33.1 2.5 22.7V7.5L20 1.5Z" fill="currentColor" />
      <path d="M8 19.500h24v4.500H8z" fill="#c4400c" />
      <path d="M8 26.500h24v3.500H8z" fill="#ff8a4c" />
      <path d="M11 33h18v2.500H11z" fill="#f7f8f8" opacity=".85" />
      <path d="M8 12.500h24V16H8z" fill="#f7f8f8" opacity=".35" />
    </svg>
  );
}

export function Logo({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const ink = tone === "light" ? "text-white" : "text-steel";
  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 items-center gap-3 ${ink} ${className}`}
      aria-label={`${site.name} home`}
    >
      <LogoMark className="h-11 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.7rem] font-black tracking-[0.04em]">IRONCLAD</span>
        <span className={`mt-1 text-[0.7rem] font-bold tracking-[0.34em] ${tone === "light" ? "text-forge" : "text-primary"}`}>
          EPOXY FLOORS
        </span>
      </span>
    </Link>
  );
}
