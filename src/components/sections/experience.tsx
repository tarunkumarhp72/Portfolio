import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { experience, profile } from "@/data/profile";

export function ExperienceSection() {
  const timelineRef = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <Section
      id="experience"
      index="02"
      title="Where I've worked"
      description="Seven years across product teams, enterprise delivery, and healthcare technology."
    >
      <div ref={timelineRef} className="relative">
        <div
          className="absolute top-0 left-[0.3rem] h-full w-px bg-line md:left-[10rem]"
          aria-hidden="true"
        >
          <motion.div
            className="h-full w-full origin-top bg-signal"
            style={{ scaleY: reduceMotion ? 1 : scaleY }}
          />
        </div>

        <ol className="space-y-12 md:space-y-16">
          {experience.map((company) => (
            <li
              key={company.name}
              className="relative grid gap-4 pl-7 md:grid-cols-[9rem_1fr] md:gap-10 md:pl-0"
            >
              <div className="md:pr-6 md:text-right">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-signal-deep">
                  {company.period}
                </p>
                {company.location && (
                  <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
                    {company.location}
                  </p>
                )}
              </div>

              <div className="relative md:pl-10">
                <span
                  className="absolute top-1.5 -left-[1.45rem] size-2 rounded-full bg-signal outline-2 outline-paper md:-left-[1.5rem]"
                  aria-hidden="true"
                />

                <h3 className="font-display text-2xl tracking-[-0.025em] sm:text-3xl">
                  {company.name}
                </h3>

                {company.summary && (
                  <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
                    {company.summary}
                  </p>
                )}

                <ul className="mt-5 space-y-0">
                  {company.roles.map((role) => (
                    <li
                      key={`${company.name}-${role.title}`}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line py-2.5"
                    >
                      <span className="text-sm font-medium text-ink">
                        {role.title}
                      </span>
                      <span className="font-mono text-[0.6875rem] tabular-nums text-muted-foreground">
                        {role.period}
                      </span>
                      {role.note && (
                        <span className="w-full text-xs text-muted-foreground">
                          {role.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>

                {company.stack && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {company.stack.map((item) => (
                      <Badge
                        key={item}
                        variant="outline"
                        className="rounded-sm border-line bg-transparent px-2 py-0.5 font-mono text-[0.625rem] tracking-[0.08em] text-muted-foreground uppercase"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-12 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[52ch] text-xs leading-relaxed text-muted-foreground">
          Full dates, recommendations, and the complete history are on LinkedIn.
        </p>
        <a
          href={profile.linkedIn}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-signal-deep"
        >
          View LinkedIn
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </Section>
  );
}
