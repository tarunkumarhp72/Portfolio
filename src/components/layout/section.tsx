import type { ReactNode } from "react";

import Heading from "@/components/landing/heading";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  description,
  children,
  className,
}: {
  id: string;
  index?: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "mx-auto max-w-[1680px] scroll-mt-24 px-4 py-14 sm:px-6 lg:px-10 lg:py-20 xl:px-12",
        className,
      )}
    >
      <Reveal>
        <header className="grid gap-4 border-t border-line pt-8 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-7">
            <Heading as="h2" variant="medium" className="text-balance">
              <span id={`${id}-title`}>{title}</span>
            </Heading>
          </div>
          <p className="max-w-[48ch] text-base leading-relaxed text-ink-soft md:col-span-5">
            {description}
          </p>
        </header>
      </Reveal>
      <div className="mt-10 lg:mt-14">{children}</div>
    </section>
  );
}
