import {
  PORTFOLIO_PROFILE,
  EXPERIENCES,
  FLAGSHIP_FLEET_PROJECT,
  AI_PROJECTS,
  OTHER_ENGINEERING_WORK,
  SKILL_GROUPS,
  EDUCATION,
  CERTIFICATIONS,
} from "./portfolio";

export type FileId =
  | "welcome"
  | "README.md"
  | "ABOUT/introduction.md"
  | "ABOUT/experience.md"
  | "ABOUT/education.md"
  | "PROJECTS/ats-fleet-dashboard.md"
  | "PROJECTS/ai-projects.md"
  | "PROJECTS/other-projects.md"
  | "SKILLS/technical-skills.json"
  | "ACHIEVEMENTS/certifications.md"
  | "CONTACT/contact.md"
  | "resume.pdf";

export type FileType = "welcome" | "markdown" | "json" | "pdf";

export interface VirtualFile {
  id: FileId;
  name: string;
  path: string;
  folder?: string;
  language: string;
  type: FileType;
  description: string;
  keywords: string[];
}

export interface FolderNode {
  name: string;
  files: FileId[];
}

export const EXPLORER_FOLDERS: FolderNode[] = [
  {
    name: "ABOUT",
    files: ["ABOUT/introduction.md", "ABOUT/experience.md", "ABOUT/education.md"],
  },
  {
    name: "PROJECTS",
    files: [
      "PROJECTS/ats-fleet-dashboard.md",
      "PROJECTS/ai-projects.md",
      "PROJECTS/other-projects.md",
    ],
  },
  {
    name: "SKILLS",
    files: ["SKILLS/technical-skills.json"],
  },
  {
    name: "ACHIEVEMENTS",
    files: ["ACHIEVEMENTS/certifications.md"],
  },
  {
    name: "CONTACT",
    files: ["CONTACT/contact.md"],
  },
];

export const ROOT_FILES: FileId[] = ["README.md", "resume.pdf"];

