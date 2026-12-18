import { Link } from "react-router";
import type { Route } from "./+types/about";

export const meta: Route.MetaFunction = () => [
  { title: "About - OxoGhost" },
  { name: "description", content: "Arlen Ghost: kernel and OS development, low-level programming, and Kira Linux." },
];

const AWAY = ["Music", "Logic video games", "Simracing", "Cycling, badminton, CrossFit", "Messing with my 3D printer"];

const SKILLS = ["C", "C++", "x86 / RISC-V asm", "Shell", "Python", "QML / Qt", "TypeScript", "JavaScript", "HTML / CSS"];

export default function About() {
  return (
    <section>
      <h1 className="page-title">About me</h1>
      <p className="mt-3 max-w-[68ch] text-[17.5px] leading-relaxed text-fg-2">
        I'm a CS student focused on <em className="hl">kernel and OS development</em>, <em className="hl">low-level programming</em> and
        building things <em className="hl">from scratch</em>. I'm especially drawn to the firmware/hardware handoff: writing bootloaders
        that take a machine from power-on to a running kernel, with nothing there to begin with.
      </p>

      <div className="mt-7 grid items-start gap-7 md:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <div className="grid gap-6 [&>section+section]:border-t [&>section+section]:border-edge [&>section+section]:pt-6">
          <section className="grid max-w-[66ch] gap-3 text-fg-2">
            <h2 className="section-title mb-0 text-fg">Background</h2>
            <p>
              I started by customizing and jailbreaking iPhones, then moved to Linux, and to high and low-level programming. That habit
              of taking things apart to see how they work led me to computer science.
            </p>
            <p>
              Today I study CS in Paris and build Kira Linux, a rolling-release, developer-oriented Linux distribution made from the
              ground up: shinigami, a Linux kernel fork built with clang/LLVM and ThinLTO; flux, a package manager I wrote in C, with a
              signed binary cache; a musl, BusyBox and runit base; and The Line, my own desktop shell on Hyprland and Quickshell. I've
              also started writing a UEFI bootloader from scratch, x86_64 for now, with BIOS and RISC-V planned if it pans out.
            </p>
            <p>I like projects where correctness, performance and getting your hands dirty all matter.</p>
          </section>
          <section>
            <h2 className="section-title">What I enjoy working on</h2>
            <ul className="list max-w-[66ch]">
              <li>My own Linux distribution, Kira Linux, from kernel to package manager, init and desktop</li>
              <li>Bootloaders and firmware-level code: the handoff from UEFI or BIOS to a running kernel</li>
              <li>Kernel-level code: memory management, drivers, schedulers</li>
              <li>How the OS and the hardware meet at the assembly level</li>
              <li>Tools that automate the repetitive parts of real problems</li>
              <li>Digging into source code and specs to learn new ways of doing things</li>
            </ul>
          </section>
          <section>
            <h2 className="section-title">What I'm looking for</h2>
            <ul className="list max-w-[66ch]">
              <li>Real projects in kernel development, bootloader and firmware engineering, systems or embedded work</li>
              <li>Engineers with more experience to learn from, and stronger foundations</li>
              <li>Problems where performance and correctness are not negotiable</li>
            </ul>
            <p className="mt-3.5 max-w-[66ch] text-fg-2">
              If my profile could match your team or project,{" "}
              <Link to="/contact" className="border-b border-current text-accent">reach out</Link>. I'm always open to learning and
              collaborating.
            </p>
          </section>
        </div>

        <div className="grid gap-3.5">
        <aside className="pane grid gap-5 p-5 [&>section+section]:border-t [&>section+section]:border-edge [&>section+section]:pt-5">
          <section>
            <h2 className="section-title">Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {SKILLS.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </section>
          <section>
            <h2 className="section-title">How I work</h2>
            <ul className="list text-[14.5px]">
              <li>I read the documentation and the source</li>
              <li>Start simple, measure, improve</li>
              <li>Clear code, small steps you can follow</li>
            </ul>
          </section>
        </aside>
        <aside className="pane p-5">
          <h2 className="section-title">Away from the terminal</h2>
          <ul className="list text-[14.5px]">
            {AWAY.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </aside>
        </div>
      </div>
    </section>
  );
}
