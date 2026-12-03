import { Dialog as DialogPrimitive } from "radix-ui";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  ChevronRight,
  FileText,
  FolderGit2,
  GraduationCap,
  Layers,
  MapPin,
  Printer,
  X,
} from "lucide-react";

import {
  GitHubMark,
  GmailMark,
  LinkedInMark,
} from "@/components/ui/brand-icons";
import { ProjectIcon } from "@/components/ui/project-icon";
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
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.68rem] text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-3.5 shrink-0 text-signal-deep" />
                        <span>{profile.location}</span>
                      </span>
                      <a
                        href={`mailto:${profile.email}`}
                        className="inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-signal-deep"
                      >
                        <GmailMark className="size-3.5 shrink-0" />
                        <span>{profile.email}</span>
                      </a>
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-signal-deep"
                      >
                        <GitHubMark className="size-3.5 shrink-0 text-ink" />
                        <span>github.com/{profile.handle}</span>
                      </a>
                      <a
                        href={profile.linkedIn}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-signal-deep"
                      >
                        <LinkedInMark className="size-3.5 shrink-0 text-[#0A66C2]" />
                        <span>LinkedIn</span>
                      </a>
                    </div>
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
                    <h3 className="eyebrow inline-flex items-center gap-1.5 text-muted-foreground">
                      <FileText className="size-3.5 text-signal-deep" />
                      Summary
                    </h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">
                      {profile.summary}
                    </p>
                  </div>

                  <div>
                    <h3 className="eyebrow inline-flex items-center gap-1.5 text-muted-foreground">
                      <Briefcase className="size-3.5 text-signal-deep" />
                      Experience
                    </h3>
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
                                <li key={h} className="flex items-start gap-1.5">
                                  <ChevronRight className="mt-0.5 size-3 shrink-0 text-signal-deep" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="eyebrow inline-flex items-center gap-1.5 text-muted-foreground">
                      <FolderGit2 className="size-3.5 text-signal-deep" />
                      Key Engineering Projects
                    </h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {projects.slice(0, 6).map((proj) => (
                        <div
                          key={proj.id}
                          className="rounded-sm border border-line bg-paper p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex min-w-0 items-center gap-2 font-medium text-ink">
                              <ProjectIcon
                                projectId={proj.id}
                                category={proj.category}
                                size="sm"
                              />
                              <span className="truncate">{proj.name}</span>
                            </span>
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 font-mono text-[0.6rem] text-signal-deep hover:underline"
                            >
                              <GitHubMark className="size-3" />
                              Repo <ArrowUpRight className="size-3" />
                            </a>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                            {proj.tagline}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <h3 className="eyebrow inline-flex items-center gap-1.5 text-muted-foreground">
                        <GraduationCap className="size-3.5 text-signal-deep" />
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
                      <h3 className="eyebrow inline-flex items-center gap-1.5 text-muted-foreground">
                        <Layers className="size-3.5 text-signal-deep" />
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
