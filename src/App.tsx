import { MotionConfig } from "motion/react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { SiteRail } from "@/components/layout/site-rail";
import {
  ScrollProgress,
  ScrollProgressProvider,
} from "@/components/animate-ui/primitives/animate/scroll-progress";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Hero } from "@/components/hero/hero";
import { ProfileSection } from "@/components/sections/profile";
import { ExperienceSection } from "@/components/sections/experience";
import { WorkSection } from "@/components/sections/work";
import { ToolkitSection } from "@/components/sections/toolkit";
import { CredentialsSection } from "@/components/sections/credentials";
import { ContactSection } from "@/components/sections/contact";
import { sectionIds } from "@/data/profile";
import { useActiveSection } from "@/hooks/use-active-section";

export function App() {
  const activeId = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={200}>
        <ScrollProgressProvider global>
          <ScrollProgress
            mode="scaleX"
            className="fixed top-0 left-0 z-50 h-[2px] w-full origin-left bg-signal"
            aria-hidden="true"
          />

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
          >
            Skip to content
          </a>

          <SiteRail activeId={activeId} />
          <MobileHeader />

          <main id="main" className="lg:pl-[19rem]">
            <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12 xl:px-16">
              <Hero />
              <ProfileSection />
              <ExperienceSection />
              <WorkSection />
              <ToolkitSection />
              <CredentialsSection />
              <ContactSection />
            </div>
          </main>
        </ScrollProgressProvider>
      </TooltipProvider>
    </MotionConfig>
  );
}
