import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Briefcase, Building2, MapPin } from "lucide-react";

import { Section } from "@/components/layout/section";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { Badge } from "@/components/ui/badge";
import { LinkedInMark } from "@/components/ui/brand-icons";
import { experience, profile } from "@/data/profile";

export function ExperienceSection() {
  const timelineRef = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <Section
      id="experience"
      index="03"
      title="Work Experience"
      description="Progression from Python trainee to Software Engineer shipping production backends in Mohali."
    >
      <div ref={timelineRef} className="relative">
        <div
          className="absolute top-0 left-[0.3rem] h-full w-px bg-line md:left-[10.5rem]"
          aria-hidden="true"
        >
          <motion.div
            className="h-full w-full origin-top bg-signal"
            style={{ scaleY: reduceMotion ? 1 : scaleY }}
          />
        </div>

        <div className="space-y-12">
          {experience.map((company) => (
            <div key={company.name} className="space-y-10">
              <div className="relative grid gap-4 pl-7 md:grid-cols-[9.5rem_1fr] md:gap-10 md:pl-0">
                <div className="md:pr-6 md:text-right">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-signal-deep">
                    {company.period}
                  </p>
                  <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted-foreground">
                    {company.totalDuration}
                  </p>
                </div>

                <div className="relative md:pl-10">
                  <span
                    className="absolute top-2 -left-[1.45rem] size-2 rounded-xs bg-signal md:-left-[1.5rem]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="inline-flex items-center gap-2 font-display text-2xl tracking-[-0.025em] sm:text-3xl">
                      <Building2 className="size-5 shrink-0 text-signal-deep" aria-hidden="true" />
                      <span>{company.name}</span>
                    </h3>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground">
                      <MapPin className="size-3 shrink-0 text-signal-deep" aria-hidden="true" />
                      {company.mode} · {company.location}
                    </span>
                  </div>

                  <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-ink-soft">
                    {company.summary}
                  </p>
                </div>
              </div>

              <StaggerGroup className="space-y-8">
                {company.roles.map((role) => (
                  <StaggerItem key={`${company.name}-${role.title}`}>
                    <div className="relative grid gap-3 pl-7 md:grid-cols-[9.5rem_1fr] md:gap-10 md:pl-0">
                      <div className="md:pr-6 md:text-right">
                        <p className="font-mono text-[0.65rem] tabular-nums uppercase tracking-[0.1em] text-ink-soft">
                          {role.period}
                        </p>
                        <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted-foreground">
                          {role.duration}
                        </p>
                      </div>

                      <div className="relative md:pl-10">
                        <span
                          className="absolute top-2 -left-[1.42rem] size-2 rounded-xs border border-signal bg-paper md:-left-[1.48rem]"
                          aria-hidden="true"
                        />

                        <div className="rounded-md border border-line bg-paper-raised p-5 transition-colors hover:border-line-strong">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="inline-flex items-center gap-2 font-display text-xl tracking-[-0.02em] text-ink">
                              <Briefcase className="size-4 shrink-0 text-signal-deep" aria-hidden="true" />
                              <span>{role.title}</span>
                            </h4>
                            {role.duration === "Current" && (
                              <span className="rounded-xs border border-live/40 bg-paper px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-live">
                                Active Role
                              </span>
                            )}
                          </div>

                          {role.note && (
                            <p className="mt-1.5 text-sm text-ink-soft">
                              {role.note}
                            </p>
                          )}

                          <ul className="mt-4 space-y-2 border-t border-line pt-3.5">
                            {role.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                              >
                                <span
                                  className="mt-2 size-1 shrink-0 rounded-xs bg-signal"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {role.tags && (
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {role.tags.map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="outline"
                                  className="rounded-xs border-line bg-paper px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-muted-foreground"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[56ch] text-xs leading-relaxed text-muted-foreground">
          Full timeline, recommendations, and endorsements are verified on LinkedIn.
        </p>
        <a
          href={profile.linkedIn}
          target="_blank"
          rel="noreferrer"
          className="btn-tactile group inline-flex items-center gap-2 rounded-sm border border-line bg-paper-raised px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-signal-deep hover:border-signal/60"
        >
          <LinkedInMark className="size-3.5 text-[#0A66C2]" />
          View LinkedIn Profile
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </Section>
  );
}
