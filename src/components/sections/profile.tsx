import { AudioLines, Database, Layers, Server, type LucideIcon } from "lucide-react";

import { Section } from "@/components/layout/section";
import { SpotlightSurface } from "@/components/motion/spotlight-surface";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { capabilities, profile } from "@/data/profile";

const CAPABILITY_ICONS: Record<string, LucideIcon> = {
  "01": Server,
  "02": Database,
  "03": AudioLines,
  "04": Layers,
};

export function ProfileSection() {
  return (
    <Section
      id="profile"
      index="01"
      title="Engineering Overview"
      description="What I build, how services are structured, and the core systems behind my work."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="display max-w-[18ch] text-[clamp(1.85rem,3vw,2.65rem)] text-balance">
            Clean backend architecture built for real-world load.
          </p>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft">
            <p>
              I specialize in Python backend engineering — building scalable
              REST and GraphQL APIs with FastAPI, Django REST Framework, and
              Flask, backed by PostgreSQL, SQLAlchemy, and Alembic.
            </p>
            <p>
              Across production work at CS Soft Solutions and open-source
              repositories, I design multi-tenant SaaS backends, LiveKit AI
              voice pipelines, Celery + Redis async queues, and idempotent
              Stripe payment systems, paired with React/Next.js frontends when
              shipping end-to-end products.
            </p>
          </div>

          <figure className="mt-8 border-l-2 border-signal pl-5">
            <blockquote className="font-display text-lg leading-snug tracking-[-0.015em] text-ink">
              &ldquo;{profile.summary}&rdquo;
            </blockquote>
            <figcaption className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
              Tarun Kumar · LinkedIn &amp; GitHub Bio
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow text-muted-foreground">
            What I Architect &amp; Ship
          </p>
          <StaggerGroup className="mt-4 grid gap-4 sm:grid-cols-2">
            {capabilities.map((cap) => {
              const Icon = CAPABILITY_ICONS[cap.index] ?? Layers;
              return (
                <StaggerItem key={cap.index}>
                  <SpotlightSurface className="flex h-full flex-col justify-between rounded-md border border-line bg-paper-raised p-5 transition-colors hover:border-line-strong">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] tabular-nums text-signal-deep">
                          <Icon className="size-3.5" aria-hidden="true" />
                          {cap.index}
                        </span>
                        <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-muted-foreground">
                          {cap.metric}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl tracking-[-0.02em] text-ink">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {cap.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-xs border border-line bg-paper px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightSurface>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </Section>
  );
}
