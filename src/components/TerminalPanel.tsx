"use client";

import React, { useEffect, useRef, useState } from "react";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { EXPLORER_FOLDERS, ROOT_FILES, type FileId } from "@/data/filesystem";
import { EXPERIENCES, PORTFOLIO_PROFILE, SKILL_GROUPS } from "@/data/portfolio";

interface TerminalPanelProps {
  open: boolean;
  onClose: () => void;
  onOpenFile: (id: FileId) => void;
}

interface LogLine {
  id: number;
  type: "input" | "output";
  text: string;
}

export function TerminalPanel({
  open,
  onClose,
  onOpenFile,
}: TerminalPanelProps) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<LogLine[]>([
    {
      id: 1,
      type: "output",
      text: "RIZVI-RIYAZ workspace terminal ready. Type 'help' to see available commands.",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines, open]);

  if (!open) return null;

  const appendOutput = (cmd: string, response: string) => {
    setLines((prev) => [
      ...prev,
      { id: Date.now(), type: "input", text: cmd },
      { id: Date.now() + 1, type: "output", text: response },
    ]);
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    setInput("");

    const [cmd, ...args] = raw.toLowerCase().split(/\s+/);

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    if (cmd === "help") {
      appendOutput(
        raw,
        [
          "Commands:",
          "  whoami       - Engineer profile summary",
          "  ls           - List workspace folders & files",
          "  projects     - Open PROJECTS/ats-fleet-dashboard.md",
          "  ai           - Open PROJECTS/ai-projects.md",
          "  experience   - Print work timeline",
          "  skills       - Print core technical stack",
          "  contact      - Open CONTACT/contact.md",
          "  clear        - Clear terminal buffer",
        ].join("\n")
      );
      return;
    }

    if (cmd === "whoami") {
      appendOutput(
        raw,
        `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.primaryTitle}\n${PORTFOLIO_PROFILE.bio}`
      );
      return;
    }

    if (cmd === "ls") {
      const tree = [
        ...EXPLORER_FOLDERS.map((f) => `${f.name}/ (${f.files.length} files)`),
        ...ROOT_FILES,
      ].join("\n");
      appendOutput(raw, tree);
      return;
    }

    if (cmd === "projects" || (cmd === "open" && args[0]?.includes("fleet"))) {
      onOpenFile("PROJECTS/ats-fleet-dashboard.md");
      appendOutput(raw, "Opened PROJECTS/ats-fleet-dashboard.md");
      return;
    }

    if (cmd === "ai" || (cmd === "open" && args[0]?.includes("ai"))) {
      onOpenFile("PROJECTS/ai-projects.md");
      appendOutput(raw, "Opened PROJECTS/ai-projects.md");
      return;
    }

    if (cmd === "experience") {
      appendOutput(
        raw,
        EXPERIENCES.map((e) => `• ${e.role} @ ${e.company} (${e.period})`).join("\n")
      );
      return;
    }

    if (cmd === "skills") {
      appendOutput(
        raw,
        SKILL_GROUPS.slice(0, 6)
          .map((g) => `${g.category}: ${g.items.join(", ")}`)
          .join("\n")
      );
      return;
    }

    if (cmd === "contact") {
      onOpenFile("CONTACT/contact.md");
      appendOutput(
        raw,
        `Email: ${PORTFOLIO_PROFILE.email} | Phone: ${PORTFOLIO_PROFILE.phone}`
      );
      return;
    }

    appendOutput(raw, `Command not found: '${raw}'. Type 'help' for commands.`);
  };

  return (
    <section
      className="h-44 shrink-0 bg-[#ffffff] border-t border-[#dfd5c4] flex flex-col font-mono text-xs text-[#171717]"
      aria-label="Integrated Terminal"
    >
      <div className="h-8 px-4 border-b border-[#e2dacb] flex items-center justify-between bg-[#f4efe6] shrink-0">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#6e593d] font-semibold">
          <TerminalIcon className="w-3.5 h-3.5" />
          <span>Terminal</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 text-[#6f6b64] hover:text-[#171717]"
          aria-label="Close terminal"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2">
        {lines.map((line) => (
          <div key={line.id} className="whitespace-pre-wrap leading-relaxed">
            {line.type === "input" ? (
              <div>
                <span className="text-[#6e593d] font-semibold">rizvi@portfolio</span>
                <span className="text-[#6f6b64]">:~/workspace$ </span>
                <span className="text-[#171717]">{line.text}</span>
              </div>
            ) : (
              <div className="text-[#292929]">{line.text}</div>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={handleCommand}
        className="px-4 py-2 border-t border-[#ece5d8] flex items-center gap-2 shrink-0 bg-[#f8f7f3]"
      >
        <span className="text-[#6e593d] font-semibold shrink-0">rizvi@portfolio</span>
        <span className="text-[#6f6b64] shrink-0">:~/workspace$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="help"
          className="flex-1 bg-transparent text-[#171717] placeholder:text-[#88847d] outline-none"
          aria-label="Terminal command input"
        />
      </form>
    </section>
  );
}
