export type Project = {
  id: string;
  name: string;
  line: string;
  tags: string[];
  url: string;
  // when the repository was created on GitHub (MarkPoll: when it joined this site)
  date: string;
  // it has a page here, made from the portfolio folder of its repository (npm run sync)
  page?: true;
  // "pixel" pictures are tiny and shown at exactly twice their size, "natural" ones at their own size
  img?: { src: string; w: number; h: number; alt?: string; fit?: "pixel" | "natural" };
};

const GH = "https://github.com/OxoGhost01/";

// shown first, in this order; everything else follows, newest first
export const PINNED = ["rv64-cpu", "kira-linux", "the-line", "kira", "wordeule", "hexaplayer", "markpoll"];

const ALL: Project[] = [
  {
    id: "rv64-cpu", name: "rv64-cpu", date: "2027-01-02", url: GH + "rv64-cpu", tags: ["Verilog", "C++", "Python"], page: true,
    line: "A 64-bit RISC-V CPU I designed from scratch on an FPGA. It boots KIRA, my own kernel.",
    img: { src: "/pages/rv64-cpu/plugged-2-small.webp", w: 960, h: 720, alt: "The FPGA board of the project, its LEDs lit" },
  },
  {
    id: "kira-linux", name: "Kira Linux", date: "2026-05-02", url: "https://kira-linux.com", tags: ["C", "Shell", "QML"],
    line: "A Linux distribution you actually understand. Kernel fork, package manager and desktop, all my own.",
    img: { src: "/images/projects/kira-linux.webp", w: 172, h: 256, alt: "The Kira Linux logo", fit: "natural" },
  },
  {
    id: "the-line", name: "The Line", date: "2026-05-02", url: "https://github.com/shinigami-os/the-line", tags: ["QML", "C++", "Lua"],
    line: "A desktop shell built on one line. No dock, no taskbar: tiles that grow into panels.",
    img: { src: "/images/projects/the-line.webp", w: 1440, h: 810 },
  },
  {
    id: "kira", name: "KIRA", date: "2026-03-04", url: GH + "KIRA", tags: ["C", "Assembly"],
    line: "Kernel In RISC-V Architecture: bootloader, memory, interrupts and scheduling, from scratch.",
    img: { src: "/images/projects/KIRA.webp", w: 149, h: 134, fit: "pixel" },
  },
  {
    id: "wordeule", name: "WORDEULE", date: "2026-10-21", url: "https://wordeule.oxoghost.dev/", tags: ["React", "JavaScript"],
    line: "Wordle, except it's WORDEULE. (way better)",
    img: { src: "/images/projects/WORDEULE.webp", w: 641, h: 642 },
  },
  {
    id: "hexaplayer", name: "HexaPlayer", date: "2026-02-26", url: GH + "HexaPlayer", tags: ["Kotlin"],
    line: "Local music player for Android.",
    img: { src: "/images/projects/hexaplayer.webp", w: 105, h: 98, alt: "The HexaPlayer logo", fit: "pixel" },
  },
  {
    id: "markpoll", name: "MarkPoll", date: "2026-04-20", url: "https://markpoll.oxoghost.dev/", tags: ["TypeScript"],
    line: "Polls that live inside your README.",
    img: { src: "/images/projects/markpoll.webp", w: 454, h: 348 },
  },
  {
    id: "rinne", name: "Rinne", date: "2026-12-07", url: "https://github.com/shinigami-os/the-line-rinne", tags: ["C++", "Qt"],
    line: "Conway's Game of Life as an interactive wallpaper, one world across every screen.",
    img: { src: "/images/projects/rinne.gif", w: 560, h: 496, alt: "Rinne running: cells of the Game of Life being born and dying" },
  },
  {
    id: "hexapic", name: "HexaPic", date: "2026-03-22", url: GH + "HexaPic", tags: ["Kotlin"],
    line: "Simple gallery app for Android.",
    img: { src: "/images/projects/hexapic.webp", w: 1024, h: 1024 },
  },
  {
    id: "fastq", name: "FastQ", date: "2026-03-02", url: "https://fastq.oxoghost.dev/", tags: ["C"],
    line: "Ultra-fast job queue written in C.",
    img: { src: "/images/projects/fastq.webp", w: 429, h: 378 },
  },
  {
    id: "cnr", name: "Clash Not Royal", date: "2026-02-03", url: GH + "Clash-Not-Royal", tags: ["Python"],
    line: "A small game made to learn MongoDB.",
    img: { src: "/images/projects/cnr.webp", w: 435, h: 306 },
  },
  {
    id: "hexamove", name: "HexaMove", date: "2026-01-11", url: GH + "HexaMove", tags: ["TypeScript"],
    line: "Play the Tic-Tak game online.",
  },
  {
    id: "labyrinth", name: "Echoes of the Cretan Labyrinth", date: "2025-12-19", url: GH + "Echoes-of-the-Cretan-Labyrinth", tags: ["Python"],
    line: "A very hard maze game made with pygame.",
    img: { src: "/images/projects/maze.webp", w: 320, h: 224 },
  },
  {
    id: "spotishit", name: "Spotishit", date: "2025-12-17", url: GH + "SpotiShit", tags: ["Python", "HTML"],
    line: "Shows the song currently playing on Spotify.",
    img: { src: "/images/projects/spotishit.webp", w: 764, h: 726 },
  },
  {
    id: "troller", name: "Troller", date: "2025-12-15", url: GH + "troller_bot", tags: ["Python"],
    line: "A Discord bot made to troll people in my class.",
    img: { src: "/images/projects/troller.webp", w: 256, h: 256 },
  },
  {
    id: "portfolio", name: "Portfolio", date: "2025-11-24", url: GH + "Portfolio", tags: ["TypeScript"],
    line: "This website, built with React and TypeScript.",
    img: { src: "/images/projects/portfolio.webp", w: 1074, h: 930 },
  },
  {
    id: "streaming", name: "Little streaming website", date: "2025-11-21", url: GH + "Clone_YTS_But_Strange", tags: ["JavaScript", "TypeScript"],
    line: "My first full-stack website, backend and frontend.",
  },
  {
    id: "checkers", name: "Checkers in Python", date: "2025-11-14", url: GH + "Checkers-Game-in-Python", tags: ["Python"],
    line: "A full checkers game in pygame, every rule included.",
    img: { src: "/images/projects/dames.webp", w: 801, h: 636 },
  },
  {
    id: "trackmanai", name: "TrackmanAI", date: "2025-10-21", url: GH + "TrackmanAI", tags: ["Python", "AngelScript"],
    line: "A deep reinforcement learning agent that learns to drive in TrackMania Nations Forever.",
    img: { src: "/images/projects/trackmanai.webp", w: 1440, h: 782 },
  },
  {
    id: "tictactoe-c", name: "Tic Tac Toe in C", date: "2025-01-27", url: GH + "Tic-Tac-Toe-in-C", tags: ["C"],
    line: "Simple terminal tic tac toe written in C.",
    img: { src: "/images/projects/tictactoe_c.webp", w: 389, h: 348 },
  },
  {
    id: "dll", name: "Double Chained Lists in C", date: "2024-12-11", url: GH + "double_chained_lists", tags: ["C"],
    line: "A simple doubly linked list implementation in C.",
    img: { src: "/images/projects/chained_lists.webp", w: 366, h: 366 },
  },
  {
    id: "hokito", name: "Hokito", date: "2024-09-25", url: GH + "Hokito_python", tags: ["Python"],
    line: "The Hokito board game in pygame, solo or local multiplayer.",
    img: { src: "/images/projects/hokito.webp", w: 839, h: 872 },
  },
  {
    id: "chess", name: "Chess in Python", date: "2024-08-01", url: GH + "Chess_in_python", tags: ["Python"],
    line: "Unfinished chess in pygame. Too lazy to implement check logic.",
    img: { src: "/images/projects/chess.webp", w: 402, h: 432 },
  },
];

const pinRank = (p: Project) => {
  const i = PINNED.indexOf(p.id);
  return i < 0 ? PINNED.length : i;
};

export const projects = [...ALL].sort((a, b) => pinRank(a) - pinRank(b) || b.date.localeCompare(a.date));

export const isPinned = (p: Project) => PINNED.includes(p.id);

export const hostOf = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/^github\.com\//, "").replace(/\/$/, "");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const monthOf = (date: string) => `${MONTHS[Number(date.slice(5, 7)) - 1]} ${date.slice(0, 4)}`;
export const dayOf = (date: string) => monthOf(date).replace(" ", ` ${Number(date.slice(8))}, `);
