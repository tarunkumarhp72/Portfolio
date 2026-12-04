import * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
  type Variants,
} from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";

import type { ProjectGallerySlide, ProjectItem } from "@/data/profile";
import { cn } from "@/lib/utils";

const AUTO_DELAY_MS = 5000;

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 180 : -180,
    scale: 0.96,
    opacity: 0,
  }),
  center: {
    x: 0,
    scale: 1,
    opacity: 1,
    zIndex: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -180 : 180,
    scale: 0.96,
    opacity: 0,
    zIndex: 0,
  }),
};

function getDefaultSlides(project: ProjectItem): readonly ProjectGallerySlide[] {
  return [
    {
      src: `/projects/${project.id}-1.svg`,
      title: `${project.name} — Interface Overview`,
      caption: project.tagline,
    },
    {
      src: `/projects/${project.id}-2.svg`,
      title: `${project.name} — Core Workflow`,
      caption: project.highlights[0] ?? project.architectureNote,
    },
    {
      src: `/projects/${project.id}-3.svg`,
      title: `${project.name} — Architecture & Runtime`,
      caption: project.architectureNote,
    },
  ];
}

export function ProjectGalleryCarousel({
  project,
}: {
  project: ProjectItem;
}) {
  const slides = React.useMemo(
    () =>
      project.gallery && project.gallery.length > 0
        ? project.gallery
        : getDefaultSlides(project),
    [project],
  );

  const [index, setIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [paused, setPaused] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const reduceMotion = useReducedMotion();

  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-220, 220], [-2.5, 2.5]);

  React.useEffect(() => {
    setIndex(0);
    setDirection(1);
  }, [project.id]);

  const paginate = React.useCallback(
    (delta: number) => {
      setDirection(delta >= 0 ? 1 : -1);
      setIndex((prev) => (prev + delta + slides.length) % slides.length);
    },
    [slides.length],
  );

  const goTo = React.useCallback(
    (nextIndex: number) => {
      if (nextIndex === index) return;
      setDirection(nextIndex > index ? 1 : -1);
      setIndex(nextIndex);
    },
    [index],
  );

  React.useEffect(() => {
    if (paused || hovering || lightboxOpen || reduceMotion || slides.length <= 1) {
      return;
    }
    const timer = window.setTimeout(() => {
      paginate(1);
    }, AUTO_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, hovering, lightboxOpen, reduceMotion, slides.length, paginate]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70) paginate(1);
    else if (info.offset.x > 70) paginate(-1);
  };

  const currentSlide = slides[index] ?? slides[0];

  return (
    <section
      aria-label={`${project.name} screenshot gallery`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="rounded-md border border-line bg-paper-raised p-4 sm:p-6"
    >
      {/* Top Section Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Images className="size-3.5 text-signal-deep" aria-hidden="true" />
          <h2 className="eyebrow text-muted-foreground">
            Visual Gallery &amp; Screenshots
          </h2>
          <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.1em] text-signal-deep sm:inline">
            · {String(index + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
            className="btn-tactile inline-flex h-8 items-center gap-1.5 rounded-sm border border-line bg-paper px-2.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-muted-foreground hover:border-signal hover:text-ink"
          >
            {paused ? (
              <>
                <Play className="size-3 text-signal-deep" />
                Play
              </>
            ) : (
              <>
                <Pause className="size-3 text-signal-deep" />
                Auto
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Expand current image fullscreen"
            className="btn-tactile inline-flex h-8 items-center gap-1.5 rounded-sm border border-line bg-paper px-2.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-muted-foreground hover:border-signal hover:text-ink"
          >
            <Maximize2 className="size-3 text-signal-deep" />
            Expand
          </button>
        </div>
      </div>

      {/* Main Gesture-Driven Stage (Watermelon CarouselSlider inspired) */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-line bg-[#0b0d12]">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={`${project.id}-${index}`}
            custom={direction}
            variants={reduceMotion ? undefined : slideVariants}
            initial={reduceMotion ? { opacity: 1 } : "enter"}
            animate="center"
            exit={reduceMotion ? { opacity: 0 } : "exit"}
            transition={{
              x: { type: "spring", stiffness: 280, damping: 28 },
              scale: { duration: 0.28 },
              opacity: { duration: 0.2 },
            }}
            drag={slides.length > 1 && !reduceMotion ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            style={reduceMotion ? undefined : { x: dragX, rotate: dragRotate }}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            <img
              src={currentSlide.src}
              alt={currentSlide.title}
              className="pointer-events-none size-full object-cover select-none"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        {/* Left / Right Overlay Controls */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous screenshot"
              className="btn-tactile absolute top-1/2 left-3 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-xs hover:border-signal hover:bg-black/80"
            >
              <ChevronLeft className="size-4" />
            </button>

            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next screenshot"
              className="btn-tactile absolute top-1/2 right-3 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-xs hover:border-signal hover:bg-black/80"
            >
              <ChevronRight className="size-4" />
            </button>
          </>
        )}
      </div>

      {/* Caption + Watermelon Progress-Syncing Pill Navigator */}
      <div className="mt-4 flex flex-col justify-between gap-4 border-b border-line pb-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="font-display text-base font-medium tracking-[-0.015em] text-ink">
            {currentSlide.title}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">
            {currentSlide.caption}
          </p>
        </div>

        {/* Watermelon CarouselNavigator pill bar */}
        <div
          role="tablist"
          aria-label="Slide navigation"
          className="flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line bg-paper px-2.5 py-1.5 sm:self-center"
        >
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous slide"
            className="btn-tactile inline-flex size-7 items-center justify-center rounded-full bg-paper-sunk text-ink hover:bg-signal hover:text-primary-foreground"
          >
            <ChevronLeft className="size-3.5" />
          </button>

          <div className="flex items-center gap-1.5 px-1.5">
            {slides.map((slide, i) => {
              const isActive = i === index;
              return (
                <motion.button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${i + 1}: ${slide.title}`}
                  onClick={() => goTo(i)}
                  layout
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className={cn(
                    "relative h-2.5 overflow-hidden rounded-full transition-colors focus:outline-none",
                    isActive
                      ? "w-10 bg-signal-wash"
                      : "w-2.5 bg-line-strong hover:bg-muted-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      key={`${project.id}-prog-${index}-${paused}-${hovering}`}
                      initial={{ width: reduceMotion || paused || hovering ? "100%" : "0%" }}
                      animate={{ width: "100%" }}
                      transition={
                        reduceMotion || paused || hovering
                          ? { duration: 0 }
                          : { duration: AUTO_DELAY_MS / 1000, ease: "linear" }
                      }
                      className="absolute inset-y-0 left-0 rounded-full bg-signal"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next slide"
            className="btn-tactile inline-flex size-7 items-center justify-center rounded-full bg-paper-sunk text-ink hover:bg-signal hover:text-primary-foreground"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Clickable Thumbnail Strip */}
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(i)}
              className={cn(
                "btn-tactile group overflow-hidden rounded-sm border bg-paper text-left transition-colors",
                active
                  ? "border-signal ring-1 ring-signal/35"
                  : "border-line opacity-75 hover:border-line-strong hover:opacity-100",
              )}
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0b0d12]">
                <img
                  src={slide.src}
                  alt={slide.title}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  draggable={false}
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
                <span className="truncate font-mono text-[0.6rem] text-ink-soft">
                  {slide.title.replace(`${project.name} — `, "")}
                </span>
                <span
                  className={cn(
                    "shrink-0 font-mono text-[0.55rem] tabular-nums",
                    active ? "text-signal-deep" : "text-muted-foreground",
                  )}
                >
                  0{i + 1}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Fullscreen Dialog */}
      <DialogPrimitive.Root open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs" />
          <DialogPrimitive.Content className="fixed top-1/2 left-1/2 z-50 w-[94vw] max-w-6xl -translate-x-1/2 -translate-y-1/2 rounded-md border border-line bg-paper-raised p-4 shadow-2xl outline-none sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <DialogPrimitive.Title className="font-display text-lg text-ink">
                {currentSlide.title}
              </DialogPrimitive.Title>
              <DialogPrimitive.Close
                aria-label="Close fullscreen gallery"
                className="btn-tactile inline-flex size-8 items-center justify-center rounded-sm border border-line bg-paper text-muted-foreground hover:border-signal hover:text-ink"
              >
                <X className="size-4" />
              </DialogPrimitive.Close>
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-line bg-[#0b0d12]">
              <img
                src={currentSlide.src}
                alt={currentSlide.title}
                className="size-full object-contain"
              />
              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => paginate(-1)}
                    aria-label="Previous slide in fullscreen"
                    className="btn-tactile absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white hover:border-signal"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => paginate(1)}
                    aria-label="Next slide in fullscreen"
                    className="btn-tactile absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white hover:border-signal"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>
            <DialogPrimitive.Description className="mt-2.5 text-xs text-muted-foreground">
              {currentSlide.caption}
            </DialogPrimitive.Description>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}
