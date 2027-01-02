import type { Config } from "@react-router/dev/config";
import { projects } from "./app/data/projects";

export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: false,
  // These addresses get a real HTML file, so a link to a project page opens with a preview and without GitHub Pages' 404.
  // (/projects is there because its folder now exists: without an index, GitHub Pages would redirect it to an error.)
  prerender: ["/projects", ...projects.filter((p) => p.page).map((p) => `/projects/${p.id}`)],
} satisfies Config;