export const VIRTUAL_FILES: Record<FileId, VirtualFile> = {
  welcome: {
    id: "welcome",
    name: "Welcome",
    path: "RIZVI-RIYAZ / Welcome",
    language: "Workspace",
    type: "welcome",
    description: "Developer portfolio workspace overview",
    keywords: ["home", "welcome", "rizvi", "overview", "ai engineer", "full stack"],
  },
  "README.md": {
    id: "README.md",
    name: "README.md",
    path: "RIZVI-RIYAZ / README.md",
    language: "Markdown",
    type: "markdown",
    description: "Executive engineering overview & workspace guide",
    keywords: ["readme", "overview", "summary", "ats", "ai", "full stack"],
  },
  "ABOUT/introduction.md": {
    id: "ABOUT/introduction.md",
    name: "introduction.md",
    path: "RIZVI-RIYAZ / ABOUT / introduction.md",
    folder: "ABOUT",
    language: "Markdown",
    type: "markdown",
    description: "Profile, engineering focus, and problem-solving approach",
    keywords: ["about", "intro", "profile", "bio", "llm", "telematics", "aws"],
  },
  "ABOUT/experience.md": {
    id: "ABOUT/experience.md",
    name: "experience.md",
    path: "RIZVI-RIYAZ / ABOUT / experience.md",
    folder: "ABOUT",
    language: "Markdown",
    type: "markdown",
    description: "Production engineering and internship timeline",
    keywords: ["experience", "ats", "qspiders", "system tron", "future interns", "800+ tests"],
  },
  "ABOUT/education.md": {
    id: "ABOUT/education.md",
    name: "education.md",
    path: "RIZVI-RIYAZ / ABOUT / education.md",
    folder: "ABOUT",
    language: "Markdown",
    type: "markdown",
    description: "Academic background in Computer Science (AI & ML)",
    keywords: ["education", "mite", "cgpa", "8.18", "cbse", "cannannore", "degree"],
  },
  "PROJECTS/ats-fleet-dashboard.md": {
    id: "PROJECTS/ats-fleet-dashboard.md",
    name: "ats-fleet-dashboard.md",
    path: "RIZVI-RIYAZ / PROJECTS / ats-fleet-dashboard.md",
    folder: "PROJECTS",
    language: "Markdown",
    type: "markdown",
    description: "Multi-Tenant Fleet Management Platform case study",
    keywords: [
      "ats",
      "fleet",
      "dashboard",
      "wialon",
      "multi-tenant",
      "supabase vault",
      "fastapi",
      "react",
      "aws",
      "docker",
      "caddy",
    ],
  },
  "PROJECTS/ai-projects.md": {
    id: "PROJECTS/ai-projects.md",
    name: "ai-projects.md",
    path: "RIZVI-RIYAZ / PROJECTS / ai-projects.md",
    folder: "PROJECTS",
    language: "Markdown",
    type: "markdown",
    description: "ATS-AI agentic assistant, chest X-ray diagnosis, and vision systems",
    keywords: [
      "ats-ai",
      "openai",
      "agentic",
      "sqlite",
      "wialon",
      "x-ray",
      "cnn",
      "flutter",
      "object detection",
      "tts",
    ],
  },
  "PROJECTS/other-projects.md": {
    id: "PROJECTS/other-projects.md",
    name: "other-projects.md",
    path: "RIZVI-RIYAZ / PROJECTS / other-projects.md",
    folder: "PROJECTS",
    language: "Markdown",
    type: "markdown",
    description: "Full-stack DevOps, LLM automation, and data analytics engineering",
    keywords: ["qspiders", "ci/cd", "system tron", "future interns", "pandas", "numpy", "eda"],
  },
  "SKILLS/technical-skills.json": {
    id: "SKILLS/technical-skills.json",
    name: "technical-skills.json",
    path: "RIZVI-RIYAZ / SKILLS / technical-skills.json",
    folder: "SKILLS",
    language: "JSON",
    type: "json",
    description: "Structured stack across Agentic AI, Full Stack, DBs, and Cloud",
    keywords: [
      "skills",
      "python",
      "react",
      "fastapi",
      "postgresql",
      "docker",
      "aws",
      "langgraph",
      "rag",
      "ollama",
    ],
  },
  "ACHIEVEMENTS/certifications.md": {
    id: "ACHIEVEMENTS/certifications.md",
    name: "certifications.md",
    path: "RIZVI-RIYAZ / ACHIEVEMENTS / certifications.md",
    folder: "ACHIEVEMENTS",
    language: "Markdown",
    type: "markdown",
    description: "Verified certifications in AI prompting, Python, and C",
    keywords: ["certifications", "one million prompters", "prompt engineering", "python", "c"],
  },
  "CONTACT/contact.md": {
    id: "CONTACT/contact.md",
    name: "contact.md",
    path: "RIZVI-RIYAZ / CONTACT / contact.md",
    folder: "CONTACT",
    language: "Markdown",
    type: "markdown",
    description: "Direct contact details, links, and message composer",
    keywords: ["contact", "email", "phone", "linkedin", "github", "hire"],
  },
  "resume.pdf": {
    id: "resume.pdf",
    name: "resume.pdf",
    path: "RIZVI-RIYAZ / resume.pdf",
    language: "PDF Document",
    type: "pdf",
    description: "Resume viewer & downloadable PDF",
    keywords: ["resume", "cv", "pdf", "download"],
  },
};

export function getRawSource(fileId: FileId): string {
  switch (fileId) {
    case "README.md":
      return `# ${PORTFOLIO_PROFILE.name}
**${PORTFOLIO_PROFILE.primaryTitle}**
_${PORTFOLIO_PROFILE.resumeHeadline}_

## Overview
${PORTFOLIO_PROFILE.bio}

## Current Focus
- Designing and shipping **ATS-AI**, an OpenAI-powered agentic fleet assistant grounded in live Wialon telematics data.
- Engineering a **Multi-Tenant Fleet Management Platform** (Python, FastAPI, React, Supabase/PostgreSQL) deployed on AWS EC2 with Docker Compose & Caddy.
- Running **800+ automated tests** ahead of production releases and collaborating directly with customers.

## Quick Navigation
- \`ABOUT/experience.md\` — Production engineering & internships
- \`PROJECTS/ats-fleet-dashboard.md\` — Flagship multi-tenant fleet case study
- \`PROJECTS/ai-projects.md\` — Agentic AI, CNN medical imaging, and vision systems
- \`SKILLS/technical-skills.json\` — Structured technical capabilities
- \`resume.pdf\` — Downloadable resume`;

    case "ABOUT/introduction.md":
      return `# Introduction

## Who I Am
${PORTFOLIO_PROFILE.name} — **${PORTFOLIO_PROFILE.primaryTitle}**

${PORTFOLIO_PROFILE.bio}

## Problems I Solve
${PORTFOLIO_PROFILE.problemStatement}

## Engineering Foundation
${PORTFOLIO_PROFILE.educationNote}

## Core Focus Areas
1. **Agentic & Generative AI**: Turning natural-language questions into live API lookups grounded in operational data.
2. **Full-Stack Systems**: Designing tenant-isolated platforms with FastAPI, React, PostgreSQL, and Supabase.
3. **Production Deployment & Reliability**: Containerized AWS EC2 infrastructure, secrets management with Supabase Vault, and automated pre-release test suites.`;

    case "ABOUT/experience.md":
      return `# Professional Experience\n\n${EXPERIENCES.map(
        (exp) => `## ${exp.role} — ${exp.company}\n**${exp.period}** (${exp.type})\n\n${exp.highlights
          .map((h) => `- ${h}`)
          .join("\n")}`
      ).join("\n\n---\n\n")}`;

    case "ABOUT/education.md":
      return `# Education\n\n${EDUCATION.map(
        (edu) => `## ${edu.degree}\n- **Institution:** ${edu.institution}\n- **Duration:** ${edu.period}\n- **Result:** ${edu.score}`
      ).join("\n\n")}`;

    case "PROJECTS/ats-fleet-dashboard.md":
      return `# ${FLAGSHIP_FLEET_PROJECT.title}
