"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Bot,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Lock,
  ShieldCheck,
  TerminalSquare,
  Wrench,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";

interface CaseStudyPreviewProps {
  kind: NonNullable<ProjectCaseStudy["samplePreview"]>["kind"];
  title: string;
  disclaimer: string;
}

function SamplePreview({ kind, title, disclaimer }: CaseStudyPreviewProps) {
  const [selectedTenant, setSelectedTenant] = useState<"meridian" | "apex">("meridian");
  const [selectedQueryIdx, setSelectedQueryIdx] = useState(0);

  const tenants = {
    meridian: {
      name: "Meridian Freight (Demo Tenant A)",
      activeUnits: "42 Active",
      idleAlerts: "3 Vehicles > 15m Threshold",
      healthStatus: "98.4% Nominal",
      rows: [
        { unit: "DXB-4018 (Sample)", driver: "Driver A", state: "Moving • 68 km/h", idle: "04m" },
        { unit: "DXB-4022 (Sample)", driver: "Driver B", state: "Idle Threshold Alert", idle: "19m" },
        { unit: "SHJ-1190 (Sample)", driver: "Driver C", state: "Parked • Depot", idle: "00m" },
      ],
    },
    apex: {
      name: "Apex ColdChain (Demo Tenant B)",
      activeUnits: "18 Active",
      idleAlerts: "1 Vehicle > 15m Threshold",
      healthStatus: "100% Nominal",
      rows: [
        { unit: "AUH-8812 (Sample)", driver: "Driver D", state: "Moving • 74 km/h", idle: "02m" },
        { unit: "AUH-8840 (Sample)", driver: "Driver E", state: "Idle Threshold Alert", idle: "16m" },
      ],
    },
  };

  const agentQueries = [
    {
      prompt: "Which vehicles in our sample fleet exceeded the 15-minute idle threshold today?",
      toolCall: "wialon_lookup.get_idle_events(threshold_minutes=15, window='today')",
      answer:
        "Live Wialon lookup returned 1 unit over threshold: Sample Unit TRK-402 logged 22m idle at Loading Bay 3. Context saved to SQLite session.",
    },
    {
      prompt: "Summarize vehicle health & last telemetry sync for TRK-402.",
      toolCall: "wialon_lookup.get_unit_diagnostics(unit_id='TRK-402')",
      answer:
        "TRK-402 (Sample): Ignition ON, battery voltage nominal, GPS fix active. Follow-up resolved using SQLite conversation history.",
    },
  ];

  return (
    <div className="mt-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--code-bg)] overflow-hidden">
      <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-[var(--accent)] flex items-center gap-2">
          <TerminalSquare className="w-3.5 h-3.5" />
          {title}
        </span>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-[var(--border-strong)] text-[var(--text-muted)]">
          FICTIONAL SAMPLE DATA
        </span>
      </div>

      <div className="p-4 space-y-4">
        <p className="text-[11px] font-mono text-[var(--text-muted)]">{disclaimer}</p>

        {kind === "fleet-dashboard" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {(["meridian", "apex"] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedTenant(key)}
                    className={`px-3 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                      selectedTenant === key
                        ? "bg-[#d6c3a5] text-[#171717] font-semibold"
                        : "bg-[var(--editor-card)] text-[var(--text-muted)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {key === "meridian" ? "Tenant A (Demo)" : "Tenant B (Demo)"}
                  </button>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--accent)]">
                <Lock className="w-3 h-3" />
                Isolated Wialon Token via Supabase Vault
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-3 rounded border border-[var(--border-subtle)] bg-[var(--editor-card)]">
                <div className="text-[10px] font-mono text-[var(--text-muted)]">TENANT WORKSPACE</div>
                <div className="mt-1 text-xs font-medium text-[var(--text-primary)]">
                  {tenants[selectedTenant].name}
                </div>
              </div>
              <div className="p-3 rounded border border-[var(--border-subtle)] bg-[var(--editor-card)]">
                <div className="text-[10px] font-mono text-[var(--text-muted)]">LIVE TRACKING</div>
                <div className="mt-1 text-xs font-mono text-[var(--accent)]">
                  {tenants[selectedTenant].activeUnits}
                </div>
              </div>
              <div className="p-3 rounded border border-[var(--border-subtle)] bg-[var(--editor-card)]">
                <div className="text-[10px] font-mono text-[var(--text-muted)]">IDLE ANALYTICS</div>
                <div className="mt-1 text-xs font-mono text-[var(--text-primary)]">
                  {tenants[selectedTenant].idleAlerts}
                </div>
              </div>
            </div>

            <div className="overflow-x-auto rounded border border-[var(--border-subtle)]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-[var(--editor-card)] text-[10px] text-[var(--text-muted)] uppercase">
                  <tr>
                    <th className="px-3 py-2">Sample Unit</th>
                    <th className="px-3 py-2">Driver Assignment</th>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2">Idle Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {tenants[selectedTenant].rows.map((row) => (
                    <tr key={row.unit} className="text-[var(--text-secondary)]">
                      <td className="px-3 py-2 text-[var(--text-primary)]">{row.unit}</td>
                      <td className="px-3 py-2">{row.driver}</td>
                      <td className="px-3 py-2">{row.state}</td>
                      <td className="px-3 py-2 text-[var(--accent)]">{row.idle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {kind === "agentic-chat" && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {agentQueries.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedQueryIdx(idx)}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                    selectedQueryIdx === idx
                      ? "bg-[#d6c3a5] text-[#171717] font-semibold"
                      : "bg-[var(--editor-card)] text-[var(--text-muted)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  Sample Turn {idx + 1}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-3 rounded border border-[var(--border-subtle)] bg-[var(--editor-card)]">
                <div className="text-[10px] text-[var(--text-muted)] mb-1">USER QUESTION</div>
                <div className="text-[var(--text-primary)]">
                  {agentQueries[selectedQueryIdx].prompt}
                </div>
              </div>
              <div className="p-3 rounded border border-[var(--border-subtle)] bg-[#f4efe6] text-[#171717]">
                <div className="text-[10px] text-[#6f6b64] mb-1">LIVE TOOL CALL (OPENAI → WIALON API)</div>
                <div className="break-all font-medium">{agentQueries[selectedQueryIdx].toolCall}</div>
              </div>
              <div className="p-3 rounded border border-[var(--accent)]/40 bg-[var(--editor-card)]">
                <div className="text-[10px] text-[var(--accent)] mb-1">
                  GROUNDED ASSISTANT RESPONSE (PERSISTED IN SQLITE)
                </div>
                <div className="text-[var(--text-secondary)] leading-relaxed">
                  {agentQueries[selectedQueryIdx].answer}
                </div>
              </div>
            </div>
          </div>
        )}

        {kind === "xray-diagnosis" && (
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 font-mono text-xs">
            {[
              { step: "01. Client", detail: "Flutter app submits chest X-ray image" },
              { step: "02. API", detail: "FastAPI backend routes image payload" },
              { step: "03. Vision", detail: "CNN deep learning model computes prediction" },
              { step: "04. Report", detail: "LLM formats diagnostic report in Flutter" },
            ].map((item) => (
              <div
                key={item.step}
                className="p-3 rounded border border-[var(--border-subtle)] bg-[var(--editor-card)]"
              >
                <div className="text-[10px] text-[var(--accent)]">{item.step}</div>
                <div className="mt-1 text-[11px] text-[var(--text-secondary)]">{item.detail}</div>
              </div>
            ))}
          </div>
        )}

        {kind === "object-detection" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs">
            {[
              { step: "01. Frame Capture", detail: "Real-time video stream input" },
              { step: "02. CV Inference", detail: "Object detection (90–95% accuracy)" },
              { step: "03. Accessibility", detail: "Text-to-Speech audible alerts" },
            ].map((item) => (
              <div
                key={item.step}
                className="p-3 rounded border border-[var(--border-subtle)] bg-[var(--editor-card)]"
              >
                <div className="text-[10px] text-[var(--accent)]">{item.step}</div>
                <div className="mt-1 text-[11px] text-[var(--text-secondary)]">{item.detail}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface CaseStudyViewProps {
  heading: string;
  intro: string;
  projects: ProjectCaseStudy[];
}

export function CaseStudyView({ heading, intro, projects }: CaseStudyViewProps) {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-10 animate-tab-enter">
      <header className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
          <Layers className="w-4 h-4" />
          <span>ENGINEERING CASE STUDIES</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          {heading}
        </h1>
        <p className="text-sm text-[var(--text-muted)] max-w-3xl leading-relaxed">{intro}</p>
      </header>

      <div className="space-y-10">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] p-5 sm:p-7 space-y-6"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-[#d6c3a5] text-[#171717] font-semibold">
                    0{index + 1} • {project.category}
                  </span>
                  <span className="text-[var(--text-muted)]">{project.organization}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                  {project.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">{project.subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.verifiedLinks.github && (
                  <a
                    href={project.verifiedLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[var(--border-strong)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {project.verifiedLinks.liveDemo && (
                  <a
                    href={project.verifiedLinks.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#d6c3a5] text-[#171717] text-xs font-mono font-semibold hover:bg-[#e8ddcc]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Problem & Role */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-4 rounded border border-[var(--border-subtle)] bg-[var(--code-bg)] space-y-1.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Problem Solved
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 rounded border border-[var(--border-subtle)] bg-[var(--code-bg)] space-y-1.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5" />
                  Role & Contributions
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.role}
                </p>
              </div>
            </div>

            {/* Technical Decisions & Key Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Important Technical Decisions
                </h3>
                <ul className="space-y-2">
                  {project.technicalDecisions.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {project.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Challenges Solved */}
            <div className="p-4 rounded border border-[var(--border-subtle)] bg-[var(--code-bg)] space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5" />
                Engineering Challenges Solved
              </h3>
              <ul className="space-y-1.5">
                {project.challengesSolved.map((challenge, idx) => (
                  <li key={idx} className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    • {challenge}
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Preview if present */}
            {project.samplePreview && (
              <SamplePreview
                kind={project.samplePreview.kind}
                title={project.samplePreview.title}
                disclaimer={project.samplePreview.disclaimer}
              />
            )}

            {/* Stack & Verification Note */}
            <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded font-mono text-[11px] border border-[var(--border-subtle)] bg-[var(--code-bg)] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.verifiedLinks.note && (
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                  <span>{project.verifiedLinks.note}</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
