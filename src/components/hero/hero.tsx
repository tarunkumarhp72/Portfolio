import * as React from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Columns2,
  Command,
  Cpu,
  FileText,
  Terminal,
} from "lucide-react";

import { AsciiPortrait } from "@/components/hero/ascii-portrait";
import { HeroTerminal } from "@/components/hero/hero-terminal";
import { SystemMap } from "@/components/hero/system-map";
import { TechMarquee } from "@/components/hero/tech-marquee";
import { LineReveal } from "@/components/motion/line-reveal";
import { GitHubMark, LinkedInMark } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import type { ThemeMode } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

const facts = [
  { label: "Current Role", value: "Software Engineer @ CS Soft Solutions" },
  { label: "Location", value: "Mohali, Punjab, India (IST)" },
  { label: "Education", value: "MCA (Python) · Chandigarh Univ." },
  { label: "Open Source", value: "20 Public GitHub Repos · 7+ Live" },
] as const;

export function Hero({
  theme,
  onOpenCommand,
  onOpenResume,
  onOpenProject,
}: {
  theme: ThemeMode;
  onOpenCommand: () => void;
  onOpenResume: () => void;
  onOpenProject?: (projectId: string) => void;
}) {
  const [specialtyIdx, setSpecialtyIdx] = React.useState(0);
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

  React.useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % profile.specialties.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip pt-4 pb-10 sm:pt-6 lg:pt-8 lg:pb-14"
    >
      <div className="mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-[1680px] flex-col justify-between px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid flex-1 items-center gap-8 py-4 md:grid-cols-12 md:gap-8 lg:gap-12 xl:gap-16">
          {/* LEFT: Clean Framed Square Portrait */}
          <div className="min-w-0 md:col-span-6 lg:col-span-5">
            <AsciiPortrait theme={theme} />
          </div>

          {/* RIGHT: Editorial Headline, Bio & Actions */}
          <div className="min-w-0 md:col-span-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-3">
              <div className="inline-flex flex-wrap items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-muted-foreground">
                <span>CS Soft Solutions · Mohali</span>
                <span aria-hidden="true">/</span>
                <span className="h-4 overflow-hidden text-signal-deep">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={profile.specialties[specialtyIdx]}
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="block"
                    >
                      {profile.specialties[specialtyIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>

              <div className="hidden text-right font-mono text-[0.58rem] leading-relaxed uppercase tracking-[0.12em] text-muted-foreground xl:block">
                <p className="text-signal-deep">FIG. 01 / TARUN KUMAR</p>
                <p>30.70°N · 76.71°E</p>
              </div>
            </div>

            <h1
              id="hero-title"
              className="display mt-6 text-[clamp(2.45rem,5vw,4.75rem)] text-pretty"
            >
              <LineReveal delay={0.05}>Python</LineReveal>
              <LineReveal delay={0.1}>backends,</LineReveal>
              <LineReveal delay={0.15}>AI voice &amp; APIs</LineReveal>
              <LineReveal delay={0.2}>
                built to <span className="text-signal">scale.</span>
              </LineReveal>
            </h1>

            <div className="mt-6 max-w-[58ch]">
              <p className="text-base leading-relaxed text-ink-soft sm:text-[1.05rem]">
                Software Engineer at{" "}
                <strong className="font-semibold text-ink">
                  CS Soft Solutions
                </strong>{" "}
                in Mohali. I build{" "}
                <strong className="font-semibold text-ink">
                  FastAPI &amp; Django
                </strong>{" "}
                services,{" "}
                <strong className="font-semibold text-ink">Celery/Redis</strong>{" "}
                task queues,{" "}
                <strong className="font-semibold text-ink">Stripe</strong>{" "}
                billing systems, and{" "}
                <strong className="font-semibold text-ink">
                  LiveKit voice agents
                </strong>
                .
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Button asChild size="cta" className="rounded-md">
                  <a href="#projects">
                    Explore Projects
                    <ArrowDown className="size-4" />
                  </a>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="cta"
                  onClick={onOpenResume}
                  className="rounded-md bg-paper-raised"
                >
                  <FileText className="size-4 text-signal-deep" />
                  Resume / CV
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="cta"
                  className="rounded-md bg-paper-raised"
                >
                  <a
                    href={profile.githubReposUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitHubMark className="size-4 text-signal-deep" />
                    GitHub ({profile.repoCount})
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="cta"
                  className="rounded-md bg-paper-raised"
                >
                  <a
                    href={profile.linkedIn}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <LinkedInMark className="size-4 text-[#0A66C2]" />
                    LinkedIn
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>

                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="btn-tactile inline-flex h-11 items-center gap-2 rounded-md border border-line bg-paper-raised px-3.5 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-muted-foreground hover:border-signal/60 hover:text-ink"
                >
                  <Command className="size-3.5 text-signal-deep" />
                  <span>Quick Search</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-paper-raised px-5 py-4">
              <dt className="eyebrow text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Interactive Architecture & Live Terminal Workbench */}
      <div className="mx-auto mt-10 max-w-[1680px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="rounded-md border border-line bg-paper-raised p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow text-signal-deep">System Workbench</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Inspect backend service topologies or run commands in the terminal.
              </p>
            </div>

            <LayoutGroup id="hero-workbench-mode">
              <div className="flex items-center gap-1 rounded-sm border border-line bg-paper p-0.5">
                <button
                  type="button"
                  onClick={() => setWorkbenchTab("split")}
                  className={cn(
                    "btn-tactile relative hidden items-center gap-1.5 whitespace-nowrap rounded-xs px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em] xl:inline-flex",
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
                    "btn-tactile relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xs px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em]",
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
                    "btn-tactile relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xs px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em]",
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

      <div className="mt-12">
        <TechMarquee />
      </div>
    </section>
  );
}
