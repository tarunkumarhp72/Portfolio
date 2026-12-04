export const profile = {
  name: "Tarun Kumar",
  firstName: "Tarun",
  handle: "tarunkumarhp72",
  role: "Software Engineer",
  company: "CS Soft Solutions (India) Pvt Ltd",
  location: "Mohali, Punjab, India",
  shortLocation: "Mohali, IN",
  timeZone: "Asia/Kolkata",
  email: "tarunkumarhp72@gmail.com",
  linkedIn: "https://www.linkedin.com/in/tarun-kumar-software-engineer/",
  github: "https://github.com/tarunkumarhp72",
  githubReposUrl: "https://github.com/tarunkumarhp72?tab=repositories",
  avatarUrl: "/avatar.jpg",
  experienceYears: "2+ yrs",
  repoCount: 20,
  linkedInFollowers: "1,024",
  headline: "Python backends, AI voice pipelines & APIs built for real scale.",
  intro:
    "Python Software Engineer at CS Soft Solutions (Mohali), architecting high-throughput FastAPI & Django backends, distributed Celery/Redis workers, Stripe payment workflows, and real-time LiveKit AI voice agents.",
  summary:
    "I am a Python backend developer specializing in building high-performance APIs and scalable web applications. Over recent projects, I've built AI-powered applications, real-time communication platforms, and secure payment systems with FastAPI, Django, PostgreSQL, Celery, and Redis.",
  linkedInTagline:
    "Python Developer | Django (DRF, ORM) • FastAPI • Flask | Celery • Redis • PostgreSQL | Stripe API Integration",
  specialties: [
    "FastAPI & Microservices",
    "LiveKit AI Voice Agents",
    "Django DRF & PostgreSQL",
    "Celery, Redis & Stripe",
  ],
  focus: [
    "Python",
    "FastAPI",
    "Django DRF",
    "PostgreSQL",
    "Redis & Celery",
    "LiveKit AI",
    "Stripe API",
    "Docker",
    "TypeScript",
  ],
  sourceNote:
    "Grounded in Tarun Kumar's LinkedIn profile and 20 public GitHub repositories (tarunkumarhp72).",
} as const;

export type Role = {
  title: string;
  period: string;
  duration: string;
  note?: string;
  highlights: readonly string[];
  tags?: readonly string[];
};

export type Company = {
  name: string;
  period: string;
  totalDuration: string;
  location: string;
  mode: string;
  summary: string;
  roles: readonly Role[];
};

export const experience: readonly Company[] = [
  {
    name: "CS Soft Solutions (India) Pvt Ltd",
    period: "Feb 2024 — Present",
    totalDuration: "2 yrs 11 mos",
    location: "Mohali, Punjab, India",
    mode: "On-site · Full-time",
    summary:
      "Progressed from Python Trainee to Junior Software Engineer to Software Engineer — designing multi-tenant APIs, async job pipelines, payment integrations, and production backend services.",
    roles: [
      {
        title: "Software Engineer",
        period: "Aug 2025 — Present",
        duration: "Current",
        note: "Leading backend architecture across FastAPI, Django REST Framework, and real-time services.",
        highlights: [
          "Architecting scalable REST & GraphQL APIs backed by PostgreSQL, SQLAlchemy, and Redis caching.",
          "Building idempotent Stripe payment & refund workflows, WebSocket event streams, and containerized deployments.",
          "Developing real-time AI voice and LLM-backed backend services with LiveKit, Deepgram, and Groq.",
        ],
        tags: ["FastAPI", "Django DRF", "PostgreSQL", "Redis", "Celery", "Stripe", "Docker"],
      },
      {
        title: "Junior Software Engineer",
        period: "Aug 2024 — Aug 2025",
        duration: "1 yr 1 mo",
        note: "Core backend feature delivery, database migrations, and asynchronous task orchestration.",
        highlights: [
          "Implemented service-repository data layers with SQLAlchemy, Alembic migrations, and Django ORM.",
          "Integrated Redis caching, Celery background workers, and role-based access control (RBAC) across client products.",
          "Collaborated in Agile sprints shipping production Flask, Django, and FastAPI backends.",
        ],
        tags: ["Python", "SQLAlchemy", "Alembic", "Flask", "Redis", "Agile"],
      },
      {
        title: "Internship Trainee",
        period: "Feb 2024 — Aug 2024",
        duration: "7 mos",
        note: "Python Developer Expert Training Program.",
        highlights: [
          "Completed intensive production Python backend training covering OOP, relational modeling, and ORM patterns.",
          "Built foundational REST services with Flask, Django, SQLAlchemy, and responsive web interfaces.",
        ],
        tags: ["Python", "OOP", "SQLAlchemy", "ORM", "CSS"],
      },
    ],
  },
];

