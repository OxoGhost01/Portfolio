import type { Photo } from "./workshop";

// written by scripts/sync.mjs; each part of a section is some text or a row of pictures, diagrams (.svg) and videos (.mp4)
export type Page = {
  title: string;
  summary: string;
  status: string;
  tags: string[];
  updated: string;
  hero: Photo;
  sections: { id: string; title: string; parts: { html?: string; media?: Photo[] }[] }[];
};

const files = import.meta.glob<Page>("./pages/*.json", { eager: true, import: "default" });

export const pageOf = (id: string): Page | undefined => files[`./pages/${id}.json`];
