import { motion, useReducedMotion } from "motion/react";

import { marqueeSkills } from "@/data/profile";

export function TechMarquee() {
  const reduceMotion = useReducedMotion();
  const items = [...marqueeSkills, ...marqueeSkills];

  return (
    <div
      className="relative overflow-hidden border-y border-line bg-paper-raised/70 py-3.5"
      aria-label="Technologies marquee"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-paper to-transparent sm:w-24"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-paper to-transparent sm:w-24"
        aria-hidden="true"
      />

      {reduceMotion ? (
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-4">
          {marqueeSkills.map((skill) => (
            <span
              key={skill}
              className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <motion.div
          className="flex w-max items-center gap-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 34,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {items.map((skill, idx) => (
            <span
              key={`${skill}-${idx}`}
              className="flex shrink-0 items-center gap-8 font-mono text-xs uppercase tracking-[0.14em] text-ink-soft"
            >
              <span>{skill}</span>
              <span className="size-1 rounded-xs bg-signal" aria-hidden="true" />
            </span>
          ))}
        </motion.div>
      )}
    </div>
  );
}