export type ProjectCategory = "all" | "backend" | "ai" | "fullstack";

export type ProjectPreviewKind =
  | "api-console"
  | "cli-scaffolder"
  | "voice-pipeline"
  | "service-mesh"
  | "app-window";

export type ProjectGallerySlide = {
  id: string;
  label: string;
  caption: string;
  imageUrl?: string;
};

export type ProjectItem = {
  id: string;
  index: string;
  name: string;
  repoName: string;
  category: Exclude<ProjectCategory, "all">;
  featured?: boolean;
  previewKind: ProjectPreviewKind;
  tagline: string;
  problem: string;
  description: string;
  architectureNote: string;
  highlights: readonly string[];
  metrics: readonly { label: string; value: string }[];
  stack: readonly string[];
  language: string;
  stars?: number;
  forks?: number;
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  updatedAt: string;
  gallery?: readonly ProjectGallerySlide[];
};

export const projects: readonly ProjectItem[] = [
  {
    id: "health-sphere",
    index: "01",
    name: "Health-Sphere",
    repoName: "health-sphere",
    category: "backend",
    featured: true,
    previewKind: "api-console",
    tagline: "Multi-tenant healthcare operations platform with REST, GraphQL & Stripe.",
    problem:
      "Hospital workflows span patients, doctors, labs, pharmacies, and billing — requiring strict tenant isolation, idempotent payments, and real-time queue updates.",
    description:
      "Production-grade Healthcare Management Platform built with FastAPI, supporting REST & GraphQL APIs, WebSocket clinical alerts, Redis Pub/Sub, chunked medical file streaming, and Stripe billing with refunds.",
    architectureNote:
      "Combines 8-role RBAC, refresh-rotated JWTs, idempotency keys on payment APIs, PostgreSQL query indexing, and Docker Compose orchestration.",
    highlights: [
      "8-tier RBAC (Super Admin, Hospital Admin, Doctor, Nurse, Receptionist, Lab Tech, Pharmacist, Patient)",
      "Idempotent Stripe payment APIs with webhook verification and automated refund support",
      "Real-time appointment & lab queue notifications over WebSockets + Redis Pub/Sub",
      "Chunked medical file uploads/streaming downloads & GraphQL analytics dashboard",
    ],
    metrics: [
      { label: "Auth Model", value: "8-Role RBAC + JWT" },
      { label: "API Surface", value: "REST + GraphQL + WS" },
      { label: "Billing", value: "Idempotent Stripe" },
    ],
    stack: ["FastAPI", "PostgreSQL", "GraphQL", "WebSockets", "Redis", "Stripe", "Docker"],
    language: "Python",
    githubUrl: "https://github.com/tarunkumarhp72/health-sphere",
    updatedAt: "Jul 2026",
  },
  {
    id: "ai-voice-agent",
    index: "02",
    name: "AI Voice Agent",
    repoName: "ai-voice-agent",
    category: "ai",
    featured: true,
    previewKind: "voice-pipeline",
    tagline: "Real-time LiveKit voice calling agent executing STT → LLM → TTS.",
    problem:
      "Voice assistants break down when speech recognition, LLM reasoning, and audio synthesis run sequentially with high turn latency.",
    description:
      "Real-time conversational AI voice calling agent built on LiveKit that streams caller audio through Deepgram STT, Groq LLM reasoning, and natural TTS synthesis with YAML-configurable personas.",
    architectureNote:
      "Full-duplex WebRTC audio pipeline with turn detection and declarative YAML prompts for telehealth triage, customer support, and restaurant ordering.",
    highlights: [
      "Full-duplex real-time audio streaming inside LiveKit rooms",
      "Low-latency Deepgram STT → Groq LLM → TTS conversational loop",
      "YAML-driven persona prompts for telehealth, support, and booking flows",
    ],
    metrics: [
      { label: "Transport", value: "LiveKit WebRTC" },
      { label: "Pipeline", value: "Deepgram → Groq → TTS" },
      { label: "Personas", value: "3 YAML Agent Modes" },
    ],
    stack: ["Python", "LiveKit", "Deepgram STT", "Groq LLM", "TTS", "YAML"],
    language: "Python",
    stars: 2,
    githubUrl: "https://github.com/tarunkumarhp72/ai-voice-agent",
    updatedAt: "Apr 2026",
  },
  {
    id: "fastapi-prod",
    index: "03",
    name: "fastapi-prod",
    repoName: "fastapi-prod",
    category: "backend",
    featured: true,
    previewKind: "cli-scaffolder",
    tagline: "Installable Python CLI scaffolder for layered FastAPI services.",
    problem:
      "FastAPI gives developers freedom but no standard project structure — teams waste days wiring async SQLAlchemy, Alembic, Celery, Redis, and Docker cleanly.",
    description:
      "Installable CLI (`pip install fastapi-prod` / `uvx fastapi-prod`) that scaffolds production FastAPI applications via an interactive wizard or CLI flags.",
    architectureNote:
      "Enforces Route -> Service -> Repository -> Database separation with async SQLAlchemy 2.x, async Alembic, Pydantic Settings, pytest, ruff, mypy, and opt-in Redis/Celery/Docker.",
    highlights: [
      "Interactive wizard or flag-driven scaffolding (`--database`, `--redis`, `--celery`, `--docker`)",
      "Async SQLAlchemy 2.x + async Alembic pre-wired for PostgreSQL, MySQL, or SQLite",
      "Includes sample CRUD resource, GET /health, pytest suite, Makefile, and linters",
    ],
    metrics: [
      { label: "Install", value: "uvx / pip CLI" },
      { label: "Pattern", value: "Route → Service → Repo" },
      { label: "Stack Opts", value: "Celery · Redis · Docker" },
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy 2.x", "Alembic", "Celery", "Redis", "Docker"],
    language: "Python",
    stars: 2,
    githubUrl: "https://github.com/tarunkumarhp72/fastapi-prod",
    updatedAt: "Aug 2026",
  },
  {
    id: "microservices-fastapi",
    index: "04",
    name: "Social Feed Microservices",
    repoName: "microservices-fastapi",
    category: "backend",
    featured: true,
    previewKind: "service-mesh",
    tagline: "Distributed social platform with API Gateway & isolated service DBs.",
    problem:
      "Monolithic social feeds bottleneck when user auth, posts, follower graphs, and timeline fan-out share a single database and process.",
    description:
      "Microservices-based social media platform built with FastAPI and Gunicorn, splitting User, Post, Follower, and Feed aggregation behind an API Gateway with Redis caching.",
    architectureNote:
      "Database-per-service architecture using isolated PostgreSQL 15 containers, independent Alembic migration histories, and Redis 7 feed caching.",
    highlights: [
      "API Gateway routing traffic across User (:8000), Post (:8001), Follower, and Feed (:8002)",
      "Per-service PostgreSQL databases with independent Alembic migration tracks",
      "Redis 7 feed cache + Gunicorn worker pools orchestrated via Docker Compose",
    ],
    metrics: [
      { label: "Services", value: "Gateway + 4 Domains" },
      { label: "Data", value: "Isolated Postgres + Redis" },
      { label: "Runtime", value: "Gunicorn + Docker" },
    ],
    stack: ["FastAPI", "Gunicorn", "PostgreSQL", "Redis", "Alembic", "Docker Compose"],
    language: "Python",
    forks: 1,
    githubUrl: "https://github.com/tarunkumarhp72/microservices-fastapi",
    updatedAt: "Jul 2026",
  },
  {
    id: "cloud-notes",
    index: "05",
    name: "Cloud Notes",
    repoName: "cloud-notes",
    category: "fullstack",
    featured: true,
    previewKind: "app-window",
    tagline: "Zero-knowledge encrypted workspace modeled after Windows 11 Notepad.",
    problem:
      "Browser note apps force a trade-off between plain speed and rich formatting while storing plaintext notes on third-party servers.",
    description:
      "Privacy-first multi-tab note editor combining TipTap rich text and CodeMirror 6 markdown modes, client-side zero-knowledge encryption, and automated Google Drive backups.",
    architectureNote:
      "Split React/TypeScript frontend and backend API deployed on Vercel, complete with line/column/encoding status bar and encrypted cloud sync.",
    highlights: [
      "Dual editor engines: TipTap rich text & CodeMirror 6 markdown/plain text",
      "Client-side zero-knowledge encryption with automated Google Drive backups",
      "Windows 11 Fluent multi-tab UI with live cursor, char count, and encoding telemetry",
    ],
    metrics: [
      { label: "Security", value: "Zero-Knowledge" },
      { label: "Editors", value: "TipTap + CodeMirror 6" },
      { label: "Status", value: "Live on Vercel" },
    ],
    stack: ["TypeScript", "React", "TipTap", "CodeMirror 6", "Encryption", "Vercel"],
    language: "TypeScript",
    githubUrl: "https://github.com/tarunkumarhp72/cloud-notes",
    liveUrl: "https://cloud-notes-web.vercel.app/",
    liveLabel: "Vercel Live",
    updatedAt: "Nov 2026",
  },
  {
    id: "copysync",
    index: "06",
    name: "CopySync",
    repoName: "CopySync",
    category: "fullstack",
    previewKind: "app-window",
    tagline: "Instant phone-to-PC clipboard & note sync via temporary QR pairing.",
    problem:
      "Moving snippets and links between phone and desktop usually requires messaging yourself or installing heavy platform-locked apps.",
    description:
      "Cross-device clipboard synchronization platform pairing devices instantly over ephemeral QR sessions while persisting signed-in notes with Google OAuth and PostgreSQL.",
    architectureNote:
      "FastAPI + Alembic + PostgreSQL backend paired with a responsive TypeScript web client and backend-only Google OAuth JWT exchange.",
    highlights: [
      "Temporary QR pairing for instant zero-friction phone-to-PC clipboard sync",
      "Google OAuth callback handled strictly server-side with signed JWT sessions",
    ],
    metrics: [
      { label: "Sync", value: "Ephemeral QR Pairing" },
      { label: "Backend", value: "FastAPI + Postgres" },
      { label: "Status", value: "Live on Vercel" },
    ],
    stack: ["TypeScript", "FastAPI", "PostgreSQL", "Alembic", "Google OAuth", "QR Sync"],
    language: "TypeScript",
    githubUrl: "https://github.com/tarunkumarhp72/CopySync",
    liveUrl: "https://copy-sync.vercel.app",
    liveLabel: "Vercel Live",
    updatedAt: "Nov 2026",
  },
  {
    id: "totp-2fa",
    index: "07",
    name: "TOTP 2FA Auth System",
    repoName: "TOTP-Based-2FA-Authentication-System-FastAPI",
    category: "backend",
    previewKind: "api-console",
    tagline: "Two-factor authentication API with 30–60s TOTP rotation live in prod.",
    problem:
      "Password-only logins expose accounts to credential stuffing without an RFC-compliant second factor.",
    description:
      "Secure Two-Factor Authentication backend built with Python 3.13+ and FastAPI implementing Time-based One-Time Passwords compatible with Google Authenticator and Authy.",
    architectureNote:
      "Deployed live on FastAPI Cloud with interactive Swagger /docs, secret provisioning, and time-window verification.",
    highlights: [
      "Two-stage email/password + 6-digit TOTP verification every 30–60 seconds",
      "Production OpenAPI documentation and live demo on FastAPI Cloud",
    ],
    metrics: [
      { label: "Protocol", value: "TOTP (RFC 6238)" },
      { label: "Runtime", value: "Python 3.13 + FastAPI" },
      { label: "Status", value: "Live Cloud API" },
    ],
    stack: ["Python 3.13", "FastAPI", "TOTP", "OpenAPI", "Security"],
    language: "Python",
    githubUrl: "https://github.com/tarunkumarhp72/TOTP-Based-2FA-Authentication-System-FastAPI",
    liveUrl: "https://totp-based-2fa-authentication-system-fastapi-a3c7ddc7.fastapicloud.dev/",
    liveLabel: "FastAPI Cloud",
    updatedAt: "Jun 2026",
  },
  {
    id: "mh2-store",
    index: "08",
    name: "MH2 Wine & Spirits",
    repoName: "liquor-store-shop",
    category: "fullstack",
    previewKind: "app-window",
    tagline: "Production Next.js 16 storefront with Supabase & staff admin portal.",
    problem:
      "Local retail storefronts need fast server-paginated browsing, instant pickup/delivery flows, and non-technical inventory management.",
    description:
      "Digital cellar showcase and storefront for MH2 Wine & Liquor Store featuring server-side pagination, live catalog search, department carousels, and a protected /admin portal.",
    architectureNote:
      "Built with Next.js 16 App Router, TypeScript, Tailwind CSS, Framer Motion, and Supabase PostgreSQL.",
    highlights: [
      "Server-side paginated cellar catalog (16 items/page) with instant search & filters",
      "Protected staff /admin inventory dashboard backed by Supabase PostgreSQL",
    ],
    metrics: [
      { label: "Framework", value: "Next.js 16 App Router" },
      { label: "Database", value: "Supabase Postgres" },
      { label: "Status", value: "Live on Vercel" },
    ],
    stack: ["Next.js 16", "TypeScript", "Supabase", "Motion", "Tailwind CSS"],
    language: "TypeScript",
    githubUrl: "https://github.com/tarunkumarhp72/liquor-store-shop",
    liveUrl: "https://liquor-store-shop.vercel.app",
    liveLabel: "Vercel Live",
    updatedAt: "Nov 2026",
  },
];

export type RepoArchiveEntry = {
  name: string;
  language: string;
  description: string;
  url: string;
  liveUrl?: string;
  stars?: number;
  forks?: number;
  updatedAt: string;
};

export const allRepositories: readonly RepoArchiveEntry[] = [
  { name: "Portfolio", language: "TypeScript", description: "Interactive software engineering portfolio (this site).", url: "https://github.com/tarunkumarhp72/Portfolio", updatedAt: "Dec 2026" },
  { name: "cloud-notes", language: "TypeScript", description: "Privacy-first Windows 11 Notepad-inspired note editor with zero-knowledge encryption & Google Drive backups.", url: "https://github.com/tarunkumarhp72/cloud-notes", liveUrl: "https://cloud-notes-web.vercel.app/", updatedAt: "Nov 2026" },
  { name: "CopySync", language: "TypeScript", description: "Instantly sync clipboard and notes between phone and PC via QR pairing.", url: "https://github.com/tarunkumarhp72/CopySync", liveUrl: "https://copy-sync.vercel.app", updatedAt: "Nov 2026" },
  { name: "liquor-store-shop", language: "TypeScript", description: "Production Next.js 16 storefront with Supabase PostgreSQL, Uber Eats links, and staff /admin portal.", url: "https://github.com/tarunkumarhp72/liquor-store-shop", liveUrl: "https://liquor-store-shop.vercel.app", updatedAt: "Nov 2026" },
  { name: "avatar", language: "TypeScript", description: "Interactive TypeScript web application deployed on Vercel.", url: "https://github.com/tarunkumarhp72/avatar", liveUrl: "https://avatar-brown-chi.vercel.app", updatedAt: "Oct 2026" },
  { name: "fastapi-prod", language: "Python", description: "Installable CLI scaffolder generating clean-architecture FastAPI services with Redis, Celery & Docker.", url: "https://github.com/tarunkumarhp72/fastapi-prod", stars: 2, updatedAt: "Aug 2026" },
  { name: "health-sphere", language: "Python", description: "Multi-tenant Healthcare Management Platform with FastAPI, GraphQL, WebSockets, Redis & Stripe.", url: "https://github.com/tarunkumarhp72/health-sphere", updatedAt: "Jul 2026" },
  { name: "microservices-fastapi", language: "Python", description: "Distributed social media feed microservices with API Gateway, Postgres, Redis & Docker.", url: "https://github.com/tarunkumarhp72/microservices-fastapi", forks: 1, updatedAt: "Jul 2026" },
  { name: "TOTP-Based-2FA-Authentication-System-FastAPI", language: "Python", description: "Time-based One-Time Password (TOTP) 2FA backend service deployed live on FastAPI Cloud.", url: "https://github.com/tarunkumarhp72/TOTP-Based-2FA-Authentication-System-FastAPI", liveUrl: "https://totp-based-2fa-authentication-system-fastapi-a3c7ddc7.fastapicloud.dev/", updatedAt: "Jun 2026" },
  { name: "ai-voice-agent", language: "Python", description: "Real-time AI voice calling agent built with LiveKit, Deepgram STT, Groq LLM, and TTS.", url: "https://github.com/tarunkumarhp72/ai-voice-agent", stars: 2, updatedAt: "Apr 2026" },
  { name: "tarunkumarhp72", language: "Markdown", description: "GitHub profile README & technical stack summary.", url: "https://github.com/tarunkumarhp72/tarunkumarhp72", updatedAt: "Mar 2026" },
  { name: "messaging_app", language: "JavaScript", description: "Real-time web messaging application.", url: "https://github.com/tarunkumarhp72/messaging_app", updatedAt: "Nov 2025" },
  { name: "n8n", language: "JavaScript", description: "Workflow automation experiments and n8n integrations.", url: "https://github.com/tarunkumarhp72/n8n", updatedAt: "Oct 2025" },
  { name: "ecommerce", language: "Python", description: "Full-stack e-commerce web app with React frontend and Django REST Framework backend.", url: "https://github.com/tarunkumarhp72/ecommerce", liveUrl: "https://ecommerce-6fhl.vercel.app", updatedAt: "Jun 2025" },
  { name: "sudoku", language: "JavaScript", description: "Interactive browser-based Sudoku puzzle game.", url: "https://github.com/tarunkumarhp72/sudoku", updatedAt: "Jun 2025" },
  { name: "movies_project", language: "Python", description: "Django Movies discovery & catalog web project.", url: "https://github.com/tarunkumarhp72/movies_project", updatedAt: "Dec 2024" },
  { name: "first_app", language: "Python", description: "Foundational Django application exploring MVC & ORM patterns.", url: "https://github.com/tarunkumarhp72/first_app", updatedAt: "Dec 2024" },
  { name: "todo_app", language: "Python", description: "Python task management application with CRUD persistence.", url: "https://github.com/tarunkumarhp72/todo_app", forks: 1, updatedAt: "Nov 2024" },
];

export type CapabilityTile = {
  index: string;
  title: string;
  metric: string;
  summary: string;
  tags: readonly string[];
};

export const capabilities: readonly CapabilityTile[] = [
  {
    index: "01",
    title: "High-Throughput Python APIs",
    metric: "FastAPI · Django DRF · Flask",
    summary:
      "Clean Route → Service → Repository boundaries, async SQLAlchemy 2.x, GraphQL schemas, and Alembic migrations built for multi-tenant SaaS.",
    tags: ["REST", "GraphQL", "Pydantic", "OpenAPI"],
  },
  {
    index: "02",
    title: "Real-Time AI & Voice Systems",
    metric: "LiveKit · Deepgram · Groq",
    summary:
      "Full-duplex WebRTC voice agents executing streaming STT → LLM → TTS pipelines, plus WebSocket telemetry and Gemini conversational flows.",
    tags: ["LiveKit", "WebRTC", "WebSockets", "Gemini"],
  },
  {
    index: "03",
    title: "Async Queues, Payments & Auth",
    metric: "Celery · Redis · Stripe · 2FA",
    summary:
      "Idempotent Stripe payment/refund webhooks, Redis caching & Pub/Sub, Celery background workers, RBAC permissions, and TOTP 2FA.",
    tags: ["Celery", "Redis Pub/Sub", "Stripe", "TOTP / JWT"],
  },
  {
    index: "04",
    title: "Full-Stack & Cloud Delivery",
    metric: "React · Next.js · Docker",
    summary:
      "End-to-end delivery from PostgreSQL indexing and Gunicorn/Nginx containers to responsive TypeScript UIs deployed on Vercel and FastAPI Cloud.",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Docker"],
  },
];

export type ToolkitItem = {
  name: string;
  level: "Core" | "Production" | "Working";
  note?: string;
  projectIds?: readonly string[];
};

export type ToolkitGroup = {
  id: string;
  group: string;
  caption: string;
  items: readonly ToolkitItem[];
};

export const toolkit: readonly ToolkitGroup[] = [
  {
    id: "backend",
    group: "Python & API Architecture",
    caption: "Service contracts, ORMs, and async boundaries.",
    items: [
      { name: "Python 3.11+", level: "Core", note: "Async / OOP", projectIds: ["health-sphere", "fastapi-prod", "ai-voice-agent"] },
      { name: "FastAPI", level: "Core", note: "REST / GraphQL / WS", projectIds: ["health-sphere", "fastapi-prod", "microservices-fastapi", "totp-2fa"] },
      { name: "Django & DRF", level: "Core", note: "ORM / Auth" },
      { name: "Flask", level: "Production", note: "Lightweight services" },
      { name: "SQLAlchemy & Alembic", level: "Core", note: "Async migrations", projectIds: ["health-sphere", "fastapi-prod", "microservices-fastapi", "copysync"] },
    ],
  },
  {
    id: "data",
    group: "Data, Queues & Payments",
    caption: "Consistency, caching, and background scale.",
    items: [
      { name: "PostgreSQL & MySQL", level: "Core", note: "Indexing & schema", projectIds: ["health-sphere", "microservices-fastapi", "copysync"] },
      { name: "Redis", level: "Core", note: "Cache & Pub/Sub", projectIds: ["health-sphere", "fastapi-prod", "microservices-fastapi"] },
      { name: "Celery", level: "Core", note: "Async workers", projectIds: ["fastapi-prod"] },
      { name: "Stripe API", level: "Production", note: "Idempotency & webhooks", projectIds: ["health-sphere"] },
      { name: "TOTP / JWT / OAuth2", level: "Core", note: "RBAC & 2FA", projectIds: ["health-sphere", "totp-2fa", "copysync"] },
    ],
  },
  {
    id: "ai-infra",
    group: "AI Voice, Frontend & Ops",
    caption: "Real-time intelligence and shipping to prod.",
    items: [
      { name: "LiveKit & Voice AI", level: "Production", note: "STT → LLM → TTS", projectIds: ["ai-voice-agent"] },
      { name: "WebSockets & GraphQL", level: "Core", note: "Live telemetry", projectIds: ["health-sphere"] },
      { name: "React, Next.js & TypeScript", level: "Production", note: "Product UIs", projectIds: ["cloud-notes", "copysync", "mh2-store"] },
      { name: "Docker, Gunicorn & Nginx", level: "Core", note: "Containers & proxy", projectIds: ["health-sphere", "fastapi-prod", "microservices-fastapi"] },
      { name: "AWS, Vercel & GitHub Actions", level: "Working", note: "CI/CD & Cloud", projectIds: ["cloud-notes", "copysync", "mh2-store"] },
    ],
  },
];

export const marqueeSkills = [
  "Python 3.13",
  "FastAPI",
  "Django REST Framework",
  "Flask",
  "PostgreSQL",
  "Redis",
  "Celery",
  "SQLAlchemy 2.x",
  "Alembic",
  "Stripe API",
  "LiveKit Voice AI",
  "GraphQL",
  "WebSockets",
  "Docker",
  "Gunicorn",
  "Nginx",
  "TypeScript",
  "React",
  "Next.js",
  "Supabase",
] as const;

export type Education = {
  qualification: string;
  field: string;
  institution: string;
  period: string;
  note: string;
};

export const education: readonly Education[] = [
  {
    qualification: "Master of Computer Applications (MCA)",
    field: "Python & Software Systems",
    institution: "Chandigarh University",
    period: "Jun 2023 — Jul 2025",
    note: "Postgraduate specialization in Python application engineering, databases, and scalable software architecture.",
  },
  {
    qualification: "Bachelor's Degree",
    field: "Computer Science",
    institution: "Himachal Pradesh University (HPU)",
    period: "Apr 2020 — Jun 2023",
    note: "Undergraduate foundation in data structures, algorithms, operating systems, and relational databases.",
  },
];

export type StatHighlight = {
  label: string;
  value: string;
  detail: string;
};

export const githubTelemetry: readonly StatHighlight[] = [
  {
    label: "Public Repositories",
    value: "20",
    detail: "Active Python, FastAPI, AI, and TypeScript systems on GitHub",
  },
  {
    label: "Live Deployments",
    value: "7+",
    detail: "Production builds live across Vercel & FastAPI Cloud",
  },
  {
    label: "Primary Stack",
    value: "Python + TS",
    detail: "FastAPI, Django DRF, PostgreSQL, Redis, Celery, React/Next.js",
  },
  {
    label: "LinkedIn Network",
    value: "1,024",
    detail: "Followers & 500+ engineering connections",
  },
];

export const navItems = [
  { id: "profile", index: "01", label: "Overview" },
  { id: "projects", index: "02", label: "Projects" },
  { id: "experience", index: "03", label: "Experience" },
  { id: "toolkit", index: "04", label: "Stack" },
  { id: "credentials", index: "05", label: "Education" },
  { id: "contact", index: "06", label: "Contact" },
] as const;

export type NavItem = (typeof navItems)[number];

export const sectionIds = navItems.map((item) => item.id);
