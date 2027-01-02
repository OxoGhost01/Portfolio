import type { Config } from "@react-router/dev/config";
import { projects } from "./app/data/projects";

export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: false,
  // Every page gets a real HTML file, so a link to it shows a preview, and opens without GitHub Pages' 404.
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), ...projects.filter((p) => p.page).map((p) => `/projects/${p.id}`)],
} satisfies Config;
