"use client";

import React from "react";
import { GitBranch, Terminal } from "lucide-react";
import { VIRTUAL_FILES, type FileId } from "@/data/filesystem";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface StatusBarProps {
  activeFile: FileId;
  onToggleTerminal: () => void;
  onOpenFile: (id: FileId) => void;
}

export function StatusBar({
  activeFile,
  onToggleTerminal,
  onOpenFile,
}: StatusBarProps) {
  const fileMeta = VIRTUAL_FILES[activeFile];

  return (
    <footer
      data-agent-step="statusbar"
      data-agent-kind="box"
      className="h-6 shrink-0 bg-[#e8ddcc] border-t border-[#d9cfbe] px-3 flex items-center justify-between text-[11px] font-mono text-[#292929] select-none"
    >
      {/* Left status cluster */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => onOpenFile("ABOUT/experience.md")}
          className="flex items-center gap-1.5 text-[#171717] font-semibold hover:text-[#6e593d] transition-colors shrink-0 cursor-pointer"
          title="View career timeline"
        >
          <GitBranch className="w-3.5 h-3.5" />
          <span>main</span>
        </button>

        <span className="hidden sm:inline text-[#bfb4a0]" aria-hidden="true">
          |
        </span>

        <span className="hidden sm:inline truncate text-[#171717]">
          {PORTFOLIO_PROFILE.primaryTitle}
        </span>

        <span className="hidden lg:inline-flex items-center gap-1.5 text-[#6f6b64] pl-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6e593d]" aria-hidden="true" />
          {PORTFOLIO_PROFILE.availabilityLabel}
        </span>
      </div>

      {/* Right shortcuts & file telemetry */}
      <div className="flex items-center gap-3 shrink-0">
        {PORTFOLIO_PROFILE.githubUrl ? (
          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#171717] transition-colors"
          >
            GitHub
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onOpenFile("CONTACT/contact.md")}
            className="text-[#6f6b64] hover:text-[#171717] transition-colors cursor-pointer"
            title={PORTFOLIO_PROFILE.githubPlaceholder}
          >
            GitHub
          </button>
        )}

        {PORTFOLIO_PROFILE.linkedinUrl ? (
          <a
            href={PORTFOLIO_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#171717] transition-colors"
          >
            LinkedIn
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onOpenFile("CONTACT/contact.md")}
            className="text-[#6f6b64] hover:text-[#171717] transition-colors cursor-pointer"
            title={PORTFOLIO_PROFILE.linkedinPlaceholder}
          >
            LinkedIn
          </button>
        )}

        <span className="hidden md:inline text-[#bfb4a0]" aria-hidden="true">
          |
        </span>

        <span className="hidden md:inline text-[#6f6b64]">{fileMeta.language}</span>
        <span className="hidden lg:inline text-[#6f6b64]">UTF-8</span>

        <button
          type="button"
          onClick={onToggleTerminal}
          className="hidden sm:inline-flex items-center gap-1 text-[#292929] hover:text-[#171717] font-medium transition-colors cursor-pointer"
          title="Toggle Terminal"
        >
          <Terminal className="w-3 h-3" />
          <span>Terminal</span>
        </button>
      </div>
    </footer>
  );
}
