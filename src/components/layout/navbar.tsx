import * as React from "react";
import { LayoutGroup, motion } from "motion/react";
import { ArrowUpRight, Command, FileText, Menu, Moon, Sun } from "lucide-react";

import { GitHubMark } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems, profile } from "@/data/profile";
import { useLocalTime } from "@/hooks/use-local-time";
import type { ThemeMode } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

export function Navbar({
  activeId,
  theme,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
  onNavigateHome,
}: {
  activeId: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
  onNavigateHome: (sectionId?: string) => void;
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const time = useLocalTime();

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4 lg:px-10 xl:px-12 print:hidden">
      <div className="mx-auto flex h-14 max-w-[1680px] items-center justify-between gap-3 rounded-lg border border-line bg-paper-raised/92 px-3.5 shadow-[0_4px_20px_-8px_rgba(20,18,14,0.08)] backdrop-blur-md sm:px-5">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome("top");
          }}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="flex size-8 items-center justify-center rounded-md bg-ink font-display text-xs font-semibold tracking-tight text-paper transition-transform duration-200 group-hover:-translate-y-0.5">
            TK
          </span>
          <span className="min-w-0">
            <span className="block font-display text-sm font-semibold leading-none tracking-[-0.02em] text-ink sm:text-base">
              {profile.name}
            </span>
            <span className="mt-0.5 hidden font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted-foreground sm:block">
              Mohali, IN · {time} IST
            </span>
          </span>
        </a>

        <LayoutGroup id="top-nav-pills">
          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome(item.id);
                  }}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.08em] transition-all duration-200 hover:-translate-y-0.5",
                    active ? "text-ink" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="top-nav-active"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-paper-sunk"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="btn-tactile hidden h-9 items-center gap-1.5 rounded-md border border-signal/30 bg-signal-wash/60 px-3 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-signal-deep hover:border-signal/60 hover:bg-signal-wash sm:inline-flex"
          >
            <FileText className="size-3.5 text-signal-deep" />
            Resume
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Search commands and repositories"
            className="btn-tactile inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-paper px-2.5 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted-foreground hover:border-signal/50 hover:text-ink"
          >
            <Command className="size-3.5 text-signal-deep" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded-xs border border-line bg-paper-raised px-1 py-0.5 text-[0.58rem] md:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="btn-tactile inline-flex size-9 items-center justify-center rounded-md border border-line bg-paper text-ink-soft hover:border-signal/50 hover:text-ink"
          >
            {theme === "dark" ? (
              <Sun className="size-3.5" />
            ) : (
              <Moon className="size-3.5" />
            )}
          </button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open menu"
                className="size-9 rounded-md lg:hidden"
              >
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88%] p-0 sm:max-w-sm">
              <SheetHeader className="border-b border-line px-6 py-5 pr-14">
                <SheetTitle className="font-display text-xl tracking-[-0.02em]">
                  {profile.name}
                </SheetTitle>
                <SheetDescription className="font-mono text-[0.65rem] uppercase tracking-[0.12em]">
                  Python Backend &amp; AI Systems
                </SheetDescription>
              </SheetHeader>

              <nav className="flex-1 overflow-y-auto px-6 py-4" aria-label="Sections">
                <ul>
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setMobileOpen(false);
                          onNavigateHome(item.id);
                        }}
                        className="group flex min-h-12 items-baseline gap-4 border-b border-line py-3.5"
                      >
                        <span className="font-mono text-[0.65rem] tabular-nums text-signal-deep">
                          {item.index}
                        </span>
                        <span className="font-display text-xl tracking-[-0.02em] transition-transform duration-200 group-hover:translate-x-1.5">
                          {item.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="btn-tactile mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-xs font-medium text-primary-foreground"
                >
                  <FileText className="size-3.5" />
                  Open Resume / CV
                </button>
              </nav>

              <SheetFooter className="border-t border-line px-6 py-5">
                <div className="flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
                  <span>{profile.shortLocation}</span>
                  <span className="tabular-nums text-ink">{time} IST</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={profile.githubReposUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile flex min-h-11 items-center justify-between rounded-md border border-line bg-paper-raised px-3 text-xs"
                  >
                    <span className="flex items-center gap-1.5">
                      <GitHubMark className="size-3.5 text-signal-deep" />
                      GitHub
                    </span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href={profile.linkedIn}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile flex min-h-11 items-center justify-between rounded-md border border-line bg-paper-raised px-3 text-xs"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
