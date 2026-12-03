import { Section } from "@/components/layout/section";
import { profile } from "@/data/profile";

const notes = [
  {
    index: "01",
    title: "Make it legible.",
    body: "A service the next engineer cannot understand is a liability, even if it passes tests.",
  },
  {
    index: "02",
    title: "Keep data honest.",
    body: "Schemas, constraints, and queries are product decisions. Treat them that way.",
  },
  {
    index: "03",
    title: "Ship without drama.",
    body: "A release should be a routine event. Boring deploys are a feature.",
  },
] as const;

const domains = [
  "Healthcare technology",
  "Enterprise delivery",
  "Product engineering",
] as const;

export function ProfileSection() {
  return (
    <Section
      id="profile"
      index="01"
      title="The short version"
      description="What I do, how I think about it, and where the work has happened."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="display max-w-[18ch] text-[clamp(1.9rem,3.2vw,3rem)] text-balance">
            Most of the value in backend work is invisible when it is done well.
          </p>

          <div className="mt-8 max-w-[58ch] space-y-5 text-[0.95rem] leading-relaxed text-ink-soft">
            <p>
              I work on the service layer, the data model, and the release path.
              The goal is software another engineer can pick up without a tour,
              and that someone on support can reason about without a whiteboard.
            </p>
            <p>
              My experience is concentrated in Java and Spring Boot, building
              microservices for data-heavy products. The last few years have
              been in healthcare technology, where edge cases have names and a
              bad release has a cost.
            </p>
            <p>
              I care about clear contracts between services, SQL that stays fast
              as tables grow, and deploys that are boring in the best way.
            </p>
          </div>

          <figure className="mt-10 border-l-2 border-signal pl-5">
            <blockquote className="max-w-[46ch] font-display text-lg leading-snug tracking-[-0.015em] text-ink">
              &ldquo;{profile.summary}&rdquo;
            </blockquote>
            <figcaption className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
              Tarun Kumar / LinkedIn summary
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-5">
          <p className="eyebrow text-muted-foreground">Operating notes</p>
          <ol className="mt-4">
            {notes.map((note) => (
              <li key={note.index} className="border-t border-line py-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.65rem] tabular-nums text-signal-deep">
                    {note.index}
                  </span>
                  <h3 className="font-display text-xl tracking-[-0.02em]">
                    {note.title}
                  </h3>
                </div>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-muted-foreground">
                  {note.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 border-t border-line pt-5">
            <p className="eyebrow text-muted-foreground">Domains</p>
            <ul className="mt-3 space-y-1.5">
              {domains.map((domain) => (
                <li
                  key={domain}
                  className="flex items-center gap-2 text-sm text-ink-soft"
                >
                  <span
                    className="size-1 rounded-full bg-signal"
                    aria-hidden="true"
                  />
                  {domain}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
