import * as React from "react";
import { ArrowUpRight, Menu } from "lucide-react";

import { navItems, profile } from "@/data/profile";
import { useLocalTime } from "@/hooks/use-local-time";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileHeader() {
  const [open, setOpen] = React.useState(false);
  const time = useLocalTime();

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-line bg-paper px-5 sm:px-8 lg:hidden">
      <a
        href="#top"
        className="flex items-center gap-2.5"
      >
        <span className="flex size-8 items-center justify-center border border-ink bg-ink font-display text-[0.7rem] font-semibold text-paper">
          TK
        </span>
        <span className="font-display text-base leading-none tracking-[-0.02em]">
          {profile.name}
        </span>
        <span className="sr-only">Back to top</span>
      </a>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[88%] p-0 sm:max-w-sm">
          <SheetHeader className="border-b border-line px-6 py-6 pr-14">
            <SheetTitle className="font-display text-xl tracking-[-0.02em]">
              Menu
            </SheetTitle>
            <SheetDescription className="font-mono text-[0.65rem] uppercase tracking-[0.12em]">
              Tarun Kumar / Backend engineer
            </SheetDescription>
          </SheetHeader>

          <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Sections">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-line py-4"
                  >
                    <span className="font-mono text-[0.65rem] tabular-nums text-signal-deep">
                      {item.index}
                    </span>
                    <span className="font-display text-2xl tracking-[-0.02em] transition-transform group-hover:translate-x-1">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <SheetFooter className="border-t border-line px-6 py-6">
            <div className="flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
              <span>Noida, IN</span>
              <span className="tabular-nums text-ink">{time} IST</span>
            </div>
            <a
              href={profile.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border border-line px-3 py-3 text-xs transition-colors hover:border-ink hover:bg-paper-raised"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </header>
  );
}
