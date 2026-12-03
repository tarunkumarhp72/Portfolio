import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CornerDownLeft, Terminal } from "lucide-react";

import { profile, projects } from "@/data/profile";

type TerminalEntry = {
  id: number;
  cmd: string;
  lines: readonly string[];
};

const QUICK_COMMANDS = [
  "whoami",
  "ls projects",
  "curl /health-sphere",
  "cat stack.json",
  "contact",
] as const;

function evaluateCommand(raw: string): readonly string[] {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];

  if (cmd === "help") {
    return [
      "Available commands:",
      "  whoami              → Engineer profile & current role",
      "  ls projects         → Flagship GitHub builds",
      "  curl /health-sphere → API surface & billing preview",
      "  cat stack.json      → Primary Python & AI tech stack",
      "  experience          → CS Soft Solutions progression",
      "  education           → MCA & B.Sc. CS record",
      "  contact             → Email, LinkedIn & GitHub",
      "  clear               → Reset terminal history",
    ];
  }

  if (cmd === "whoami") {
    return [
      `${profile.name} (@${profile.handle})`,
      `Role:     ${profile.role} @ ${profile.company}`,
      `Location: ${profile.location} (IST)`,
      `Focus:    Python · FastAPI · Django DRF · Celery · Redis · LiveKit AI`,
    ];
  }

  if (cmd === "ls projects" || cmd === "ls") {
    return projects
      .slice(0, 6)
      .map(
        (p) =>
          `[${p.index}] ${p.repoName.padEnd(22, " ")} ${p.language.padEnd(11, " ")} ${p.liveUrl ? "● LIVE" : "○ REPO"}`,
      );
  }

  if (cmd.startsWith("curl")) {
    return [
      "HTTP/1.1 200 OK · Content-Type: application/json",
      '{ "service": "health-sphere", "rbac_roles": 8, "apis": ["REST", "GraphQL", "WS"],',
      '  "payments": "stripe_idempotent", "cache": "redis_pubsub", "status": "healthy" }',
    ];
  }

  if (cmd === "cat stack.json" || cmd === "stack") {
    return [
      "{",
      '  "backend": ["Python 3.13", "FastAPI", "Django DRF", "Flask"],',
      '  "data":    ["PostgreSQL", "MySQL", "SQLAlchemy 2.x", "Alembic", "Redis"],',
      '  "async":   ["Celery", "WebSockets", "LiveKit WebRTC", "Deepgram", "Groq"],',
      '  "web":     ["TypeScript", "React", "Next.js 16", "Tailwind CSS", "Docker"]',
      "}",
    ];
  }

  if (cmd === "experience") {
    return [
      "CS Soft Solutions (India) Pvt Ltd · Mohali (2 yrs 11 mos)",
      "  ├─ Software Engineer         (Aug 2025 — Present)",
      "  ├─ Junior Software Engineer  (Aug 2024 — Aug 2025)",
      "  └─ Internship Trainee        (Feb 2024 — Aug 2024)",
    ];
  }

  if (cmd === "education") {
    return [
      "• MCA (Python) — Chandigarh University (2023 — 2025)",
      "• B.Sc. Computer Science — Himachal Pradesh University (2020 — 2023)",
    ];
  }

  if (cmd === "contact") {
    return [
      `Email:    ${profile.email}`,
      `GitHub:   ${profile.github}`,
      `LinkedIn: ${profile.linkedIn}`,
    ];
  }

  return [
    `tarun@mohali:~$ command not found: ${raw}`,
    'Type "help" or click one of the quick commands below.',
  ];
}

export function HeroTerminal() {
  const [input, setInput] = React.useState("");
  const [history, setHistory] = React.useState<TerminalEntry[]>([
    {
      id: 1,
      cmd: "whoami",
      lines: evaluateCommand("whoami"),
    },
    {
      id: 2,
      cmd: "curl /health-sphere",
      lines: evaluateCommand("curl /health-sphere"),
    },
  ]);
  const reduceMotion = useReducedMotion();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const runCommand = React.useCallback((raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      return;
    }
    const output = evaluateCommand(trimmed);
    setHistory((prev) => [
      ...prev.slice(-5),
      { id: Date.now() + Math.random(), cmd: trimmed, lines: output },
    ]);
  }, []);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div className="flex h-full flex-col justify-between rounded-md border border-line bg-paper">
      <div
        ref={scrollRef}
        className="h-[310px] space-y-3 overflow-y-auto p-4 font-mono text-[0.72rem] leading-relaxed"
      >
        <AnimatePresence initial={false}>
          {history.length === 0 ? (
            <p className="text-muted-foreground">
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
                <div className="flex items-center gap-2 text-signal-deep">
                  <span>$</span>
                  <span className="text-ink">{entry.cmd}</span>
                </div>
                {entry.lines.map((line, i) => (
                  <p
                    key={`${entry.id}-${i}`}
                    className="whitespace-pre-wrap break-words pl-4 text-ink-soft"
                  >
                    {line}
                  </p>
                ))}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <div className="border-t border-line bg-paper-raised p-3">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="btn-tactile rounded-xs border border-line bg-paper px-2 py-1 font-mono text-[0.625rem] text-ink-soft hover:border-signal hover:text-ink"
            >
              {cmd}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2 rounded-xs border border-line bg-paper px-2.5 py-1.5"
        >
          <Terminal className="size-3.5 shrink-0 text-signal-deep" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Type "help", "experience", "education"...'
            aria-label="Interactive terminal input"
            className="w-full bg-transparent font-mono text-xs text-ink outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            aria-label="Run command"
            className="btn-tactile inline-flex size-7 shrink-0 items-center justify-center rounded-xs border border-line bg-paper-raised text-muted-foreground hover:border-signal hover:text-ink"
          >
            <CornerDownLeft className="size-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
