import * as React from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import {
  CheckCircle2,
  Expand,
  FolderOpen,
  GitBranch,
  Globe,
  ImagePlus,
  Images,
  Terminal,
  X,
} from "lucide-react";

import { ProjectVisualPreview } from "@/components/sections/project-visual-preview";
import {
  CarouselNavigator,
  carouselSlideVariants,
} from "@/components/ui/animated-carousel";
import { ProjectIcon } from "@/components/ui/project-icon";
import type { ProjectGallerySlide, ProjectItem } from "@/data/profile";
import { cn } from "@/lib/utils";

function buildDefaultSlides(project: ProjectItem): ProjectGallerySlide[] {
  if (project.gallery && project.gallery.length > 0) {
    return [...project.gallery];
  }

  return [
    {
      id: `${project.id}-preview`,
      label: "Runtime Preview",
      caption: project.tagline,
    },
    {
      id: `${project.id}-capabilities`,
      label: "Core Workflows",
      caption: project.architectureNote,
    },
    {
      id: `${project.id}-delivery`,
      label: "Stack & Endpoints",
      caption: `${project.stack.slice(0, 5).join(" · ")} — ${project.liveUrl ?? project.githubUrl}`,
    },
  ];
}

export function ProjectDetailCarousel({ project }: { project: ProjectItem }) {
  const [customSlides, setCustomSlides] = React.useState<ProjectGallerySlide[]>(
    [],
  );
  const [index, setIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    setIndex(0);
    setDirection(1);
    setCustomSlides([]);
    setLightboxOpen(false);
  }, [project.id]);

  // Clean up object URLs on unmount or project change
  React.useEffect(() => {
    return () => {
      customSlides.forEach((s) => {
        if (s.imageUrl?.startsWith("blob:")) {
          URL.revokeObjectURL(s.imageUrl);
        }
      });
    };
  }, [customSlides]);

  const slides = React.useMemo(() => {
    const base = buildDefaultSlides(project);
    if (customSlides.length === 0) return base;
    // Show user-added local preview images first alongside configured slides
    return [...customSlides, ...base.filter((s) => Boolean(s.imageUrl))];
  }, [project, customSlides]);

  const safeIndex = index < slides.length ? index : 0;
  const activeSlide = slides[safeIndex];

  const handleIndexChange = React.useCallback(
    (nextIndex: number, dir = 1) => {
      setDirection(dir);
      setIndex((nextIndex + slides.length) % slides.length);
    },
    [slides.length],
  );

  React.useEffect(() => {
    if (reduceMotion || paused || isHovered || lightboxOpen || slides.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [reduceMotion, paused, isHovered, lightboxOpen, slides.length]);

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

  const handleAddImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const added: ProjectGallerySlide[] = files.map((file, i) => ({
      id: `local-${Date.now()}-${i}`,
      label: file.name.replace(/\.[^.]+$/, ""),
      caption: `Preview screenshot (${Math.round(file.size / 1024)} KB) — save in public/projects/${project.id}/ to publish.`,
      imageUrl: URL.createObjectURL(file),
    }));
    setCustomSlides((prev) => [...added, ...prev]);
    setDirection(1);
    setIndex(0);
    e.target.value = "";
  };

  const renderSlideVisual = (slide: ProjectGallerySlide, idx: number) => {
    if (slide.imageUrl) {
      return (
        <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden bg-paper sm:h-[360px]">
          <img
            src={slide.imageUrl}
            alt={`${project.name} — ${slide.label}`}
            className="size-full object-contain p-2 sm:p-4"
            draggable={false}
          />
        </div>
      );
    }

    if (idx === 0) {
      return (
        <div className="flex min-h-[260px] flex-col justify-between bg-paper p-5 sm:min-h-[320px] sm:p-7">
          <div className="flex items-center justify-between gap-2 border-b border-line pb-3 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-signal-deep">
              <Terminal className="size-3.5" aria-hidden="true" />
              {project.repoName} / Visual Frame 01
            </span>
            <span>{project.liveUrl ? "Live Production" : "GitHub Repo"}</span>
          </div>

          <div className="my-auto overflow-hidden rounded-md border border-line bg-paper-raised shadow-xs">
            <ProjectVisualPreview project={project} />
          </div>

          <p className="font-mono text-[0.65rem] text-muted-foreground">
            Ready for project screenshots — use &ldquo;+ Add Preview Image&rdquo; or add{" "}
            <code className="rounded-xs bg-paper-sunk px-1.5 py-0.5 text-ink">
              imageUrl
            </code>{" "}
            in <code className="rounded-xs bg-paper-sunk px-1.5 py-0.5 text-ink">profile.ts</code>.
          </p>
        </div>
      );
    }

    if (idx === 1) {
      return (
        <div className="flex min-h-[260px] flex-col justify-between bg-paper p-5 sm:min-h-[320px] sm:p-7">
          <div className="flex items-center justify-between gap-2 border-b border-line pb-3 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-signal-deep">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              Engineered Capabilities
            </span>
            <span>{project.highlights.length} Key Deliverables</span>
          </div>

          <div className="my-4 grid gap-3 sm:grid-cols-2">
            {project.highlights.map((bullet, bIdx) => (
              <div
                key={bullet}
                className="flex items-start gap-2.5 rounded-sm border border-line bg-paper-raised p-3.5"
              >
                <span className="font-mono text-[0.65rem] text-signal-deep">
                  0{bIdx + 1}
                </span>
                <p className="text-xs leading-relaxed text-ink-soft sm:text-sm">
                  {bullet}
                </p>
              </div>
            ))}
          </div>

          <p className="font-mono text-[0.65rem] text-muted-foreground">
            {project.architectureNote}
          </p>
        </div>
      );
    }

    return (
      <div className="flex min-h-[260px] flex-col justify-between bg-paper p-5 sm:min-h-[320px] sm:p-7">
        <div className="flex items-center justify-between gap-2 border-b border-line pb-3 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 text-signal-deep">
            <GitBranch className="size-3.5" aria-hidden="true" />
            Runtime &amp; Stack Snapshot
          </span>
          <span>{project.language}</span>
        </div>

        <div className="my-4 grid gap-3 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-sm border border-line bg-paper-raised p-4"
            >
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted-foreground">
                {metric.label}
              </p>
              <p className="mt-1.5 font-display text-lg text-ink">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-xs border border-line bg-paper-raised px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-ink-soft"
              >
                {tech}
              </span>
            ))}
          </div>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[0.65rem] text-signal-deep hover:underline"
            >
              <Globe className="size-3" />
              {project.liveUrl.replace("https://", "")}
            </a>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      aria-label={`${project.name} image and preview carousel`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          handleIndexChange(safeIndex - 1, -1);
        } else if (e.key === "ArrowRight") {
          handleIndexChange(safeIndex + 1, 1);
        }
      }}
      className="mt-8 rounded-md border border-line bg-paper-raised p-4 sm:p-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5">
        <div className="flex items-center gap-2.5">
          <ProjectIcon
            projectId={project.id}
            category={project.category}
            size="sm"
          />
          <div>
            <p className="eyebrow inline-flex items-center gap-1.5 text-signal-deep">
              <Images className="size-3.5" aria-hidden="true" />
              Project Gallery &amp; Screens ({safeIndex + 1} / {slides.length})
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {activeSlide.label} — {activeSlide.caption}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleAddImages}
            className="hidden"
            aria-label="Upload preview screenshots for this project"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-tactile inline-flex min-h-8 items-center gap-1.5 rounded-sm border border-line bg-paper px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-ink-soft hover:border-signal hover:text-ink"
          >
            <ImagePlus className="size-3.5 text-signal-deep" />
            Add Preview Image
          </button>

          {activeSlide.imageUrl && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand image fullscreen"
              className="btn-tactile inline-flex size-8 items-center justify-center rounded-sm border border-line bg-paper text-ink-soft hover:border-signal hover:text-ink"
            >
              <Expand className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Swipeable / animated slide stage */}
      <div className="relative overflow-hidden rounded-sm border border-line bg-paper">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeSlide.id}
            custom={direction}
            variants={carouselSlideVariants}
            initial={reduceMotion ? { opacity: 1 } : "enter"}
            animate="center"
            exit={reduceMotion ? { opacity: 0 } : "exit"}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            drag={reduceMotion || slides.length <= 1 ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            className="cursor-grab active:cursor-grabbing"
          >
            {renderSlideVisual(activeSlide, safeIndex)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom thumbnails + Watermelon progress navigator */}
      <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          {slides.map((slide, sIdx) => {
            const active = sIdx === safeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() =>
                  handleIndexChange(sIdx, sIdx >= safeIndex ? 1 : -1)
                }
                className={cn(
                  "btn-tactile inline-flex items-center gap-1.5 rounded-xs border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.06em]",
                  active
                    ? "border-signal bg-signal-wash/35 text-ink"
                    : "border-line bg-paper text-muted-foreground hover:border-line-strong hover:text-ink",
                )}
              >
                {slide.imageUrl ? (
                  <FolderOpen className="size-3 text-signal-deep" />
                ) : null}
                <span>
                  0{sIdx + 1} · {slide.label}
                </span>
              </button>
            );
          })}
        </div>

        <CarouselNavigator
          totalSlides={slides.length}
          currentIndex={safeIndex}
          onIndexChange={handleIndexChange}
          autoPlayMs={6000}
          paused={paused || isHovered || lightboxOpen}
          onTogglePause={() => setPaused((p) => !p)}
          showPlayToggle
        />
      </div>

      {/* Optional Lightbox Zoom when viewing an uploaded screenshot */}
      <AnimatePresence>
        {lightboxOpen && activeSlide.imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} fullscreen image preview`}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen preview"
              className="btn-tactile absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:border-signal"
            >
              <X className="size-5" />
            </button>
            <img
              src={activeSlide.imageUrl}
              alt={`${project.name} — ${activeSlide.label}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[92vw] rounded-md border border-white/15 object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
