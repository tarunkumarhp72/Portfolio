import { motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  Network,
} from "lucide-react";

import { SystemMap } from "@/components/hero/system-map";
import { FastApiCliPreview } from "@/components/sections/fastapi-cli-preview";
import { ProjectGalleryCarousel } from "@/components/sections/project-gallery-carousel";
import { ProjectVisualPreview } from "@/components/sections/project-visual-preview";
import { Badge } from "@/components/ui/badge";
import { GitHubMark } from "@/components/ui/brand-icons";
import { ProjectIcon } from "@/components/ui/project-icon";
import { projects, type ProjectItem } from "@/data/profile";

export function ProjectDetailPage({
  project,
  onBack,
  onNavigateProject,
}: {
  project: ProjectItem;
  onBack: () => void;
  onNavigateProject: (projectId: string) => void;
}) {
  const reduceMotion = useReducedMotion();

  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < projects.length - 1
      ? projects[currentIdx + 1]
      : null;

  return (
    <motion.article
      key={project.id}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-[1520px] px-4 pt-8 pb-24 sm:px-6 lg:px-10 lg:pt-12 xl:px-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
        <button
          type="button"
          onClick={onBack}
          className="btn-tactile group inline-flex min-h-10 items-center gap-2 rounded-sm border border-line bg-paper-raised px-3.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-soft hover:border-signal hover:text-ink"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to Projects
        </button>

        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
          <span className="text-signal-deep">{project.index}</span>
          <span>/</span>
          <span>{project.repoName}</span>
        </div>
      </div>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 rounded-xs border-line bg-paper-raised px-2.5 py-0.5 font-mono text-xs uppercase tracking-[0.1em] text-signal-deep"
          >
            <Code2 className="size-3" aria-hidden="true" />
            {project.language}
          </Badge>

          {project.liveUrl ? (
            <span className="inline-flex items-center gap-1.5 rounded-xs border border-line bg-paper-raised px-2.5 py-0.5 font-mono text-xs uppercase tracking-[0.1em] text-ink">
              <Globe className="size-3 text-signal-deep" aria-hidden="true" />
              {project.liveLabel ?? "Live Deployment"}
            </span>
          ) : null}

          <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
            Updated {project.updatedAt}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <ProjectIcon
            projectId={project.id}
            category={project.category}
            size="lg"
          />
          <h1 className="display text-[clamp(2.2rem,5vw,4rem)] text-pretty text-ink">
            {project.name}
          </h1>
        </div>

        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-sm bg-primary px-5 text-xs font-medium text-primary-foreground hover:bg-signal-deep"
          >
            <GitHubMark className="size-4" />
            View GitHub Repository
            <ArrowUpRight className="size-4" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-sm border border-line bg-paper-raised px-5 text-xs font-medium text-ink hover:border-signal/60"
            >
              <Globe className="size-3.5 text-signal-deep" aria-hidden="true" />
              Open Live App
              <ExternalLink className="size-3.5" />
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-3">
        {project.metrics.map((metric) => (
          <div key={metric.label} className="bg-paper-raised p-5">
            <p className="eyebrow text-muted-foreground">{metric.label}</p>
            <p className="mt-2 font-display text-xl tracking-[-0.02em] text-ink">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-md border border-line bg-paper-raised">
        <ProjectVisualPreview project={project} />
      </div>

      {/* Shown only once a project has real screenshots in project.gallery */}
      {project.gallery?.length ? (
        <div className="mt-8">
          <ProjectGalleryCarousel project={project} />
        </div>
      ) : null}

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <section className="rounded-md border border-line bg-paper-raised p-6">
            <h2 className="eyebrow inline-flex items-center gap-1.5 text-signal-deep">
              <Compass className="size-3.5" aria-hidden="true" />
              Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              {project.description}
            </p>
          </section>

          <section className="rounded-md border border-line bg-paper-raised p-6">
            <h2 className="eyebrow inline-flex items-center gap-1.5 text-signal-deep">
              <AlertCircle className="size-3.5" aria-hidden="true" />
              Problem &amp; Constraints
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
              {project.problem}
            </p>
          </section>

          <section className="rounded-md border border-line bg-paper-raised p-6">
            <h2 className="eyebrow inline-flex items-center gap-1.5 text-signal-deep">
              <Cpu className="size-3.5" aria-hidden="true" />
              Architecture &amp; Engineering Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
              {project.architectureNote}
            </p>
          </section>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <section className="rounded-md border border-line bg-paper-raised p-6">
            <h2 className="eyebrow inline-flex items-center gap-1.5 text-muted-foreground">
              <CheckCircle2 className="size-3.5 text-signal-deep" aria-hidden="true" />
              {project.status ? "Built and planned" : "Key Capabilities Delivered"}
            </h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-signal-deep" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-md border border-line bg-paper-raised p-6">
            <h2 className="eyebrow inline-flex items-center gap-1.5 text-muted-foreground">
              <Layers className="size-3.5 text-signal-deep" aria-hidden="true" />
              Tech Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="rounded-xs border-line bg-paper px-2.5 py-1 font-mono text-xs uppercase tracking-[0.06em] text-ink"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <div className="mt-10">
        <p className="eyebrow mb-3 inline-flex items-center gap-1.5 text-muted-foreground">
          <Network className="size-3.5 text-signal-deep" aria-hidden="true" />
          Interactive System Architecture Diagram
        </p>
        <SystemMap lockedPresetId={project.id} />
      </div>

      {project.id === "fastapi-prod" && <FastApiCliPreview />}

      <nav
        aria-label="Adjacent projects"
        className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <button
            type="button"
            onClick={() => onNavigateProject(prevProject.id)}
            className="btn-tactile group flex flex-col items-start rounded-md border border-line bg-paper-raised p-5 text-left hover:border-signal"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
              <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
              Previous Project
            </span>
            <span className="mt-2 font-display text-xl tracking-[-0.02em] text-ink">
              {prevProject.name}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              {prevProject.tagline}
            </span>
          </button>
        ) : (
          <div />
        )}

        {nextProject && (
          <button
            type="button"
            onClick={() => onNavigateProject(nextProject.id)}
            className="btn-tactile group flex flex-col items-end rounded-md border border-line bg-paper-raised p-5 text-right hover:border-signal"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
              Next Project
              <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-2 font-display text-xl tracking-[-0.02em] text-ink">
              {nextProject.name}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              {nextProject.tagline}
            </span>
          </button>
        )}
      </nav>
    </motion.article>
  );
}
