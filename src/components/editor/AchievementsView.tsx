"use client";

import React from "react";
import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export function AchievementsView() {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-8 animate-tab-enter">
      <header className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
          <Award className="w-4 h-4" />
          <span>ACHIEVEMENTS / certifications.md</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Certifications
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Completed technical programs and certifications documented in my resume.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.title}
            className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] flex flex-col justify-between gap-4"
          >
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                {cert.category}
              </span>
              <h2 className="text-base font-semibold text-[var(--text-primary)] leading-snug">
                {cert.title}
              </h2>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
              <span>Issued</span>
              <span className="text-[var(--text-secondary)]">{cert.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
