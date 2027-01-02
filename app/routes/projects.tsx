import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useViewTransitionState } from "react-router";
import { ArrowRight, ArrowUpRight, Pin } from "lucide-react";
import type { Route } from "./+types/projects";
import { hostOf, isPinned, monthOf, projects, type Project } from "~/data/projects";

export const meta: Route.MetaFunction = () => [
  { title: "Projects - OxoGhost" },
  { name: "description", content: "Everything I built, from Kira Linux, a Linux distribution, to small games and projects." },
];

const GAP = 12;

// The first visit waits for the pictures of the first rows (at least a short moment, at most 2.5 s); later visits
// in the same session find them in the cache and skip the loader.
let picturesReady = false;
function usePicturesReady() {
  const [ready, setReady] = useState(picturesReady);
  useEffect(() => {
    if (picturesReady) return;
    let alive = true;
    const pictures = projects.slice(0, 6).flatMap((p) => (p.img ? [p.img.src] : []));
    const loaded = Promise.all(
      pictures.map(
        (src) =>
          new Promise<void>((done) => {
            const img = new Image();
            img.onload = img.onerror = () => done();
            img.src = src;
          }),
      ),
    );
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
    Promise.race([Promise.all([loaded, wait(450)]), wait(2500)]).then(() => {
      picturesReady = true;
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);
  return ready;
}

// Cards go one by one to the shortest column, so the pinned ones stay on the first rows. The heights are estimated
// from each picture's real proportions and the length of its text, before anything is drawn.
function toColumns(list: Project[], width: number) {
  const count = width >= 760 ? 3 : width >= 480 ? 2 : 1;
  const colWidth = width ? (width - GAP * (count - 1)) / count : 300;
  const columns: Project[][] = Array.from({ length: count }, () => []);
  const heights: number[] = Array(count).fill(0);
  for (const p of list) {
    const img = !p.img ? 0 : p.img.fit === "pixel" ? p.img.h * 2 + 37 : p.img.fit === "natural" ? p.img.h + 37 : (colWidth * p.img.h) / p.img.w + 1;
    const lines = Math.ceil((p.line.length * 7.4) / (colWidth - 28));
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push(p);
    heights[shortest] += img + 112 + lines * 21 + GAP;
  }
  return columns;
}

function Card({ p }: { p: Project }) {
  const small = p.img?.fit === "pixel" || p.img?.fit === "natural";
  return (
    <a id={`p-${p.id}`} href={p.url} target="_blank" rel="noopener noreferrer" className="pcard">
      {p.img && (
        <div className={`pimg${small ? " pimg-small" : ""}`}>
          <img
            src={p.img.src}
            alt={p.img.alt ?? `Screenshot of ${p.name}`}
            width={p.img.w}
            height={p.img.h}
            loading="lazy"
            decoding="async"
            style={
              p.img.fit === "pixel" ? { width: p.img.w * 2, imageRendering: "pixelated" } : p.img.fit === "natural" ? { width: p.img.w } : undefined
            }
          />
        </div>
      )}
      <div className="grid gap-[7px] px-3.5 pb-3.5 pt-[13px]">
        <div className="flex items-center gap-2">
          {isPinned(p) && <Pin className="size-[15px] shrink-0 text-accent" strokeWidth={1.8} aria-label="Pinned" />}
          <h2 className="min-w-0 flex-1 font-display text-base font-semibold leading-snug tracking-[-0.01em]">{p.name}</h2>
          <span className="whitespace-nowrap font-mono text-[11px] text-fg-3">{monthOf(p.date)}</span>
        </div>
        <p className="text-sm leading-normal text-fg-2">{p.line}</p>
        <div className="flex flex-wrap items-center gap-[5px] pt-0.5">
          {p.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
          <span className="phost">
            {hostOf(p.url)}
            <ArrowUpRight className="size-3" strokeWidth={1.8} aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}

// A project with its own page here takes the whole width of the list, and opens in the sheet instead of a new tab.
function WideCard({ p }: { p: Project }) {
  const to = `/projects/${p.id}`;
  const opening = useViewTransitionState(to);
  return (
    <Link
      id={`p-${p.id}`}
      to={to}
      viewTransition
      prefetch="intent"
      className="pcard pcard-wide"
      style={{ viewTransitionName: opening ? "project" : undefined }}
    >
      {p.img && (
        <div className="pimg">
          <img src={p.img.src} alt={p.img.alt ?? ""} width={p.img.w} height={p.img.h} />
        </div>
      )}
      <div className="grid content-center gap-3 p-5">
        <div className="flex items-center gap-2">
          {isPinned(p) && <Pin className="size-[17px] shrink-0 text-accent" strokeWidth={1.8} aria-label="Pinned" />}
          <h2 className="min-w-0 flex-1 font-display text-[22px] font-semibold leading-snug tracking-[-0.015em]">{p.name}</h2>
          <span className="whitespace-nowrap font-mono text-[11px] text-fg-3">{monthOf(p.date)}</span>
        </div>
        <p className="text-[16.5px] leading-normal text-fg-2">{p.line}</p>
        <div className="flex flex-wrap gap-[5px]">
          {p.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <span className="btn btn-primary mt-1 justify-self-start">
          See how I built it <ArrowRight className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function Projects() {
  const [lang, setLang] = useState("");
  const [width, setWidth] = useState(0);
  const ready = usePicturesReady();
  const gridRef = useRef<HTMLDivElement>(null);
  const { state } = useLocation();
  const jump = (state as { jump?: string } | null)?.jump;

  const languages = useMemo(() => {
    const count = new Map<string, number>();
    projects.forEach((p) => p.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(el);
    return () => observer.disconnect();
  }, [ready]);

  // "Now building" on the home page lands here and points at the project it named
  useEffect(() => {
    if (!jump || !width) return;
    const card = document.getElementById(`p-${jump}`);
    if (!card) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    card.classList.add("flash");
    const t = setTimeout(() => card.classList.remove("flash"), 1800);
    return () => clearTimeout(t);
  }, [jump, width > 0]);

  const shown = lang ? projects.filter((p) => p.tags.includes(lang)) : projects;
  const columns = toColumns(shown.filter((p) => !p.page), width);

  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="page-title">Projects</h1>
        <span className="font-mono text-xs text-fg-3">{projects.length} projects</span>
      </div>
      <p className="lede">Everything I've built, pinned ones first, then the newest. Most of them started as a way to learn how something works.</p>
      {ready ? (
        <div className="animate-rise">
          <div className="mb-[18px] mt-5 flex flex-wrap gap-1.5" role="group" aria-label="Filter by language">
            {[["", projects.length] as const, ...languages].map(([l, n]) => (
              <button key={l || "all"} type="button" className="chip" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l || "All"} <span className="chip-n">{n}</span>
              </button>
            ))}
          </div>
          {shown.filter((p) => p.page).map((p) => (
            <WideCard key={p.id} p={p} />
          ))}
          <div ref={gridRef} className="flex items-start gap-3">
            {columns.map((column, i) => (
              <div key={i} className="flex min-w-0 flex-1 flex-col gap-3">
                {column.map((p) => (
                  <Card key={p.id} p={p} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div role="status" className="grid place-items-center gap-4 py-24">
          <span className="loader" aria-hidden="true" />
          <span className="text-sm text-fg-3">Loading projects…</span>
        </div>
      )}
    </section>
  );
}
