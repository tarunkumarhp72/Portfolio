import * as React from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Network } from "lucide-react";

import { cn } from "@/lib/utils";

type MapNode = {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  width: number;
  height: number;
  caption: string;
  tag: string;
};

type MapPath = {
  id: string;
  d: string;
  nodes: readonly [string, string];
};

type TopologyPreset = {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  nodes: readonly MapNode[];
  paths: readonly MapPath[];
};

const topologies: readonly TopologyPreset[] = [
  {
    id: "health-sphere",
    tabLabel: "Health-Sphere",
    title: "Multi-tenant Healthcare API",
    subtitle: "REST + GraphQL + WebSockets + Idempotent Stripe",
    nodes: [
      {
        id: "client",
        label: "CLIENTS",
        sublabel: "Hospital + Portal",
        x: 130,
        y: 12,
        width: 140,
        height: 44,
        tag: "JWT + 8-Role RBAC",
        caption:
          "Doctors, labs, pharmacies, and patients authenticated via refresh-rotated JWTs.",
      },
      {
        id: "api",
        label: "FASTAPI",
        sublabel: "REST + GraphQL",
        x: 130,
        y: 84,
        width: 140,
        height: 48,
        tag: "Async Gateway",
        caption:
          "Unified FastAPI boundary handling validation, chunked file streams, and GraphQL analytics.",
      },
      {
        id: "stripe",
        label: "BILLING",
        sublabel: "Stripe Idempotent",
        x: 8,
        y: 182,
        width: 118,
        height: 52,
        tag: "Webhooks + Refunds",
        caption:
          "Idempotency keys prevent duplicate charges across retries, refunds, and webhook replays.",
      },
      {
        id: "redis",
        label: "REDIS",
        sublabel: "Cache + Pub/Sub",
        x: 141,
        y: 182,
        width: 118,
        height: 52,
        tag: "Sub-ms State",
        caption:
          "Drives live appointment queues and instant WebSocket clinical notifications.",
      },
      {
        id: "workers",
        label: "CELERY",
        sublabel: "Async Tasks",
        x: 274,
        y: 182,
        width: 118,
        height: 52,
        tag: "Background Jobs",
        caption:
          "Offloads lab PDF generation, audit logs, and scheduled notification pipelines.",
      },
      {
        id: "pg",
        label: "POSTGRESQL",
        sublabel: "SQLAlchemy + Alembic",
        x: 130,
        y: 292,
        width: 140,
        height: 48,
        tag: "Indexed Multi-Tenant",
        caption:
          "Strict schema constraints, tuned indexes, and async Alembic migrations per release.",
      },
    ],
    paths: [
      { id: "c-a", d: "M200 56 V84", nodes: ["client", "api"] },
      { id: "a-s", d: "M200 132 V156 H67 V182", nodes: ["api", "stripe"] },
      { id: "a-r", d: "M200 132 V182", nodes: ["api", "redis"] },
      { id: "a-w", d: "M200 132 V156 H333 V182", nodes: ["api", "workers"] },
      { id: "s-p", d: "M67 234 V264 H200 V292", nodes: ["stripe", "pg"] },
      { id: "r-p", d: "M200 234 V292", nodes: ["redis", "pg"] },
      { id: "w-p", d: "M333 234 V264 H200 V292", nodes: ["workers", "pg"] },
    ],
  },
  {
    id: "voice-ai",
    tabLabel: "AI Voice",
    title: "LiveKit Voice Agent Pipeline",
    subtitle: "Real-time STT → LLM → TTS conversational loop",
    nodes: [
      {
        id: "caller",
        label: "CALLER",
        sublabel: "WebRTC Audio",
        x: 130,
        y: 12,
        width: 140,
        height: 44,
        tag: "Full-Duplex Stream",
        caption:
          "Low-latency bidirectional audio frames captured directly from browser or telephony.",
      },
      {
        id: "livekit",
        label: "LIVEKIT",
        sublabel: "Room + VAD",
        x: 130,
        y: 84,
        width: 140,
        height: 48,
        tag: "Turn Detection",
        caption:
          "Manages WebRTC rooms, voice activity detection, and interruption handling.",
      },
      {
        id: "stt",
        label: "DEEPGRAM",
        sublabel: "Speech → Text",
        x: 8,
        y: 182,
        width: 118,
        height: 52,
        tag: "Streaming STT",
        caption:
          "Streams live transcripts token-by-token as the caller speaks.",
      },
      {
        id: "llm",
        label: "GROQ LLM",
        sublabel: "Reasoning",
        x: 141,
        y: 182,
        width: 118,
        height: 52,
        tag: "YAML Personas",
        caption:
          "Fast inference guided by YAML-defined triage, support, or booking instructions.",
      },
      {
        id: "tts",
        label: "TTS ENGINE",
        sublabel: "Text → Speech",
        x: 274,
        y: 182,
        width: 118,
        height: 52,
        tag: "Natural Synthesis",
        caption:
          "Synthesizes natural spoken replies streamed immediately back to the caller.",
      },
      {
        id: "hooks",
        label: "BACKEND",
        sublabel: "FastAPI Actions",
        x: 130,
        y: 292,
        width: 140,
        height: 48,
        tag: "Tool Execution",
        caption:
          "Executes appointment bookings, order lookups, and CRM state updates mid-call.",
      },
    ],
    paths: [
      { id: "v-1", d: "M200 56 V84", nodes: ["caller", "livekit"] },
      { id: "v-2", d: "M200 132 V156 H67 V182", nodes: ["livekit", "stt"] },
      { id: "v-3", d: "M200 132 V182", nodes: ["livekit", "llm"] },
      { id: "v-4", d: "M200 132 V156 H333 V182", nodes: ["livekit", "tts"] },
      { id: "v-5", d: "M67 234 V264 H200 V292", nodes: ["stt", "hooks"] },
      { id: "v-6", d: "M200 234 V292", nodes: ["llm", "hooks"] },
      { id: "v-7", d: "M333 234 V264 H200 V292", nodes: ["tts", "hooks"] },
    ],
  },
  {
    id: "microservices",
    tabLabel: "Microservices",
    title: "Distributed Feed Architecture",
    subtitle: "API Gateway + Isolated DBs + Redis Fan-Out",
    nodes: [
      {
        id: "edge",
        label: "GATEWAY",
        sublabel: "FastAPI + Gunicorn",
        x: 130,
        y: 12,
        width: 140,
        height: 44,
        tag: "Ingress Proxy",
        caption:
          "Terminates client traffic, validates JWT tokens, and routes across domain services.",
      },
      {
        id: "users",
        label: "USER SVC",
        sublabel: "Auth + Profiles",
        x: 8,
        y: 102,
        width: 118,
        height: 48,
        tag: "Port 8000",
        caption:
          "Independent authentication and user identity microservice with its own Postgres DB.",
      },
      {
        id: "posts",
        label: "POST SVC",
        sublabel: "Content + Media",
        x: 141,
        y: 102,
        width: 118,
        height: 48,
        tag: "Port 8001",
        caption:
          "Handles post creation, indexing, and publishing events to the feed pipeline.",
      },
      {
        id: "follow",
        label: "FOLLOW SVC",
        sublabel: "Social Graph",
        x: 274,
        y: 102,
        width: 118,
        height: 48,
        tag: "Graph Edges",
        caption:
          "Maintains follower/following relationships with isolated Alembic migrations.",
      },
      {
        id: "feed",
        label: "FEED SVC",
        sublabel: "Aggregator + Redis",
        x: 130,
        y: 198,
        width: 140,
        height: 50,
        tag: "Port 8002",
        caption:
          "Composes personalized timelines cached in Redis 7 for rapid feed reads.",
      },
      {
        id: "docker",
        label: "DOCKER",
        sublabel: "Postgres 15 + Compose",
        x: 130,
        y: 292,
        width: 140,
        height: 48,
        tag: "Per-Service DBs",
        caption:
          "Each microservice owns its schema and scales independently in Docker containers.",
      },
    ],
    paths: [
      { id: "m-1", d: "M200 56 V78 H67 V102", nodes: ["edge", "users"] },
      { id: "m-2", d: "M200 56 V102", nodes: ["edge", "posts"] },
      { id: "m-3", d: "M200 56 V78 H333 V102", nodes: ["edge", "follow"] },
      { id: "m-4", d: "M67 150 V174 H200 V198", nodes: ["users", "feed"] },
      { id: "m-5", d: "M200 150 V198", nodes: ["posts", "feed"] },
      { id: "m-6", d: "M333 150 V174 H200 V198", nodes: ["follow", "feed"] },
      { id: "m-7", d: "M200 248 V292", nodes: ["feed", "docker"] },
    ],
  },
];

