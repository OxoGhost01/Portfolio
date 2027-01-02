import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ChevronDown, FileDown, MapPin } from "lucide-react";
import type { Route } from "./+types/home";
import { pageMeta } from "~/meta";

export const meta: Route.MetaFunction = () =>
  pageMeta("/", "Home", "Arlen Ghost, CS student in Paris and low-level enjoyer, building Kira Linux.", { card: "Arlen Ghost" });

function CvMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative max-[520px]:w-full">
      <button type="button" className="btn btn-lg w-full" aria-expanded={open} aria-controls="cv-menu" onClick={() => setOpen(!open)}>
        <FileDown className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
        Download CV
        <ChevronDown className={`size-[18px] transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={1.8} aria-hidden="true" />
      </button>
      {open && (
        <div
          id="cv-menu"
          className="absolute left-1/2 top-[calc(100%+6px)] z-10 grid min-w-[210px] -translate-x-1/2 animate-rise gap-0.5 rounded-card border border-edge-hi bg-menu p-[5px] text-left backdrop-blur-xl"
        >
          {[
            ["English", "/CV-ArlenGhost-en.pdf"],
            ["Français", "/CV-ArlenGhost-fr.pdf"],
          ].map(([label, href]) => (
            <a key={href} href={href} download className="flex items-center justify-between gap-3 rounded-md px-[11px] py-[9px] font-medium hover:bg-glass-2">
              {label} <span className="font-mono text-[11px] font-normal text-fg-3">PDF</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    // Everything grows with the space inside the sheet (cqh/cqw; the window's size on a phone, where the page scrolls).
    // At full size the parts add up to about 80 % of that height, so the page never needs to scroll.
    <section className="grid flex-1 content-center justify-items-center gap-[clamp(14px,3.8cqh,36px)] text-center">
      <img
        src="/profile.webp"
        alt="Arlen's avatar"
        width={240}
        height={240}
        className="aspect-square h-auto w-[clamp(104px,min(29cqh,24cqw),230px)] max-w-full rounded-[clamp(16px,2.6cqh,26px)] border border-edge-hi bg-glass object-cover p-[5px]"
      />
      <div className="grid gap-[clamp(4px,0.9cqh,10px)]">
        <p className="mb-1 inline-flex items-center justify-center gap-1.5 font-mono text-[clamp(12px,1.7cqh,14px)] text-fg-3">
          <MapPin className="size-[1.1em]" strokeWidth={1.8} aria-hidden="true" />
          Paris, France
        </p>
        <h1 className="font-display text-[clamp(36px,min(8cqw,11.5cqh),80px)] font-semibold leading-[1.05] tracking-[-0.02em]">Arlen Ghost</h1>
        <p className="text-[clamp(17px,min(2.6cqw,3.4cqh),24px)] text-fg-2">CS student &amp; low-level enjoyer</p>
      </div>
      <p className="max-w-[54ch] text-balance text-[clamp(15px,min(2cqw,2.6cqh),19px)] text-fg-3">
        I build systems from the bottom up. Right now that means{" "}
        <Link to="/projects" state={{ jump: "kira-linux" }} className="border-b border-edge-hi text-fg transition-colors hover:border-accent">
          Kira Linux
        </Link>
        : its kernel, its package manager and its desktop, all written to be understood.
      </p>
      <div className="flex flex-wrap justify-center gap-2.5 max-[520px]:w-full max-[520px]:flex-col">
        <Link to="/projects" className="btn btn-lg btn-primary">
          See my projects <ArrowRight className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
        </Link>
        <Link to="/about" className="btn btn-lg">More about me</Link>
        <CvMenu />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[clamp(13.5px,1.9cqh,15.5px)]">
        <span className="label">Now building</span>
        {[
          ["RISC-V CPU", "/projects/rv64-cpu"],
          ["Kira Linux", "/projects", "kira-linux"],
          ["The Line", "/projects", "the-line"],
          ["Rinne", "/projects", "rinne"],
        ].map(([name, to, jump]) => (
          <Link key={name} to={to} state={{ jump }} className="border-b border-edge-hi pb-px text-fg-2 transition-colors hover:border-accent hover:text-fg">
            {name}
          </Link>
        ))}
      </div>
    </section>
  );
}
