"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Briefcase, FolderGit2, Home, Mail, Menu } from "lucide-react";
import { VIRTUAL_FILES, type FileId } from "@/data/filesystem";
import { AI_PROJECTS, FLAGSHIP_FLEET_PROJECT, OTHER_ENGINEERING_WORK } from "@/data/portfolio";
import { ActivityBar, type ActivityPanel } from "./ActivityBar";
import { AgentBuildIntro } from "./AgentBuildIntro";
import { CommandPalette } from "./CommandPalette";
import { Sidebar } from "./Sidebar";
import { StatusBar } from "./StatusBar";
import { TabsBar } from "./TabsBar";
import { TerminalPanel } from "./TerminalPanel";
import { Titlebar } from "./Titlebar";
import { EducationView, ExperienceView, IntroductionView } from "./editor/AboutViews";
import { AchievementsView } from "./editor/AchievementsView";
import { CaseStudyView } from "./editor/CaseStudyView";
import { ContactView } from "./editor/ContactView";
import { ReadmeView } from "./editor/ReadmeView";
import { ResumePdfView } from "./editor/ResumePdfView";
import { SkillsView } from "./editor/SkillsView";
import { SourceViewer } from "./editor/SourceViewer";
import { WelcomeView } from "./editor/WelcomeView";

