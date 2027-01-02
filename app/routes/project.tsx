import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Route } from "./+types/project";
import PhotoViewer from "~/components/PhotoViewer";
import { pageOf, type Page } from "~/data/pages";
import { dayOf, projects, type Project } from "~/data/projects";
import type { Photo } from "~/data/workshop";

const SITE = "https://oxoghost.dev";

export const meta: Route.MetaFunction = ({ params }) => {
  const page = pageOf(params.id);
  if (!page) return [{ title: "Projects - OxoGhost" }];
  return [
    { title: `${page.title} - OxoGhost` },
    { name: "description", content: page.summary },
    { property: "og:type", content: "article" },
    { property: "og:title", content: page.title },
    { property: "og:description", content: page.summary },
    { property: "og:url", content: `${SITE}/projects/${params.id}` },
    { property: "og:image", content: `${SITE}/pages/${params.id}/preview.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
  ];
};

// The width of the text column on a large screen, for the browser to choose between the two sizes of a picture.
const COLUMN = 776;
// No picture is taller than this, so a portrait one alone in its row stays reasonable.
const TALLEST = 600;

function Picture({ photo, width, onOpen }: { photo: Photo; width: number; onOpen: () => void }) {
  const diagram = photo.src.endsWith(".svg");
  return (
    <div className={diagram ? "diagram-scroll" : undefined}>
      <button
        type="button"
        className="shot w-full"
        style={diagram ? { minWidth: photo.w * 0.6 } : undefined}
        aria-haspopup="dialog"
        onClick={onOpen}
      >
        <img
          className={diagram ? "diagram" : undefined}
          src={diagram ? photo.src : `${photo.src}-small.webp`}
          srcSet={diagram ? undefined : `${photo.src}-small.webp ${Math.min(960, photo.w)}w, ${photo.src}.webp ${photo.w}w`}
          sizes={`(min-width: 900px) ${Math.round(width)}px, 92vw`}
          alt={photo.caption}
          width={photo.w}
          height={photo.h}
          loading="lazy"
          decoding="async"
        />
      </button>
    </div>
  );
}

// Pictures of the same row get the same height: their widths follow their proportions. (x 100: flex leaves part of the
// width empty when the shares add up to less than 1.)
function Row({ media, onOpen }: { media: Photo[]; onOpen: (photo: Photo) => void }) {
  const total = media.reduce((sum, m) => sum + m.w / m.h, 0);
  return (
    <div className="media-row">
      {media.map((m) => {
        const ratio = m.w / m.h;
        return (
          <figure key={m.src} style={{ flex: `${ratio * 100} 1 0`, maxWidth: TALLEST * ratio }}>
            {m.src.endsWith(".mp4") ? (
              <video src={m.src} poster={m.src.replace(".mp4", "-poster.webp")} width={m.w} height={m.h} aria-label={m.caption} controls loop muted playsInline preload="none" />
            ) : (
              <Picture photo={m} width={(COLUMN * ratio) / total} onOpen={() => onOpen(m)} />
            )}
            <figcaption>{m.caption}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

function Contents({ sections }: { sections: Page["sections"] }) {
  const [current, setCurrent] = useState(sections[0].id);

  // the current section is the one that crosses a thin band in the upper part of the window
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-25% 0px -74% 0px" },
    );
    sections.forEach((s) => observer.observe(document.getElementById(s.id)!));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className="page-nav" aria-label="On this page">
      {sections.map((s) => (
        // (replace: the Back button leaves the page instead of going through its sections)
        <Link
          key={s.id}
          to={`#${s.id}`}
          replace
          aria-current={s.id === current ? "true" : undefined}
          onClick={() => document.getElementById(s.id)!.focus({ preventScroll: true })}
        >
          {s.title}
        </Link>
      ))}
    </nav>
  );
}

function Article({ project, page }: { project: Project; page: Page }) {
  const [open, setOpen] = useState<number | null>(null);
  const media = [page.hero, ...page.sections.flatMap((s) => s.parts.flatMap((p) => p.media ?? []))];
  const photos = media.filter((m, i) => !m.src.endsWith(".mp4") && media.findIndex((other) => other.src === m.src) === i);
  const openPhoto = (photo: Photo) => setOpen(photos.findIndex((p) => p.src === photo.src));
  const source = (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
      Source code <ArrowUpRight className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
  const back = (
    <Link to="/projects" viewTransition className="btn">
      <ArrowLeft className="size-[18px]" strokeWidth={1.8} aria-hidden="true" /> All projects
    </Link>
  );

  return (
    <article>
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
        <div className="min-w-0 flex-[1_1_420px]">
          <h1 className="page-title">{page.title}</h1>
          <p className="lede">{page.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {back}
          {source}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-[5px]">
        {page.tags.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
        <span className="ml-auto font-mono text-[11px] text-fg-3 max-[900px]:ml-0 max-[900px]:mt-1.5 max-[900px]:w-full">
          {page.status.replace("-", " ")}, updated {dayOf(page.updated)}
        </span>
      </div>
      <div className="page-body">
        <Row media={[page.hero]} onOpen={openPhoto} />
        <Contents sections={page.sections} />
        <div>
          {page.sections.map((s) => (
            <section key={s.id} id={s.id} tabIndex={-1} className="page-section">
              <h2>{s.title}</h2>
              {s.parts.map((part, i) =>
                part.media ? (
                  <Row key={i} media={part.media} onOpen={openPhoto} />
                ) : (
                  <div key={i} className="prose" dangerouslySetInnerHTML={{ __html: part.html! }} />
                ),
              )}
            </section>
          ))}
          <div className="mt-9 flex flex-wrap gap-2.5 border-t border-edge pt-7">
            {back}
            {source}
          </div>
        </div>
      </div>
      {open !== null && <PhotoViewer photos={photos} start={open} onClose={() => setOpen(null)} />}
    </article>
  );
}

export default function ProjectPage({ params }: Route.ComponentProps) {
  const project = projects.find((p) => p.id === params.id);
  const page = pageOf(params.id);
  if (!project || !page) return <Navigate to="/projects" replace />;
  return <Article project={project} page={page} />;
}
