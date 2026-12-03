import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CornerDownLeft, Sparkles, Terminal } from "lucide-react";

import { profile, projects, type ProjectItem } from "@/data/profile";
import { cn } from "@/lib/utils";

type TerminalEntry = {
  id: number;
  cwd: string;
  cmd: string;
  lines: readonly string[];
  project?: ProjectItem;
};

type SuggestionItem = {
  cmd: string;
  description: string;
  badge: "CMD" | "PROJECT" | "API";
  keywords: string;
};

const QUICK_COMMANDS = [
  "whoami",
  "ls projects",
  "cd ai-voice-agent",
  "curl /health-sphere",
  "cat stack.json",
  "contact",
] as const;

const CORE_SUGGESTIONS: readonly SuggestionItem[] = [
  {
    cmd: "help",
    description: "List all commands, shortcuts & project actions",
    badge: "CMD",
    keywords: "help commands usage guide",
  },
  {
    cmd: "whoami",
    description: "Engineer profile, role & location",
    badge: "CMD",
    keywords: "whoami tarun profile role bio",
  },
  {
    cmd: "ls projects",
    description: "List flagship repositories & live apps",
    badge: "CMD",
    keywords: "ls list projects repos",
  },
  {
    cmd: "cat stack.json",
    description: "Inspect Python, database, async & web stack",
    badge: "CMD",
    keywords: "cat stack json python fastapi django",
  },
  {
    cmd: "experience",
    description: "CS Soft Solutions career progression",
    badge: "CMD",
    keywords: "experience work history cs soft solutions",
  },
  {
    cmd: "education",
    description: "MCA (Python) & B.Sc. Computer Science record",
    badge: "CMD",
    keywords: "education mca bsc degree university",
  },
  {
    cmd: "contact",
    description: "Email, GitHub & LinkedIn links",
    badge: "CMD",
    keywords: "contact email github linkedin hire",
  },
  {
    cmd: "pwd",
    description: "Print current working directory",
    badge: "CMD",
    keywords: "pwd directory path",
  },
  {
    cmd: "clear",
    description: "Reset terminal output history",
    badge: "CMD",
    keywords: "clear reset cls",
  },
];

const PROJECT_SUGGESTIONS: readonly SuggestionItem[] = projects.flatMap((p) => [
  {
    cmd: `cd ${p.id}`,
    description: `${p.name} — inspect stack & architecture`,
    badge: "PROJECT" as const,
    keywords: `${p.id} ${p.repoName} ${p.name} ${p.stack.join(" ")} ${p.tagline}`.toLowerCase(),
  },
  {
    cmd: `open ${p.id}`,
    description: `Open ${p.name} detail page & system diagram`,
    badge: "PROJECT" as const,
    keywords: `open ${p.id} ${p.repoName} ${p.name} diagram`.toLowerCase(),
  },
  {
    cmd: `curl /${p.id}`,
    description: `Inspect ${p.name} API & runtime metadata`,
    badge: "API" as const,
    keywords: `curl /${p.id} ${p.repoName} api endpoint`.toLowerCase(),
  },
  {
    cmd: `cat ${p.id}`,
    description: `Print ${p.name} summary, highlights & links`,
    badge: "PROJECT" as const,
    keywords: `cat ${p.id} ${p.repoName} ${p.name}`.toLowerCase(),
  },
]);

const ALL_SUGGESTIONS: readonly SuggestionItem[] = [
  ...CORE_SUGGESTIONS,
  ...PROJECT_SUGGESTIONS,
];

function findProject(query: string): ProjectItem | undefined {
  const q = query.trim().replace(/^\/+/, "").toLowerCase();
  if (!q) return undefined;
  return (
    projects.find(
      (p) => p.id.toLowerCase() === q || p.repoName.toLowerCase() === q,
    ) ??
    projects.find(
      (p) =>
        p.id.toLowerCase().startsWith(q) ||
        p.repoName.toLowerCase().startsWith(q) ||
        p.name.toLowerCase().startsWith(q),
    ) ??
    projects.find(
      (p) =>
        p.id.toLowerCase().includes(q) ||
        p.repoName.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q),
    )
  );
}

