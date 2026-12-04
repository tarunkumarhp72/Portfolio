import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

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
  const reduceMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = React.useState(false);

  // Normalized magnetic offset + SVG-space cursor coordinates for liquid stretch
  const svgX = useMotionValue(360);
  const svgY = useMotionValue(440);
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);

  // Viscous dual-stage springs for gooey liquid pull & surface attraction
  const dropX = useSpring(svgX, { stiffness: 170, damping: 18, mass: 0.7 });
  const dropY = useSpring(svgY, { stiffness: 170, damping: 18, mass: 0.7 });
  const trailX = useSpring(svgX, { stiffness: 95, damping: 16, mass: 1.1 });
  const trailY = useSpring(svgY, { stiffness: 95, damping: 16, mass: 1.1 });

  const magnetBlobX = useSpring(offsetX, { stiffness: 140, damping: 20 });
  const magnetBlobY = useSpring(offsetY, { stiffness: 140, damping: 20 });
  const magnetSubjectX = useSpring(offsetX, { stiffness: 180, damping: 24 });
  const magnetSubjectY = useSpring(offsetY, { stiffness: 180, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    // Clamp liquid pull within/around the pebble perimeter so sticky bridges stretch nicely
    const targetSvgX = 110 + relX * 500;
    const targetSvgY = 175 + relY * 535;
    svgX.set(targetSvgX);
    svgY.set(targetSvgY);

    offsetX.set((relX - 0.5) * 18);
    offsetY.set((relY - 0.5) * 18);
    if (!hovered) setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    svgX.set(360);
    svgY.set(440);
    offsetX.set(0);
    offsetY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => !reduceMotion && setHovered(true)}
      onPointerLeave={handlePointerLeave}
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

      {/* Sticky Liquid SVG Pebble Stage */}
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
            <stop offset="0%" stopColor="#ff7e54" stopOpacity="0.94" />
            <stop offset="52%" stopColor="#c43b12" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#3c150c" stopOpacity="0.96" />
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

          {/* Viscous SVG Gooey Liquid Metaball Filter */}
          <filter
            id="tarun-liquid-goo"
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>

        {/* Secondary tilted organic pebble contour with subtle inverse float */}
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

        {/* Primary Gooey Liquid Pebble + Cursor-Tracking Sticky Droplets */}
        <g filter={reduceMotion ? undefined : "url(#tarun-liquid-goo)"}>
          <motion.g
            style={
              reduceMotion
                ? undefined
                : { x: magnetBlobX, y: magnetBlobY, transformOrigin: "360px 460px" }
            }
          >
            <path
              d={PEBBLE_PATH}
              fill={
                isDark
                  ? "url(#tarun-pebble-grad-dark)"
                  : "url(#tarun-pebble-grad-light)"
              }
            />
          </motion.g>

          {!reduceMotion && (
            <>
              <motion.circle
                cx={trailX}
                cy={trailY}
                animate={{ r: hovered ? 74 : 0, opacity: hovered ? 0.95 : 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                fill={isDark ? "#d1471c" : "#ff7c4f"}
              />
              <motion.circle
                cx={dropX}
                cy={dropY}
                animate={{ r: hovered ? 52 : 0, opacity: hovered ? 0.98 : 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                fill={isDark ? "#ff7e54" : "#ff6534"}
              />
            </>
          )}
        </g>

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

      {/* Monochrome Subject Cutout with gentle magnetic response on hover */}
      <motion.img
        src="/avatar-pebble-subject.png"
        alt={profile.name}
        style={
          reduceMotion
            ? undefined
            : { x: magnetSubjectX, y: magnetSubjectY }
        }
        animate={hovered && !reduceMotion ? { scale: 1.02 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        className={cn(
          "relative z-10 size-full object-contain",
          isDark
            ? "drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
            : "drop-shadow-[0_16px_28px_rgba(20,18,14,0.16)]",
        )}
        draggable={false}
      />
    </div>
  );
}
