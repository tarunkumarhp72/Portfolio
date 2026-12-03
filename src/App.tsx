import * as React from "react";
import { MotionConfig } from "motion/react";

import {
  ScrollProgress,
  ScrollProgressProvider,
} from "@/components/animate-ui/primitives/animate/scroll-progress";
import { Hero } from "@/components/hero/hero";
import { CommandPalette } from "@/components/layout/command-palette";
import { Navbar } from "@/components/layout/navbar";
import { ScrollIsland } from "@/components/layout/scroll-island";
import { ResumeModal } from "@/components/modals/resume-modal";
import { ProjectDetailPage } from "@/components/pages/project-detail-page";
import { ContactSection } from "@/components/sections/contact";
import { CredentialsSection } from "@/components/sections/credentials";
import { ExperienceSection } from "@/components/sections/experience";
import { ProfileSection } from "@/components/sections/profile";
import { ToolkitSection } from "@/components/sections/toolkit";
import { WorkSection } from "@/components/sections/work";
import { TooltipProvider } from "@/components/ui/tooltip";
import { projects, sectionIds } from "@/data/profile";
import { useActiveSection } from "@/hooks/use-active-section";
import { useTheme } from "@/hooks/use-theme";

function getProjectIdFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return projects.some((p) => p.id === slug) ? slug : null;
}

export function App() {
  const activeId = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [resumeOpen, setResumeOpen] = React.useState(false);
  const [activeProjectId, setActiveProjectId] = React.useState<string | null>(
    () =>
      typeof window !== "undefined"
        ? getProjectIdFromPath(window.location.pathname)
        : null,
  );

  React.useEffect(() => {
    const onPopState = () => {
      setActiveProjectId(getProjectIdFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openProjectPage = React.useCallback((projectId: string) => {
    if (!projects.some((p) => p.id === projectId)) return;
    window.history.pushState({}, "", `/projects/${encodeURIComponent(projectId)}`);
    setActiveProjectId(projectId);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const navigateHome = React.useCallback(
    (sectionId?: string) => {
      const wasOnDetail = activeProjectId !== null;
      if (wasOnDetail) {
        window.history.pushState({}, "", sectionId ? `/#${sectionId}` : "/");
        setActiveProjectId(null);
      }
      window.requestAnimationFrame(() => {
        if (!sectionId || sectionId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: "smooth" });
      });
    },
    [activeProjectId],
  );

  const activeProject = React.useMemo(
    () => projects.find((p) => p.id === activeProjectId) ?? null,
    [activeProjectId],
  );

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

          <Navbar
            activeId={activeProject ? "projects" : activeId}
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenCommand={() => setCommandOpen(true)}
            onOpenResume={() => setResumeOpen(true)}
            onNavigateHome={navigateHome}
          />

          <main id="main">
            {activeProject ? (
              <ProjectDetailPage
                project={activeProject}
                onBack={() => navigateHome("projects")}
                onNavigateProject={openProjectPage}
              />
            ) : (
              <>
                <Hero
                  theme={theme}
                  onOpenCommand={() => setCommandOpen(true)}
                  onOpenResume={() => setResumeOpen(true)}
                  onOpenProject={openProjectPage}
                />
                <ProfileSection />
                <WorkSection onOpenProject={openProjectPage} />
                <ExperienceSection />
                <ToolkitSection onSelectProject={openProjectPage} />
                <CredentialsSection />
                <ContactSection onOpenResume={() => setResumeOpen(true)} />
              </>
            )}
          </main>

          {!activeProject && (
            <ScrollIsland
              activeId={activeId}
              theme={theme}
              onToggleTheme={toggleTheme}
              onOpenCommand={() => setCommandOpen(true)}
            />
          )}

          <CommandPalette
            open={commandOpen}
            onOpenChange={setCommandOpen}
            theme={theme}
            onToggleTheme={toggleTheme}
            onSelectProject={openProjectPage}
            onNavigateHome={navigateHome}
          />

          <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
        </ScrollProgressProvider>
      </TooltipProvider>
    </MotionConfig>
  );
}
