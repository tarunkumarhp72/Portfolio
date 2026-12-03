import { profile } from "@/data/profile";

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
      className="group relative mx-auto aspect-square w-full max-w-[440px] overflow-hidden select-none lg:max-w-[500px] xl:max-w-[540px]"
      role="img"
      aria-label={`Portrait of ${profile.name}`}
    >
      {/* Subtle top-left dot matrix texture */}
      <div
        className="pointer-events-none absolute top-4 left-2 h-36 w-36 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--line-strong) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      {/* Warm Coral-Orange Orb Halo behind Subject */}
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

      {/* Background-Removed Cutout Portrait */}
      <div className="relative z-10 flex size-full items-end justify-center">
        <img
          src="/avatar-cutout.png"
          alt={profile.name}
          className="size-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          draggable={false}
        />
      </div>

      {/* Soft bottom fade merging blazer cleanly into page canvas */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-paper via-paper/55 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
