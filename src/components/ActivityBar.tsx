"use client";

import React from "react";
import { Blocks, Files, GitBranch, Play, Search, User } from "lucide-react";

export type ActivityPanel = "explorer" | "search" | "git" | "extensions" | "profile";

interface ActivityBarProps {
  activePanel: ActivityPanel;
  sidebarOpen: boolean;
  onSelectPanel: (panel: ActivityPanel) => void;
  onReplayIntro: () => void;
}

const TOP_ITEMS: { id: ActivityPanel; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "explorer", label: "Explorer", icon: Files },
  { id: "search", label: "Search", icon: Search },
  { id: "git", label: "Source Control", icon: GitBranch },
  { id: "extensions", label: "Extensions & Stack", icon: Blocks },
];

export function ActivityBar({
  activePanel,
  sidebarOpen,
  onSelectPanel,
  onReplayIntro,
}: ActivityBarProps) {
  return (
    <aside
      data-agent-step="activitybar"
      data-agent-kind="box"
      className="hidden md:flex flex-col justify-between items-center w-12 shrink-0 bg-[#efe9de] border-r border-[#dfd5c4] py-2 select-none"
      aria-label="Activity Bar"
    >
      <div className="flex flex-col items-center gap-1 w-full">
        {TOP_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = sidebarOpen && activePanel === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectPanel(id)}
              title={label}
              aria-label={label}
              aria-pressed={isActive}
              className={`relative w-full h-11 flex items-center justify-center transition-colors cursor-pointer ${
                isActive
                  ? "text-[#171717] bg-[#e8ddcc]/65"
                  : "text-[#6f6b64] hover:text-[#171717] hover:bg-[#e8ddcc]/40"
              }`}
            >
              {isActive && (
                <span
                  className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#171717] rounded-r"
                  aria-hidden="true"
                />
              )}
              <Icon className="w-5 h-5 stroke-[1.75]" />
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-1 w-full">
        <button
          type="button"
          onClick={() => onSelectPanel("profile")}
          title="Profile & About"
          aria-label="Profile and About"
          aria-pressed={sidebarOpen && activePanel === "profile"}
          className={`relative w-full h-11 flex items-center justify-center transition-colors cursor-pointer ${
            sidebarOpen && activePanel === "profile"
              ? "text-[#171717] bg-[#e8ddcc]/65"
              : "text-[#6f6b64] hover:text-[#171717] hover:bg-[#e8ddcc]/40"
          }`}
        >
          {sidebarOpen && activePanel === "profile" && (
            <span
              className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#171717] rounded-r"
              aria-hidden="true"
            />
          )}
          <User className="w-5 h-5 stroke-[1.75]" />
        </button>

        <button
          type="button"
          onClick={onReplayIntro}
          title="Replay Agent Page Build"
          aria-label="Replay Agent Page Build"
          className="w-full h-11 flex items-center justify-center text-[#6f6b64] hover:text-[#171717] hover:bg-[#e8ddcc]/40 transition-colors cursor-pointer"
        >
          <Play className="w-4 h-4 stroke-[1.75]" />
        </button>
      </div>
    </aside>
  );
}
