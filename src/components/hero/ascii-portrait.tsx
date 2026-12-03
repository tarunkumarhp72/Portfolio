import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

import { asciiPortraitRows, halftoneGrid } from "@/data/ascii-avatar";
import { profile } from "@/data/profile";

export type PortraitMode = "ascii" | "halftone" | "clear";

const DARK_GLYPHS = ".·:-=+*#%@";
const LIGHT_GLYPHS = "@%#*+=-:·.";

function invertAsciiLine(line: string): string {
  let out = "";
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === " ") {
      out += " ";
      continue;
    }
    const idx = DARK_GLYPHS.indexOf(ch);
    out += idx >= 0 ? LIGHT_GLYPHS[idx] : ch;
  }
  return out;
}

export function AsciiPortrait({
  theme,
  mode,
  onModeChange,
}: {
  theme: "dark" | "light";
  mode: PortraitMode;
  onModeChange: (mode: PortraitMode) => void;
}) {
  const [isHovering, setIsHovering] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const lensRef = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(240);
  const rawY = useMotionValue(200);
  const smoothX = useSpring(rawX, { stiffness: 380, damping: 34, mass: 0.45 });
  const smoothY = useSpring(rawY, { stiffness: 380, damping: 34, mass: 0.45 });

  React.useEffect(() => {
    const syncX = (v: number) => {
      containerRef.current?.style.setProperty("--spot-x", `${v}px`);
      if (lensRef.current) lensRef.current.style.left = `${v}px`;
    };
    const syncY = (v: number) => {
      containerRef.current?.style.setProperty("--spot-y", `${v}px`);
      if (lensRef.current) lensRef.current.style.top = `${v}px`;
    };
    syncX(smoothX.get());
    syncY(smoothY.get());
    const unsubX = smoothX.on("change", syncX);
    const unsubY = smoothY.on("change", syncY);
    return () => {
      unsubX();
      unsubY();
    };
  }, [smoothX, smoothY]);

  const updateCoordinates = React.useCallback(
    (clientX: number, clientY: number, jump = false) => {
      if (!containerRef.current || mode === "clear") return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (jump || !isHovering) {
        rawX.jump(x);
        rawY.jump(y);
        smoothX.jump(x);
        smoothY.jump(y);
        containerRef.current.style.setProperty("--spot-x", `${x}px`);
        containerRef.current.style.setProperty("--spot-y", `${y}px`);
      } else {
        rawX.set(x);
        rawY.set(y);
      }
      if (!isHovering) setIsHovering(true);
    },
    [isHovering, mode, rawX, rawY, smoothX, smoothY],
  );

  const handleLeave = React.useCallback(() => {
    setIsHovering(false);
  }, []);

  const asciiText = React.useMemo(() => {
    const rows =
      theme === "dark"
        ? asciiPortraitRows
        : asciiPortraitRows.map(invertAsciiLine);
    return rows.join("\n");
  }, [theme]);

  const halftoneDots = React.useMemo(() => {
    const dots: { key: string; cx: number; cy: number; r: number }[] = [];
    for (let y = 0; y < halftoneGrid.length; y += 1) {
      const row = halftoneGrid[y];
      for (let x = 0; x < row.length; x += 1) {
        const val = row[x];
        if (val <= 0) continue;
        const norm = theme === "dark" ? val / 255 : 1 - (val / 255) * 0.72;
        const r = Math.max(0.95, Math.min(4.4, 0.95 + norm * 3.45));
        dots.push({
          key: `${x}-${y}`,
          cx: x * 10 + 5,
          cy: y * 10 + 5,
          r: Number(r.toFixed(2)),
        });
      }
    }
    return dots;
  }, [theme]);

  const showSpotlight = isHovering && mode !== "clear" && !reduceMotion;

  return (
    <div
      ref={containerRef}
      onMouseEnter={(e) => updateCoordinates(e.clientX, e.clientY, true)}
      onMouseMove={(e) => updateCoordinates(e.clientX, e.clientY, false)}
      onMouseLeave={handleLeave}
      onPointerMove={(e) => updateCoordinates(e.clientX, e.clientY, false)}
      onPointerLeave={handleLeave}
      onClick={() => {
        if (window.matchMedia("(hover: none)").matches) {
          onModeChange(mode === "clear" ? "ascii" : "clear");
        }
      }}
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "45%",
        } as React.CSSProperties
      }
      className="group relative aspect-square w-full cursor-crosshair overflow-hidden select-none [container-type:inline-size]"
      role="img"
      aria-label="Interactive ASCII and halftone portrait of Tarun Kumar; hover to reveal original photo"
    >
      {/* Subtle top-left editorial dot grid */}
      <div
        className="pointer-events-none absolute top-4 left-2 h-36 w-36 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--line-strong) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      {/* Warm Coral-Orange Orb Halo behind Portrait (matching mockup) */}
      <div
        className="pointer-events-none absolute top-[18%] left-[12%] size-[76%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 62% 48%, color-mix(in oklab, var(--signal) 78%, #ffb288) 0%, color-mix(in oklab, var(--signal) 36%, transparent) 58%, transparent 76%)",
          opacity: theme === "dark" ? 0.55 : 0.85,
        }}
        aria-hidden="true"
      />

      {/* Delicate Curved Orbital Arc + Solid Coral Dot */}
      <svg
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 size-full"
        aria-hidden="true"
      >
        <path
          d="M 28 395 A 220 220 0 0 1 210 232"
          fill="none"
          stroke="var(--signal)"
          strokeWidth="1.4"
          strokeOpacity="0.65"
        />
        <circle cx="72" cy="316" r="5" fill="var(--signal)" />
      </svg>

      {/* Layer 1: Airy ASCII or Halftone Portrait (clears inside cursor spotlight) */}
      {mode !== "clear" && (
        <div
          className="relative z-10 flex size-full items-end justify-center transition-opacity duration-200"
          style={
            showSpotlight
              ? {
                  WebkitMaskImage:
                    "radial-gradient(circle 150px at var(--spot-x) var(--spot-y), rgba(0,0,0,0.03) 42%, rgba(0,0,0,0.45) 75%, rgba(0,0,0,1) 100%)",
                  maskImage:
                    "radial-gradient(circle 150px at var(--spot-x) var(--spot-y), rgba(0,0,0,0.03) 42%, rgba(0,0,0,0.45) 75%, rgba(0,0,0,1) 100%)",
                }
              : undefined
          }
        >
          {mode === "ascii" ? (
            <pre className="pb-2 font-mono text-[2.25cqw] leading-[1.08] tracking-[0.02em] whitespace-pre text-ink/85">
              {asciiText}
            </pre>
          ) : (
            <svg
              viewBox="0 0 520 520"
              className="size-full text-ink/85"
              aria-hidden="true"
            >
              {halftoneDots.map((dot) => (
                <circle
                  key={dot.key}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={dot.r}
                  fill="currentColor"
                />
              ))}
            </svg>
          )}
        </div>
      )}

      {/* Layer 2: Crystal-Clear Cutout Portrait Reveal */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center"
        initial={false}
        animate={{
          opacity: mode === "clear" || isHovering ? 1 : 0,
        }}
        transition={{ duration: 0.16 }}
        style={
          mode !== "clear" && !reduceMotion
            ? {
                WebkitMaskImage:
                  "radial-gradient(circle 155px at var(--spot-x) var(--spot-y), rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 78%, rgba(0,0,0,0) 100%)",
                maskImage:
                  "radial-gradient(circle 155px at var(--spot-x) var(--spot-y), rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 78%, rgba(0,0,0,0) 100%)",
              }
            : undefined
        }
      >
        <img
          src="/avatar-cutout.png"
          alt={profile.name}
          className="size-full object-contain object-bottom"
          draggable={false}
        />
      </motion.div>

      {/* Soft bottom fade to merge blazer edge cleanly into paper canvas */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-paper via-paper/50 to-transparent"
        aria-hidden="true"
      />

      {/* Cursor Lens Ring Accent */}
      {showSpotlight && (
        <div
          ref={lensRef}
          aria-hidden="true"
          style={{ left: "var(--spot-x)", top: "var(--spot-y)" }}
          className="pointer-events-none absolute z-30 size-[235px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-signal/40"
        />
      )}
    </div>
  );
}
