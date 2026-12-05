import { ArrowRight } from "lucide-react";

import { Section } from "@/components/layout/section";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { services } from "@/data/profile";

export function ProfileSection({
  onOpenProject,
}: {
  onOpenProject: (projectId: string) => void;
}) {
  return (
    <Section
      id="profile"
      title="What I can build for you"
      description="Each service links to a project where you can read the code."
    >
      <StaggerGroup className="grid gap-x-10 sm:grid-cols-2">
        {services.map((service) => (
          <StaggerItem key={service.title} className="border-t border-line py-6">
            <h3 className="font-display text-2xl tracking-[-0.02em] text-ink">
              {service.title}
            </h3>
            <p className="mt-2 max-w-[48ch] text-base leading-relaxed text-ink-soft">
              {service.summary}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{service.delivers}</p>
            <button
              type="button"
              onClick={() => onOpenProject(service.proofId)}
              className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-signal-deep hover:underline"
            >
              See an example <ArrowRight className="size-4" />
            </button>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
