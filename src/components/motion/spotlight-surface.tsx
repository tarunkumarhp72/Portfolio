import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react";

import { cn } from "@/lib/utils";

type SpotlightSurfaceProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
};

export function SpotlightSurface({
  children,
  className,
  onMouseMove,
  ...props
}: SpotlightSurfaceProps) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, color-mix(in oklab, var(--signal) 10%, transparent), transparent 72%)`;

  const handleMouseMove = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      onMouseMove?.(event);
      if (reduceMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    },
    [mouseX, mouseY, onMouseMove, reduceMotion],
  );

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn("group/spot relative overflow-hidden", className)}
      {...props}
    >
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
          style={{ background: spotlight }}
        />
      )}
      {children}
    </div>
  );
}
