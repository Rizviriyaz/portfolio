"use client";

import React, { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Download,
  Folder,
  FolderOpen,
  GitCommitHorizontal,
  Mail,
  Search as SearchIcon,
  X,
} from "lucide-react";
import {
  EXPLORER_FOLDERS,
  ROOT_FILES,
  VIRTUAL_FILES,
  getRawSource,
  type FileId,
} from "@/data/filesystem";
import {
  EXPERIENCES,
  EXTENSIONS_STACK,
  PORTFOLIO_PROFILE,
} from "@/data/portfolio";
import type { ActivityPanel } from "./ActivityBar";
import { FileExtensionBadge, FileIcon } from "./FileIcon";

interface SidebarProps {
  activePanel: ActivityPanel;
  onSelectPanel: (panel: ActivityPanel) => void;
  sidebarOpen: boolean;
  mobileDrawerOpen: boolean;
  onCloseMobileDrawer: () => void;
  activeFile: FileId;
  onOpenFile: (id: FileId) => void;
}

export function Sidebar({
  activePanel,
  onSelectPanel,
  sidebarOpen,
  mobileDrawerOpen,
  onCloseMobileDrawer,
  activeFile,
  onOpenFile,
}: SidebarProps) {
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    ABOUT: true,
    PROJECTS: true,
    SKILLS: true,
    ACHIEVEMENTS: true,
    CONTACT: true,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [outlineOpen, setOutlineOpen] = useState(true);

  const toggleFolder = (folderName: string) => {
    setExpandedFolders((prev) => ({
      ...prev,
      [folderName]: !prev[folderName],
    }));
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return (Object.keys(VIRTUAL_FILES) as FileId[])
      .filter((id) => id !== "welcome")
      .map((id) => {
        const meta = VIRTUAL_FILES[id];
        const raw = getRawSource(id);
        const haystack = `${meta.name} ${meta.description} ${meta.keywords.join(" ")} ${raw}`.toLowerCase();
        if (!haystack.includes(q)) return null;

        const matchingLine = raw
          .split("\n")
          .find((line) => line.toLowerCase().includes(q));

        return {
          id,
          meta,
          snippet: matchingLine?.trim() || meta.description,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [searchQuery]);

  const handleSelectFile = (id: FileId) => {
    onOpenFile(id);
    onCloseMobileDrawer();
  };

  const panelContent = (
    <div className="flex flex-col h-full bg-[#f4efe6] text-[#171717] select-none">
      {/* Mobile panel tabs */}
      <div className="md:hidden flex items-center justify-between px-3 py-2 border-b border-[#dfd5c4]">
        <div className="flex items-center gap-1 overflow-x-auto">
          {(
            [
              ["explorer", "Files"],
              ["search", "Search"],
              ["git", "Timeline"],
              ["extensions", "Stack"],
              ["profile", "Profile"],
            ] as [ActivityPanel, string][]
          ).map(([panel, label]) => (
            <button
              key={panel}
              type="button"
              onClick={() => onSelectPanel(panel)}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                activePanel === panel
                  ? "bg-[#d6c3a5] text-[#171717]"
                  : "text-[#6f6b64] hover:text-[#171717]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onCloseMobileDrawer}
          className="p-1 text-[#6f6b64] hover:text-[#171717]"
          aria-label="Close sidebar drawer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Panel Header */}
      <div
        data-agent-step="sidebar-header"
        data-agent-kind="box"
        className="h-9 px-4 flex items-center justify-between border-b border-[#dfd5c4] shrink-0"
      >
        <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#6f6b64]">
          {activePanel === "explorer" && "Explorer"}
          {activePanel === "search" && "Search Workspace"}
          {activePanel === "git" && "Source Control"}
          {activePanel === "extensions" && "Installed Stack"}
          {activePanel === "profile" && "Engineer Profile"}
        </span>
        {activePanel === "explorer" && (
          <span className="text-[10px] font-mono text-[#6e593d]">10 files</span>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto">
        {activePanel === "explorer" && (
          <div className="flex flex-col justify-between min-h-full">
            <div className="py-1">
              <div className="px-3 py-1.5 flex items-center gap-1.5 text-[11px] font-mono font-semibold tracking-wider text-[#171717]">
                <ChevronDown className="w-3.5 h-3.5 text-[#6e593d]" />
                <span>{PORTFOLIO_PROFILE.handle}</span>
              </div>

              {/* Folders */}
              <div className="space-y-0.5">
                {EXPLORER_FOLDERS.map((folder) => {
                  const isOpen = expandedFolders[folder.name];
                  return (
                    <div
                      key={folder.name}
                      data-agent-step={`folder-${folder.name}`}
                      data-agent-kind="box"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFolder(folder.name)}
                        className="w-full flex items-center gap-1.5 pl-4 pr-3 py-1 text-xs text-[#292929] hover:bg-[#e8ddcc]/60 transition-colors text-left"
                        aria-expanded={isOpen}
                      >
                        {isOpen ? (
                          <ChevronDown className="w-3.5 h-3.5 text-[#6f6b64] shrink-0" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-[#6f6b64] shrink-0" />
                        )}
                        {isOpen ? (
                          <FolderOpen className="w-3.5 h-3.5 text-[#6e593d] shrink-0" />
                        ) : (
                          <Folder className="w-3.5 h-3.5 text-[#6e593d] shrink-0" />
                        )}
                        <span className="font-mono text-[11px] tracking-wide">
                          {folder.name}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-0.5 space-y-0.5">
                          {folder.files.map((fileId) => {
                            const file = VIRTUAL_FILES[fileId];
                            const isActive = activeFile === fileId;
                            return (
                              <button
                                key={fileId}
                                type="button"
                                onClick={() => handleSelectFile(fileId)}
                                className={`w-full flex items-center gap-2 pl-9 pr-3 py-1.5 text-xs transition-colors text-left ${
                                  isActive
                                    ? "bg-[#e8ddcc] text-[#171717] font-medium border-l-2 border-[#171717]"
                                    : "text-[#292929] hover:bg-[#e8ddcc]/50 hover:text-[#171717] border-l-2 border-transparent"
                                }`}
                              >
                                <FileIcon fileId={fileId} className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate font-mono text-[12px]">
                                  {file.name}
                                </span>
                                <FileExtensionBadge fileId={fileId} />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Root Files */}
                <div
                  data-agent-step="root-files"
                  data-agent-kind="box"
                  className="pt-1 space-y-0.5"
                >
                  {ROOT_FILES.map((fileId) => {
                    const file = VIRTUAL_FILES[fileId];
                    const isActive = activeFile === fileId;
                    return (
                      <button
                        key={fileId}
                        type="button"
                        onClick={() => handleSelectFile(fileId)}
                        className={`w-full flex items-center gap-2 pl-5 pr-3 py-1.5 text-xs transition-colors text-left ${
                          isActive
                            ? "bg-[#e8ddcc] text-[#171717] font-medium border-l-2 border-[#171717]"
                            : "text-[#292929] hover:bg-[#e8ddcc]/50 hover:text-[#171717] border-l-2 border-transparent"
                        }`}
                      >
                        <FileIcon fileId={fileId} className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate font-mono text-[12px]">
                          {file.name}
                        </span>
                        <FileExtensionBadge fileId={fileId} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Outline / Quick Shortcuts */}
            <div
              data-agent-step="quick-actions"
              data-agent-kind="box"
              className="border-t border-[#dfd5c4] mt-4"
            >
              <button
                type="button"
                onClick={() => setOutlineOpen(!outlineOpen)}
                className="w-full px-3 py-1.5 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[#6f6b64] hover:text-[#171717]"
              >
                {outlineOpen ? (
                  <ChevronDown className="w-3 h-3" />
                ) : (
                  <ChevronRight className="w-3 h-3" />
                )}
                <span>Quick Actions</span>
              </button>
              {outlineOpen && (
                <div className="px-3 pb-3 pt-1 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectFile("welcome")}
                    className="w-full text-left px-2.5 py-1.5 rounded bg-[#ffffff] hover:bg-[#e8ddcc] border border-[#dfd5c4] text-[11px] font-mono text-[#171717] transition-colors"
                  >
                    Open Welcome Screen
                  </button>
                  <a
                    href={PORTFOLIO_PROFILE.resumePath}
                    download="Rizvi_Riyaz_Resume.pdf"
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded bg-[#d6c3a5] hover:bg-[#e8ddcc] text-[11px] font-medium text-[#171717] transition-colors"
                  >
                    <span>Download resume.pdf</span>
                    <Download className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {activePanel === "search" && (
          <div className="p-3 space-y-3">
            <div className="relative">
              <SearchIcon className="w-3.5 h-3.5 text-[#6f6b64] absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills, Wialon, AWS..."
                className="w-full bg-[#ffffff] border border-[#cfc3af] focus:border-[#171717] rounded pl-8 pr-3 py-1.5 text-xs text-[#171717] placeholder:text-[#88847d] outline-none"
                aria-label="Search workspace files"
              />
            </div>

            {!searchQuery.trim() ? (
              <div className="space-y-2 text-[11px] text-[#6f6b64]">
                <p>Try searching for:</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Wialon", "OpenAI", "FastAPI", "Supabase", "Docker", "CNN"].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className="px-2 py-0.5 rounded bg-[#ffffff] hover:bg-[#e8ddcc] text-[#292929] border border-[#dfd5c4] font-mono text-[10px]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <p className="text-xs text-[#6f6b64]">No matching files found.</p>
            ) : (
              <div className="space-y-1.5">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#6f6b64]">
                  {searchResults.length} file{searchResults.length > 1 ? "s" : ""} matched
                </p>
                {searchResults.map(({ id, meta, snippet }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectFile(id)}
                    className="w-full text-left p-2 rounded bg-[#ffffff] hover:bg-[#e8ddcc]/60 border border-[#dfd5c4] hover:border-[#6e593d] transition-colors"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#6e593d] font-medium">
                      <FileIcon fileId={id} className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{meta.name}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#6f6b64] line-clamp-2">{snippet}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {activePanel === "git" && (
          <div className="p-3 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#6f6b64] border-b border-[#dfd5c4] pb-2">
              <span>BRANCH: main</span>
              <span className="text-[#6e593d] font-semibold">{EXPERIENCES.length} milestones</span>
            </div>

            <div className="space-y-2.5">
              {EXPERIENCES.map((exp, idx) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelectFile("ABOUT/experience.md")}
                  className="w-full text-left p-2.5 rounded bg-[#ffffff] hover:bg-[#e8ddcc]/50 border border-[#dfd5c4] hover:border-[#6e593d] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#6e593d] font-semibold">
                      <GitCommitHorizontal className="w-3.5 h-3.5" />
                      {idx === 0 ? "HEAD" : `c0${EXPERIENCES.length - idx}`}
                    </span>
                    <span className="text-[10px] font-mono text-[#6f6b64]">{exp.period}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#171717]">{exp.role}</p>
                  <p className="text-[11px] text-[#6f6b64]">{exp.company}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {activePanel === "extensions" && (
          <div className="p-3 space-y-2.5">
            <p className="text-[11px] text-[#6f6b64]">
              Production capabilities & engineering stack verified in resume.
            </p>
            {EXTENSIONS_STACK.map((ext) => (
              <button
                key={ext.id}
                type="button"
                onClick={() => handleSelectFile("SKILLS/technical-skills.json")}
                className="w-full text-left p-2.5 rounded bg-[#ffffff] hover:bg-[#e8ddcc]/50 border border-[#dfd5c4] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#171717]">{ext.name}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#e8ddcc] text-[#171717]">
                    {ext.version}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#6f6b64] leading-relaxed">
                  {ext.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {ext.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#f8f7f3] border border-[#e2dacb] text-[#292929]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        )}

        {activePanel === "profile" && (
          <div className="p-3 space-y-3">
            <div className="p-3 rounded bg-[#ffffff] border border-[#dfd5c4] space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#d6c3a5] text-[#171717] font-mono font-semibold text-sm flex items-center justify-center shrink-0">
                  RR
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#171717] truncate">
                    {PORTFOLIO_PROFILE.name}
                  </p>
                  <p className="text-[11px] text-[#6e593d] truncate">
                    {PORTFOLIO_PROFILE.primaryTitle}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-[#6f6b64] leading-relaxed">
                {PORTFOLIO_PROFILE.bio}
              </p>
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => handleSelectFile("ABOUT/introduction.md")}
                className="w-full px-3 py-2 rounded bg-[#ffffff] hover:bg-[#e8ddcc]/50 text-left text-xs text-[#171717] border border-[#dfd5c4] transition-colors"
              >
                Open ABOUT/introduction.md
              </button>
              <button
                type="button"
                onClick={() => handleSelectFile("CONTACT/contact.md")}
                className="w-full flex items-center justify-between px-3 py-2 rounded bg-[#ffffff] hover:bg-[#e8ddcc]/50 text-left text-xs text-[#171717] border border-[#dfd5c4] transition-colors"
              >
                <span>Open CONTACT/contact.md</span>
                <Mail className="w-3.5 h-3.5 text-[#6e593d]" />
              </button>
              <a
                href={PORTFOLIO_PROFILE.resumePath}
                download="Rizvi_Riyaz_Resume.pdf"
                className="w-full flex items-center justify-between px-3 py-2 rounded bg-[#d6c3a5] hover:bg-[#e8ddcc] text-xs font-medium text-[#171717] transition-colors"
              >
                <span>Download Resume PDF</span>
                <Download className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      {sidebarOpen && (
        <aside
          className="hidden md:block w-64 shrink-0 border-r border-[#dfd5c4] bg-[#f4efe6] h-full overflow-hidden"
          aria-label="Workspace Sidebar"
        >
          {panelContent}
        </aside>
      )}

      {/* Mobile slide-over drawer */}
      {mobileDrawerOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#171717]/35"
            onClick={onCloseMobileDrawer}
            aria-hidden="true"
          />
          <aside
            className="relative w-72 max-w-[85vw] h-full bg-[#f4efe6] border-r border-[#cfc3af] z-10 shadow-2xl"
            aria-label="Mobile Workspace Navigation"
          >
            {panelContent}
          </aside>
        </div>
      )}
    </>
  );
}
