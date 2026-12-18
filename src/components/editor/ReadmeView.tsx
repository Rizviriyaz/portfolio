"use client";

import React from "react";
import { ArrowUpRight, BookOpen, Check, Cpu, Layers, Rocket } from "lucide-react";
import type { FileId } from "@/data/filesystem";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface ReadmeViewProps {
  onOpenFile: (id: FileId) => void;
}

export function ReadmeView({ onOpenFile }: ReadmeViewProps) {
  const indexCards: { fileId: FileId; label: string; summary: string }[] = [
    {
      fileId: "PROJECTS/ats-fleet-dashboard.md",
      label: "PROJECTS/ats-fleet-dashboard.md",
      summary: "Multi-tenant fleet intelligence platform on FastAPI, React, Supabase & AWS EC2",
    },
    {
      fileId: "PROJECTS/ai-projects.md",
      label: "PROJECTS/ai-projects.md",
      summary: "ATS-AI agentic assistant, chest X-ray CNN + LLM, and assistive object detection",
    },
    {
      fileId: "ABOUT/experience.md",
      label: "ABOUT/experience.md",
      summary: "Software Engineer @ ATS and prior internships across Full Stack, GenAI & Data",
    },
    {
      fileId: "SKILLS/technical-skills.json",
      label: "SKILLS/technical-skills.json",
      summary: "Verified stack across LLMs, Python, React, PostgreSQL, Docker & DevOps",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-8 animate-tab-enter">
      <header className="space-y-3 border-b border-[var(--border-subtle)] pb-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
          <BookOpen className="w-4 h-4" />
          <span>README.md</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
          {PORTFOLIO_PROFILE.name}
        </h1>
        <p className="font-mono text-sm text-[var(--accent)]">
          {PORTFOLIO_PROFILE.primaryTitle} — {PORTFOLIO_PROFILE.resumeHeadline}
        </p>
        <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
          {PORTFOLIO_PROFILE.bio}
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-muted)] flex items-center gap-2">
          <Rocket className="w-3.5 h-3.5 text-[var(--accent)]" />
          What I Deliver in Production
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              title: "Agentic & LLM Systems",
              detail:
                "Natural-language assistants grounded in live operational APIs (OpenAI API, Wialon, SQLite context).",
            },
            {
              title: "Multi-Tenant Full Stack",
              detail:
                "Customer-isolated platforms with Python, FastAPI, React, PostgreSQL, and Supabase Vault.",
            },
            {
              title: "AWS & Release Discipline",
              detail:
                "Staging & production on AWS EC2 with Docker Compose, Caddy, and 800+ automated tests.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] space-y-1.5"
            >
              <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)]">
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>{item.title}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-muted)] flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
          Workspace Index
        </h2>
        <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] overflow-hidden">
          {indexCards.map((card) => (
            <button
              key={card.fileId}
              type="button"
              onClick={() => onOpenFile(card.fileId)}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-4 hover:bg-[var(--editor-card-hover)] transition-colors text-left cursor-pointer"
            >
              <div className="min-w-0">
                <div className="font-mono text-xs text-[var(--accent)] truncate">
                  {card.label}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
                  {card.summary}
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            </button>
          ))}
        </div>
      </section>

      <section className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--code-bg)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Cpu className="w-5 h-5 text-[var(--accent)] shrink-0" />
          <div className="text-xs text-[var(--text-secondary)]">
            {PORTFOLIO_PROFILE.educationNote}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenFile("CONTACT/contact.md")}
          className="px-3.5 py-2 rounded bg-[#d6c3a5] hover:bg-[#e8ddcc] text-[#171717] text-xs font-medium shrink-0 transition-colors cursor-pointer"
        >
          Get in Touch
        </button>
      </section>
    </div>
  );
}
