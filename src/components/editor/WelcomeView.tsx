"use client";

import React from "react";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Cpu,
  Download,
  FileCode2,
  FolderGit2,
  Mail,
  Play,
  Server,
  Terminal,
} from "lucide-react";
import type { FileId } from "@/data/filesystem";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface WelcomeViewProps {
  onOpenFile: (id: FileId) => void;
  onOpenTerminal: () => void;
  onOpenCommandPalette: () => void;
  onReplayIntro: () => void;
  introRunning: boolean;
}

export function WelcomeView({
  onOpenFile,
  onOpenTerminal,
  onOpenCommandPalette,
  onReplayIntro,
  introRunning,
}: WelcomeViewProps) {
  const quickFiles: {
    id: FileId;
    label: string;
    detail: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: "PROJECTS/ats-fleet-dashboard.md",
      label: "ATS Multi-Tenant Fleet Platform",
      detail: "Production telematics platform, Supabase Vault, AWS EC2 & 800+ tests",
      icon: Server,
    },
    {
      id: "PROJECTS/ai-projects.md",
      label: "ATS-AI & Deep Learning Systems",
      detail: "OpenAI agentic assistant, chest X-ray CNN + LLM, real-time CV + TTS",
      icon: Bot,
    },
    {
      id: "ABOUT/experience.md",
      label: "Engineering Experience",
      detail: "Software Engineer @ ATS + internships across Full Stack, GenAI & Data",
      icon: Briefcase,
    },
    {
      id: "SKILLS/technical-skills.json",
      label: "Technical Stack JSON",
      detail: "Python, FastAPI, React, PostgreSQL, OpenAI API, Docker, AWS EC2",
      icon: Cpu,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-10 py-8 sm:py-12 animate-tab-enter">
      {/* Top workspace header */}
      <div
        data-agent-step="badge"
        data-agent-kind="box"
        className="flex flex-wrap items-center justify-between gap-2.5 mb-6"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--editor-card)] font-mono text-[11px] text-[var(--accent)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            {PORTFOLIO_PROFILE.resumeHeadline}
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            workspace://rizvi-riyaz
          </span>
        </div>

        <button
          type="button"
          onClick={onReplayIntro}
          disabled={introRunning}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[var(--border-subtle)] hover:border-[var(--accent)] bg-[var(--editor-card)] text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] disabled:opacity-50 transition-colors cursor-pointer"
        >
          <Play className="w-3 h-3 text-[var(--accent)]" />
          <span>{introRunning ? "Agents building..." : "Replay Agent Build"}</span>
        </button>
      </div>

      {/* Main Split Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Identity & Action */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <h1
              data-agent-step="name"
              data-agent-kind="type"
              className="text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.08]"
            >
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p
              data-agent-step="title"
              data-agent-kind="type"
              className="text-lg sm:text-xl font-mono text-[var(--accent)]"
            >
              {PORTFOLIO_PROFILE.primaryTitle}
            </p>
          </div>

          <div
            data-agent-step="bio"
            data-agent-kind="box"
            className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]"
          >
            <p>{PORTFOLIO_PROFILE.bio}</p>
            <p className="text-[var(--text-muted)] border-l-2 border-[var(--accent)] pl-4">
              {PORTFOLIO_PROFILE.problemStatement}
            </p>
          </div>

          {/* Primary CTAs */}
          <div
            data-agent-step="ctas"
            data-agent-kind="click"
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <button
              type="button"
              onClick={() => onOpenFile("PROJECTS/ats-fleet-dashboard.md")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#d6c3a5] hover:bg-[#e8ddcc] text-[#171717] text-sm font-medium transition-colors cursor-pointer"
            >
              <FolderGit2 className="w-4 h-4" />
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenFile("CONTACT/contact.md")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[var(--border-strong)] bg-[var(--editor-card)] hover:bg-[var(--editor-card-hover)] text-[var(--text-primary)] text-sm font-medium transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[var(--accent)]" />
              <span>Contact Me</span>
            </button>

            <a
              href={PORTFOLIO_PROFILE.resumePath}
              download="Rizvi_Riyaz_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[var(--border-subtle)] hover:border-[var(--accent)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-medium transition-colors"
            >
              <Download className="w-4 h-4 text-[var(--accent)]" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Quick Start Explorer Links */}
          <div
            data-agent-step="quick-start"
            data-agent-kind="box"
            className="pt-4 space-y-3"
          >
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Start Exploring
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {quickFiles.map(({ id, label, detail, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onOpenFile(id)}
                  className="group text-left p-3.5 rounded-md border border-[var(--border-subtle)] bg-[var(--editor-card)] hover:bg-[var(--editor-card-hover)] hover:border-[var(--accent)]/60 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      <Icon className="w-4 h-4 text-[var(--accent)] shrink-0" />
                      {label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--text-muted)] leading-relaxed">
                    {detail}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: VS Code Production Snapshot Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div
            data-agent-step="production-card"
            data-agent-kind="box"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] overflow-hidden"
          >
            <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] flex items-center justify-between bg-[var(--code-bg)]">
              <span className="font-mono text-[11px] text-[var(--accent)] flex items-center gap-2">
                <FileCode2 className="w-3.5 h-3.5" />
                production.profile.ts
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                Current Role
              </span>
            </div>

            <div className="p-4 font-mono text-xs space-y-3 leading-relaxed">
              <div>
                <span className="text-[var(--text-muted)]">{"// Active engineering ownership"}</span>
              </div>
              <div className="space-y-1">
                <div>
                  <span className="text-[var(--accent)]">const</span>{" "}
                  <span className="text-[var(--text-primary)]">engineer</span>{" "}
                  <span className="text-[var(--text-muted)]">= {"{"}</span>
                </div>
                <div className="pl-4">
                  <span className="text-[var(--text-muted)]">role:</span>{" "}
                  <span className="text-[var(--text-secondary)]">
                    &quot;Software Engineer (AI & Automation)&quot;
                  </span>
                  ,
                </div>
                <div className="pl-4">
                  <span className="text-[var(--text-muted)]">company:</span>{" "}
                  <span className="text-[var(--text-secondary)]">&quot;ATS&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[var(--text-muted)]">flagshipAI:</span>{" "}
                  <span className="text-[var(--text-secondary)]">
                    &quot;ATS-AI (OpenAI + Wialon)&quot;
                  </span>
                  ,
                </div>
                <div className="pl-4">
                  <span className="text-[var(--text-muted)]">platform:</span>{" "}
                  <span className="text-[var(--text-secondary)]">
                    &quot;Multi-Tenant Fleet Intelligence&quot;
                  </span>
                  ,
                </div>
                <div className="pl-4">
                  <span className="text-[var(--text-muted)]">infra:</span>{" "}
                  <span className="text-[var(--text-secondary)]">
                    [&quot;AWS EC2&quot;, &quot;Docker Compose&quot;, &quot;Caddy&quot;, &quot;Supabase Vault&quot;]
                  </span>
                  ,
                </div>
                <div className="pl-4">
                  <span className="text-[var(--text-muted)]">qualityGate:</span>{" "}
                  <span className="text-[var(--accent)]">&quot;800+ automated tests&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-[var(--text-muted)]">education:</span>{" "}
                  <span className="text-[var(--text-secondary)]">
                    &quot;B.E. CS (AI & ML) • 8.18 CGPA&quot;
                  </span>
                </div>
                <div className="text-[var(--text-muted)]">{"};"}</div>
              </div>
            </div>
          </div>

          {/* Walkthrough & Shortcuts Card */}
          <div
            data-agent-step="shortcuts-card"
            data-agent-kind="box"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] p-4 space-y-3"
          >
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Workspace Shortcuts
            </h3>
            <div className="space-y-2 text-xs">
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="w-full flex items-center justify-between py-1.5 px-2.5 rounded hover:bg-[var(--hover-bg)] transition-colors text-left"
              >
                <span className="text-[var(--text-secondary)]">Open Command Palette</span>
                <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-[var(--border-subtle)] text-[var(--text-muted)]">
                  Ctrl + K
                </kbd>
              </button>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="w-full flex items-center justify-between py-1.5 px-2.5 rounded hover:bg-[var(--hover-bg)] transition-colors text-left"
              >
                <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Toggle Integrated Terminal
                </span>
                <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-[var(--border-subtle)] text-[var(--text-muted)]">
                  Ctrl + `
                </kbd>
              </button>
              <button
                type="button"
                onClick={() => onOpenFile("README.md")}
                className="w-full flex items-center justify-between py-1.5 px-2.5 rounded hover:bg-[var(--hover-bg)] transition-colors text-left"
              >
                <span className="text-[var(--text-secondary)]">Read Executive README.md</span>
                <span className="font-mono text-[10px] text-[var(--accent)]">Open →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