function getSuggestions(
  rawInput: string,
  cwdProject: ProjectItem | null,
): SuggestionItem[] {
  const trimmed = rawInput.trimStart();
  if (!trimmed) return [];

  const q = trimmed.toLowerCase();
  const candidates: SuggestionItem[] = cwdProject
    ? [
        {
          cmd: "cd ..",
          description: "Return to home directory (~)",
          badge: "CMD",
          keywords: "cd .. back home parent",
        },
        // Inside a project directory, only suggest `cd ..` for `cd` (no sibling projects)
        ...ALL_SUGGESTIONS.filter((item) => !item.cmd.startsWith("cd ")),
      ]
    : [...ALL_SUGGESTIONS];

  const scored: { item: SuggestionItem; score: number }[] = [];

  for (const item of candidates) {
    const cmdLower = item.cmd.toLowerCase();
    if (cmdLower === q) {
      scored.push({ item, score: 100 });
    } else if (cmdLower.startsWith(q)) {
      scored.push({ item, score: 90 - Math.min(item.cmd.length, 40) * 0.1 });
    } else {
      const cmdParts = cmdLower.split(/[\s/-]+/);
      const wordPrefix = cmdParts.some((part) => part.startsWith(q));
      if (wordPrefix) {
        // Prefer `cd <project>` when typing a bare project prefix like "ai" or "health"
        const boost = cmdLower.startsWith("cd ") ? 4 : cmdLower.startsWith("open ") ? 3 : 0;
        scored.push({ item, score: 75 + boost });
      } else if (cmdLower.includes(q)) {
        scored.push({ item, score: 60 });
      } else if (item.keywords.includes(q)) {
        const boost = cmdLower.startsWith("cd ") ? 2 : 0;
        scored.push({ item, score: 45 + boost });
      }
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.cmd.length - b.item.cmd.length);
  return scored.slice(0, 6).map((s) => s.item);
}

type EvalResult = {
  lines: readonly string[];
  nextCwdProject?: ProjectItem | null;
  matchedProject?: ProjectItem;
  openProjectId?: string;
};

function formatProjectInspect(p: ProjectItem): readonly string[] {
  return [
    `${p.name} (${p.language}) — ${p.tagline}`,
    `Stack:   ${p.stack.join(" · ")}`,
    `Note:    ${p.architectureNote}`,
    `GitHub:  ${p.githubUrl}`,
    ...(p.liveUrl ? [`Live:    ${p.liveUrl}`] : []),
  ];
}

function evaluateCommand(
  raw: string,
  cwdProject: ProjectItem | null,
): EvalResult {
  const trimmed = raw.trim();
  const lower = trimmed.toLowerCase();
  if (!lower) return { lines: [] };

  if (lower === "help") {
    return {
      lines: [
        "Available commands (type for live autocomplete, Tab to complete):",
        "  whoami              → Engineer profile & current role",
        "  ls / ls projects    → Flagship GitHub builds",
        "  cd <project>        → Inspect project & switch directory",
        "  open <project>      → Open project detail & architecture diagram",
        "  cat stack.json      → Primary Python & AI tech stack",
        "  curl /<project>     → Inspect API & runtime payload",
        "  experience          → CS Soft Solutions progression",
        "  education           → MCA & B.Sc. CS record",
        "  contact             → Email, LinkedIn & GitHub",
        "  clear               → Reset terminal history",
      ],
    };
  }

  if (lower === "pwd") {
    return {
      lines: [cwdProject ? `/home/tarun/${cwdProject.id}` : "/home/tarun"],
    };
  }

  if (lower === "whoami") {
    return {
      lines: [
        `${profile.name} (@${profile.handle})`,
        `Role:     ${profile.role} @ ${profile.company}`,
        `Location: ${profile.location} (IST)`,
        "Focus:    Python · FastAPI · Django DRF · Celery · Redis · LiveKit AI",
      ],
    };
  }

  if (lower === "ls projects" || lower === "ls") {
    if (lower === "ls" && cwdProject) {
      return {
        lines: [
          `[${cwdProject.index}] ${cwdProject.id}/`,
          ...cwdProject.highlights.map((h) => `  ├─ ${h}`),
          `  └─ Tip: run "open ${cwdProject.id}" or "cd .."`,
        ],
        matchedProject: cwdProject,
      };
    }
    return {
      lines: projects.map(
        (p) =>
          `[${p.index}] ${p.repoName.padEnd(24, " ")} ${p.language.padEnd(11, " ")} ${p.liveUrl ? "● LIVE" : "○ REPO"}`,
      ),
    };
  }

  if (lower === "cd" || lower === "cd ~" || lower === "cd .." || lower === "cd /") {
    return {
      lines: ["Changed directory to ~ (/home/tarun)"],
      nextCwdProject: null,
    };
  }

  if (lower.startsWith("cd ")) {
    const target = trimmed.slice(3).trim();
    if (cwdProject) {
      if (target.startsWith("../")) {
        const sibling = findProject(target.slice(3));
        if (sibling) {
          return {
            lines: [
              `Changed directory to ~/${sibling.id}`,
              ...formatProjectInspect(sibling),
            ],
            nextCwdProject: sibling,
            matchedProject: sibling,
          };
        }
      }
      return {
        lines: [
          `cd: no such subdirectory in ~/${cwdProject.id}: ${target}`,
          'Run "cd .." to return to ~ before switching projects.',
        ],
      };
    }

    const project = findProject(target);
    if (project) {
      return {
        lines: [
          `Changed directory to ~/${project.id}`,
          ...formatProjectInspect(project),
        ],
        nextCwdProject: project,
        matchedProject: project,
      };
    }
    return {
      lines: [
        `cd: no such project: ${target}`,
        'Type "ls projects" or start typing a project slug (e.g. "cd ai-voice-agent").',
      ],
    };
  }

  if (lower === "open" && cwdProject) {
    return {
      lines: [`Opening ${cwdProject.name} detail page & system architecture...`],
      matchedProject: cwdProject,
      openProjectId: cwdProject.id,
    };
  }

  if (lower.startsWith("open ")) {
    const target = trimmed.slice(5).trim();
    const project = findProject(target);
    if (project) {
      return {
        lines: [`Opening ${project.name} detail page & system architecture...`],
        matchedProject: project,
        openProjectId: project.id,
      };
    }
    return {
      lines: [`open: project not found: ${target}`],
    };
  }

  if (lower === "cat stack.json" || lower === "stack") {
    return {
      lines: [
        "{",
        '  "backend": ["Python 3.13", "FastAPI", "Django DRF", "Flask"],',
        '  "data":    ["PostgreSQL", "MySQL", "SQLAlchemy 2.x", "Alembic", "Redis"],',
        '  "async":   ["Celery", "WebSockets", "LiveKit WebRTC", "Deepgram", "Groq"],',
        '  "web":     ["TypeScript", "React", "Next.js 16", "Tailwind CSS", "Docker"]',
        "}",
      ],
    };
  }

  if (lower.startsWith("cat ")) {
    const target = trimmed.slice(4).trim();
    const project = findProject(target);
    if (project) {
      return {
        lines: formatProjectInspect(project),
        matchedProject: project,
      };
    }
    return {
      lines: [`cat: file or project not found: ${target}`],
    };
  }

  if (lower.startsWith("curl")) {
    const target = trimmed.slice(4).trim();
    const project = target ? findProject(target) : (cwdProject ?? findProject("health-sphere"));
    if (project && project.id !== "health-sphere") {
      return {
        lines: [
          `HTTP/1.1 200 OK · GET /projects/${project.id}`,
          JSON.stringify(
            {
              service: project.id,
              name: project.name,
              language: project.language,
              stack: project.stack.slice(0, 5),
              status: project.liveUrl ? "live" : "repository",
            },
            null,
            2,
          ),
        ],
        matchedProject: project,
      };
    }
    const hs = findProject("health-sphere");
    return {
      lines: [
        "HTTP/1.1 200 OK · Content-Type: application/json",
        '{ "service": "health-sphere", "rbac_roles": 8, "apis": ["REST", "GraphQL", "WS"],',
        '  "payments": "stripe_idempotent", "cache": "redis_pubsub", "status": "healthy" }',
      ],
      matchedProject: hs,
    };
  }

  if (lower === "experience") {
    return {
      lines: [
        "CS Soft Solutions (India) Pvt Ltd · Mohali (2 yrs 11 mos)",
        "  ├─ Software Engineer         (Aug 2025 — Present)",
        "  ├─ Junior Software Engineer  (Aug 2024 — Aug 2025)",
        "  └─ Internship Trainee        (Feb 2024 — Aug 2024)",
      ],
    };
  }

  if (lower === "education") {
    return {
      lines: [
        "• MCA (Python) — Chandigarh University (2023 — 2025)",
        "• B.Sc. Computer Science — Himachal Pradesh University (2020 — 2023)",
      ],
    };
  }

  if (lower === "contact") {
    return {
      lines: [
        `Email:    ${profile.email}`,
        `GitHub:   ${profile.github}`,
        `LinkedIn: ${profile.linkedIn}`,
      ],
    };
  }

  // Convenience: typing just a project slug directly inspects it
  const directProject = findProject(lower);
  if (directProject && lower.length >= 3) {
    return {
      lines: formatProjectInspect(directProject),
      matchedProject: directProject,
    };
  }

  return {
    lines: [
      `tarun@mohali:~$ command not found: ${raw}`,
      'Type "help", use Tab autocomplete, or click one of the quick commands below.',
    ],
  };
}

export function HeroTerminal({
  onOpenProject,
}: {
  onOpenProject?: (projectId: string) => void;
}) {
  const [input, setInput] = React.useState("");
  const [cwdProject, setCwdProject] = React.useState<ProjectItem | null>(null);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [navigatedSuggestions, setNavigatedSuggestions] = React.useState(false);
  const [dismissedFor, setDismissedFor] = React.useState<string | null>(null);
  const [cmdHistory, setCmdHistory] = React.useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = React.useState<number>(-1);
  const [history, setHistory] = React.useState<TerminalEntry[]>([
    {
      id: 1,
      cwd: "~",
      cmd: "whoami",
      lines: evaluateCommand("whoami", null).lines,
    },
    {
      id: 2,
      cwd: "~",
      cmd: "curl /health-sphere",
      lines: evaluateCommand("curl /health-sphere", null).lines,
      project: findProject("health-sphere"),
    },
  ]);

  const reduceMotion = useReducedMotion();
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const suggestions = React.useMemo(
    () => getSuggestions(input, cwdProject),
    [input, cwdProject],
  );
  const showSuggestions =
    input.trim().length > 0 &&
    suggestions.length > 0 &&
    dismissedFor !== input;

  const activeSuggestion = suggestions[selectedIndex] ?? suggestions[0] ?? null;

  const ghostSuffix = React.useMemo(() => {
    if (!input || !activeSuggestion) return "";
    if (activeSuggestion.cmd.toLowerCase().startsWith(input.toLowerCase())) {
      return activeSuggestion.cmd.slice(input.length);
    }
    return "";
  }, [input, activeSuggestion]);

  const runCommand = React.useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      setCmdHistory((prev) =>
        prev[prev.length - 1] === trimmed ? prev : [...prev.slice(-24), trimmed],
      );
      setHistoryCursor(-1);
      setDismissedFor(null);
      setNavigatedSuggestions(false);
      setSelectedIndex(0);

      if (trimmed.toLowerCase() === "clear") {
        setHistory([]);
        return;
      }

      const cwdLabel = cwdProject ? `~/${cwdProject.id}` : "~";
      const result = evaluateCommand(trimmed, cwdProject);
      if (result.nextCwdProject !== undefined) {
        setCwdProject(result.nextCwdProject);
      }

      setHistory((prev) => [
        ...prev.slice(-6),
        {
          id: Date.now() + Math.random(),
          cwd: cwdLabel,
          cmd: trimmed,
          lines: result.lines,
          project: result.matchedProject,
        },
      ]);

      if (result.openProjectId && onOpenProject) {
        onOpenProject(result.openProjectId);
      }
    },
    [cwdProject, onOpenProject],
  );

  const acceptSuggestion = React.useCallback((cmd: string) => {
    setInput(cmd);
    setSelectedIndex(0);
    setNavigatedSuggestions(false);
    setDismissedFor(cmd);
    inputRef.current?.focus();
  }, []);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setInput(next);
    setSelectedIndex(0);
    setNavigatedSuggestions(false);
    setDismissedFor(null);
    setHistoryCursor(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (showSuggestions) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % suggestions.length);
        setNavigatedSuggestions(true);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
        setNavigatedSuggestions(true);
        return;
      }
      if (e.key === "Tab" && activeSuggestion) {
        e.preventDefault();
        acceptSuggestion(activeSuggestion.cmd);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setDismissedFor(input);
        setNavigatedSuggestions(false);
        return;
      }
    }

    if (
      e.key === "ArrowRight" &&
      ghostSuffix &&
      activeSuggestion &&
      e.currentTarget.selectionStart === input.length
    ) {
      e.preventDefault();
      acceptSuggestion(activeSuggestion.cmd);
      return;
    }

    if (!showSuggestions && cmdHistory.length > 0) {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        const nextCursor =
          historyCursor === -1
            ? cmdHistory.length - 1
            : Math.max(0, historyCursor - 1);
        setHistoryCursor(nextCursor);
        const historicCmd = cmdHistory[nextCursor];
        setInput(historicCmd);
        setDismissedFor(historicCmd);
        return;
      }
      if (e.key === "ArrowDown" && historyCursor !== -1) {
        e.preventDefault();
        if (historyCursor >= cmdHistory.length - 1) {
          setHistoryCursor(-1);
          setInput("");
        } else {
          const nextCursor = historyCursor + 1;
          setHistoryCursor(nextCursor);
          const historicCmd = cmdHistory[nextCursor];
          setInput(historicCmd);
          setDismissedFor(historicCmd);
        }
      }
    }
  };

  const promptPrefix = cwdProject ? `~/${cwdProject.id}` : "~";

  const renderTerminalLine = (line: string) => {
    const urlMatch = line.match(/(https?:\/\/[^\s]+)/);
    if (!urlMatch) return line;
    const url = urlMatch[0];
    const idx = line.indexOf(url);
    return (
      <>
        {line.slice(0, idx)}
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-zinc-200 underline decoration-zinc-600 underline-offset-2 transition-colors hover:text-[#ff8b66] hover:decoration-[#ff8b66]"
        >
          {url}
        </a>
        {line.slice(idx + url.length)}
      </>
    );
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex h-full flex-col justify-between rounded-md border border-[#222229] bg-[#050506] text-zinc-100 shadow-sm"
    >
      {/* Terminal window header */}
      <div className="flex items-center justify-between border-b border-[#1d1d24] bg-[#0b0b0e] px-3.5 py-2 font-mono text-[0.65rem] text-zinc-400">
        <div className="flex min-w-0 items-center gap-2">
          <Terminal className="size-3.5 shrink-0 text-[#ff6b3d]" />
          <span className="truncate text-zinc-300">tarun@mohali</span>
          <span className="text-zinc-600">:</span>
          <span
            className={cn(
              "truncate rounded-xs px-1.5 py-0.5 text-[0.62rem]",
              cwdProject
                ? "border border-[#ff6b3d]/35 bg-[#ff6b3d]/12 text-[#ff9b7a]"
                : "bg-zinc-900 text-zinc-300",
            )}
          >
            {promptPrefix}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden text-[0.6rem] uppercase tracking-[0.08em] text-zinc-500 sm:inline">
            zsh
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand("clear");
              inputRef.current?.focus();
            }}
            className="btn-tactile rounded-xs border border-[#24242d] bg-[#050506] px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.06em] text-zinc-400 hover:border-[#ff6b3d]/60 hover:text-zinc-100"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Scrollback viewport */}
      <div
        ref={scrollRef}
        className="h-[296px] space-y-3 overflow-y-auto bg-[#050506] p-4 font-mono text-[0.72rem] leading-relaxed"
      >
        <AnimatePresence initial={false}>
          {history.length === 0 ? (
            <p className="text-zinc-500">
              Terminal cleared. Click a command below or type &ldquo;help&rdquo;.
            </p>
          ) : (
            history.map((entry) => (
              <motion.div
                key={entry.id}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-1"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-emerald-400/90">tarun@mohali</span>
                  <span className="text-zinc-600">:</span>
                  <span
                    className={cn(
                      "rounded-xs px-1.5 py-0.5 text-[0.68rem]",
                      entry.cwd !== "~"
                        ? "border border-[#ff6b3d]/30 bg-[#ff6b3d]/12 text-[#ff9b7a]"
                        : "bg-zinc-900/90 text-zinc-400",
                    )}
                  >
                    {entry.cwd}
                  </span>
                  <span className="text-[#ff6b3d]">$</span>
                  <span className="text-zinc-100">{entry.cmd}</span>
                </div>
                {entry.lines.map((line, i) => (
                  <p
                    key={`${entry.id}-${i}`}
                    className="whitespace-pre-wrap break-words pl-4 text-zinc-300"
                  >
                    {renderTerminalLine(line)}
                  </p>
                ))}
                {entry.project && onOpenProject && (
                  <div className="pl-4 pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenProject(entry.project!.id);
                      }}
                      className="btn-tactile inline-flex items-center gap-1 rounded-xs border border-[#2a2a35] bg-[#0e0e13] px-2.5 py-1 font-mono text-[0.625rem] text-[#ff8b66] hover:border-[#ff6b3d] hover:text-white"
                    >
                      Open {entry.project.name} Diagram
                      <ArrowUpRight className="size-3" />
                    </button>
                  </div>
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Bottom quick commands + live autocomplete prompt */}
      <div className="border-t border-[#1d1d24] bg-[#0b0b0e] p-3">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
              }}
              className="btn-tactile rounded-xs border border-[#24242d] bg-[#050506] px-2 py-1 font-mono text-[0.625rem] text-zinc-300 hover:border-[#ff6b3d] hover:text-white"
            >
              {cmd}
            </button>
          ))}
        </div>

        <div className="relative">
          <AnimatePresence>
            {showSuggestions && (
              <motion.div
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                transition={{ duration: 0.14 }}
                role="listbox"
                aria-label="Command suggestions"
                className="absolute inset-x-0 bottom-full z-30 mb-1.5 max-h-[210px] overflow-y-auto rounded-sm border border-[#272732] bg-[#09090c] shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-[#1d1d24] bg-[#0f0f14] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="size-2.5 text-[#ff6b3d]" />
                    Suggestions
                  </span>
                  <span>↑↓ select · Tab complete · Enter run</span>
                </div>
                <div className="divide-y divide-[#1a1a21]">
                  {suggestions.map((item, idx) => {
                    const isActive = idx === selectedIndex;
                    return (
                      <button
                        key={item.cmd}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={(e) => {
                          e.stopPropagation();
                          runCommand(item.cmd);
                          setInput("");
                          inputRef.current?.focus();
                        }}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 px-2.5 py-1.5 text-left font-mono transition-colors",
                          isActive
                            ? "bg-[#ff6b3d]/15 text-white"
                            : "bg-[#09090c] text-zinc-300 hover:bg-[#121218] hover:text-white",
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className={cn(
                              "text-xs",
                              isActive ? "text-[#ff6b3d]" : "text-zinc-500",
                            )}
                          >
                            $
                          </span>
                          <span className="truncate text-xs font-medium text-zinc-100">
                            {item.cmd}
                          </span>
                        </div>

                        <div className="flex min-w-0 items-center gap-2">
                          <span className="hidden truncate text-[0.65rem] text-zinc-400 sm:inline">
                            {item.description}
                          </span>
                          <span
                            className={cn(
                              "shrink-0 rounded-xs border px-1.5 py-0.5 text-[0.55rem] uppercase tracking-[0.08em]",
                              item.badge === "PROJECT"
                                ? "border-[#ff6b3d]/40 bg-[#ff6b3d]/15 text-[#ff9b7a]"
                                : "border-[#272732] bg-[#111116] text-zinc-400",
                            )}
                          >
                            {item.badge}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const commandToRun =
                showSuggestions && navigatedSuggestions && activeSuggestion
                  ? activeSuggestion.cmd
                  : input;
              runCommand(commandToRun);
              setInput("");
            }}
            className="flex items-center gap-2 rounded-xs border border-[#272732] bg-[#050506] px-2.5 py-1.5 focus-within:border-[#ff6b3d]/70"
          >
            <Terminal className="size-3.5 shrink-0 text-[#ff6b3d]" />
            <span
              className={cn(
                "inline-flex shrink-0 items-center rounded-xs px-1.5 py-0.5 font-mono text-[0.68rem] transition-colors",
                cwdProject
                  ? "border border-[#ff6b3d]/40 bg-[#ff6b3d]/15 text-[#ff9b7a]"
                  : "bg-zinc-900 text-zinc-300",
              )}
            >
              {promptPrefix}
            </span>
            <span className="shrink-0 font-mono text-xs text-[#ff6b3d]">$</span>

            <div className="relative flex min-w-0 flex-1 items-center">
              {ghostSuffix && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-pre font-mono text-xs leading-normal"
                >
                  <span className="invisible">{input}</span>
                  <span className="text-zinc-500">{ghostSuffix}</span>
                </div>
              )}
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                aria-label="Interactive terminal input"
                aria-autocomplete="list"
                aria-expanded={showSuggestions}
                autoComplete="off"
                spellCheck={false}
                className="relative z-10 w-full bg-transparent p-0 font-mono text-xs leading-normal text-zinc-100 caret-[#ff6b3d] outline-none"
              />
            </div>

            {ghostSuffix && activeSuggestion && (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => acceptSuggestion(activeSuggestion.cmd)}
                title="Accept suggestion (Tab)"
                className="btn-tactile shrink-0 rounded-xs border border-[#2a2a35] bg-[#111116] px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.06em] text-zinc-300 hover:border-[#ff6b3d] hover:text-white"
              >
                Tab
              </button>
            )}

            <button
              type="submit"
              aria-label="Run command"
              className="btn-tactile inline-flex size-7 shrink-0 items-center justify-center rounded-xs border border-[#2a2a35] bg-[#111116] text-zinc-400 hover:border-[#ff6b3d] hover:text-white"
            >
              <CornerDownLeft className="size-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
