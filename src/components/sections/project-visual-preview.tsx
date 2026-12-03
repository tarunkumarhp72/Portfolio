import { motion, useReducedMotion } from "motion/react";
import { Radio } from "lucide-react";

import type { ProjectItem } from "@/data/profile";

export function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  const reduceMotion = useReducedMotion();

  if (project.previewKind === "voice-pipeline") {
    const stages =
      project.id === "ai-voice-agent"
        ? ["Caller Audio", "LiveKit VAD", "Deepgram STT", "Groq LLM", "TTS Stream"]
        : ["User Prompt", "Context Window", "Gemini Model", "Stream Output"];

    const bars = [14, 24, 18, 30, 22, 28, 16, 26, 20, 14, 25, 19];

    return (
      <div className="border-b border-line bg-paper p-4">
        <div className="flex items-center justify-between gap-2 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted-foreground">
          <span>Real-Time Signal Pipeline</span>
          <span className="flex items-center gap-1.5 text-signal-deep">
            <Radio className="size-3" aria-hidden="true" />
            Audio Stream
          </span>
        </div>

        <div className="mt-3 flex h-10 items-center justify-center gap-1.5 rounded-sm border border-line bg-paper-raised px-3">
          {bars.map((height, idx) => (
            <motion.span
              key={idx}
              className="w-1 rounded-xs bg-signal"
              initial={{ height: height * 0.6 }}
              animate={
                reduceMotion
                  ? { height: height * 0.75 }
                  : {
                      height: [height * 0.45, height, height * 0.55],
                    }
              }
              transition={{
                duration: 1.1 + (idx % 4) * 0.2,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: idx * 0.06,
              }}
            />
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {stages.map((stage, idx) => (
            <span key={stage} className="flex items-center gap-1.5">
              <span className="rounded-xs border border-line bg-paper-raised px-2 py-0.5 font-mono text-[0.6rem] text-ink-soft">
                {stage}
              </span>
              {idx < stages.length - 1 && (
                <span className="font-mono text-[0.6rem] text-signal-deep">→</span>
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (project.previewKind === "cli-scaffolder") {
    return (
      <div className="border-b border-line bg-paper p-4 font-mono text-[0.68rem]">
        <div className="flex items-center justify-between border-b border-line pb-2 text-[0.6rem] uppercase tracking-[0.1em] text-muted-foreground">
          <span>CLI Scaffolder</span>
          <span className="text-signal-deep">PyPI / uvx</span>
        </div>
        <div className="mt-2.5 space-y-1 text-ink-soft">
          <p className="text-ink">
            <span className="text-signal-deep">$</span> uvx fastapi-prod create api --postgres --redis --celery
          </p>
          <p className="text-muted-foreground">
            ✓ Generated Route → Service → Repository → DB layers
          </p>
          <p className="text-muted-foreground">
            ✓ Wired async SQLAlchemy 2.x + Alembic + Docker Compose
          </p>
        </div>
      </div>
    );
  }

  if (project.previewKind === "service-mesh") {
    const services = [
      { name: "Gateway", port: ":80" },
      { name: "Users", port: ":8000" },
      { name: "Posts", port: ":8001" },
      { name: "Feed + Redis", port: ":8002" },
    ];
    return (
      <div className="border-b border-line bg-paper p-4">
        <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted-foreground">
          <span>Service Mesh Topology</span>
          <span className="text-signal-deep">Isolated DBs</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {services.map((svc) => (
            <div
              key={svc.name}
              className="rounded-xs border border-line bg-paper-raised px-2.5 py-2 text-center"
            >
              <span className="block font-mono text-[0.65rem] font-medium text-ink">
                {svc.name}
              </span>
              <span className="block font-mono text-[0.58rem] text-signal-deep">
                {svc.port}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.previewKind === "api-console") {
    const isTotp = project.id === "totp-2fa";
    return (
      <div className="border-b border-line bg-paper p-4 font-mono text-[0.66rem]">
        <div className="flex items-center justify-between border-b border-line pb-2 text-[0.6rem] uppercase tracking-[0.1em]">
          <span className="text-ink-soft">
            {isTotp ? "POST /auth/verify-totp" : "POST /api/v1/payments/stripe"}
          </span>
          <span className="text-live">200 OK</span>
        </div>
        <pre className="mt-2.5 whitespace-pre-wrap break-words leading-relaxed text-ink-soft">
          {isTotp
            ? `{ "2fa_verified": true, "totp_window": "30s", "jwt_issued": true }`
            : `{ "tenant": "hospital_01", "rbac": "DOCTOR", "idempotent": true, "ws_event": "queued" }`}
        </pre>
      </div>
    );
  }

  // app-window
  const displayUrl = project.liveUrl
    ? project.liveUrl.replace("https://", "")
    : `github.com/tarunkumarhp72/${project.repoName}`;

  return (
    <div className="border-b border-line bg-paper p-4">
      <div className="flex items-center justify-between gap-2 rounded-xs border border-line bg-paper-raised px-2.5 py-1.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-xs bg-line-strong" />
          <span className="size-2 rounded-xs bg-line-strong" />
          <span className="size-2 rounded-xs bg-signal" />
        </div>
        <span className="truncate font-mono text-[0.625rem] text-muted-foreground">
          {displayUrl}
        </span>
        <span className="font-mono text-[0.58rem] uppercase text-live">
          {project.liveUrl ? "HTTPS" : "REPO"}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {project.metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xs border border-line bg-paper-raised px-2 py-1.5"
          >
            <span className="block font-mono text-[0.55rem] uppercase tracking-[0.08em] text-muted-foreground">
              {m.label}
            </span>
            <span className="mt-0.5 block truncate font-mono text-[0.65rem] font-medium text-ink">
              {m.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
