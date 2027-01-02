const SITE = "https://oxoghost.dev";

// What search engines show for a page, and LinkedIn, Discord... for a link to it.
export function pageMeta(path: string, title: string, description: string, { card = title, image = "/preview.jpg" } = {}) {
  return [
    { title: `${title} - OxoGhost` },
    { name: "description", content: description },
    { property: "og:site_name", content: "OxoGhost" },
    { property: "og:type", content: "website" },
    { property: "og:url", content: SITE + path },
    { property: "og:title", content: card },
    { property: "og:description", content: description },
    { property: "og:image", content: SITE + image },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
