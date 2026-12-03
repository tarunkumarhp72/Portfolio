import * as React from "react";
import { ArrowUpRight, Check, FileText, Send } from "lucide-react";

import { CopyButton } from "@/components/animate-ui/components/buttons/copy";
import { Reveal } from "@/components/motion/reveal";
import { GitHubMark, GmailMark, LinkedInMark } from "@/components/ui/brand-icons";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { profile } from "@/data/profile";
import { useLocalTime } from "@/hooks/use-local-time";
import { cn } from "@/lib/utils";

const TOPICS = [
  "Backend Engineering",
  "AI Voice / LLM",
  "Full-Stack SaaS",
  "Collaboration",
] as const;

export function ContactSection({
  onOpenResume,
}: {
  onOpenResume: () => void;
}) {
  const time = useLocalTime();
  const [name, setName] = React.useState("");
  const [topic, setTopic] = React.useState<string>(TOPICS[0]);
  const [message, setMessage] = React.useState("");
  const [sentNotice, setSentNotice] = React.useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `[${topic}] Portfolio Inquiry${name ? ` from ${name}` : ""}`,
    );
    const body = encodeURIComponent(
      `${message.trim() || "Hi Tarun, I'd like to connect regarding a project/role."}\n\n— ${name || "Visitor"}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 3000);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-24 sm:px-6 lg:px-8 lg:pb-16"
    >
      <div className="relative overflow-hidden rounded-md border border-night-line bg-night px-6 py-12 text-night-ink sm:px-10 sm:py-16 lg:px-14 lg:py-18">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #e9eae2 1px, transparent 1px), linear-gradient(to bottom, #e9eae2 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
          aria-hidden="true"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-line pb-4">
            <p className="eyebrow text-night-muted">
              06 / Contact
            </p>
            <p className="eyebrow text-night-muted">
              {profile.shortLocation} &mdash; {time} IST
            </p>
          </div>

          <Reveal>
            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <h2
                  id="contact-title"
                  className="display max-w-[16ch] text-[clamp(2.1rem,4.4vw,3.75rem)] text-balance text-night-ink"
                >
                  Building something in{" "}
                  <span className="text-night-signal">Python, AI, or SaaS?</span>
                </h2>

                <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-night-muted">
                  Open to Python backend engineering roles, FastAPI/Django
                  architectures, real-time AI voice systems, and high-impact
                  full-stack builds.
                </p>

                <div className="mt-6 inline-flex flex-wrap items-center gap-2.5 rounded-sm border border-night-line bg-night-raised px-3.5 py-2">
                  <GmailMark className="size-4 shrink-0" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-mono text-xs text-night-ink transition-colors hover:text-night-signal sm:text-sm"
                  >
                    {profile.email}
                  </a>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <CopyButton
                        content={profile.email}
                        ariaLabel="Copy email address"
                        variant="outline"
                        size="xs"
                        className="border-night-line bg-transparent text-night-ink hover:border-night-ink hover:bg-night [&_svg]:text-night-muted"
                      />
                    </TooltipTrigger>
                    <TooltipContent side="top">Copy email</TooltipContent>
                  </Tooltip>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href={profile.linkedIn}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile group inline-flex min-h-10 items-center gap-2 rounded-sm border border-night-line bg-night-raised px-4 text-xs font-medium text-night-ink hover:border-night-ink"
                  >
                    <LinkedInMark className="size-3.5 text-[#0A66C2]" />
                    LinkedIn
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <a
                    href={profile.githubReposUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile group inline-flex min-h-10 items-center gap-2 rounded-sm border border-night-line bg-night-raised px-4 text-xs font-medium text-night-ink hover:border-night-ink"
                  >
                    <GitHubMark className="size-3.5 text-night-signal" />
                    GitHub ({profile.repoCount})
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="btn-tactile inline-flex min-h-10 items-center gap-2 rounded-sm border border-night-line bg-night-raised px-4 text-xs font-medium text-night-ink hover:border-night-ink"
                  >
                    <FileText className="size-3.5 text-night-signal" />
                    View / Print Resume
                  </button>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="rounded-md border border-night-line bg-night-raised p-5 sm:p-6 lg:col-span-6"
              >
                <p className="eyebrow text-night-muted">Quick Inquiry Composer</p>

                <div className="mt-4">
                  <span className="block font-mono text-[0.625rem] uppercase tracking-[0.1em] text-night-muted">
                    Topic
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {TOPICS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={cn(
                          "btn-tactile rounded-xs border px-2.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.06em]",
                          topic === item
                            ? "border-night-signal bg-night-signal/15 text-night-ink"
                            : "border-night-line bg-night text-night-muted hover:text-night-ink",
                        )}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[0.625rem] uppercase tracking-[0.1em] text-night-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex / Hiring Team"
                    className="mt-1.5 h-10 w-full rounded-sm border border-night-line bg-night px-3 text-sm text-night-ink outline-none placeholder:text-night-muted/60 focus:border-night-signal"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[0.625rem] uppercase tracking-[0.1em] text-night-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, system scope, or project timeline..."
                    className="mt-1.5 w-full rounded-sm border border-night-line bg-night p-3 text-sm text-night-ink outline-none placeholder:text-night-muted/60 focus:border-night-signal"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="btn-tactile inline-flex min-h-10 items-center gap-2 rounded-sm bg-night-ink px-5 text-xs font-medium text-night hover:bg-white"
                  >
                    {sentNotice ? (
                      <>
                        <Check className="size-3.5 text-live" />
                        Opening Email Draft...
                      </>
                    ) : (
                      <>
                        <Send className="size-3.5" />
                        Send via Email App
                      </>
                    )}
                  </button>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-night-muted">
                    {profile.email}
                  </span>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-b border-line py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
          &copy; {new Date().getFullYear()} {profile.name} (@{profile.handle})
        </p>
        <p className="max-w-[56ch] font-mono text-[0.65rem] leading-relaxed uppercase tracking-[0.1em] text-muted-foreground">
          {profile.sourceNote}
        </p>
      </div>
    </section>
  );
}
