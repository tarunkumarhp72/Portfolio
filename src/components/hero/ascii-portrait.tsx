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
    <div className="relative mx-auto w-full max-w-[420px]">
      {/* Subtle Coral Halo behind the square frame */}
      <div
        className="pointer-events-none absolute -inset-4 -z-10 rounded-2xl"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, color-mix(in oklab, var(--signal) 26%, transparent), transparent 68%)",
          opacity: theme === "dark" ? 0.5 : 0.85,
        }}
        aria-hidden="true"
      />

      {/* Clean Square Portrait Frame */}
      <div className="group relative aspect-square w-full overflow-hidden rounded-xl border border-line-strong bg-paper-raised p-2 shadow-[0_14px_38px_-18px_rgba(20,18,14,0.2)] transition-transform duration-300 hover:-translate-y-1">
        <div className="relative size-full overflow-hidden rounded-lg bg-paper-sunk">
          <img
            src="/avatar.jpg"
            alt={profile.name}
            className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
