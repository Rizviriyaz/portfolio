"use client";

import React from "react";
import { Briefcase, GraduationCap, UserCheck } from "lucide-react";
import { EDUCATION, EXPERIENCES, PORTFOLIO_PROFILE } from "@/data/portfolio";

export function IntroductionView() {
  const pillars = [
    {
      title: "Artificial Intelligence & Agentic Systems",
      description:
        "Designing OpenAI-powered assistants that convert natural-language operational questions into live Wialon API lookups with persistent SQLite context.",
    },
    {
      title: "Full-Stack Web Engineering",
      description:
        "Building multi-tenant web platforms using Python, FastAPI, React, TypeScript, and PostgreSQL / Supabase with strict customer isolation.",
    },
    {
      title: "Automated Reporting & API Integrations",
      description:
        "Automating fleet analytics, configurable report templates, and driver-assignment reporting over telematics APIs.",
    },
    {
      title: "Production Infrastructure & Reliability",
      description:
        "Managing staging and production releases on AWS EC2 with Docker Compose, Caddy, Supabase Vault secrets, and 800+ automated pre-release tests.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-8 animate-tab-enter">
      <header className="space-y-3 border-b border-[var(--border-subtle)] pb-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
          <UserCheck className="w-4 h-4" />
          <span>ABOUT / introduction.md</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          {PORTFOLIO_PROFILE.name} — {PORTFOLIO_PROFILE.primaryTitle}
        </h1>
        <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
          {PORTFOLIO_PROFILE.bio}
        </p>
      </header>

      <section className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] space-y-2">
        <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
          Engineering Approach
        </h2>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {PORTFOLIO_PROFILE.problemStatement}
        </p>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed pt-1">
          At ATS, I work directly with customers to gather requirements, demo shipped features,
          and translate real operational feedback into production improvements.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Core Engineering Capabilities
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">{pillar.title}</h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ExperienceView() {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-8 animate-tab-enter">
      <header className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
          <Briefcase className="w-4 h-4" />
          <span>ABOUT / experience.md</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Professional Experience
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Production engineering ownership and applied AI, full-stack, and analytics internships.
        </p>
      </header>

      <div className="space-y-6">
        {EXPERIENCES.map((exp, idx) => (
          <article
            key={exp.id}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#d6c3a5] text-[#171717] font-semibold">
                    {exp.type}
                  </span>
                  {idx === 0 && (
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-[var(--accent)] text-[var(--accent)]">
                      Current
                    </span>
                  )}
                </div>
                <h2 className="mt-2 text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                  {exp.role}
                </h2>
                <p className="text-sm font-mono text-[var(--accent)]">{exp.company}</p>
              </div>

              <span className="font-mono text-xs text-[var(--text-muted)]">{exp.period}</span>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{exp.summary}</p>

            <ul className="space-y-2">
              {exp.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-1.5">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded font-mono text-[11px] border border-[var(--border-subtle)] bg-[var(--code-bg)] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function EducationView() {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-8 animate-tab-enter">
      <header className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
          <GraduationCap className="w-4 h-4" />
          <span>ABOUT / education.md</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Education
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Academic foundation in Computer Science, Artificial Intelligence, and Machine Learning.
        </p>
      </header>

      <div className="space-y-4">
        {EDUCATION.map((edu, index) => (
          <div
            key={edu.degree}
            className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="font-mono text-[11px] text-[var(--accent)]">
                {index === 0 ? "UNDERGRADUATE DEGREE" : "SECONDARY EDUCATION"}
              </div>
              <h2 className="text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                {edu.degree}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">{edu.institution}</p>
            </div>

            <div className="sm:text-right font-mono shrink-0 space-y-1">
              <div className="text-xs text-[var(--text-muted)]">{edu.period}</div>
              <div className="inline-block px-2.5 py-1 rounded bg-[#d6c3a5] text-[#171717] text-xs font-semibold">
                {edu.score}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
