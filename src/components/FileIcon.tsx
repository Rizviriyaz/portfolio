import React from "react";
import { FileCode2, FileJson, FileText, FileType2, Sparkles } from "lucide-react";
import type { FileId } from "@/data/filesystem";

interface FileIconProps {
  fileId: FileId;
  className?: string;
}

export function FileIcon({ fileId, className = "w-4 h-4" }: FileIconProps) {
  if (fileId === "welcome") {
    return <Sparkles className={`${className} text-[var(--accent)]`} aria-hidden="true" />;
  }

  if (fileId.endsWith(".json")) {
    return <FileJson className={`${className} text-[var(--accent)]`} aria-hidden="true" />;
  }

  if (fileId.endsWith(".pdf")) {
    return <FileType2 className={`${className} text-[#171717]`} aria-hidden="true" />;
  }

  if (fileId === "README.md") {
    return <FileCode2 className={`${className} text-[var(--accent)]`} aria-hidden="true" />;
  }

  return <FileText className={`${className} text-[var(--text-muted)]`} aria-hidden="true" />;
}

export function FileExtensionBadge({ fileId }: { fileId: FileId }) {
  if (fileId === "welcome") return null;
  const ext = fileId.split(".").pop()?.toUpperCase() ?? "MD";
  return (
    <span className="ml-auto text-[10px] font-mono tracking-wider px-1.5 py-0.5 rounded bg-[var(--shell-elevated)] text-[var(--text-muted)]">
      {ext}
    </span>
  );
}
