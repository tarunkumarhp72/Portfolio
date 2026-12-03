import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown, ExternalLink, GitFork, Globe, Search, Star } from "lucide-react";

import { GitHubMark } from "@/components/ui/brand-icons";
import { allRepositories, profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function RepoArchive() {
  const [expanded, setExpanded] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [langFilter, setLangFilter] = React.useState<string>("All");
  const reduceMotion = useReducedMotion();

  const languages = ["All", "Python", "TypeScript", "JavaScript"];

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return allRepositories.filter((repo) => {
      const matchesLang =
        langFilter === "All" ||
        repo.language.toLowerCase().includes(langFilter.toLowerCase());
      const matchesQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q);
      return matchesLang && matchesQuery;
    });
  }, [query, langFilter]);

  return (
    <div className="mt-10 rounded-md border border-line bg-paper-raised">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-sm border border-line bg-paper text-signal-deep">
            <GitHubMark className="size-4" />
          </span>
          <div>
            <p className="eyebrow text-ink">
              Complete GitHub Repository Index ({allRepositories.length} Public Repos)
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Browse every repository from github.com/{profile.handle} with live deployment links.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="btn-tactile inline-flex min-h-10 items-center gap-2 rounded-sm border border-line bg-paper px-3.5 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink hover:border-signal"
        >
          <span>{expanded ? "Hide All 20 Repos" : "Explore All 20 Repos"}</span>
          <ChevronDown
            className={cn(
              "size-3.5 transition-transform duration-200",
              expanded && "rotate-180",
            )}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="border-t border-line p-5">
              <div className="flex flex-col justify-between gap-3 pb-4 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:max-w-xs">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter repositories..."
                    aria-label="Filter all 20 repositories"
                    className="h-9 w-full rounded-sm border border-line bg-paper pr-3 pl-8 font-mono text-xs text-ink outline-none focus:border-signal"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLangFilter(lang)}
                      className={cn(
                        "btn-tactile rounded-xs border px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.08em]",
                        langFilter === lang
                          ? "border-signal bg-signal-wash/40 text-ink"
                          : "border-line bg-paper text-muted-foreground hover:border-signal/50 hover:text-ink",
                      )}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-line border-t border-line">
                {filtered.map((repo) => (
                  <div
                    key={repo.name}
                    className="grid items-center gap-3 py-3 sm:grid-cols-12 sm:gap-4"
                  >
                    <div className="sm:col-span-4">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink hover:text-signal-deep"
                      >
                        <span>{repo.name}</span>
                        <ArrowUpRight className="size-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </a>
                      <div className="mt-0.5 flex items-center gap-2 font-mono text-[0.6rem] text-muted-foreground">
                        <span>{repo.language}</span>
                        <span>· {repo.updatedAt}</span>
                        {repo.stars ? (
                          <span className="inline-flex items-center gap-0.5 text-ink-soft">
                            <Star className="size-2.5 fill-signal text-signal" />
                            {repo.stars}
                          </span>
                        ) : null}
                        {repo.forks ? (
                          <span className="inline-flex items-center gap-0.5 text-ink-soft">
                            <GitFork className="size-2.5" />
                            {repo.forks}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-muted-foreground sm:col-span-6">
                      {repo.description}
                    </p>

                    <div className="flex items-center justify-start gap-2 sm:col-span-2 sm:justify-end">
                      {repo.liveUrl && (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-tactile inline-flex items-center gap-1 rounded-xs border border-line bg-paper px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-ink hover:border-signal/60"
                        >
                          <Globe className="size-2.5 text-signal-deep" aria-hidden="true" />
                          Live
                          <ExternalLink className="size-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
