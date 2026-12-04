import * as React from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  GitFork,
  Globe,
  Images,
  LayoutGrid,
} from "lucide-react";

import { Section } from "@/components/layout/section";
import { SpotlightSurface } from "@/components/motion/spotlight-surface";
import { ProjectShowcaseCarousel } from "@/components/sections/project-showcase-carousel";
import { RepoArchive } from "@/components/sections/repo-archive";
import { Badge } from "@/components/ui/badge";
import { GitHubMark } from "@/components/ui/brand-icons";
import { CategoryIcon, ProjectIcon } from "@/components/ui/project-icon";
import {
  profile,
  projects,
  type ProjectCategory,
} from "@/data/profile";
import { cn } from "@/lib/utils";

const categories: readonly { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "backend", label: "Backend & Systems" },
  { id: "ai", label: "AI & Voice" },
  { id: "fullstack", label: "Full-Stack & Web" },
];

export function WorkSection({
  onOpenProject,
}: {
  onOpenProject: (projectId: string) => void;
}) {
  const [activeCategory, setActiveCategory] =
    React.useState<ProjectCategory>("all");
  const [viewMode, setViewMode] = React.useState<"carousel" | "grid">(
    "carousel",
  );
  const reduceMotion = useReducedMotion();

  const filteredProjects = React.useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <Section
      id="projects"
      index="02"
      title="Selected Projects"
      description="Click any project to open its full architecture breakdown, technical specs, and live links."
    >
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
        <LayoutGroup id="project-category-tabs">
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1.5"
          >
            {categories.map((cat) => {
              const selected = activeCategory === cat.id;
              const count =
                cat.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "btn-tactile relative inline-flex min-h-10 items-center gap-2 rounded-sm border px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.08em]",
                    selected
                      ? "border-signal/60 text-ink"
                      : "border-line bg-paper text-muted-foreground hover:border-line-strong hover:text-ink",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-paper-raised"
                      aria-hidden="true"
                    />
                  )}
                  <CategoryIcon
                    category={cat.id}
                    className={cn(
                      "relative z-10 size-3.5",
                      selected ? "text-signal-deep" : "text-muted-foreground",
                    )}
                  />
                  <span className="relative z-10">{cat.label}</span>
                  <span className="relative z-10 font-mono text-[0.6rem] tabular-nums text-signal-deep">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Projects view mode"
            className="flex items-center gap-1 rounded-sm border border-line bg-paper p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("carousel")}
              aria-pressed={viewMode === "carousel"}
              className={cn(
                "btn-tactile inline-flex items-center gap-1.5 rounded-xs px-2.5 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em]",
                viewMode === "carousel"
                  ? "bg-paper-sunk text-ink"
                  : "text-muted-foreground hover:text-ink",
              )}
            >
              <Images className="size-3.5 text-signal-deep" />
              <span>Carousel</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={cn(
                "btn-tactile inline-flex items-center gap-1.5 rounded-xs px-2.5 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em]",
                viewMode === "grid"
                  ? "bg-paper-sunk text-ink"
                  : "text-muted-foreground hover:text-ink",
              )}
            >
              <LayoutGrid className="size-3.5 text-signal-deep" />
              <span>Grid</span>
            </button>
          </div>

          <a
            href={profile.githubReposUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile group inline-flex items-center gap-2 rounded-sm border border-line bg-paper-raised px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-signal-deep hover:border-signal/60"
          >
            <GitHubMark className="size-3.5" />
            All GitHub Repositories
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {viewMode === "carousel" ? (
        <ProjectShowcaseCarousel
          items={filteredProjects}
          onOpenProject={onOpenProject}
        />
      ) : (
        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-w-0"
              >
                <SpotlightSurface
                  onClick={() => onOpenProject(project.id)}
                  className="group flex w-full min-w-0 cursor-pointer flex-col justify-between rounded-md border border-line bg-paper-raised p-5 transition-colors hover:border-signal/60 sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[0.6875rem] tabular-nums text-signal-deep">
                          {project.index}
                        </span>
                        <span className="h-3 w-px bg-line" aria-hidden="true" />
                        <span className="inline-flex items-center gap-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground">
                          <Code2 className="size-3 text-signal-deep" aria-hidden="true" />
                          {project.language}
                        </span>
                        {project.forks ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[0.65rem] text-ink-soft">
                            <GitFork className="size-3 text-muted-foreground" />
                            {project.forks}
                          </span>
                        ) : null}
                      </div>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="btn-tactile relative z-10 inline-flex items-center gap-1.5 rounded-sm border border-line bg-paper px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-ink hover:border-signal/60"
                      >
                        <Globe className="size-2.5 text-signal-deep" aria-hidden="true" />
                        {project.liveLabel ?? "Live"}
                        <ExternalLink className="size-2.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted-foreground">
                        {project.updatedAt}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <ProjectIcon
                      projectId={project.id}
                      category={project.category}
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl leading-tight tracking-[-0.025em] text-ink transition-colors group-hover:text-signal">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {project.tagline}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="rounded-xs border-line bg-paper px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-muted-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenProject(project.id);
                      }}
                      className="btn-tactile inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-line bg-paper px-3 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-signal-deep hover:border-signal/60 hover:text-signal"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="btn-tactile relative z-10 inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-line bg-paper px-3 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-soft hover:border-signal/60 hover:text-ink"
                    >
                      <GitHubMark className="size-3.5" />
                      Source
                    </a>
                  </div>
                </div>
              </SpotlightSurface>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      )}

      <RepoArchive />
    </Section>
  );
}
