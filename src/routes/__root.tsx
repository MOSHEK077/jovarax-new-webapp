import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteShell } from "@/components/site-shell";

function NotFoundComponent() {
  return (
    <section className="page-status site-container">
      <div className="page-status-card">
        <p className="eyebrow">
          <span className="eyebrow-mark" aria-hidden="true" />
          ERROR 404
        </p>
        <h1 className="page-status-code">404</h1>
        <h2>Page not found</h2>
        <p>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="page-status-actions">
          <Link to="/" className="button button--dark">
            Go home
          </Link>
          <Link to="/contact" className="button button--outline">
            Contact Jovarax
          </Link>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <section className="page-status site-container">
      <div className="page-status-card">
        <p className="eyebrow">
          <span className="eyebrow-mark" aria-hidden="true" />
          UNEXPECTED ERROR
        </p>
        <h1>This page didn&apos;t load</h1>
        <p>Something went wrong on our end. You can try refreshing or head back home.</p>
        <div className="page-status-actions">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="button button--dark"
          >
            Try again
          </button>
          <Link to="/" className="button button--outline">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#000000" },
      { title: "JOVARAX | Digital Solutions. Creative Possibilities." },
      {
        name: "description",
        content:
          "Modern websites, digital products, design, video editing, and creative solutions from JOVARAX.",
      },
      { name: "author", content: "JOVARAX" },
      { property: "og:title", content: "JOVARAX | Digital Solutions. Creative Possibilities." },
      {
        property: "og:description",
        content:
          "Modern websites, digital products, design, video editing, and creative solutions from JOVARAX.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "JOVARAX" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { rel: "icon", href: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteShell>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </SiteShell>
    </QueryClientProvider>
  );
}
