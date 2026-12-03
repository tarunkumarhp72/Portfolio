import { ArrowUpRight, Cpu, Database, Server, type LucideIcon } from "lucide-react";

import { Section } from "@/components/layout/section";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { toolkit } from "@/data/profile";

const GROUP_ICONS: Record<string, LucideIcon> = {
  backend: Server,
  data: Database,
  "ai-infra": Cpu,
};

export function ToolkitSection({
  onSelectProject,
}: {
  onSelectProject: (projectId: string) => void;
}) {
  return (
    <Section
      id="toolkit"
      index="04"
      title="Technical Stack"
      description="Production tools used across APIs, databases, background queues, voice AI, and full-stack delivery."
    >
      <StaggerGroup className="grid gap-4 md:grid-cols-3">
        {toolkit.map((group) => {
          const GroupIcon = GROUP_ICONS[group.id] ?? Server;
          return (
            <StaggerItem key={group.id}>
              <div className="flex h-full flex-col justify-between rounded-md border border-line bg-paper-raised p-6">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-sm border border-line bg-paper text-signal-deep">
                      <GroupIcon className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg tracking-[-0.02em] text-ink">
                        {group.group}
                      </h3>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground">
                        {group.caption}
                      </p>
                    </div>
                  </div>

                <ul className="mt-5">
                  {group.items.map((item) => {
                    const linkedProject = item.projectIds?.[0];
                    return (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-3 border-t border-line py-3"
                      >
                        <div className="min-w-0">
                          <span className="block truncate text-sm font-medium text-ink">
                            {item.name}
                          </span>
                          {item.note && (
                            <span className="block font-mono text-[0.625rem] text-muted-foreground">
                              {item.note}
                            </span>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-signal-deep">
                            {item.level}
                          </span>
                          {linkedProject && (
                            <button
                              type="button"
                              onClick={() => onSelectProject(linkedProject)}
                              title={`Inspect ${linkedProject} spec`}
                              aria-label={`Inspect project using ${item.name}`}
                              className="btn-tactile inline-flex size-7 items-center justify-center rounded-xs border border-line bg-paper text-muted-foreground hover:border-signal hover:text-signal"
                            >
                              <ArrowUpRight className="size-3.5" />
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </StaggerItem>
          );
        })}
      </StaggerGroup>

      <p className="mt-5 max-w-[66ch] text-xs leading-relaxed text-muted-foreground">
        Click any arrow next to a technology to inspect a live GitHub repository
        where it is implemented in production.
      </p>
    </Section>
  );
}
