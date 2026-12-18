"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Command,
  Download,
  Menu,
  PanelLeft,
  Play,
  Terminal as TerminalIcon,
} from "lucide-react";
import type { FileId } from "@/data/filesystem";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface TitlebarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  terminalOpen: boolean;
  onToggleTerminal: () => void;
  onOpenCommandPalette: () => void;
  onOpenFile: (id: FileId) => void;
  onOpenMobileDrawer: () => void;
  onReplayIntro: () => void;
}

export function Titlebar({
  sidebarOpen,
  onToggleSidebar,
  terminalOpen,
  onToggleTerminal,
  onOpenCommandPalette,
  onOpenFile,
  onOpenMobileDrawer,
  onReplayIntro,
}: TitlebarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menus: Record<string, { label: string; action: () => void }[]> = {
    File: [
      { label: "Welcome Screen", action: () => onOpenFile("welcome") },
      { label: "README.md", action: () => onOpenFile("README.md") },
      { label: "ATS Fleet Case Study", action: () => onOpenFile("PROJECTS/ats-fleet-dashboard.md") },
      { label: "AI Projects", action: () => onOpenFile("PROJECTS/ai-projects.md") },
      { label: "View Resume PDF", action: () => onOpenFile("resume.pdf") },
    ],
    View: [
      { label: sidebarOpen ? "Hide Explorer Sidebar" : "Show Explorer Sidebar", action: onToggleSidebar },
      { label: terminalOpen ? "Hide Terminal" : "Show Terminal", action: onToggleTerminal },
      { label: "Replay Agent Page Build", action: onReplayIntro },
      { label: "Command Palette (Ctrl+K)", action: onOpenCommandPalette },
    ],
    Go: [
      { label: "About / Introduction", action: () => onOpenFile("ABOUT/introduction.md") },
      { label: "Experience", action: () => onOpenFile("ABOUT/experience.md") },
      { label: "Technical Skills", action: () => onOpenFile("SKILLS/technical-skills.json") },
      { label: "Certifications", action: () => onOpenFile("ACHIEVEMENTS/certifications.md") },
      { label: "Contact", action: () => onOpenFile("CONTACT/contact.md") },
    ],
  };

  return (
    <header
      data-agent-step="titlebar"
      data-agent-kind="box"
      className="h-9 shrink-0 bg-[#efe9de] border-b border-[#dfd5c4] flex items-center justify-between px-3 select-none text-xs text-[#171717]"
    >
      {/* Left: Window dots + Mobile Menu + Menus */}
      <div className="flex items-center gap-3 min-w-0" ref={menuRef}>
        <button
          type="button"
          onClick={onOpenMobileDrawer}
          className="md:hidden p-1 rounded hover:bg-[#e8ddcc] text-[#171717] transition-colors"
          aria-label="Open workspace navigation"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#cfc3af] border border-[#b8aa93]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#d6c3a5] border border-[#bfa986]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#171717]" />
        </div>

        <nav className="hidden lg:flex items-center gap-0.5 relative" aria-label="Workspace menu">
          {Object.entries(menus).map(([menuName, items]) => (
            <div key={menuName} className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === menuName ? null : menuName)}
                className={`px-2 py-1 rounded text-[11px] transition-colors ${
                  openMenu === menuName
                    ? "bg-[#d6c3a5] text-[#171717] font-medium"
                    : "text-[#6f6b64] hover:text-[#171717] hover:bg-[#e8ddcc]"
                }`}
              >
                {menuName}
              </button>
              {openMenu === menuName && (
                <div className="absolute left-0 top-full mt-1 w-56 rounded-md bg-[#ffffff] border border-[#cfc3af] shadow-lg py-1 z-50">
                  {items.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        item.action();
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs text-[#292929] hover:bg-[#f4efe6] hover:text-[#171717] transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Center: Command Palette Trigger */}
      <button
        type="button"
        onClick={onOpenCommandPalette}
        className="flex items-center gap-2 max-w-md w-full mx-3 px-3 py-1 rounded bg-[#ffffff] hover:bg-[#f8f7f3] border border-[#d9cfbe] hover:border-[#88847d] text-[#6f6b64] hover:text-[#171717] transition-all truncate justify-center"
        aria-label="Open command palette"
      >
        <Command className="w-3 h-3 text-[#6e593d] shrink-0" />
        <span className="truncate font-mono text-[11px]">
          {PORTFOLIO_PROFILE.name} — {PORTFOLIO_PROFILE.primaryTitle}
        </span>
        <kbd className="hidden sm:inline-block ml-auto text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#f4efe6] border border-[#d9cfbe] text-[#6f6b64]">
          Ctrl+K
        </kbd>
      </button>

      {/* Right: Quick Controls */}
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onReplayIntro}
          className="hidden sm:inline-flex items-center gap-1 p-1.5 rounded text-[#6f6b64] hover:text-[#171717] hover:bg-[#e8ddcc] transition-colors cursor-pointer"
          title="Replay Agent Page Build"
          aria-label="Replay Agent Page Build"
        >
          <Play className="w-3.5 h-3.5" />
        </button>

        <a
          href={PORTFOLIO_PROFILE.resumePath}
          download="Rizvi_Riyaz_Resume.pdf"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#d6c3a5] hover:bg-[#e8ddcc] text-[#171717] font-medium text-[11px] transition-colors mr-1"
          title="Download Resume PDF"
        >
          <Download className="w-3 h-3" />
          <span>Resume</span>
        </a>

        <button
          type="button"
          onClick={onToggleSidebar}
          className={`hidden md:inline-flex p-1.5 rounded transition-colors ${
            sidebarOpen
              ? "text-[#171717] bg-[#d6c3a5]/70"
              : "text-[#6f6b64] hover:text-[#171717] hover:bg-[#e8ddcc]"
          }`}
          title="Toggle Sidebar (Ctrl+B)"
          aria-label="Toggle Explorer Sidebar"
        >
          <PanelLeft className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onToggleTerminal}
          className={`p-1.5 rounded transition-colors ${
            terminalOpen
              ? "text-[#171717] bg-[#d6c3a5]/70"
              : "text-[#6f6b64] hover:text-[#171717] hover:bg-[#e8ddcc]"
          }`}
          title="Toggle Integrated Terminal (Ctrl+`)"
          aria-label="Toggle Integrated Terminal"
        >
          <TerminalIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
