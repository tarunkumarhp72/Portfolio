import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, FileText } from "lucide-react";

import { AsciiPortrait } from "@/components/hero/ascii-portrait";
import { LineReveal } from "@/components/motion/line-reveal";
import { GitHubMark, LinkedInMark } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import type { ThemeMode } from "@/hooks/use-theme";

const facts = [
  { label: "Current Role", value: "Software Engineer @ CS Soft Solutions" },
  { label: "Location", value: "Mohali, Punjab, India (IST)" },
  { label: "Education", value: "MCA (Python) · Chandigarh Univ." },
] as const;

export function Hero({ theme }: { theme: ThemeMode }) {
  const [specialtyIdx, setSpecialtyIdx] = React.useState(0);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % profile.specialties.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip pt-4 pb-10 sm:pt-6 lg:pt-8 lg:pb-14"
    >
      <div className="mx-auto flex lg:min-h-[calc(100svh-7rem)] max-w-[1680px] flex-col justify-between px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid flex-1 items-center gap-8 py-4 md:grid-cols-12 md:gap-8 lg:gap-12 xl:gap-16">
          {/* LEFT: Clean Framed Square Portrait */}
          <div className="order-2 min-w-0 md:order-1 md:col-span-5">
            <AsciiPortrait theme={theme} />
          </div>

          {/* RIGHT: Editorial Headline, Bio & Actions */}
          <div className="order-1 min-w-0 md:order-2 md:col-span-7">
            <p className="text-base font-medium text-ink-soft">
              {profile.name}, {profile.role} at CS Soft Solutions
            </p>

            <h1
              id="hero-title"
              className="display mt-4 text-[clamp(2.1rem,4.2vw,4.25rem)]"
            >
              <LineReveal delay={0.05}>I build Python</LineReveal>
              <LineReveal delay={0.15}>backends, APIs and</LineReveal>
              <LineReveal delay={0.25}>AI voice agents.</LineReveal>
            </h1>

            <p className="mt-5 flex flex-wrap items-baseline gap-x-2 font-display text-xl text-ink sm:text-2xl">
              <span className="text-ink-soft">Working with</span>
              <span className="inline-block overflow-hidden text-signal-deep">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={profile.specialties[specialtyIdx]}
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "-100%" }}
                    transition={{ duration: 0.28 }}
                    className="block"
                  >
                    {profile.specialties[specialtyIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </p>

            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-soft sm:text-lg">
              I turn product ideas into working services with FastAPI and Django,
              PostgreSQL and background jobs. Open to backend roles and client
              projects.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="cta" className="rounded-md">
                <a href="#projects">
                  View projects
                  <ArrowDown className="size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="cta" className="rounded-md bg-paper-raised">
                <a href={profile.resumeUrl} download>
                  <FileText className="size-4 text-signal-deep" />
                  Download resume
                </a>
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 text-sm font-medium text-ink">
              <a href="#contact" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-signal-deep">
                Hire me
              </a>
              <a href={profile.githubReposUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-signal-deep">
                <GitHubMark className="size-4" /> GitHub
              </a>
              <a href={profile.linkedIn} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-signal-deep">
                <LinkedInMark className="size-4 text-[#0A66C2]" /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-paper-raised px-5 py-4">
              <dt className="eyebrow text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  );
}
