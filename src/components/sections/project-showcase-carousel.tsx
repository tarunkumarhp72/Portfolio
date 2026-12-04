import * as React from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowRight, Code2, ExternalLink, Globe, Images } from "lucide-react";

import { ProjectVisualPreview } from "@/components/sections/project-visual-preview";
import {
  CarouselNavigator,
  carouselSlideVariants,
} from "@/components/ui/animated-carousel";
import { Badge } from "@/components/ui/badge";
import { GitHubMark } from "@/components/ui/brand-icons";
import { ProjectIcon } from "@/components/ui/project-icon";
import type { ProjectItem } from "@/data/profile";
import { cn } from "@/lib/utils";

export function ProjectShowcaseCarousel({
  items,
  onOpenProject,
}: {
  items: readonly ProjectItem[];
  onOpenProject: (projectId: string) => void;
}) {
  const [index, setIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [paused, setPaused] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    setIndex(0);
    setDirection(1);
  }, [items]);

  const safeIndex = items.length > 0 ? index % items.length : 0;
  const activeProject = items[safeIndex];

  const handleIndexChange = React.useCallback(
    (nextIndex: number, dir = 1) => {
      if (items.length === 0) return;
      setDirection(dir);
      setIndex((nextIndex + items.length) % items.length);
    },
    [items.length],
  );

  React.useEffect(() => {
    if (reduceMotion || paused || hovered || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [reduceMotion, paused, hovered, items.length]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleIndexChange(safeIndex + 1, 1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handleIndexChange(safeIndex - 1, -1);
    }
  };

  if (!activeProject) return null;

  const firstImage = activeProject.gallery?.find((g) => Boolean(g.imageUrl));

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="mt-7 rounded-md border border-line bg-paper-raised p-4 sm:p-5 lg:p-6"
      aria-label="Featured project showcase carousel"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <span className="eyebrow inline-flex items-center gap-1.5 text-signal-deep">
          <Images className="size-3.5" aria-hidden="true" />
          Visual Showcase Carousel ({safeIndex + 1} / {items.length})
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted-foreground">
          Swipe / Drag or Navigate Slides
        </span>
      </div>

      <div className="overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeProject.id}
            custom={direction}
            variants={carouselSlideVariants}
            initial={reduceMotion ? { opacity: 1 } : "enter"}
            animate="center"
            exit={reduceMotion ? { opacity: 0 } : "exit"}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            drag={reduceMotion || items.length <= 1 ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={handleDragEnd}
            className="grid cursor-grab items-center gap-6 active:cursor-grabbing lg:grid-cols-12 lg:gap-8"
          >
            {/* LEFT: Live screenshot or structured visual preview frame */}
            <div className="overflow-hidden rounded-md border border-line bg-paper lg:col-span-6">
              {firstImage?.imageUrl ? (
                <div className="aspect-[16/10] w-full overflow-hidden bg-paper">
                  <img
                    src={firstImage.imageUrl}
                    alt={`${activeProject.name} preview`}
                    className="size-full object-cover"
                    draggable={false}
                  />
                </div>
              ) : (
                <div className="flex flex-col justify-between">
                  <ProjectVisualPreview project={activeProject} />
                  <div className="grid grid-cols-3 gap-px bg-line">
                    {activeProject.metrics.map((metric) => (
                      <div key={metric.label} className="bg-paper px-3 py-2.5">
                        <span className="block font-mono text-[0.55rem] uppercase tracking-[0.08em] text-muted-foreground">
                          {metric.label}
                        </span>
                        <span className="mt-0.5 block truncate font-mono text-[0.68rem] font-medium text-ink">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: Editorial overview & quick CTAs */}
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[0.6875rem] tabular-nums text-signal-deep">
                  {activeProject.index}
                </span>
                <span className="h-3 w-px bg-line" aria-hidden="true" />
                <span className="inline-flex items-center gap-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground">
                  <Code2 className="size-3 text-signal-deep" aria-hidden="true" />
                  {activeProject.language}
                </span>
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted-foreground">
                  · {activeProject.updatedAt}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <ProjectIcon
                  projectId={activeProject.id}
                  category={activeProject.category}
                  size="lg"
                />
                <h3 className="font-display text-2xl leading-tight tracking-[-0.025em] text-ink sm:text-3xl">
                  {activeProject.name}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeProject.stack.slice(0, 6).map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="rounded-xs border-line bg-paper px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-muted-foreground"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject.id)}
                  className="btn-tactile inline-flex min-h-10 items-center gap-2 rounded-sm bg-primary px-4 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-primary-foreground hover:bg-signal-deep"
                >
                  <span>Open Project &amp; Gallery</span>
                  <ArrowRight className="size-3.5" />
                </button>

                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tactile inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-line bg-paper px-3.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-soft hover:border-signal/60 hover:text-ink"
                >
                  <GitHubMark className="size-3.5 text-signal-deep" />
                  Source
                </a>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-line bg-paper px-3.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink hover:border-signal/60"
                  >
                    <Globe className="size-3 text-signal-deep" />
                    {activeProject.liveLabel ?? "Live"}
                    <ExternalLink className="size-3" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom project rail + Watermelon progress navigator */}
      <div className="mt-5 flex flex-col justify-between gap-3 border-t border-line pt-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          {items.map((proj, pIdx) => {
            const active = pIdx === safeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() =>
                  handleIndexChange(pIdx, pIdx >= safeIndex ? 1 : -1)
                }
                className={cn(
                  "btn-tactile rounded-xs border px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.06em]",
                  active
                    ? "border-signal bg-signal-wash/35 text-ink"
                    : "border-line bg-paper text-muted-foreground hover:border-line-strong hover:text-ink",
                )}
              >
                {proj.index} · {proj.name}
              </button>
            );
          })}
        </div>

        <CarouselNavigator
          totalSlides={items.length}
          currentIndex={safeIndex}
          onIndexChange={handleIndexChange}
          autoPlayMs={5500}
          paused={paused || hovered}
          onTogglePause={() => setPaused((p) => !p)}
          showPlayToggle
        />
      </div>
    </div>
  );
}
