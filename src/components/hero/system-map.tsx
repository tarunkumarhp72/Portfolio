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
  featuredInHero?: boolean;
  nodes: readonly MapNode[];
  paths: readonly MapPath[];
};

const topologies: readonly TopologyPreset[] = [
  {
    id: "health-sphere",
    tabLabel: "Health-Sphere",
    title: "Health-Sphere (planned design)",
    subtitle: "In progress: only authentication is built so far",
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
          "Planned design: Doctors, labs, pharmacies, and patients authenticated via refresh-rotated JWTs.",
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
          "Planned design: Unified FastAPI boundary handling validation, chunked file streams, and GraphQL analytics.",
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
          "Planned design: Idempotency keys prevent duplicate charges across retries, refunds, and webhook replays.",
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
          "Planned design: Drives live appointment queues and instant WebSocket clinical notifications.",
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
          "Planned design: Offloads lab PDF generation, audit logs, and scheduled notification pipelines.",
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
          "Planned design: Strict schema constraints, tuned indexes, and async Alembic migrations per release.",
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
    id: "ai-voice-agent",
    tabLabel: "AI Voice",
    title: "LiveKit Voice Agent Pipeline",
    subtitle: "Real-time STT → LLM → TTS conversational loop",
    featuredInHero: true,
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
        tag: "YAML Prompt",
        caption:
          "Replies follow a dental receptionist prompt defined in YAML.",
      },
      {
        id: "tts",
        label: "TTS ENGINE",
        sublabel: "Deepgram Aura-2",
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
        sublabel: "Planned actions",
        x: 130,
        y: 292,
        width: 140,
        height: 48,
        tag: "Tool Execution",
        caption:
          "Planned: booking and lookup actions during a call.",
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
    id: "fastapi-prod",
    tabLabel: "fastapi-prod",
    title: "fastapi-prod Clean Architecture",
    subtitle: "CLI Scaffolder → Route → Service → Repository → DB",
    featuredInHero: true,
    nodes: [
      {
        id: "cli",
        label: "CLI WIZARD",
        sublabel: "uvx / pip CLI",
        x: 130,
        y: 12,
        width: 140,
        height: 44,
        tag: "Flags or Prompts",
        caption:
          "Accepts database choice (--postgres/--mysql/--sqlite) and opt-in Redis, Celery, Docker flags.",
      },
      {
        id: "routes",
        label: "ROUTES",
        sublabel: "FastAPI Factory",
        x: 130,
        y: 84,
        width: 140,
        height: 48,
        tag: "HTTP Boundary",
        caption:
          "Lifespan events, request logging middleware, centralized exception handler, and /health.",
      },
      {
        id: "services",
        label: "SERVICES",
        sublabel: "Domain Logic",
        x: 8,
        y: 182,
        width: 118,
        height: 52,
        tag: "Zero DB Coupling",
        caption:
          "Business rules sit cleanly between HTTP routes and persistence repositories.",
      },
      {
        id: "repos",
        label: "REPOSITORY",
        sublabel: "SQLAlchemy 2.x",
        x: 141,
        y: 182,
        width: 118,
        height: 52,
        tag: "Async ORM",
        caption:
          "Typed async queries paired with pre-configured async Alembic migrations.",
      },
      {
        id: "workers",
        label: "REDIS + CELERY",
        sublabel: "Opt-in Modules",
        x: 274,
        y: 182,
        width: 118,
        height: 52,
        tag: "Background Jobs",
        caption:
          "Generated only when opted in—keeps lightweight services free of unused infrastructure.",
      },
      {
        id: "infra",
        label: "DOCKER + QA",
        sublabel: "Compose + pytest",
        x: 130,
        y: 292,
        width: 140,
        height: 48,
        tag: "Ship Ready",
        caption:
          "Includes docker-compose.yml, Makefile, pytest suite, ruff, black, isort, and mypy.",
      },
    ],
    paths: [
      { id: "fp-1", d: "M200 56 V84", nodes: ["cli", "routes"] },
      { id: "fp-2", d: "M200 132 V156 H67 V182", nodes: ["routes", "services"] },
      { id: "fp-3", d: "M200 132 V182", nodes: ["routes", "repos"] },
      { id: "fp-4", d: "M200 132 V156 H333 V182", nodes: ["routes", "workers"] },
      { id: "fp-5", d: "M67 234 V264 H200 V292", nodes: ["services", "infra"] },
      { id: "fp-6", d: "M200 234 V292", nodes: ["repos", "infra"] },
      { id: "fp-7", d: "M333 234 V264 H200 V292", nodes: ["workers", "infra"] },
    ],
  },
  {
    id: "microservices-fastapi",
    tabLabel: "Microservices",
    title: "Distributed Feed Architecture",
    subtitle: "API Gateway + Isolated DBs + Redis Fan-Out",
    featuredInHero: true,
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
        tag: "Port 8001",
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
        tag: "Port 8003",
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
        tag: "Port 8002",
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
        tag: "Port 8004",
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
  {
    id: "cloud-notes",
    tabLabel: "Cloud Notes",
    title: "Cloud Notes Encrypted Workspace",
    subtitle: "Dual Editors + Client-Side Crypto + Google Drive Backup",
    nodes: [
      {
        id: "ui",
        label: "FLUENT UI",
        sublabel: "Multi-Tab Shell",
        x: 130,
        y: 12,
        width: 140,
        height: 44,
        tag: "React + TypeScript",
        caption:
          "Windows 11 Notepad-inspired workspace tracking cursor coordinates, lines, and encoding.",
      },
      {
        id: "editors",
        label: "DUAL EDITORS",
        sublabel: "TipTap + CodeMirror 6",
        x: 130,
        y: 84,
        width: 140,
        height: 48,
        tag: "Rich + Markdown",
        caption:
          "Switches seamlessly between formatted TipTap rich text and CodeMirror 6 markdown.",
      },
      {
        id: "crypto",
        label: "CRYPTO LAYER",
        sublabel: "Zero-Knowledge",
        x: 8,
        y: 182,
        width: 118,
        height: 52,
        tag: "Client Encryption",
        caption:
          "Encrypts note payloads client-side before transmission so servers never store plaintext.",
      },
      {
        id: "tabs",
        label: "LOCAL CACHE",
        sublabel: "Tab Persistence",
        x: 141,
        y: 182,
        width: 118,
        height: 52,
        tag: "Offline Ready",
        caption:
          "Preserves unsaved tabs, cursor state, and rapid switching across browser sessions.",
      },
      {
        id: "drive",
        label: "DRIVE SYNC",
        sublabel: "Automated Backup",
        x: 274,
        y: 182,
        width: 118,
        height: 52,
        tag: "Cloud Export",
        caption:
          "Pushes scheduled encrypted snapshots directly to the user's Google Drive.",
      },
      {
        id: "api",
        label: "VERCEL API",
        sublabel: "Cloud Sync Backend",
        x: 130,
        y: 292,
        width: 140,
        height: 48,
        tag: "Split Deployment",
        caption:
          "Dedicated backend API service deployed on Vercel coordinating encrypted note storage.",
      },
    ],
    paths: [
      { id: "cn-1", d: "M200 56 V84", nodes: ["ui", "editors"] },
      { id: "cn-2", d: "M200 132 V156 H67 V182", nodes: ["editors", "crypto"] },
      { id: "cn-3", d: "M200 132 V182", nodes: ["editors", "tabs"] },
      { id: "cn-4", d: "M200 132 V156 H333 V182", nodes: ["editors", "drive"] },
      { id: "cn-5", d: "M67 234 V264 H200 V292", nodes: ["crypto", "api"] },
      { id: "cn-6", d: "M200 234 V292", nodes: ["tabs", "api"] },
      { id: "cn-7", d: "M333 234 V264 H200 V292", nodes: ["drive", "api"] },
    ],
  },
  {
    id: "copysync",
    tabLabel: "CopySync",
    title: "CopySync Cross-Device Pipeline",
    subtitle: "Ephemeral QR Pairing + Google OAuth + FastAPI + Postgres",
    nodes: [
      {
        id: "devices",
        label: "PHONE + PC",
        sublabel: "Web Clients",
        x: 130,
        y: 12,
        width: 140,
        height: 44,
        tag: "Cross-Platform",
        caption:
          "Mobile and desktop browsers share short clipboard text and persistent notes.",
      },
      {
        id: "api",
        label: "FASTAPI",
        sublabel: "Sync Gateway",
        x: 130,
        y: 84,
        width: 140,
        height: 48,
        tag: "REST Endpoints",
        caption:
          "Handles session pairing, clipboard payload validation, and note CRUD routes.",
      },
      {
        id: "qr",
        label: "QR SESSION",
        sublabel: "Ephemeral Token",
        x: 8,
        y: 182,
        width: 118,
        height: 52,
        tag: "Instant Handshake",
        caption:
          "Links phone and desktop in seconds via temporary scoped QR pairing codes.",
      },
      {
        id: "oauth",
        label: "GOOGLE OAUTH",
        sublabel: "Server Callback",
        x: 141,
        y: 182,
        width: 118,
        height: 52,
        tag: "Signed JWT",
        caption:
          "Exchanges Google OAuth credentials strictly server-side and issues signed app JWTs.",
      },
      {
        id: "alembic",
        label: "ALEMBIC",
        sublabel: "Schema Versioning",
        x: 274,
        y: 182,
        width: 118,
        height: 52,
        tag: "Migrations",
        caption:
          "Versioned database migrations keeping staging and production schemas in sync.",
      },
      {
        id: "pg",
        label: "POSTGRESQL",
        sublabel: "clipsync_db",
        x: 130,
        y: 292,
        width: 140,
        height: 48,
        tag: "Durable Notes",
        caption:
          "Persists signed-in user notes and device pairing metadata reliably.",
      },
    ],
    paths: [
      { id: "cs-1", d: "M200 56 V84", nodes: ["devices", "api"] },
      { id: "cs-2", d: "M200 132 V156 H67 V182", nodes: ["api", "qr"] },
      { id: "cs-3", d: "M200 132 V182", nodes: ["api", "oauth"] },
      { id: "cs-4", d: "M200 132 V156 H333 V182", nodes: ["api", "alembic"] },
      { id: "cs-5", d: "M67 234 V264 H200 V292", nodes: ["qr", "pg"] },
      { id: "cs-6", d: "M200 234 V292", nodes: ["oauth", "pg"] },
      { id: "cs-7", d: "M333 234 V264 H200 V292", nodes: ["alembic", "pg"] },
    ],
  },
  {
    id: "totp-2fa",
    tabLabel: "TOTP 2FA",
    title: "TOTP Two-Factor Auth Flow",
    subtitle: "Python 3.13 + FastAPI + RFC 6238 Authenticator Verification",
    nodes: [
      {
        id: "login",
        label: "STAGE 01",
        sublabel: "Email + Password",
        x: 130,
        y: 12,
        width: 140,
        height: 44,
        tag: "Primary Factor",
        caption:
          "Verifies hashed user credentials before issuing a pending 2FA challenge.",
      },
      {
        id: "fastapi",
        label: "FASTAPI",
        sublabel: "Python 3.13 Core",
        x: 130,
        y: 84,
        width: 140,
        height: 48,
        tag: "OpenAPI /docs",
        caption:
          "Exposes typed auth endpoints and interactive Swagger docs on FastAPI Cloud.",
      },
      {
        id: "qr",
        label: "PROVISION",
        sublabel: "Secret + QR URI",
        x: 8,
        y: 182,
        width: 118,
        height: 52,
        tag: "Enrollment",
        caption:
          "Generates Base32 secret keys and otpauth:// URIs for Google Authenticator / Authy.",
      },
      {
        id: "totp",
        label: "TOTP VERIFY",
        sublabel: "30–60s Window",
        x: 141,
        y: 182,
        width: 118,
        height: 52,
        tag: "RFC 6238",
        caption:
          "Validates time-synchronized 6-digit OTP codes with clock-drift tolerance.",
      },
      {
        id: "audit",
        label: "GUARD",
        sublabel: "Challenge State",
        x: 274,
        y: 182,
        width: 118,
        height: 52,
        tag: "Replay Protection",
        caption:
          "Blocks unverified sessions from accessing protected application endpoints.",
      },
      {
        id: "cloud",
        label: "FASTAPI CLOUD",
        sublabel: "Live Deployment",
        x: 130,
        y: 292,
        width: 140,
        height: 48,
        tag: "Production URL",
        caption:
          "Hosted live with public Swagger playground for end-to-end 2FA testing.",
      },
    ],
    paths: [
      { id: "tf-1", d: "M200 56 V84", nodes: ["login", "fastapi"] },
      { id: "tf-2", d: "M200 132 V156 H67 V182", nodes: ["fastapi", "qr"] },
      { id: "tf-3", d: "M200 132 V182", nodes: ["fastapi", "totp"] },
      { id: "tf-4", d: "M200 132 V156 H333 V182", nodes: ["fastapi", "audit"] },
      { id: "tf-5", d: "M67 234 V264 H200 V292", nodes: ["qr", "cloud"] },
      { id: "tf-6", d: "M200 234 V292", nodes: ["totp", "cloud"] },
      { id: "tf-7", d: "M333 234 V264 H200 V292", nodes: ["audit", "cloud"] },
    ],
  },
  {
    id: "mh2-store",
    tabLabel: "MH2 Store",
    title: "MH2 Wine & Spirits Storefront",
    subtitle: "Next.js 16 App Router + Supabase Postgres + Staff /admin",
    nodes: [
      {
        id: "shopper",
        label: "STOREFRONT",
        sublabel: "Mobile + Desktop",
        x: 130,
        y: 12,
        width: 140,
        height: 44,
        tag: "Apple HIG UI",
        caption:
          "Responsive glassmorphic navigation with sticky mobile pickup & delivery actions.",
      },
      {
        id: "nextjs",
        label: "NEXT.JS 16",
        sublabel: "App Router + SSR",
        x: 130,
        y: 84,
        width: 140,
        height: 48,
        tag: "Server Pagination",
        caption:
          "Renders paginated cellar catalogs (16 items/page) with live search and sorting.",
      },
      {
        id: "carousel",
        label: "CATALOG",
        sublabel: "Dept Carousels",
        x: 8,
        y: 182,
        width: 118,
        height: 52,
        tag: "Motion UX",
        caption:
          "Touch-friendly promotional sliders and continuous department discovery.",
      },
      {
        id: "fulfill",
        label: "FULFILLMENT",
        sublabel: "Pickup + Uber Eats",
        x: 141,
        y: 182,
        width: 118,
        height: 52,
        tag: "1-Tap Flows",
        caption:
          "Direct 1-tap Uber Eats delivery routing and 15-minute curbside pickup.",
      },
      {
        id: "admin",
        label: "STAFF ADMIN",
        sublabel: "Protected /admin",
        x: 274,
        y: 182,
        width: 118,
        height: 52,
        tag: "Inventory CRUD",
        caption:
          "Authenticated staff portal for real-time product, pricing, and stock toggles.",
      },
      {
        id: "supabase",
        label: "SUPABASE",
        sublabel: "PostgreSQL",
        x: 130,
        y: 292,
        width: 140,
        height: 48,
        tag: "Live Catalog DB",
        caption:
          "Backs storefront queries, stock filters, and admin inventory mutations.",
      },
    ],
    paths: [
      { id: "mh-1", d: "M200 56 V84", nodes: ["shopper", "nextjs"] },
      { id: "mh-2", d: "M200 132 V156 H67 V182", nodes: ["nextjs", "carousel"] },
      { id: "mh-3", d: "M200 132 V182", nodes: ["nextjs", "fulfill"] },
      { id: "mh-4", d: "M200 132 V156 H333 V182", nodes: ["nextjs", "admin"] },
      { id: "mh-5", d: "M67 234 V264 H200 V292", nodes: ["carousel", "supabase"] },
      { id: "mh-6", d: "M200 234 V292", nodes: ["fulfill", "supabase"] },
      { id: "mh-7", d: "M333 234 V264 H200 V292", nodes: ["admin", "supabase"] },
    ],
  },
];

export function SystemMap({
  initialPresetId,
  lockedPresetId,
}: {
  initialPresetId?: string;
  lockedPresetId?: string;
}) {
  const effectiveDefault = lockedPresetId ?? initialPresetId ?? topologies.find((t) => t.featuredInHero)!.id;
  const [presetId, setPresetId] = React.useState<string>(effectiveDefault);
  const [activeNodeId, setActiveNodeId] = React.useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    const target = lockedPresetId ?? initialPresetId;
    if (target) {
      setPresetId(target);
      const found = topologies.find((item) => item.id === target);
      setActiveNodeId(found?.nodes[1]?.id ?? null);
    }
  }, [initialPresetId, lockedPresetId]);

  const visibleTabs = React.useMemo(
    () => topologies.filter((t) => t.featuredInHero),
    [],
  );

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
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-md border border-line bg-paper-raised">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <Network className="size-3.5 text-signal-deep" aria-hidden="true" />
          <span className="eyebrow text-ink">
            {lockedPresetId ? `System Architecture · ${preset.tabLabel}` : "Architecture Inspector"}
          </span>
        </div>

        {!lockedPresetId && (
          <LayoutGroup id="system-map-tabs">
            <div
              role="tablist"
              aria-label="Architecture topologies"
              className="flex flex-wrap items-center gap-1 rounded-sm border border-line bg-paper p-0.5"
            >
              {visibleTabs.map((item) => {
                const selected = item.id === preset.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handlePresetChange(item.id)}
                    className={cn(
                      "btn-tactile relative rounded-xs px-2.5 py-1 font-mono text-xs uppercase tracking-[0.08em]",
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
        )}
      </div>

      <div className="relative flex-1 overflow-hidden p-4">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-45"
          aria-hidden="true"
        />

        <div className="relative mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-soft">
            {preset.title}
          </span>
          <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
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
              className="relative mx-auto block h-auto max-h-[380px] w-full max-w-[520px]"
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
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-signal-deep">
            {activeNode ? `${activeNode.label} — ${activeNode.tag}` : "Inspect node"}
          </p>
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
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
