import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { brandDescription } from "../lib/seo";
import { SITE_URL, site } from "../lib/site";
import { FloatingContactMenu } from "../components/FloatingContactMenu";
import { Toaster } from "../components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-[8rem] font-black leading-none text-primary">404</p>
        <h1 className="mt-2 text-4xl text-foreground">This page is not here</h1>
        <p className="mt-3 text-base text-muted-foreground">
          The link may be old or the page may have moved. Start from the home page or call us on {site.phone}.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="chamfer inline-flex items-center justify-center bg-primary px-7 py-3.5 font-bold text-primary-foreground transition-colors hover:bg-primary"
          >
            Go to the home page
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center rounded-[3px] border-2 border-foreground px-7 py-3 font-bold text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            See our services
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-4xl text-foreground">This page did not load</h1>
        <p className="mt-3 text-base text-muted-foreground">
          Something went wrong on our side. Try again, or call us on {site.phone}.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-[3px] bg-primary px-6 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-[3px] border-2 border-foreground px-6 py-3 font-bold text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const ROOT_DESCRIPTION = brandDescription(
  "Langley epoxy flooring contractor open 24 hours. Polyaspartic flake garage floors, metallic finishes and commercial coatings with fair pricing and free estimates.",
);

export const Route = createRootRouteWithContext<{}>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#131c25" },
      { title: "Epoxy Flooring Contractor Langley BC | Ironclad Epoxy" },
      { name: "description", content: ROOT_DESCRIPTION },
      { name: "author", content: "Ironclad Epoxy" },
      ...(site.googleSiteVerification
        ? [{ name: "google-site-verification", content: site.googleSiteVerification }]
        : []),
      { property: "og:title", content: "Epoxy Flooring Contractor Langley BC | Ironclad Epoxy" },
      { property: "og:description", content: ROOT_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Ironclad Epoxy" },
      { property: "og:locale", content: "en_CA" },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "CA-BC" },
      { name: "geo.placename", content: "Langley" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },

    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://www.ironcladepoxy.ca/#website",
          name: "Ironclad Epoxy",
          url: "https://www.ironcladepoxy.ca/",
        }),
      },
      ...(site.googleAnalyticsId
        ? [
            { src: `https://www.googletagmanager.com/gtag/js?id=${site.googleAnalyticsId}`, async: true },
            {
              children: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${site.googleAnalyticsId}');`,
            },
          ]
        : []),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        {site.googleReviewsUrl && (
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Read our reviews on Google"
            className="fixed bottom-4 left-4 z-[100] inline-flex min-h-[48px] max-w-[calc(100vw-6rem)] items-center rounded-[4px] bg-white px-3 text-xs font-bold text-steel shadow-[0_4px_14px_rgba(19,28,37,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4 sm:text-sm"
          >
            Read our reviews on Google
          </a>
        )}
        <FloatingContactMenu />
        <Toaster position="top-center" richColors closeButton />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
