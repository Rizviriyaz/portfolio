"use client";

import React from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCES, PORTFOLIO_PROFILE } from "@/data/portfolio";

export function ResumePdfView() {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-6 animate-tab-enter">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
            <FileText className="w-4 h-4" />
            <span>resume.pdf</span>
          </div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
            {PORTFOLIO_PROFILE.name} — Resume
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={PORTFOLIO_PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[var(--border-strong)] bg-[var(--editor-card)] hover:bg-[var(--editor-card-hover)] text-xs font-medium text-[var(--text-primary)] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Open in New Tab</span>
          </a>
          <a
            href={PORTFOLIO_PROFILE.resumePath}
            download="Rizvi_Riyaz_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#d6c3a5] hover:bg-[#e8ddcc] text-[#171717] text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </header>

      {/* Clean Resume Document Sheet */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] p-6 sm:p-8 space-y-6">
        <div className="border-b border-[var(--border-subtle)] pb-4 space-y-1">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {PORTFOLIO_PROFILE.name.toUpperCase()}
          </h2>
          <p className="font-mono text-xs text-[var(--accent)]">
            {PORTFOLIO_PROFILE.resumeHeadline}
          </p>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            {PORTFOLIO_PROFILE.phone} | {PORTFOLIO_PROFILE.email}
          </p>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Profile
          </h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {PORTFOLIO_PROFILE.bio} {PORTFOLIO_PROFILE.educationNote}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Experience
          </h3>
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="space-y-1">
              <div className="flex flex-wrap justify-between gap-2 text-sm font-medium text-[var(--text-primary)]">
                <span>
                  {exp.role} — {exp.company}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">{exp.period}</span>
              </div>
              <ul className="space-y-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                {exp.highlights.map((h, i) => (
                  <li key={i}>• {h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[var(--border-subtle)]">
          <div className="space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              Education
            </h3>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="text-xs space-y-0.5">
                <div className="font-medium text-[var(--text-primary)]">{edu.degree}</div>
                <div className="text-[var(--text-muted)]">
                  {edu.institution} • {edu.period} • {edu.score}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              Certifications
            </h3>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="text-xs text-[var(--text-secondary)]">
                • {cert.title} <span className="text-[var(--text-muted)]">({cert.date})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
