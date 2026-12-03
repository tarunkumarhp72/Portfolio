import * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowUp, Command, Moon, Sun } from "lucide-react";

import { navItems } from "@/data/profile";
import type { ThemeMode } from "@/hooks/use-theme";

export function ScrollIsland({
  activeId,
  theme,
  onToggleTheme,
  onOpenCommand,
}: {
  activeId: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}) {
  const { scrollY, scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = React.useState(false);
  const [percent, setPercent] = React.useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 260);
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercent(Math.round(latest * 100));
  });

  const activeSection =
    navItems.find((item) => item.id === activeId) ?? navItems[0];

  const radius = 9;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 360, damping: 28 }}
          className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 px-3"
        >
          <div className="flex items-center gap-1.5 rounded-md border border-line-strong bg-paper-raised/95 px-2.5 py-1.5 shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-2.5 pl-1.5 pr-2">
              <svg
                className="size-6 -rotate-90"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r={radius}
                  fill="none"
                  stroke="var(--line)"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r={radius}
                  fill="none"
                  stroke="var(--signal)"
                  strokeWidth="2"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="font-mono text-[0.65rem] tabular-nums text-signal-deep">
                  {activeSection.index}
                </span>
                <span className="font-display text-xs font-medium tracking-[-0.01em] text-ink sm:text-sm">
                  {activeSection.label}
                </span>
                <span className="hidden font-mono text-[0.625rem] tabular-nums text-muted-foreground sm:inline">
                  {percent}%
                </span>
              </div>
            </div>

            <span className="h-4 w-px bg-line" aria-hidden="true" />

            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="btn-tactile inline-flex min-h-9 items-center gap-1.5 rounded-sm px-2.5 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-soft hover:bg-paper-sunk hover:text-ink"
            >
              <Command className="size-3.5 text-signal-deep" />
              <span className="hidden sm:inline">Quick Jump</span>
              <kbd className="hidden rounded border border-line px-1 py-0.5 text-[0.6rem] text-muted-foreground md:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="btn-tactile inline-flex size-9 items-center justify-center rounded-sm text-ink-soft hover:bg-paper-sunk hover:text-ink"
            >
              {theme === "dark" ? (
                <Sun className="size-3.5" />
              ) : (
                <Moon className="size-3.5" />
              )}
            </button>

            <a
              href="#top"
              aria-label="Scroll back to top"
              className="btn-tactile inline-flex size-9 items-center justify-center rounded-sm bg-ink text-paper hover:opacity-90"
            >
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
