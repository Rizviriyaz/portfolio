"use client";

import React from "react";
import { Braces } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsView() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-8 animate-tab-enter">
      <header className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
          <Braces className="w-4 h-4" />
          <span>SKILLS / technical-skills.json</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Technical Skills Matrix
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Verified technologies across Agentic AI, Full-Stack Engineering, Databases, and Cloud Infrastructure.
          Switch to <span className="font-mono text-[var(--accent)]">Source</span> in the top-right tab bar to inspect raw JSON.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SKILL_GROUPS.map((group) => (
          <section
            key={group.key}
            className={`p-5 rounded-lg border bg-[var(--editor-card)] space-y-3 ${
              group.key === "currently_learning"
                ? "border-[var(--accent)]/50"
                : "border-[var(--border-subtle)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                {group.category}
              </h2>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                {group.items.length} items
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded font-mono text-xs border border-[var(--border-subtle)] bg-[var(--code-bg)] text-[var(--text-secondary)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
