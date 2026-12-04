import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export type PortraitMode = "ascii" | "halftone" | "clear";

export function AsciiPortrait({
  theme,
}: {
  theme: "dark" | "light";
  mode?: PortraitMode;
  onModeChange?: (mode: PortraitMode) => void;
}) {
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

      {/* Soft theme-matched warm radial ambient halo behind the pebble cutout */}
      <div
        className="pointer-events-none absolute inset-[10%] rounded-full blur-2xl transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle at 54% 48%, color-mix(in oklab, var(--signal) 36%, transparent) 0%, transparent 72%)",
          opacity: theme === "dark" ? 0.45 : 0.35,
        }}
        aria-hidden="true"
      />

      {/* Delicate contour ring + orbital accent dot matching portfolio geometry */}
      <svg
        viewBox="0 0 500 560"
        className="pointer-events-none absolute inset-0 size-full"
        aria-hidden="true"
      >
        <path
          d="M 42 418 A 230 230 0 0 1 196 146"
          fill="none"
          stroke="var(--signal)"
          strokeWidth="1.4"
          strokeOpacity="0.55"
        />
        <path
          d="M 358 112 A 225 225 0 0 1 468 386"
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="1"
          strokeDasharray="4 6"
          strokeOpacity="0.65"
        />
        <circle cx="52" cy="296" r="4.5" fill="var(--signal)" />
        <circle
          cx="434"
          cy="176"
          r="6"
          fill="none"
          stroke="var(--signal)"
          strokeWidth="1.25"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Organic blob portrait cutout matching Light & Dark surfaces */}
      <div className="relative z-10 flex size-full items-center justify-center p-2 sm:p-3">
        <img
          src="/avatar-blob.png"
          alt={profile.name}
          className={cn(
            "size-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]",
            theme === "dark"
              ? "drop-shadow-[0_24px_48px_rgba(0,0,0,0.5)]"
              : "drop-shadow-[0_22px_40px_rgba(20,18,14,0.14)]",
          )}
          draggable={false}
        />
      </div>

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
