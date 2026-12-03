import { ArrowUpRight, GraduationCap } from "lucide-react";

import { Section } from "@/components/layout/section";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { GitHubMark } from "@/components/ui/brand-icons";
import { education, githubTelemetry, profile } from "@/data/profile";

export function CredentialsSection() {
  return (
    <Section
      id="credentials"
      index="05"
      title="Education & Telemetry"
      description="Academic background in Computer Applications and verified engineering footprint across GitHub and LinkedIn."
    >
      <div>
        <p className="eyebrow text-muted-foreground">Academic Record</p>
        <StaggerGroup className="mt-4 grid gap-4 sm:grid-cols-2">
          {education.map((entry) => (
            <StaggerItem key={entry.qualification}>
              <div className="h-full rounded-md border border-line bg-paper-raised p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-signal-deep">
                    {entry.period}
                  </p>
                  <GraduationCap className="size-4 text-muted-foreground" />
                </div>
                <h3 className="mt-3 font-display text-xl leading-tight tracking-[-0.02em] text-ink">
                  {entry.qualification}
                </h3>
                <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-soft">
                  {entry.field}
                </p>
                <p className="mt-2.5 text-sm font-medium text-ink">
                  {entry.institution}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {entry.note}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <div className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
          <p className="eyebrow text-muted-foreground">
            Engineering Footprint
          </p>
          <a
            href={profile.githubReposUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-signal-deep"
          >
            <GitHubMark className="size-3.5" />
            @{profile.handle}
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <StaggerGroup className="mt-4 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {githubTelemetry.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="h-full bg-paper p-5 sm:p-6">
                <p className="eyebrow text-muted-foreground">{stat.label}</p>
                <p className="mt-2.5 font-display text-3xl tracking-[-0.03em] text-ink">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {stat.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