_${FLAGSHIP_FLEET_PROJECT.subtitle}_

## Problem Statement
${FLAGSHIP_FLEET_PROJECT.problem}

## Role & Ownership
${FLAGSHIP_FLEET_PROJECT.role}

## Technical Decisions
${FLAGSHIP_FLEET_PROJECT.technicalDecisions.map((d) => `- ${d}`).join("\n")}

## Key Features
${FLAGSHIP_FLEET_PROJECT.features.map((f) => `- ${f}`).join("\n")}

## Challenges Solved
${FLAGSHIP_FLEET_PROJECT.challengesSolved.map((c) => `- ${c}`).join("\n")}

## Stack
\`${FLAGSHIP_FLEET_PROJECT.technologies.join("` • `")}\``;

    case "PROJECTS/ai-projects.md":
      return `# AI Engineering Case Studies\n\n${AI_PROJECTS.map(
        (p) => `## ${p.title}
_${p.subtitle}_

**Problem:** ${p.problem}

**Role:** ${p.role}

**Technical Decisions:**
${p.technicalDecisions.map((d) => `- ${d}`).join("\n")}

**Key Features:**
${p.features.map((f) => `- ${f}`).join("\n")}

**Technologies:** \`${p.technologies.join("`, `")}\``
      ).join("\n\n---\n\n")}`;

    case "PROJECTS/other-projects.md":
      return `# Additional Engineering & Analytics Work\n\n${OTHER_ENGINEERING_WORK.map(
        (p) => `## ${p.title} (${p.organization})
_${p.subtitle}_

**Problem:** ${p.problem}

**Contributions:** ${p.role}

**Technologies:** \`${p.technologies.join("`, `")}\``
      ).join("\n\n---\n\n")}`;

    case "SKILLS/technical-skills.json": {
      const jsonObj = SKILL_GROUPS.reduce<Record<string, string[]>>((acc, group) => {
        acc[group.key] = group.items;
        return acc;
      }, {});
      return JSON.stringify(
        {
          engineer: PORTFOLIO_PROFILE.name,
          positioning: PORTFOLIO_PROFILE.primaryTitle,
          skills: jsonObj,
        },
        null,
        2
      );
    }

    case "ACHIEVEMENTS/certifications.md":
      return `# Certifications\n\n${CERTIFICATIONS.map(
        (c) => `- **${c.title}** — ${c.date} _(${c.category})_`
      ).join("\n")}`;

    case "CONTACT/contact.md":
      return `# Contact

- **Name:** ${PORTFOLIO_PROFILE.name}
- **Email:** ${PORTFOLIO_PROFILE.email}
- **Phone:** ${PORTFOLIO_PROFILE.phone}
- **LinkedIn:** ${PORTFOLIO_PROFILE.linkedinUrl || `[${PORTFOLIO_PROFILE.linkedinPlaceholder}]`}
- **GitHub:** ${PORTFOLIO_PROFILE.githubUrl || `[${PORTFOLIO_PROFILE.githubPlaceholder}]`}`;

    default:
      return "";
  }
}
