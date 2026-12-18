import { useState, type FormEvent, type ReactNode } from "react";
import { Check, Copy, FileDown, Github, Info, Linkedin, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import type { Route } from "./+types/contact";

export const meta: Route.MetaFunction = () => [
  { title: "Contact - OxoGhost" },
  { name: "description", content: "Write to Arlen Ghost about a project, an opportunity or Kira Linux." },
];

const WEB3FORMS_KEY = "1bf1f1ce-5238-4194-8077-a462e31a21cc";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }, () => {});
  };
  const Icon = copied ? Check : Copy;
  return (
    <button type="button" className="btn btn-sm" onClick={copy} aria-label={`Copy ${text}`}>
      <Icon className="size-3.5" strokeWidth={1.8} aria-hidden="true" />
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function Row({ icon, label, children, action }: { icon: ReactNode; label: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-1.5 py-3 [&+&]:border-t [&+&]:border-edge">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-edge bg-glass text-fg-2">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="label">{label}</div>
        <div className="mt-1.5 font-medium [overflow-wrap:anywhere]">{children}</div>
      </div>
      {action}
    </div>
  );
}

const linkClass = "border-b border-edge-hi transition-colors hover:border-accent";
const icon = "size-[17px]";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", WEB3FORMS_KEY);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section>
      <h1 className="page-title">Contact</h1>
      <p className="lede">Write to me about a project, an opportunity or Kira Linux.</p>

      <div className="mt-6 grid gap-3.5 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <form className="pane flex flex-col gap-3.5 p-5" onSubmit={send}>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div className="field">
              <label htmlFor="f-name">Your name</label>
              <input id="f-name" name="name" required placeholder="Ada Lovelace" autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-subject">Subject</label>
            <input id="f-subject" name="subject" required placeholder="Internship, collaboration, a question" />
          </div>
          <div className="field flex-1 grid-rows-[auto_1fr]">
            <label htmlFor="f-message">Message</label>
            <textarea id="f-message" name="message" required placeholder="Write your message" className="h-full" />
          </div>
          <button type="submit" className="btn btn-primary mt-0.5 w-full" disabled={status === "sending"}>
            <Send className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          {(status === "sent" || status === "error") && (
            <p role="status" className="flex items-start gap-2 text-[13.5px] text-fg-2">
              <Info className="mt-[3px] size-4 shrink-0 text-accent" strokeWidth={1.8} aria-hidden="true" />
              {status === "sent"
                ? "Message sent. Thank you, I'll answer from contact@oxoghost.dev."
                : "The message could not be sent. Try again, or write to contact@oxoghost.dev directly."}
            </p>
          )}
        </form>

        <aside className="pane flex flex-col justify-between px-2 py-1">
          <Row icon={<Mail className={icon} strokeWidth={1.8} />} label="Email" action={<CopyButton text="contact@oxoghost.dev" />}>
            <a href="mailto:contact@oxoghost.dev" className={linkClass}>contact@oxoghost.dev</a>
          </Row>
          <Row icon={<MessageCircle className={icon} strokeWidth={1.8} />} label="Discord" action={<CopyButton text="arlen_ghost" />}>
            arlen_ghost
          </Row>
          <Row icon={<Github className={icon} strokeWidth={1.8} />} label="GitHub">
            <a href="https://github.com/OxoGhost01" target="_blank" rel="noopener noreferrer" className={linkClass}>OxoGhost01</a>
          </Row>
          <Row icon={<Linkedin className={icon} strokeWidth={1.8} />} label="LinkedIn">
            <a href="https://www.linkedin.com/in/timoth%C3%A9e-gauchez-ba6990335/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              View my profile
            </a>
          </Row>
          <Row icon={<FileDown className={icon} strokeWidth={1.8} />} label="CV">
            <a href="/CV-ArlenGhost-en.pdf" download className={linkClass}>English</a>
            <span className="mx-1.5 text-fg-3">/</span>
            <a href="/CV-ArlenGhost-fr.pdf" download className={linkClass}>Français</a>
          </Row>
          <Row icon={<MapPin className={icon} strokeWidth={1.8} />} label="Location">
            Paris, France
          </Row>
        </aside>
      </div>
    </section>
  );
}
