import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LineReveal } from "@/components/motion/line-reveal";
import { SystemMap } from "@/components/hero/system-map";
import { profile } from "@/data/profile";

const facts = [
  { label: "Based", value: "Noida, India" },
  { label: "Building since", value: "2019" },
  { label: "Currently", value: "UnitedHealth Group" },
  { label: "Focus", value: "Java / Spring Boot" },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="scroll-mt-24 pt-8 pb-16 lg:scroll-mt-8 lg:pt-14 lg:pb-24"
    >
      <motion.div
        className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow flex items-center gap-2 text-muted-foreground">
          <span className="signal-dot" aria-hidden="true" />
          Software engineer / Noida, IN
        </p>
        <p className="eyebrow text-muted-foreground">Portfolio / 2026</p>
      </motion.div>

      <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1
            id="hero-title"
            className="display text-[clamp(2.35rem,5.1vw,5rem)] text-pretty"
          >
            <LineReveal delay={0.12}>Backend systems</LineReveal>
            <LineReveal delay={0.2}>for work that</LineReveal>
            <LineReveal delay={0.28}>
              can&rsquo;t <span className="text-signal-deep">break.</span>
            </LineReveal>
          </h1>

          <motion.div
            className="mt-8 max-w-[46ch]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-[0.975rem] leading-relaxed text-ink-soft sm:text-base">
              {profile.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="cta">
                <a href="#experience">
                  Read the experience
                  <ArrowDown className="size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="cta">
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SystemMap />
          <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
            Fig. 01 &mdash; A typical shape, not a client diagram.
          </p>
        </motion.div>
      </div>

      <motion.dl
        className="mt-12 grid grid-cols-2 gap-px border-y border-line bg-line md:mt-16 md:grid-cols-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.65 }}
      >
        {facts.map((fact) => (
          <div key={fact.label} className="bg-paper px-4 py-4 sm:px-5 sm:py-5">
            <dt className="eyebrow text-muted-foreground">{fact.label}</dt>
            <dd className="mt-1.5 text-sm leading-snug text-ink">
              {fact.value}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
