import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "~/data/workshop";

export default function PhotoViewer({ photos, start, onClose }: { photos: Photo[]; start: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(start);
  const photo = photos[at];
  const diagram = photo.src.endsWith(".svg");
  const move = (by: number) => setAt((i) => (i + by + photos.length) % photos.length);

  useEffect(() => {
    ref.current?.showModal();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label="Photo"
      onClose={onClose}
      onClick={(e) => {
        if (!(e.target as Element).closest("img, .viewer-bar")) ref.current?.close();
      }}
    >
      <div className="viewer-stage" tabIndex={-1}>
        {/* the small version, already loaded by the page, shows until the full one arrives */}
        <img
          key={photo.src}
          src={diagram ? photo.src : `${photo.src}.webp`}
          alt=""
          width={photo.w}
          height={photo.h}
          className={diagram ? "diagram" : undefined}
          style={
            diagram
              ? { width: `max(${photo.w * 0.75}px, min(100cqw, 100cqh * ${photo.w / photo.h}))` }
              : { width: `min(100cqw, 100cqh * ${photo.w / photo.h}, ${photo.w}px)`, backgroundImage: `url(${photo.src}-small.webp)` }
          }
        />
      </div>
      <div className="viewer-bar">
        <button type="button" className="btn size-10 p-0" aria-label="Previous photo" onClick={() => move(-1)}>
          <ChevronLeft className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
        </button>
        <button type="button" className="btn size-10 p-0" aria-label="Next photo" onClick={() => move(1)}>
          <ChevronRight className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
        </button>
        <p aria-live="polite" className="min-w-0 flex-1 text-sm leading-snug text-fg-2 max-[560px]:order-first max-[560px]:basis-full">
          {photo.caption}
        </p>
        <span className="font-mono text-[11px] text-fg-3 max-[560px]:flex-1 max-[560px]:text-center">
          {at + 1} / {photos.length}
        </span>
        <button type="button" className="btn size-10 p-0" aria-label="Close" onClick={() => ref.current?.close()}>
          <X className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}
