import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Route } from "./+types/workshop";
import PhotoViewer from "~/components/PhotoViewer";
import { builds, type Build, type Photo } from "~/data/workshop";

export const meta: Route.MetaFunction = () => [
  { title: "Workshop - OxoGhost" },
  { name: "description", content: "What I make with my hands: 3D printing, soldering, homelab, and things I take apart to see how they work." },
];

const GAP = 8;

// Photos are never cropped, and the columns still end at the same height: a column's width follows the proportions of
// its photos, plus a little more when it has fewer gaps than the others. (x 100: flex leaves part of the width empty
// when the shares add up to less than 1.)
function Photos({ columns, onOpen }: { columns: Photo[][]; onOpen: (photo: Photo) => void }) {
  const most = Math.max(...columns.map((c) => c.length));
  return (
    <div className="flex items-start" style={{ gap: GAP }}>
      {columns.map((column, i) => {
        const ratio = 1 / column.reduce((sum, p) => sum + p.h / p.w, 0);
        return (
          <div key={i} className="grid min-w-0" style={{ gap: GAP, flex: `${ratio * 100} 1 ${(most - column.length) * GAP * ratio}px` }}>
            {column.map((p) => (
              <button key={p.src} type="button" className="shot" aria-haspopup="dialog" onClick={() => onOpen(p)}>
                <img src={`${p.src}-small.webp`} alt={p.caption} width={p.w} height={p.h} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function Entry({ b }: { b: Build }) {
  const [open, setOpen] = useState<number | null>(null);
  const photos = b.photos?.flat() ?? [];
  return (
    <article className={`pane grid gap-x-7 gap-y-5 p-5 ${b.photos ? "md:grid-cols-2" : "border-dashed bg-transparent"}`}>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 className="font-display text-xl font-semibold leading-snug tracking-[-0.01em]">{b.name}</h2>
          <span className="flex gap-2.5 whitespace-nowrap font-mono text-[11px] text-fg-3">
            {b.date} <span className="text-accent">{b.status}</span>
          </span>
        </div>
        {b.tags && (
          <div className="flex flex-wrap gap-[5px]">
            {b.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        )}
        {b.story.map((text) => (
          <p key={text} className="text-fg-2">{text}</p>
        ))}
        {b.credit && (
          <p className="mt-auto pt-1 text-sm text-fg-3">
            {b.credit.label}:{" "}
            <a
              href={b.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border-b border-edge-hi text-fg-2 transition-colors hover:border-accent hover:text-fg"
            >
              {b.credit.name}
              <ArrowUpRight className="size-3" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </p>
        )}
      </div>
      {b.photos && <Photos columns={b.photos} onOpen={(p) => setOpen(photos.indexOf(p))} />}
      {open !== null && <PhotoViewer photos={photos} start={open} onClose={() => setOpen(null)} />}
    </article>
  );
}

export default function Workshop() {
  const coming = builds.filter((b) => b.status === "Coming soon").length;
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="page-title">Workshop</h1>
        <span className="font-mono text-xs text-fg-3">
          {builds.length - coming} projects{coming > 0 && `, ${coming} coming soon`}
        </span>
      </div>
      <p className="lede">The manual side of what I do: 3D design, 3D printing, soldering, homelab, and taking things apart to see how they work.</p>
      <div className="mt-6 grid gap-3.5">
        {builds.map((b) => (
          <Entry key={b.id} b={b} />
        ))}
      </div>
    </section>
  );
}
