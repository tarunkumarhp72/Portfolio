import { ArrowUpRight } from "lucide-react";

import { CopyButton } from "@/components/animate-ui/components/buttons/copy";
import { Reveal } from "@/components/motion/reveal";
import { useLocalTime } from "@/hooks/use-local-time";
import { profile } from "@/data/profile";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function ContactSection() {
  const time = useLocalTime();

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 pb-6 lg:scroll-mt-8"
    >
      <div className="relative overflow-hidden bg-night px-6 py-12 text-night-ink sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #e9eae2 1px, transparent 1px), linear-gradient(to bottom, #e9eae2 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          aria-hidden="true"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-line pb-4">
            <p className="eyebrow flex items-center gap-2 text-night-muted">
              <span className="size-1.5 rounded-full bg-night-signal" aria-hidden="true" />
              06 / Contact
            </p>
            <p className="eyebrow text-night-muted">Noida, IN &mdash; {time} IST</p>
          </div>

          <Reveal>
            <h2
              id="contact-title"
              className="display mt-10 max-w-[16ch] text-[clamp(2.2rem,5vw,4.5rem)] text-balance text-night-ink"
            >
              Have a system worth getting{" "}
              <span className="text-night-signal">right?</span>
            </h2>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
              <p className="max-w-[46ch] text-[0.95rem] leading-relaxed text-night-muted lg:col-span-7">
                I&rsquo;m always interested in conversations about backend
                architecture, data-heavy systems, and the unglamorous work that
                keeps them running. LinkedIn is the fastest way to reach me.
              </p>

              <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 bg-night-ink px-5 py-3 text-sm font-medium text-night transition-colors hover:bg-white"
                >
                  Message on LinkedIn
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <div className="flex items-center gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <CopyButton
                        content={profile.linkedIn}
                        ariaLabel="Copy LinkedIn profile URL"
                        variant="outline"
                        size="sm"
                        className="border-night-line bg-transparent text-night-ink hover:border-night-ink hover:bg-night-raised [&_svg]:text-night-muted"
                      />
                    </TooltipTrigger>
                    <TooltipContent side="top">
                      Copy profile URL
                    </TooltipContent>
                  </Tooltip>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-night-muted">
                    Copy link
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-b border-line py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
          &copy; {new Date().getFullYear()} Tarun Kumar
        </p>
        <p className="max-w-[54ch] font-mono text-[0.65rem] leading-relaxed uppercase tracking-[0.1em] text-muted-foreground">
          {profile.sourceNote}
        </p>
      </div>
    </section>
  );
}
