import { Dialog as DialogPrimitive } from "radix-ui";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Printer, X } from "lucide-react";

import {
  education,
  experience,
  profile,
  projects,
  toolkit,
} from "@/data/profile";

export function ResumeModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs"
              />
            </DialogPrimitive.Overlay>

            <DialogPrimitive.Content asChild forceMount>
              <motion.div
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: 12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97, y: 8 }
                }
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="fixed top-1/2 left-1/2 z-50 max-h-[88vh] w-[94vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-line-strong bg-paper-raised p-6 shadow-2xl outline-none sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <p className="eyebrow text-signal-deep">Curriculum Vitae</p>
                    <DialogPrimitive.Title className="mt-1 font-display text-2xl tracking-[-0.025em] text-ink sm:text-3xl">
                      {profile.name}
                    </DialogPrimitive.Title>
                    <DialogPrimitive.Description className="mt-1 text-xs text-ink-soft sm:text-sm">
                      {profile.linkedInTagline}
                    </DialogPrimitive.Description>
                    <p className="mt-2 font-mono text-[0.65rem] text-muted-foreground">
                      {profile.location} · {profile.email} · github.com/{profile.handle}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 print:hidden">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="btn-tactile inline-flex min-h-9 items-center gap-1.5 rounded-sm bg-primary px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-primary-foreground hover:bg-signal-deep"
                    >
                      <Printer className="size-3.5" />
                      Print / Save PDF
                    </button>
                    <DialogPrimitive.Close
                      aria-label="Close resume modal"
                      className="btn-tactile inline-flex size-9 items-center justify-center rounded-sm border border-line bg-paper text-muted-foreground hover:border-line-strong hover:text-ink"
                    >
                      <X className="size-4" />
                    </DialogPrimitive.Close>
                  </div>
                </div>

                <div className="mt-6 space-y-6 text-sm">
                  <div>
                    <h3 className="eyebrow text-muted-foreground">Summary</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">
                      {profile.summary}
                    </p>
                  </div>

                  <div>
                    <h3 className="eyebrow text-muted-foreground">Experience</h3>
                    {experience.map((comp) => (
                      <div key={comp.name} className="mt-3 space-y-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display text-lg text-ink">
                            {comp.name}
                          </span>
                          <span className="font-mono text-[0.65rem] text-muted-foreground">
                            {comp.period} ({comp.totalDuration}) · {comp.location}
                          </span>
                        </div>
                        {comp.roles.map((role) => (
                          <div
                            key={role.title}
                            className="border-l-2 border-line pl-4"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-medium text-ink">
                                {role.title}
                              </span>
                              <span className="font-mono text-[0.65rem] text-signal-deep">
                                {role.period}
                              </span>
                            </div>
                            <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-muted-foreground">
                              {role.highlights.map((h) => (
                                <li key={h}>• {h}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="eyebrow text-muted-foreground">
                      Key Engineering Projects
                    </h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {projects.slice(0, 6).map((proj) => (
                        <div
                          key={proj.id}
                          className="rounded-sm border border-line bg-paper p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-ink">
                              {proj.name}
                            </span>
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-0.5 font-mono text-[0.6rem] text-signal-deep hover:underline"
                            >
                              Repo <ArrowUpRight className="size-3" />
                            </a>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {proj.tagline}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <h3 className="eyebrow text-muted-foreground">
                        Education
                      </h3>
                      <div className="mt-2.5 space-y-3">
                        {education.map((edu) => (
                          <div key={edu.qualification}>
                            <p className="font-medium text-ink">
                              {edu.qualification}
                            </p>
                            <p className="text-xs text-ink-soft">
                              {edu.institution}
                            </p>
                            <p className="font-mono text-[0.625rem] text-muted-foreground">
                              {edu.period}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="eyebrow text-muted-foreground">
                        Core Stack
                      </h3>
                      <div className="mt-2.5 space-y-2 text-xs text-ink-soft">
                        {toolkit.map((group) => (
                          <p key={group.id}>
                            <span className="font-medium text-ink">
                              {group.group}:{" "}
                            </span>
                            {group.items.map((i) => i.name).join(", ")}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
