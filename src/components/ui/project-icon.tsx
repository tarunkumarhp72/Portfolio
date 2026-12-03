import {
  AudioLines,
  FileCode2,
  Globe,
  HeartPulse,
  Layers,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  ShoppingBag,
  TerminalSquare,
  type LucideIcon,
} from "lucide-react";

import type { ProjectCategory } from "@/data/profile";
import { cn } from "@/lib/utils";

const PROJECT_ICONS: Record<string, LucideIcon> = {
  "health-sphere": HeartPulse,
  "ai-voice-agent": AudioLines,
  "fastapi-prod": TerminalSquare,
  "microservices-fastapi": Network,
  "cloud-notes": FileCode2,
  copysync: RefreshCw,
  "totp-2fa": ShieldCheck,
  "mh2-store": ShoppingBag,
};

const CATEGORY_ICONS: Record<ProjectCategory, LucideIcon> = {
  all: Layers,
  backend: Server,
  ai: AudioLines,
  fullstack: Globe,
};

export function ProjectIcon({
  projectId,
  category = "backend",
  size = "md",
  className,
}: {
  projectId: string;
  category?: Exclude<ProjectCategory, "all">;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const Icon = PROJECT_ICONS[projectId] ?? CATEGORY_ICONS[category] ?? Server;

  const boxSize =
    size === "sm"
      ? "size-7 rounded-xs"
      : size === "lg"
        ? "size-11 rounded-md"
        : "size-9 rounded-sm";
  const iconSize =
    size === "sm" ? "size-3.5" : size === "lg" ? "size-5" : "size-4";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center border border-line bg-paper text-signal-deep transition-colors group-hover:border-signal/50 group-hover:bg-signal-wash/35",
        boxSize,
        className,
      )}
      aria-hidden="true"
    >
      <Icon className={iconSize} />
    </span>
  );
}

export function CategoryIcon({
  category,
  className,
}: {
  category: ProjectCategory;
  className?: string;
}) {
  const Icon = CATEGORY_ICONS[category] ?? Layers;
  return <Icon className={className} aria-hidden="true" />;
}
