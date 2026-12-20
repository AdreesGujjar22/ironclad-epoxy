import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";

/**
 * Ironclad Epoxy logo. "dark" tone is for white and light surfaces (dark wordmark with the mark on a charcoal tile);
 * "light" tone is for charcoal surfaces (white wordmark, transparent background).
 */
export function Logo({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const src = tone === "light" ? "/ironclad-logo-dark.png" : "/ironclad-logo-light.png";
  return (
    <Link to="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label={`${site.name} home`}>
      <img src={src} alt={site.name} width={1900} height={380} className="h-11 w-auto sm:h-12" />
    </Link>
  );
}
