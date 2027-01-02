// Copies the portfolio folder of every project that has a page on this site: the text goes to app/data/pages/<id>.json,
// the pictures and the videos to public/pages/<id>/. Run it again after a push that changes one of these folders.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, extname, join } from "node:path";
import { Marked } from "marked";
import { projects } from "../app/data/projects.ts";

// pictures that follow each other share a row until their widths add up to this many times its height: two landscape ones
const ROW = 3.6;
// the name of this colour profile, as it is written inside a photo
const DISPLAY_P3 = Buffer.from("Display P3", "utf16le").swap16();

const run = (command, ...args) => execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
const ffmpeg = (...args) => run("ffmpeg", "-v", "error", "-y", ...args);
const ratio = (media) => media.reduce((sum, m) => sum + m.w / m.h, 0);

function sizeOf(file) {
  const args = ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0"];
  const [w, h] = run("ffprobe", ...args, file).split(",").map(Number);
  return { w, h };
}

function sync({ id, url }) {
  const clone = mkdtempSync(join(tmpdir(), `${id}-`));
  run("git", "clone", "--quiet", "--depth", "1", url, clone);
  const from = join(clone, "portfolio");
  const to = `public/pages/${id}`;
  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });

  function copyMedia(href, caption) {
    const file = join(from, href);
    const ext = extname(file);
    const name = basename(file, ext);
    const src = `/pages/${id}/${name}`;
    if (ext === ".svg") {
      const svg = readFileSync(file, "utf8");
      const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(/[ ,]+/).map(Number);
      // without the white rectangle behind it, a diagram sits on the glass
      writeFileSync(`${to}/${name}.svg`, svg.replace(new RegExp(`<rect width="${w}" height="${h}"[^>]*/>\n?`), ""));
      return { src: `${src}.svg`, w, h, caption };
    }
    if (ext === ".mp4") {
      copyFileSync(file, `${to}/${name}.mp4`);
      ffmpeg("-i", file, "-frames:v", "1", "-vf", "scale='min(960,iw)':-2", "-quality", "76", `${to}/${name}-poster.webp`);
      return { src: `${src}.mp4`, ...sizeOf(file), caption };
    }
    // ffmpeg drops the profile, and the colours of these photos (many phones take them) would come out washed out
    if (readFileSync(file).includes(DISPLAY_P3)) throw new Error(`${id}: ${href} is in Display P3, convert it to sRGB first`);
    ffmpeg("-i", file, "-vf", "scale='min(2000,iw)':'min(2000,ih)':force_original_aspect_ratio=decrease", "-quality", "78", `${to}/${name}.webp`);
    ffmpeg("-i", file, "-vf", "scale='min(960,iw)':-2", "-quality", "76", `${to}/${name}-small.webp`);
    return { src, ...sizeOf(`${to}/${name}.webp`), caption };
  }

  const marked = new Marked({
    renderer: {
      link({ href, tokens }) {
        if (!/^https?:/.test(href) && !existsSync(join(from, href.split("#")[0]))) throw new Error(`${id}: ${href} leads nowhere`);
        const target = new URL(href, `${url}/blob/main/portfolio/`);
        return `<a href="${target}" target="_blank" rel="noopener noreferrer">${this.parser.parseInline(tokens)}</a>`;
      },
      image({ href }) {
        throw new Error(`${id}: ${href} must be alone in its paragraph`);
      },
    },
  });

  const [, head, body] = readFileSync(join(from, "README.md"), "utf8").match(/^---\n(.*?)\n---\n(.*)$/s);
  const meta = Object.fromEntries(
    head.split("\n").map((line) => {
      const [, key, value] = line.match(/^(\w+): *(.*)$/);
      return [key, value.startsWith("[") ? value.slice(1, -1).split(/, */) : value.replace(/^"(.*)"$/, "$1")];
    }),
  );

  const sections = [];
  for (const token of marked.lexer(body)) {
    if (token.type === "space") continue;
    if (token.type === "heading" && token.depth === 2) {
      sections.push({ id: token.text.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title: token.text, parts: [] });
      continue;
    }
    const { parts } = sections.at(-1);
    const inline = token.type === "paragraph" ? token.tokens.filter((t) => t.raw.trim()) : [];
    if (inline.length && inline.every((t) => t.type === "image" || (t.type === "link" && t.href.endsWith(".mp4")))) {
      for (const { href, text } of inline) {
        const media = copyMedia(href, text);
        const row = parts.at(-1)?.media;
        if (row && ratio([...row, media]) <= ROW) row.push(media);
        else parts.push({ media: [media] });
      }
      continue;
    }
    // a paragraph that is only bold text is a title
    if (inline.length === 1 && inline[0].type === "strong") Object.assign(token, { type: "heading", depth: 3, tokens: inline[0].tokens });
    const html = marked.parser([token]);
    if (parts.at(-1)?.html) parts.at(-1).html += html;
    else parts.push({ html });
  }

  const shown = sections.flatMap((s) => s.parts.flatMap((p) => p.media ?? []));
  const heroSrc = `/pages/${id}/${basename(meta.hero, extname(meta.hero))}`;
  const hero = shown.find((m) => m.src === heroSrc) ?? copyMedia(meta.hero, meta.title);
  // the picture that LinkedIn, Discord... show with a link to the page: whole, on the proportions they all use
  ffmpeg("-i", join(from, meta.hero), "-vf", "scale=1200:630:force_original_aspect_ratio=decrease,pad=1200:630:-1:-1:color=0x07060d", "-q:v", "4", `${to}/preview.jpg`);

  writeFileSync(`app/data/pages/${id}.json`, `${JSON.stringify({ ...meta, hero, sections }, null, 2)}\n`);
  rmSync(clone, { recursive: true });
  console.log(`${id}: ${sections.length} sections, ${shown.length} pictures and videos, updated ${meta.updated}`);
}

projects.filter((p) => p.page).forEach(sync);
