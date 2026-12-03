import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/layout/section";
import { profile, workNotes } from "@/data/profile";

export function WorkSection() {
  return (
    <Section
      id="work"
      index="03"
      title="Work in context"
      description="Where the engineering has happened. Public case studies are limited by client confidentiality."
    >
      <ol>
        {workNotes.map((note) => (
          <li
            key={note.index}
            className="group relative -mx-3 border-t border-line px-3 transition-colors hover:bg-paper-raised/60"
          >
            <span
              className="absolute top-0 left-0 h-full w-px bg-signal opacity-0 transition-opacity group-hover:opacity-100"
              aria-hidden="true"
            />

            <div className="grid gap-4 py-7 md:grid-cols-12 md:gap-8 md:py-9">
              <div className="md:col-span-1">
                <span className="font-mono text-[0.6875rem] tabular-nums text-signal-deep">
                  {note.index}
                </span>
              </div>

              <div className="md:col-span-4">
                <div className="flex items-start gap-2">
                  <h3 className="font-display text-2xl leading-tight tracking-[-0.025em] transition-transform duration-300 group-hover:translate-x-0.5">
                    {note.title}
                  </h3>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-signal-deep opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <p className="mt-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
                  {note.context} / {note.period}
                </p>
              </div>

              <p className="max-w-[54ch] text-sm leading-relaxed text-ink-soft md:col-span-5">
                {note.summary}
              </p>

              <div className="md:col-span-2">
                <p className="font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground">
                  {note.focus.join(" / ")}
                </p>
              </div>
            </div>

            <p className="pb-4 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-muted-foreground md:pl-[8.333%]">
              {note.caveat}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[48ch] text-sm leading-relaxed text-muted-foreground">
          The deeper details are a conversation, not a page.
        </p>
        <a
          href={profile.linkedIn}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-signal-deep"
        >
          Start on LinkedIn
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </Section>
  );
}
