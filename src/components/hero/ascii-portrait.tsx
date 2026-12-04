import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export type PortraitMode = "ascii" | "halftone" | "clear";

const PEBBLE_PATH =
  "M 320 128 C 364.5 113.7, 429.0 107.8, 475 114 C 521.0 120.2, 562.5 142.7, 596 165 C 629.5 187.3, 656.7 217.2, 676 248 C 695.3 278.8, 705.3 314.7, 712 350 C 718.7 385.3, 717.7 422.5, 716 460 C 714.3 497.5, 712.0 540.0, 702 575 C 692.0 610.0, 677.2 641.2, 656 670 C 634.8 698.8, 608.7 727.0, 575 748 C 541.3 769.0, 500.7 793.3, 454 796 C 407.3 798.7, 344.0 779.2, 295 764 C 246.0 748.8, 199.8 727.7, 160 705 C 120.2 682.3, 82.2 662.2, 56 628 C 29.8 593.8, 6.0 537.2, 3 500 C 0.0 462.8, 19.8 438.3, 38 405 C 56.2 371.7, 83.7 334.2, 112 300 C 140.3 265.8, 173.3 228.7, 208 200 C 242.7 171.3, 275.5 142.3, 320 128 Z";

export function AsciiPortrait({
  theme,
}: {
  theme: "dark" | "light";
  mode?: PortraitMode;
  onModeChange?: (mode: PortraitMode) => void;
}) {
  const isDark = theme === "dark";

  return (
    <div
      className="group relative mx-auto aspect-[717/805] w-full max-w-[390px] select-none sm:max-w-[430px] lg:max-w-[460px] xl:max-w-[490px]"
      role="img"
      aria-label={`Portrait of ${profile.name}`}
    >
      {/* Subtle top-left editorial dot matrix */}
      <div
        className="pointer-events-none absolute top-3 left-0 h-32 w-32 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--line-strong) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      {/* Layered Organic SVG Blob Shapes (Theme-Adaptive Gradient + Secondary Contour) */}
      <svg
        viewBox="0 0 717 805"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="tarun-pebble-grad-light"
            x1="14%"
            y1="12%"
            x2="86%"
            y2="90%"
          >
            <stop offset="0%" stopColor="#ffd4c2" />
            <stop offset="48%" stopColor="#ff7c4f" />
            <stop offset="100%" stopColor="#d94111" />
          </linearGradient>

          <linearGradient
            id="tarun-pebble-grad-dark"
            x1="15%"
            y1="10%"
            x2="85%"
            y2="92%"
          >
            <stop offset="0%" stopColor="#ff7e54" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#c43b12" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#3c150c" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient
            id="tarun-pebble-back-light"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#ffe8df" />
            <stop offset="100%" stopColor="#ede4d9" />
          </linearGradient>
        </defs>

        {/* Secondary tilted organic pebble layer behind main blob for Dribbble-style depth */}
        <g
          transform="translate(-14, 10) rotate(-6 360 450)"
          className="origin-center transition-transform duration-700 ease-out group-hover:-rotate-3 group-hover:scale-[1.02]"
        >
          <path
            d={PEBBLE_PATH}
            fill={isDark ? "#1a1f29" : "url(#tarun-pebble-back-light)"}
            stroke="var(--signal)"
            strokeWidth="1.5"
            strokeOpacity={isDark ? 0.28 : 0.24}
          />
        </g>

        {/* Primary theme-matched coral-terracotta gradient pebble shape */}
        <path
          d={PEBBLE_PATH}
          fill={
            isDark
              ? "url(#tarun-pebble-grad-dark)"
              : "url(#tarun-pebble-grad-light)"
          }
          className="transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          style={{ transformOrigin: "360px 460px" }}
        />

        {/* Delicate orbital ring & accent geometry */}
        <path
          d="M 48 615 A 315 315 0 0 1 255 125"
          fill="none"
          stroke="var(--signal)"
          strokeWidth="2"
          strokeOpacity={isDark ? 0.5 : 0.45}
        />
        <path
          d="M 520 112 A 305 305 0 0 1 702 520"
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          strokeOpacity="0.7"
        />
        <circle cx="58" cy="402" r="7" fill="var(--signal)" />
        <circle
          cx="642"
          cy="185"
          r="9"
          fill="none"
          stroke="var(--signal)"
          strokeWidth="2"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Monochrome Subject Cutout aligned 1:1 over the Theme-Matched Pebble Gradient */}
      <img
        src="/avatar-pebble-subject.png"
        alt={profile.name}
        className={cn(
          "relative z-10 size-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]",
          isDark
            ? "drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
            : "drop-shadow-[0_16px_28px_rgba(20,18,14,0.16)]",
        )}
        draggable={false}
      />

      {/* Reference-inspired bottom-left index anchor */}
      <div
        className="pointer-events-none absolute bottom-3 left-1 z-20 sm:bottom-4 sm:left-2"
        aria-hidden="true"
      >
        <span className="block font-display text-3xl font-bold leading-none tracking-[-0.04em] text-ink sm:text-4xl">
          01
        </span>
        <span className="mt-1.5 block h-[3px] w-8 bg-signal" />
      </div>
    </div>
  );
}
