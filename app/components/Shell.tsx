import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";

const PAGES = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/workshop", label: "Workshop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

// The fallback is built once for every address, so it marks no page as the current one.
function Nav({ fallback }: { fallback: boolean }) {
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const place = () => {
      const active = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
      setIndicator(active ? { left: active.offsetLeft, width: active.offsetWidth } : { left: 0, width: 0 });
    };
    place();
    document.fonts?.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [pathname]);

  // the indicator slides between pages, but does not slide in on the first paint
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Pages"
      className="relative flex gap-0.5 rounded-[10px] border border-edge bg-sunk p-[3px] max-[680px]:w-full"
    >
      <span
        aria-hidden="true"
        className={`nav-ind${ready ? " ready" : ""}`}
        style={{ left: indicator.left, width: indicator.width, opacity: indicator.width ? 1 : 0 }}
      />
      {PAGES.map((page) =>
        fallback ? (
          <a key={page.to} href={page.to} className="nav-link">
            {page.label}
          </a>
        ) : (
          <NavLink key={page.to} to={page.to} className="nav-link">
            {page.label}
          </NavLink>
        ),
      )}
    </nav>
  );
}

export default function Shell({ children, fallback = false }: { children: ReactNode; fallback?: boolean }) {
  const { pathname, hash } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  // (with a hash, the router has already scrolled to its section)
  useEffect(() => {
    if (!hash) mainRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center px-[max(16px,env(safe-area-inset-left))] pb-[18px] pt-7">
      <div className="sheet">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-edge p-3.5 max-[680px]:flex-col max-[680px]:items-stretch max-[680px]:gap-3">
          <Link to="/" aria-label="Arlen Ghost, home" className="flex min-w-0 items-center gap-3 rounded-ctl max-[680px]:justify-center">
            <img src="/profile.webp" alt="" width={40} height={40} className="size-10 rounded-[9px] border border-edge-hi object-cover" />
            <div>
              <div className="whitespace-nowrap font-display text-[17px] font-semibold leading-tight tracking-[-0.01em]">Arlen Ghost</div>
              <div className="mt-1 font-mono text-[11.5px] leading-none text-fg-3">oxoghost.dev</div>
            </div>
          </Link>
          <Nav fallback={fallback} />
        </header>
        {/* the card of a project grows into its page: both carry this name */}
        <main ref={mainRef} className="view-wrap" style={{ viewTransitionName: /^\/projects\/./.test(pathname) ? "project" : undefined }}>
          <div key={pathname} className="flex flex-[1_0_auto] flex-col animate-rise">
            {children}
          </div>
        </main>
      </div>
      <footer className="relative mt-3.5 text-[12.5px] text-fg-3">
        © 2025–{new Date().getFullYear()} OxoGhost. All rights reserved.
      </footer>
    </div>
  );
}
