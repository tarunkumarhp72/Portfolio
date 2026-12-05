import * as React from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Columns2, Cpu, Terminal } from "lucide-react";

import { HeroTerminal } from "@/components/hero/hero-terminal";
import { SystemMap } from "@/components/hero/system-map";
import { cn } from "@/lib/utils";

export function Workbench({
  onOpenProject,
}: {
  onOpenProject: (projectId: string) => void;
}) {
  const [isXlDesktop, setIsXlDesktop] = React.useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1280 : false,
  );
  const [workbenchTab, setWorkbenchTab] = React.useState<
    "split" | "topology" | "terminal"
  >(() =>
    typeof window !== "undefined" && window.innerWidth >= 1280
      ? "split"
      : "topology",
  );
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = (e: MediaQueryListEvent) => setIsXlDesktop(e.matches);
    setIsXlDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const effectiveTab = isXlDesktop
    ? workbenchTab
    : workbenchTab === "split"
      ? "topology"
      : workbenchTab;

  return (
      <div className="mx-auto max-w-[1680px] px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        <div className="rounded-md border border-line bg-paper-raised p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow text-signal-deep">How the systems fit together</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Click through project architectures, or try the demo terminal.
              </p>
            </div>

            <LayoutGroup id="hero-workbench-mode">
              <div className="flex items-center gap-1 rounded-sm border border-line bg-paper p-0.5">
                <button
                  type="button"
                  onClick={() => setWorkbenchTab("split")}
                  className={cn(
                    "btn-tactile relative hidden items-center gap-1.5 whitespace-nowrap rounded-xs px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em] xl:inline-flex",
                    effectiveTab === "split"
                      ? "text-ink"
                      : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {effectiveTab === "split" && (
                    <motion.span
                      layoutId="workbench-mode-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xs bg-paper-sunk"
                      aria-hidden="true"
                    />
                  )}
                  <Columns2 className="relative z-10 size-3.5 text-signal-deep" />
                  <span className="relative z-10">Split View</span>
                </button>

                <button
                  type="button"
                  onClick={() => setWorkbenchTab("topology")}
                  className={cn(
                    "btn-tactile relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xs px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em]",
                    effectiveTab === "topology"
                      ? "text-ink"
                      : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {effectiveTab === "topology" && (
                    <motion.span
                      layoutId="workbench-mode-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xs bg-paper-sunk"
                      aria-hidden="true"
                    />
                  )}
                  <Cpu className="relative z-10 size-3.5 text-signal-deep" />
                  <span className="relative z-10">Architecture</span>
                </button>

                <button
                  type="button"
                  onClick={() => setWorkbenchTab("terminal")}
                  className={cn(
                    "btn-tactile relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xs px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em]",
                    effectiveTab === "terminal"
                      ? "text-ink"
                      : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {effectiveTab === "terminal" && (
                    <motion.span
                      layoutId="workbench-mode-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xs bg-paper-sunk"
                      aria-hidden="true"
                    />
                  )}
                  <Terminal className="relative z-10 size-3.5 text-signal-deep" />
                  <span className="relative z-10 whitespace-nowrap">
                    <span className="hidden sm:inline">Live </span>Terminal
                  </span>
                </button>
              </div>
            </LayoutGroup>
          </div>

          <AnimatePresence mode="wait">
            {effectiveTab === "split" ? (
              <motion.div
                key="split"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="grid items-stretch gap-5 xl:grid-cols-12"
              >
                <div className="min-w-0 xl:col-span-7">
                  <SystemMap />
                </div>
                <div className="min-w-0 xl:col-span-5">
                  <HeroTerminal onOpenProject={onOpenProject} />
                </div>
              </motion.div>
            ) : effectiveTab === "topology" ? (
              <motion.div
                key="topology"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <SystemMap />
              </motion.div>
            ) : (
              <motion.div
                key="terminal"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <HeroTerminal onOpenProject={onOpenProject} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
  );
}
