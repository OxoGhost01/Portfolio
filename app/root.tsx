import type { ReactNode } from "react";
import { isRouteErrorResponse, Link, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import Shell from "./components/Shell";
import Sky from "./components/Sky";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/tab_icon.png" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Raleway:wght@400;500;600;700&display=swap",
  },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <Meta />
        <Links />
      </head>
      <body>
        <Sky />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

// index.html (and 404.html, which GitHub Pages serves for /projects, /about...) shows the empty sheet while the
// scripts load, instead of the bare sky
export function HydrateFallback() {
  return <Shell fallback>{null}</Shell>;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <Shell>
      <section className="grid flex-1 content-center justify-items-center gap-4 py-10 text-center">
        <p className="label">{missing ? "404" : "Error"}</p>
        <h1 className="page-title">{missing ? "This page doesn't exist." : "Something went wrong."}</h1>
        <p className="text-fg-2">{missing ? "It may have moved when the site was rebuilt." : "Reload the page, or go back home."}</p>
        <Link to="/" className="btn">Back home</Link>
      </section>
    </Shell>
  );
}
