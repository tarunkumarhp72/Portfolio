import type { ReactNode } from "react";

import Heading from "@/components/landing/heading";
import SubHeading from "@/components/landing/subheading";
import { cn } from "@/lib/utils";

export function Section({
  id,
  index,
  title,
  description,
  children,
  className,
}: {
  id: string;
  index: string;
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
      <header className="grid gap-5 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
        <p className="eyebrow text-signal-deep md:col-span-2">
          {index} / Section
        </p>
        <div className="md:col-span-6">
          <Heading as="h2" variant="medium" className="text-balance">
            <span id={`${id}-title`}>{title}</span>
          </Heading>
        </div>
        <SubHeading
          as="p"
          variant="small"
          className="max-w-[44ch] leading-relaxed md:col-span-4"
        >
          {description}
        </SubHeading>
      </header>
      <div className="mt-10 lg:mt-14">{children}</div>
    </section>
  );
}