export function SystemMap({
  initialPresetId,
}: {
  initialPresetId?: string;
}) {
  const [presetId, setPresetId] = React.useState<string>(
    initialPresetId ?? topologies[0].id,
  );
  const [activeNodeId, setActiveNodeId] = React.useState<string | null>("api");
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (initialPresetId) {
      setPresetId(initialPresetId);
      const found = topologies.find((item) => item.id === initialPresetId);
      setActiveNodeId(found?.nodes[1]?.id ?? null);
    }
  }, [initialPresetId]);

  const preset =
    topologies.find((item) => item.id === presetId) ?? topologies[0];
  const activeNode =
    preset.nodes.find((node) => node.id === activeNodeId) ?? preset.nodes[1];

  const handlePresetChange = (nextId: string) => {
    setPresetId(nextId);
    const nextPreset = topologies.find((item) => item.id === nextId);
    setActiveNodeId(nextPreset?.nodes[1]?.id ?? null);
  };

  const isPathActive = (pathNodes: readonly [string, string]) =>
    activeNode !== null && pathNodes.includes(activeNode.id);

  return (
    <div className="relative overflow-hidden rounded-md border border-line bg-paper-raised">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <Network className="size-3.5 text-signal-deep" aria-hidden="true" />
          <span className="eyebrow text-ink">Architecture Inspector</span>
        </div>

        <LayoutGroup id="system-map-tabs">
          <div
            role="tablist"
            aria-label="Architecture topologies"
            className="flex items-center gap-1 rounded-sm border border-line bg-paper p-0.5"
          >
            {topologies.map((item) => {
              const selected = item.id === preset.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handlePresetChange(item.id)}
                  className={cn(
                    "btn-tactile relative rounded-xs px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.08em]",
                    selected
                      ? "text-ink"
                      : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="topo-tab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xs bg-paper-sunk"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <div className="relative overflow-hidden p-4">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-45"
          aria-hidden="true"
        />

        <div className="relative mb-2 flex items-center justify-between">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-soft">
            {preset.title}
          </span>
          <span className="hidden font-mono text-[0.6rem] text-muted-foreground sm:inline">
            {preset.subtitle}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={preset.id}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg
              viewBox="0 0 400 356"
              className="relative block h-auto w-full"
              role="img"
              aria-label={`${preset.title}: interactive architecture diagram`}
            >
              {preset.paths.map((path) => {
                const highlighted = isPathActive(path.nodes);
                return (
                  <path
                    key={path.id}
                    d={path.d}
                    fill="none"
                    strokeWidth={highlighted ? 1.5 : 1}
                    strokeDasharray="3 6"
                    className={cn(
                      "animate-line-flow transition-colors duration-300",
                      highlighted ? "stroke-signal" : "stroke-line-strong",
                    )}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}

              {preset.nodes.map((node) => {
                const active = activeNode?.id === node.id;

                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label} ${node.sublabel}: ${node.caption}`}
                    aria-pressed={active}
                    onClick={() => setActiveNodeId(node.id)}
                    onFocus={() => setActiveNodeId(node.id)}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveNodeId(node.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.width}
                      height={node.height}
                      rx={3}
                      className={cn(
                        "transition-colors duration-200",
                        active
                          ? "fill-signal stroke-signal"
                          : "fill-paper stroke-line-strong hover:stroke-ink",
                      )}
                      strokeWidth={1}
                    />
                    <text
                      x={node.x + node.width / 2}
                      y={node.y + 19}
                      textAnchor="middle"
                      className={cn(
                        "font-mono text-[11px] font-medium tracking-[0.08em] transition-colors duration-200",
                        active ? "fill-primary-foreground" : "fill-ink",
                      )}
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.x + node.width / 2}
                      y={node.y + 34}
                      textAnchor="middle"
                      className={cn(
                        "font-sans text-[10px] transition-colors duration-200",
                        active
                          ? "fill-primary-foreground/85"
                          : "fill-ink-muted",
                      )}
                    >
                      {node.sublabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="min-h-[5.5rem] border-t border-line bg-paper px-4 py-3"
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-signal-deep">
            {activeNode ? `${activeNode.label} — ${activeNode.tag}` : "Inspect node"}
          </p>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted-foreground">
            Click / Hover
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
          {activeNode?.caption}
        </p>
      </div>
    </div>
  );
}