export function WorkspaceShell() {
  const [activePanel, setActivePanel] = useState<ActivityPanel>("explorer");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [openTabs, setOpenTabs] = useState<FileId[]>(["welcome"]);
  const [activeFile, setActiveFile] = useState<FileId>("welcome");
  const [viewMode, setViewMode] = useState<"preview" | "source">("preview");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [introRunning, setIntroRunning] = useState(false);
  const workspaceRef = useRef<HTMLDivElement>(null);

  // Sync URL query file and start full-page intro after hydration
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const requestedFile = params.get("file") as FileId | null;
        if (requestedFile && requestedFile in VIRTUAL_FILES) {
          setOpenTabs(requestedFile === "welcome" ? ["welcome"] : ["welcome", requestedFile]);
          setActiveFile(requestedFile);
        }
        setIntroRunning(true);
      } catch {
        setIntroRunning(true);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const openFile = useCallback((id: FileId) => {
    setOpenTabs((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setActiveFile(id);
    setViewMode("preview");
    if (id !== "welcome") {
      setIntroRunning(false);
    }
    try {
      const url = new URL(window.location.href);
      if (id === "welcome") {
        url.searchParams.delete("file");
      } else {
        url.searchParams.set("file", id);
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history errors
    }
  }, []);

  const replayIntro = useCallback(() => {
    setIntroRunning(false);
    window.requestAnimationFrame(() => {
      setIntroRunning(true);
    });
  }, []);

  const closeTab = useCallback(
    (id: FileId) => {
      setOpenTabs((prev) => {
        const remaining = prev.filter((t) => t !== id);
        if (remaining.length === 0) {
          setActiveFile("welcome");
          return [];
        }
        if (activeFile === id) {
          const closedIdx = prev.indexOf(id);
          const nextFile = remaining[Math.max(0, closedIdx - 1)] ?? remaining[0];
          setActiveFile(nextFile);
        }
        return remaining;
      });
    },
    [activeFile]
  );

  const handleSelectPanel = useCallback(
    (panel: ActivityPanel) => {
      if (sidebarOpen && activePanel === panel) {
        setSidebarOpen(false);
      } else {
        setActivePanel(panel);
        setSidebarOpen(true);
      }
    },
    [activePanel, sidebarOpen]
  );

  // Global IDE keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "k" || e.key.toLowerCase() === "p")) {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setSidebarOpen((prev) => !prev);
      } else if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const effectiveFile: FileId = openTabs.length === 0 ? "welcome" : activeFile;

  const renderEditorContent = () => {
    if (effectiveFile === "welcome") {
      return (
        <WelcomeView
          onOpenFile={openFile}
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onReplayIntro={replayIntro}
          introRunning={introRunning}
        />
      );
    }

    const meta = VIRTUAL_FILES[effectiveFile];
    if (viewMode === "source" && (meta.type === "markdown" || meta.type === "json")) {
      return <SourceViewer fileId={effectiveFile} isJson={meta.type === "json"} />;
    }

    switch (effectiveFile) {
      case "README.md":
        return <ReadmeView onOpenFile={openFile} />;
      case "ABOUT/introduction.md":
        return <IntroductionView />;
      case "ABOUT/experience.md":
        return <ExperienceView />;
      case "ABOUT/education.md":
        return <EducationView />;
      case "PROJECTS/ats-fleet-dashboard.md":
        return (
          <CaseStudyView
            heading="ATS Multi-Tenant Fleet Platform"
            intro="Production fleet intelligence platform built for ATS customers with strict multi-tenant isolation, Wialon telematics integrations, Supabase Vault credential security, and end-to-end AWS EC2 deployments."
            projects={[FLAGSHIP_FLEET_PROJECT]}
          />
        );
      case "PROJECTS/ai-projects.md":
        return (
          <CaseStudyView
            heading="AI Engineering & Deep Learning Projects"
            intro="Agentic LLM assistants grounded in live telematics APIs, CNN-based medical imaging diagnosis with LLM reporting, and real-time assistive computer vision."
            projects={AI_PROJECTS}
          />
        );
      case "PROJECTS/other-projects.md":
        return (
          <CaseStudyView
            heading="Full Stack, DevOps & Data Analytics Engineering"
            intro="Applied engineering deliverables across full-stack CI/CD pipelines, prompt-engineered LLM workflows, and predictive data analytics."
            projects={OTHER_ENGINEERING_WORK}
          />
        );
      case "SKILLS/technical-skills.json":
        return <SkillsView />;
      case "ACHIEVEMENTS/certifications.md":
        return <AchievementsView />;
      case "CONTACT/contact.md":
        return <ContactView />;
      case "resume.pdf":
        return <ResumePdfView />;
      default:
        return (
          <WelcomeView
            onOpenFile={openFile}
            onOpenTerminal={() => setTerminalOpen(true)}
            onOpenCommandPalette={() => setCommandPaletteOpen(true)}
            onReplayIntro={replayIntro}
            introRunning={introRunning}
          />
        );
    }
  };

  return (
    <div
      ref={workspaceRef}
      className="h-dvh w-screen flex flex-col overflow-hidden bg-[var(--editor-bg)] text-[var(--text-primary)]"
    >
      <Titlebar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        terminalOpen={terminalOpen}
        onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenFile={openFile}
        onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
        onReplayIntro={replayIntro}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        <ActivityBar
          activePanel={activePanel}
          sidebarOpen={sidebarOpen}
          onSelectPanel={handleSelectPanel}
          onReplayIntro={replayIntro}
        />

        <Sidebar
          activePanel={activePanel}
          onSelectPanel={setActivePanel}
          sidebarOpen={sidebarOpen}
          mobileDrawerOpen={mobileDrawerOpen}
          onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
          activeFile={effectiveFile}
          onOpenFile={openFile}
        />

        {/* Main Editor Column */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-[var(--editor-bg)]">
          {openTabs.length > 0 && (
            <TabsBar
              openTabs={openTabs}
              activeFile={effectiveFile}
              viewMode={viewMode}
              onSelectTab={openFile}
              onCloseTab={closeTab}
              onChangeViewMode={setViewMode}
            />
          )}

          <main
            key={`${effectiveFile}-${viewMode}`}
            className="flex-1 overflow-y-auto focus:outline-none"
            id="editor-main-content"
          >
            {renderEditorContent()}
          </main>

          <AgentBuildIntro
            active={introRunning}
            containerRef={workspaceRef}
            onComplete={() => setIntroRunning(false)}
          />

          <TerminalPanel
            open={terminalOpen}
            onClose={() => setTerminalOpen(false)}
            onOpenFile={openFile}
          />
        </div>
      </div>

      {/* Mobile Bottom Quick Navigation */}
      <nav
        data-agent-step="mobile-nav"
        data-agent-kind="box"
        className="md:hidden h-12 shrink-0 bg-[#efe9de] border-t border-[#dfd5c4] grid grid-cols-5 items-center text-[10px] font-mono"
        aria-label="Mobile portfolio navigation"
      >
        <button
          type="button"
          onClick={() => openFile("welcome")}
          className={`flex flex-col items-center justify-center gap-0.5 h-full ${
            effectiveFile === "welcome" ? "text-[#171717] font-semibold" : "text-[#6f6b64]"
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>
        <button
          type="button"
          onClick={() => openFile("PROJECTS/ats-fleet-dashboard.md")}
          className={`flex flex-col items-center justify-center gap-0.5 h-full ${
            effectiveFile.startsWith("PROJECTS/") ? "text-[#171717] font-semibold" : "text-[#6f6b64]"
          }`}
        >
          <FolderGit2 className="w-4 h-4" />
          <span>Projects</span>
        </button>
        <button
          type="button"
          onClick={() => openFile("ABOUT/experience.md")}
          className={`flex flex-col items-center justify-center gap-0.5 h-full ${
            effectiveFile.startsWith("ABOUT/") ? "text-[#171717] font-semibold" : "text-[#6f6b64]"
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Experience</span>
        </button>
        <button
          type="button"
          onClick={() => openFile("CONTACT/contact.md")}
          className={`flex flex-col items-center justify-center gap-0.5 h-full ${
            effectiveFile === "CONTACT/contact.md" ? "text-[#171717] font-semibold" : "text-[#6f6b64]"
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Contact</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 h-full text-[#6f6b64]"
        >
          <Menu className="w-4 h-4" />
          <span>Files</span>
        </button>
      </nav>

      <StatusBar
        activeFile={effectiveFile}
        onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
        onOpenFile={openFile}
      />

      {commandPaletteOpen && (
        <CommandPalette
          onClose={() => setCommandPaletteOpen(false)}
          onOpenFile={openFile}
          onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
          onReplayIntro={replayIntro}
        />
      )}
    </div>
  );
}
