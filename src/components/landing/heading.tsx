import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export default function Heading({
  className,
  children,
  as = "h2",
  variant = "medium",
}: {
  className?: string;
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  variant?: "big" | "medium" | "small";
}) {
  const Tag = as;
  const variants = {
    big: "text-4xl md:text-6xl lg:text-[80px]",
    medium: "text-2xl md:text-3xl lg:text-4xl",
    small: "text-xl md:text-2xl",
  };

  return (
    <Tag
      className={cn(
        "font-display font-semibold tracking-[-0.035em]",
        variants[variant],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
