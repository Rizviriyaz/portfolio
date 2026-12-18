"use client";

import React from "react";
import { ChevronRight, Code2, Eye, X } from "lucide-react";
import { VIRTUAL_FILES, type FileId } from "@/data/filesystem";
import { FileIcon } from "./FileIcon";

interface TabsBarProps {
  openTabs: FileId[];
  activeFile: FileId;
  viewMode: "preview" | "source";
  onSelectTab: (id: FileId) => void;
  onCloseTab: (id: FileId) => void;
  onChangeViewMode: (mode: "preview" | "source") => void;
}

export function TabsBar({
  openTabs,
  activeFile,
  viewMode,
  onSelectTab,
  onCloseTab,
  onChangeViewMode,
}: TabsBarProps) {
  const activeMeta = VIRTUAL_FILES[activeFile];
  const supportsSourceToggle = activeMeta.type === "markdown" || activeMeta.type === "json";

  return (
    <div data-agent-step="tabsbar" data-agent-kind="box" className="shrink-0 select-none">
      {/* Tabs Strip */}
      <div
        className="h-9 bg-[var(--tab-inactive)] border-b border-[var(--border-subtle)] flex items-center overflow-x-auto"
        role="tablist"
        aria-label="Open editor tabs"
      >
        {openTabs.map((tabId) => {
          const meta = VIRTUAL_FILES[tabId];
          const isActive = activeFile === tabId;

          return (
            <div
              key={tabId}
              role="tab"
              aria-selected={isActive}
              className={`group relative h-full flex items-center gap-2 px-3.5 border-r border-[var(--border-subtle)] cursor-pointer transition-colors shrink-0 ${
                isActive
                  ? "bg-[var(--tab-active)] text-[var(--text-primary)]"
                  : "bg-[var(--tab-inactive)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--hover-bg)]"
              }`}
              onClick={() => onSelectTab(tabId)}
            >
              {isActive && (
                <span
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--tab-active-border)]"
                  aria-hidden="true"
                />
              )}
              <FileIcon fileId={tabId} className="w-3.5 h-3.5 shrink-0" />
              <span className="font-mono text-[12px] whitespace-nowrap">{meta.name}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseTab(tabId);
                }}
                aria-label={`Close ${meta.name}`}
                className={`ml-1 p-0.5 rounded transition-opacity hover:bg-[var(--hover-bg)] ${
                  isActive ? "opacity-80 hover:opacity-100" : "opacity-0 group-hover:opacity-80"
                }`}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Breadcrumbs & Preview/Source Toggle */}
      <div className="h-8 px-4 bg-[var(--editor-bg)] border-b border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
        <div className="flex items-center gap-1 min-w-0 truncate">
          {activeMeta.path.split(" / ").map((segment, idx, arr) => (
            <React.Fragment key={`${segment}-${idx}`}>
              <span
                className={
                  idx === arr.length - 1
                    ? "text-[var(--text-primary)] font-medium truncate"
                    : "truncate"
                }
              >
                {segment}
              </span>
              {idx < arr.length - 1 && (
                <ChevronRight className="w-3 h-3 shrink-0 opacity-60" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>

        {supportsSourceToggle && (
          <div
            className="flex items-center rounded border border-[var(--border-subtle)] bg-[var(--editor-card)] p-0.5 shrink-0 ml-2"
            role="group"
            aria-label="Editor view mode"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode("preview")}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] transition-colors ${
                viewMode === "preview"
                  ? "bg-[#d6c3a5] text-[#171717] font-semibold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Eye className="w-3 h-3" />
              <span>Preview</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode("source")}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] transition-colors ${
                viewMode === "source"
                  ? "bg-[#d6c3a5] text-[#171717] font-semibold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Code2 className="w-3 h-3" />
              <span>Source</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
