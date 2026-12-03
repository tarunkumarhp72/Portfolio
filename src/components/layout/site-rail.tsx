import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { navItems, profile } from "@/data/profile";
import { useLocalTime } from "@/hooks/use-local-time";
import { cn } from "@/lib/utils";

export function SiteRail({ activeId }: { activeId: string }) {
  const time = useLocalTime();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[19rem] flex-col overflow-y-auto border-r border-line bg-paper px-8 py-8 lg:flex">
      <a
        href="#top"
        className="group flex items-center gap-3"
      >
        <span className="flex size-10 shrink-0 items-center justify-center border border-ink bg-ink font-display text-sm font-semibold text-paper">
          TK
        </span>
        <span className="min-w-0">
          <span className="block font-display text-lg leading-none tracking-[-0.02em]">
            {profile.name}
          </span>
          <span className="mt-1 block font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
            {profile.role}
          </span>
        </span>
        <span className="sr-only">Back to top</span>
      </a>

      <div className="mt-7 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
        <span className="signal-dot" aria-hidden="true" />
        Noida, Uttar Pradesh
      </div>

      <nav className="mt-12 flex-1" aria-label="Sections">
        <p className="eyebrow text-muted-foreground">Index</p>
        <ul className="mt-4 space-y-0.5">
          {navItems.map((item) => {
            const active = activeId === item.id;

            return (
              <li key={item.id} className="relative">
                {active && (
                  <motion.span
                    layoutId="rail-active"
                    className="absolute top-1/2 -left-4 h-4 w-px -translate-y-1/2 bg-signal"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "group flex items-baseline gap-3 py-1.5 transition-colors",
                    active ? "text-ink" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[0.65rem] tabular-nums transition-colors",
                      active
                        ? "text-signal-deep"
                        : "text-muted-foreground group-hover:text-muted-foreground",
                    )}
                  >
                    {item.index}
                  </span>
                  <span className="font-display text-[1.05rem] tracking-[-0.01em]">
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="space-y-4 border-t border-line pt-5">
        <div className="flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
          <span>Local time</span>
          <span className="tabular-nums text-ink">{time} IST</span>
        </div>

        <a
          href={profile.linkedIn}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between border border-line px-3 py-2.5 text-xs transition-colors hover:border-ink hover:bg-paper-raised"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>

        <p className="font-mono text-[0.65rem] leading-relaxed text-muted-foreground">
          Backend engineering.
          <br />
          Healthcare technology.
        </p>
      </div>
    </aside>
  );
}
