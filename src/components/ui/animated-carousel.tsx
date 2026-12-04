import { motion, useReducedMotion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

export const carouselSlideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 56 : -56,
    scale: 0.97,
    opacity: 0,
  }),
  center: {
    x: 0,
    scale: 1,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -56 : 56,
    scale: 0.97,
    opacity: 0,
  }),
};

export function CarouselNavigator({
  totalSlides,
  currentIndex,
  onIndexChange,
  autoPlayMs = 5500,
  paused = false,
  onTogglePause,
  showPlayToggle = false,
  className,
}: {
  totalSlides: number;
  currentIndex: number;
  onIndexChange: (index: number, direction?: number) => void;
  autoPlayMs?: number;
  paused?: boolean;
  onTogglePause?: () => void;
  showPlayToggle?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (totalSlides <= 1) return null;

  const goPrev = () => {
    const nextIdx = (currentIndex - 1 + totalSlides) % totalSlides;
    onIndexChange(nextIdx, -1);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % totalSlides;
    onIndexChange(nextIdx, 1);
  };

  return (
    <div
      className={cn(
        "inline-flex shrink-0 flex-nowrap items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper-sunk/90 px-2 py-1.5 backdrop-blur-xs",
        className,
      )}
    >
      <motion.button
        type="button"
        onClick={goPrev}
        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
        aria-label="Previous slide"
        className="btn-tactile inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-ink hover:border-signal hover:text-signal-deep"
      >
        <ChevronLeft className="size-3.5" />
      </motion.button>

      <div
        role="tablist"
        aria-label="Slide selector"
        className="flex shrink-0 items-center gap-1 px-0.5"
      >
        {Array.from({ length: totalSlides }).map((_, i) => {
          const isActive = i === currentIndex;
          return (
            <motion.button
              key={i}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Slide ${i + 1} of ${totalSlides}`}
              onClick={() => onIndexChange(i, i >= currentIndex ? 1 : -1)}
              layout={!reduceMotion}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className={cn(
                "relative h-2 overflow-hidden rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signal",
                isActive
                  ? "w-7 bg-line-strong sm:w-9"
                  : "w-2 bg-line-strong/70 hover:bg-signal/50",
              )}
            >
              {isActive && (
                <motion.span
                  key={`${currentIndex}-${paused ? "paused" : "live"}`}
                  initial={{ width: paused || reduceMotion ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={
                    paused || reduceMotion
                      ? { duration: 0.15 }
                      : { duration: autoPlayMs / 1000, ease: "linear" }
                  }
                  className="absolute inset-y-0 left-0 rounded-full bg-signal"
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {showPlayToggle && onTogglePause && (
        <motion.button
          type="button"
          onClick={onTogglePause}
          whileTap={reduceMotion ? undefined : { scale: 0.92 }}
          aria-label={paused ? "Resume auto-advance" : "Pause auto-advance"}
          title={paused ? "Resume slideshow" : "Pause slideshow"}
          className="btn-tactile inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-muted-foreground hover:border-signal hover:text-ink"
        >
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        </motion.button>
      )}

      <motion.button
        type="button"
        onClick={goNext}
        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
        aria-label="Next slide"
        className="btn-tactile inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs hover:bg-signal-deep"
      >
        <ChevronRight className="size-3.5" />
      </motion.button>
    </div>
  );
}
