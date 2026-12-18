"use client";

import React from "react";
import { getRawSource, type FileId } from "@/data/filesystem";

interface SourceViewerProps {
  fileId: FileId;
  isJson?: boolean;
}

function renderHighlightedLine(line: string, isJson: boolean) {
  if (isJson) {
    const keyValMatch = line.match(/^(\s*)"([^"]+)"(\s*:\s*)(.*)$/);
    if (keyValMatch) {
      const [, indent, key, colon, rest] = keyValMatch;
      return (
        <>
          <span>{indent}</span>
          <span className="text-[var(--accent)]">&quot;{key}&quot;</span>
          <span className="text-[var(--text-muted)]">{colon}</span>
          <span className="text-[var(--text-primary)]">{rest}</span>
        </>
      );
    }
    const stringItem = line.match(/^(\s*)"([^"]+)"(,?)$/);
    if (stringItem) {
      const [, indent, val, comma] = stringItem;
      return (
        <>
          <span>{indent}</span>
          <span className="text-[var(--text-secondary)]">&quot;{val}&quot;</span>
          <span className="text-[var(--text-muted)]">{comma}</span>
        </>
      );
    }
    return <span className="text-[var(--text-muted)]">{line}</span>;
  }

  // Markdown syntax highlighting in monochrome + warm beige
  if (line.startsWith("#")) {
    return <span className="text-[var(--accent)] font-semibold">{line}</span>;
  }
  if (line.startsWith("- ") || line.startsWith("* ")) {
    return (
      <>
        <span className="text-[var(--accent)] font-semibold">{line.slice(0, 2)}</span>
        <span className="text-[var(--text-primary)]">{line.slice(2)}</span>
      </>
    );
  }
  if (line.startsWith("_") && line.endsWith("_")) {
    return <span className="text-[var(--text-muted)] italic">{line}</span>;
  }
  if (line.trim() === "---") {
    return <span className="text-[var(--border-strong)]">{line}</span>;
  }
  return <span className="text-[var(--text-primary)]">{line}</span>;
}

export function SourceViewer({ fileId, isJson = false }: SourceViewerProps) {
  const source = getRawSource(fileId);
  const lines = source.split("\n");

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-8 animate-tab-enter">
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--code-bg)] overflow-hidden">
        <div className="px-4 py-2 border-b border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
          <span>{fileId}</span>
          <span>{lines.length} lines</span>
        </div>
        <div className="overflow-x-auto py-3">
          <table className="w-full border-collapse font-mono text-[12px] sm:text-[13px] leading-6">
            <tbody>
              {lines.map((line, index) => (
                <tr key={index} className="hover:bg-[var(--hover-bg)]">
                  <td className="w-12 select-none text-right pr-4 pl-3 text-[var(--code-gutter)] align-top">
                    {index + 1}
                  </td>
                  <td className="pr-6 whitespace-pre-wrap break-words">
                    {renderHighlightedLine(line, isJson)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
