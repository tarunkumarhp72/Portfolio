import * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FolderGit2,
  Hash,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";

import { navItems, profile, projects } from "@/data/profile";
import type { ThemeMode } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

type CommandItem = {
  id: string;
  group: "Actions" | "Sections" | "GitHub Repositories";
  label: string;
  subtitle: string;
  keywords: string;
  icon: "action" | "section" | "repo" | "theme" | "copy";
  onSelect: () => void;
};

export function CommandPalette({
  open,
  onOpenChange,
  theme,
  onToggleTheme,
  onSelectProject,
  onNavigateHome,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectProject: (projectId: string) => void;
  onNavigateHome: (sectionId?: string) => void;
}) {
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  React.useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  const allItems = React.useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: "action-email",
        group: "Actions",
        label: copiedEmail ? "Copied tarunkumarhp72@gmail.com" : "Copy Email Address",
        subtitle: profile.email,
        keywords: "email contact mail gmail copy tarunkumarhp72",
        icon: "copy",
        onSelect: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          setCopiedEmail(true);
          window.setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light Drafting Mode" : "Switch to Dark Workbench Mode",
        subtitle: "Toggle interface contrast theme",
        keywords: "theme dark light mode appearance",
        icon: "theme",
        onSelect: () => {
          onToggleTheme();
          onOpenChange(false);
        },
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub Repositories",
        subtitle: "github.com/tarunkumarhp72 (20 repos)",
        keywords: "github code repositories tarunkumarhp72",
        icon: "action",
        onSelect: () => {
          window.open(profile.githubReposUrl, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/tarun-kumar-software-engineer",
        keywords: "linkedin resume experience profile",
        icon: "action",
        onSelect: () => {
          window.open(profile.linkedIn, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
    ];

    const sectionItems: CommandItem[] = navItems.map((item) => ({
      id: `section-${item.id}`,
      group: "Sections",
      label: `${item.index} / ${item.label}`,
      subtitle: `Jump to ${item.label.toLowerCase()} section`,
      keywords: `${item.label} ${item.id} section`,
      icon: "section",
      onSelect: () => {
        onOpenChange(false);
        onNavigateHome(item.id);
      },
    }));

    const repoItems: CommandItem[] = projects.map((project) => ({
      id: `repo-${project.id}`,
      group: "GitHub Repositories",
      label: project.name,
      subtitle: `${project.language} · ${project.tagline}`,
      keywords: `${project.name} ${project.repoName} ${project.stack.join(" ")} ${project.tagline}`,
      icon: "repo",
      onSelect: () => {
        onOpenChange(false);
        onSelectProject(project.id);
      },
    }));

    return [...actions, ...sectionItems, ...repoItems];
  }, [copiedEmail, theme, onToggleTheme, onOpenChange, onSelectProject, onNavigateHome]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [allItems, query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[activeIndex]?.onSelect();
    }
  };

  const groups = React.useMemo(() => {
    const map = new Map<CommandItem["group"], CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs"
              />
            </DialogPrimitive.Overlay>

            <DialogPrimitive.Content asChild forceMount>
              <motion.div
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: -12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: -8 }
                }
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="fixed top-[12%] left-1/2 z-50 w-[92vw] max-w-xl -translate-x-1/2 overflow-hidden rounded-lg border border-line-strong bg-paper-raised shadow-2xl outline-none"
              >
                <DialogPrimitive.Title className="sr-only">
                  Command Palette
                </DialogPrimitive.Title>
                <DialogPrimitive.Description className="sr-only">
                  Search sections, GitHub projects, or run quick actions.
                </DialogPrimitive.Description>

                <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
                  <Search className="size-4 shrink-0 text-signal-deep" />
                  <input
                    type="text"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleInputKeyDown}
                    placeholder="Jump to project, FastAPI, LiveKit, email, theme..."
                    className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted-foreground"
                  />
                  <DialogPrimitive.Close
                    aria-label="Close command palette"
                    className="btn-tactile inline-flex size-7 items-center justify-center rounded-sm border border-line bg-paper text-muted-foreground hover:border-signal/60 hover:text-ink"
                  >
                    <X className="size-4" />
                  </DialogPrimitive.Close>
                </div>

                <div className="max-h-[60vh] overflow-y-auto p-2">
                  {filtered.length === 0 ? (
                    <p className="px-4 py-10 text-center font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                      No matching commands or repositories
                    </p>
                  ) : (
                    groups.map(([groupName, items]) => (
                      <div key={groupName} className="mb-3 last:mb-1">
                        <p className="px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
                          {groupName}
                        </p>
                        <div className="space-y-0.5">
                          {items.map((item) => {
                            const flatIndex = filtered.indexOf(item);
                            const isActive = flatIndex === activeIndex;

                            return (
                              <button
                                key={item.id}
                                type="button"
                                onMouseEnter={() => setActiveIndex(flatIndex)}
                                onClick={item.onSelect}
                                className={cn(
                                  "relative flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left transition-colors",
                                  isActive ? "text-ink" : "text-ink-soft",
                                )}
                              >
                                {isActive && (
                                  <motion.span
                                    layoutId="command-active-row"
                                    transition={{
                                      type: "spring",
                                      stiffness: 460,
                                      damping: 34,
                                    }}
                                    className="absolute inset-0 rounded-md border border-line bg-paper-sunk"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="relative flex min-w-0 items-center gap-3">
                                  <span className="flex size-7 shrink-0 items-center justify-center rounded-sm border border-line bg-paper text-signal-deep">
                                    {item.icon === "repo" && <FolderGit2 className="size-3.5" />}
                                    {item.icon === "section" && <Hash className="size-3.5" />}
                                    {item.icon === "action" && <ArrowUpRight className="size-3.5" />}
                                    {item.icon === "copy" &&
                                      (copiedEmail ? (
                                        <Check className="size-3.5 text-live" />
                                      ) : (
                                        <Copy className="size-3.5" />
                                      ))}
                                    {item.icon === "theme" &&
                                      (theme === "dark" ? (
                                        <Sun className="size-3.5" />
                                      ) : (
                                        <Moon className="size-3.5" />
                                      ))}
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block truncate text-sm font-medium">
                                      {item.label}
                                    </span>
                                    <span className="block truncate font-mono text-[0.65rem] text-muted-foreground">
                                      {item.subtitle}
                                    </span>
                                  </span>
                                </span>
                                <span className="relative shrink-0 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted-foreground">
                                  Enter
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-line bg-paper px-4 py-2 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-muted-foreground">
                  <span>↑↓ Navigate · Enter Select</span>
                  <span>ESC Close</span>
                </div>
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
