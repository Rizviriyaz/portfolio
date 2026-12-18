"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Download, Play, Search, Terminal } from "lucide-react";
import { VIRTUAL_FILES, type FileId } from "@/data/filesystem";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { FileIcon } from "./FileIcon";

interface CommandPaletteProps {
  onClose: () => void;
  onOpenFile: (id: FileId) => void;
  onToggleTerminal: () => void;
  onReplayIntro: () => void;
}

export function CommandPalette({
  onClose,
  onOpenFile,
  onToggleTerminal,
  onReplayIntro,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const fileItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (Object.keys(VIRTUAL_FILES) as FileId[]).filter((id) => {
      const meta = VIRTUAL_FILES[id];
      if (!q) return true;
      return (
        meta.name.toLowerCase().includes(q) ||
        meta.path.toLowerCase().includes(q) ||
        meta.description.toLowerCase().includes(q)
      );
    });
  }, [query]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-[#171717]/25 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-xl rounded-lg bg-[#ffffff] border border-[#cfc3af] shadow-2xl overflow-hidden text-[#171717]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-[#e2dacb]">
          <Search className="w-4 h-4 text-[#6e593d] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to file or run a command..."
            className="w-full bg-transparent text-sm text-[#171717] placeholder:text-[#88847d] outline-none font-mono"
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "Enter" && fileItems.length > 0) {
                onOpenFile(fileItems[0]);
                onClose();
              }
            }}
          />
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#f4efe6] border border-[#e2dacb] text-[#6f6b64]">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-1.5 space-y-0.5">
          <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#6f6b64]">
            Files
          </div>
          {fileItems.map((id) => {
            const meta = VIRTUAL_FILES[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onOpenFile(id);
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded hover:bg-[#f4efe6] text-left transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileIcon fileId={id} className="w-4 h-4 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-[#171717] truncate">{meta.name}</div>
                    <div className="text-[11px] text-[#6f6b64] truncate">{meta.description}</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#6f6b64] shrink-0">
                  {meta.language}
                </span>
              </button>
            );
          })}

          <div className="px-2.5 pt-2 pb-1 text-[10px] font-mono uppercase tracking-wider text-[#6f6b64] border-t border-[#e2dacb] mt-1">
            Commands
          </div>

          <button
            type="button"
            onClick={() => {
              onToggleTerminal();
              onClose();
            }}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded hover:bg-[#f4efe6] text-left text-xs transition-colors"
          >
            <Terminal className="w-4 h-4 text-[#6e593d]" />
            <span>View: Toggle Integrated Terminal</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onReplayIntro();
              onClose();
            }}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded hover:bg-[#f4efe6] text-left text-xs transition-colors"
          >
            <Play className="w-4 h-4 text-[#6e593d]" />
            <span>Intro: Replay Simulated Agent Build</span>
          </button>

          <a
            href={PORTFOLIO_PROFILE.resumePath}
            download="Rizvi_Riyaz_Resume.pdf"
            onClick={onClose}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded hover:bg-[#f4efe6] text-left text-xs transition-colors"
          >
            <Download className="w-4 h-4 text-[#6e593d]" />
            <span>Resume: Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
