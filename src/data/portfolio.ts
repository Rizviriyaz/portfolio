export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: "Full-Time" | "Internship";
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  organization: string;
  category: "Production Platform" | "Agentic AI" | "Deep Learning & Vision" | "Engineering Track";
  problem: string;
  role: string;
  technicalDecisions: string[];
  technologies: string[];
  features: string[];
  challengesSolved: string[];
  verifiedLinks: {
    github?: string;
    liveDemo?: string;
    note?: string;
  };
  samplePreview?: {
    title: string;
    disclaimer: string;
    kind: "fleet-dashboard" | "agentic-chat" | "xray-diagnosis" | "object-detection";
  };
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  date: string;
  category: string;
}

export interface SkillGroup {
  category: string;
  key: string;
  items: string[];
}

export const PORTFOLIO_PROFILE = {
  name: "Rizvi Riyaz",
  handle: "RIZVI-RIYAZ",
  primaryTitle: "AI Engineer & Full Stack Developer",
  resumeHeadline: "AI & Automation Engineer | Agentic & Generative AI",
  location: "UAE (Contact: +971)",
  phone: "+971 54 175 0348",
  email: "rizviiiriyaz@gmail.com",
  // Replace placeholders below with your exact LinkedIn and GitHub profile URLs.
  linkedinUrl: "",
  githubUrl: "",
  linkedinPlaceholder: "Add your LinkedIn URL in src/data/portfolio.ts",
  githubPlaceholder: "Add your GitHub URL in src/data/portfolio.ts",
  availabilityLabel: "Software Engineer (AI & Automation) @ ATS",
  bio: "AI & Automation Engineer who designs, builds, and deploys AI-powered products for real customers in fleet and telematics. Builds agentic LLM assistants that turn natural-language questions into live data lookups, automates reporting and operational workflows, and ships production systems on AWS with Docker.",
  problemStatement:
    "I bridge LLM reasoning, live operational APIs, and multi-tenant full-stack architecture so teams can turn raw operational telemetry and domain workflows into reliable production software.",
  educationNote:
    "B.E. in Computer Science (AI & ML), with hands-on experience across LLMs, prompt engineering, deep learning, computer vision, and full-stack engineering in Python, FastAPI, React, and PostgreSQL.",
  resumePath: "/resume.pdf",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ats",
    role: "Software Engineer (AI & Automation)",
    company: "ATS",
    period: "May 2026 – Present",
    type: "Full-Time",
    summary:
      "Designing, building, and operating production AI assistants, multi-tenant fleet intelligence software, and automated reporting pipelines for ATS customers.",
    highlights: [
      "Designing and building ATS-AI, an OpenAI-powered agentic assistant that turns natural-language fleet questions into live Wialon API lookups and answers grounded in real telematics data.",
      "Engineered a multi-tenant fleet intelligence platform (Python, FastAPI, React, Supabase/PostgreSQL) with live tracking, idle analytics, driver performance, and vehicle health modules used by ATS customers.",
      "Automated fleet reporting and analytics through Wialon API integrations, configurable report templates, and driver-assignment reports.",
      "Own deployment end to end: staging and production on AWS EC2 with Docker Compose and Caddy, secrets in Supabase Vault, and 800+ automated tests run before production releases.",
      "Work directly with customers to gather requirements, demo features, and turn feedback into shipped improvements.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "OpenAI API",
      "Wialon API",
      "Supabase / PostgreSQL",
      "Supabase Vault",
      "AWS EC2",
      "Docker Compose",
      "Caddy",
    ],
  },
  {
    id: "qspiders",
    role: "Full Stack Development with DevOps Intern",
    company: "QSpiders",
    period: "Jan 2026 – Apr 2026",
    type: "Internship",
    summary:
      "Built end-to-end web applications while practicing CI/CD pipelines, version control, and deployment workflows.",
    highlights: [
      "Developed end-to-end applications using modern frontend and backend technologies.",
      "Worked with CI/CD pipelines, version control, and deployment workflows.",
      "Built scalable and efficient full-stack applications through hands-on projects.",
    ],
    stack: ["Full Stack Web", "CI/CD", "Git", "Deployment Workflows"],
  },
  {
    id: "system-tron",
    role: "Generative AI Intern",
    company: "System Tron",
    period: "Sep 2025 – Nov 2025",
    type: "Internship",
    summary:
      "Applied large language models and prompt engineering to build workflow automation solutions.",
    highlights: [
      "Built AI-based solutions using large language models for automation.",
      "Applied prompt engineering techniques to improve model performance.",
      "Explored real-world applications of generative AI in workflow optimization.",
    ],
    stack: ["LLMs", "Prompt Engineering", "Generative AI", "Workflow Automation"],
  },
  {
    id: "future-interns",
    role: "Data Science & Analytics Intern",
    company: "Future Interns",
    period: "July 2025 – Aug 2025",
    type: "Internship",
    summary:
      "Analyzed datasets, built analytical dashboards, and implemented predictive models and automated reporting workflows.",
    highlights: [
      "Analyzed 3+ datasets using Pandas and NumPy to identify trends and actionable insights.",
      "Built data visualizations and dashboards to support data-driven decision-making.",
      "Developed predictive models and automated reporting workflows.",
    ],
    stack: ["Python", "Pandas", "NumPy", "Data Visualization", "Predictive Modeling"],
  },
];

export const FLAGSHIP_FLEET_PROJECT: ProjectCaseStudy = {
  id: "multi-tenant-fleet-platform",
  slug: "ats-fleet-dashboard",
  title: "Multi-Tenant Fleet Management Platform",
  subtitle: "Customer-Facing Fleet Intelligence Dashboard & Automated Telematics Engine",
  organization: "ATS",
  category: "Production Platform",
  problem:
    "Fleet customers needed unified visibility into live vehicle locations, idle behavior, driver performance, vehicle health, and recurring operational reports without exposing raw telematics consoles or mixing customer data across tenants.",
  role:
    "Software Engineer (AI & Automation) — engineered the multi-tenant platform end to end across backend APIs, frontend modules, Wialon telematics integrations, database migrations, secrets management, staging/production AWS deployments, and direct customer demos.",
  technicalDecisions: [
    "Enforced strict multi-tenant data isolation so each customer accesses only its own fleet, backed by per-customer Wialon connections and an admin console for customer onboarding.",
    "Stored sensitive customer Wialon API tokens in Supabase Vault rather than plain environment variables or standard database tables.",
    "Managed schema changes with disciplined database migrations across both staging and production environments.",
    "Automated pre-release verification with 800+ automated tests executed prior to production deployments on AWS EC2 with Docker Compose and Caddy.",
  ],
  technologies: [
    "Python",
    "FastAPI",
    "React",
    "PostgreSQL",
    "Supabase",
    "Supabase Vault",
    "Wialon API",
    "AWS EC2",
    "Docker Compose",
    "Caddy",
    "Vitest",
  ],
  features: [
    "Tenant-isolated fleet workspaces with per-customer Wialon API bindings",
    "Admin console for onboarding new fleet customers and configuring connections",
    "Live tracking, idle analytics, driver performance, and vehicle health modules",
    "Automated fleet reporting with configurable report templates and driver-assignment reports",
    "Staging and production release pipeline on AWS EC2 behind Caddy reverse proxy",
  ],
  challengesSolved: [
    "Root-cause debugging of idle-time discrepancy: traced an idle-time mismatch between native Wialon reports and the platform dashboard down to a report-template threshold configuration, aligning dashboard analytics with source telematics.",
    "Securing multi-tenant third-party telematics credentials while supporting seamless onboarding and automated report generation across environments.",
  ],
  verifiedLinks: {
    note: "Proprietary production platform built for ATS customers. Internal repository and live customer endpoints are private.",
  },
  samplePreview: {
    title: "Simulated Tenant Workspace Preview",
    disclaimer:
      "Fictional sample data only — illustrated to demonstrate multi-tenant dashboard modules without exposing real customer data.",
    kind: "fleet-dashboard",
  },
};

export const AI_PROJECTS: ProjectCaseStudy[] = [
  {
    id: "ats-ai",
    slug: "ats-ai",
    title: "ATS-AI — Agentic AI Assistant for Fleet Operations",
    subtitle: "Natural-Language Telematics Assistant Grounded in Live Wialon Lookups",
    organization: "ATS",
    category: "Agentic AI",
    problem:
      "Operations teams often need immediate answers about vehicle status, idle events, or fleet activity without manually navigating complex telematics menus or building ad-hoc reports.",
    role:
      "Designer & Lead Builder — architected and implemented the Python agentic workflow, OpenAI tool/lookup orchestration, Wialon API integration, and conversational persistence.",
    technicalDecisions: [
      "Built on Python and OpenAI models to translate natural-language fleet questions into live Wialon API lookups rather than relying on static or cached snapshots.",
      "Persisted multi-turn conversation history in SQLite so the assistant maintains context across follow-up operational questions.",
      "Intentionally kept the initial architecture lean (single Wialon account, no multi-tenancy) to iterate rapidly on retrieval accuracy and conversational UX before expanding scope.",
      "Designed roadmap hooks for upcoming map views and English–Arabic voice conversations.",
    ],
    technologies: ["Python", "OpenAI API", "AI Agents", "Wialon API", "SQLite", "Prompt Engineering"],
    features: [
      "Natural-language fleet querying converted into live telematics lookups",
      "Answers strictly grounded in retrieved vehicle and fleet API data",
      "Stateful multi-turn conversation memory stored in SQLite",
      "Planned next iterations: interactive map views and English–Arabic voice conversations",
    ],
    challengesSolved: [
      "Grounding LLM responses in live operational telematics so fleet answers reflect current Wialon state rather than hallucinated estimates.",
      "Balancing architectural simplicity with stateful follow-up context to accelerate iteration speed.",
    ],
    verifiedLinks: {
      note: "Proprietary internal/product project at ATS. Public repo link not published.",
    },
    samplePreview: {
      title: "Agentic Query & Live Lookup Trace",
      disclaimer: "Fictional sample fleet query demonstrating tool-grounded telematics retrieval.",
      kind: "agentic-chat",
    },
  },
  {
    id: "smart-hospital-xray",
    slug: "smart-hospital-xray",
    title: "Smart Hospital Management: AI-Driven Chest X-Ray Diagnosis & Reporting",
    subtitle: "CNN Deep Learning Inference + FastAPI Backend + LLM Diagnostic Reports in Flutter",
    organization: "Academic / Applied AI Project",
    category: "Deep Learning & Vision",
    problem:
      "Medical imaging workflows benefit from rapid preliminary triage and structured report drafting when clinicians or clinics review chest X-rays.",
    role:
      "End-to-End AI & Application Developer — trained/integrated the CNN diagnostic pipeline, built the FastAPI inference and automated report-generation backend, and developed the Flutter client.",
    technicalDecisions: [
      "Separated deep learning inference and automated report generation behind a FastAPI REST backend for clean client decoupling.",
      "Combined CNN-based image classification with LLM-generated structured diagnostic summaries to bridge raw model scores and readable clinical reports.",
      "Built a cross-platform Flutter application for streamlined X-ray upload, prediction display, and report review.",
    ],
    technologies: ["Python", "TensorFlow / Keras", "CNN", "FastAPI", "LLM Reporting", "Flutter", "REST APIs"],
    features: [
      "Chest X-ray image submission via Flutter client application",
      "CNN-based deep learning inference served through FastAPI",
      "Automated LLM-generated diagnostic report synthesis alongside AI predictions",
    ],
    challengesSolved: [
      "Connecting binary medical image uploads from a mobile/desktop Flutter frontend to a Python deep learning inference + LLM reporting pipeline.",
    ],
    verifiedLinks: {
      note: "Add verified GitHub repository URL in src/data/portfolio.ts if public.",
    },
    samplePreview: {
      title: "Inference & Reporting Pipeline",
      disclaimer: "Fictional sample case illustrating the CNN + FastAPI + LLM reporting flow.",
      kind: "xray-diagnosis",
    },
  },
  {
    id: "assistive-object-detection",
    slug: "assistive-object-detection",
    title: "AI-Based Assistive Object Detection System",
    subtitle: "Real-Time Computer Vision with Text-to-Speech Accessibility Alerts",
    organization: "Computer Vision / Accessibility Project",
    category: "Deep Learning & Vision",
    problem:
      "Visually impaired users navigating physical environments need low-latency awareness of nearby obstacles and everyday objects without inspecting a screen.",
    role:
      "Computer Vision Developer — built the real-time object detection pipeline and integrated text-to-speech audio alert delivery.",
    technicalDecisions: [
      "Optimized real-time frame processing to maintain 90–95% detection accuracy during live object recognition.",
      "Converted visual detection labels directly into spoken text-to-speech alerts for hands-free accessibility.",
    ],
    technologies: ["Python", "Computer Vision", "Deep Learning", "Text-to-Speech"],
    features: [
      "Real-time object detection achieving 90–95% detection accuracy",
      "Text-to-speech engine converting detected objects into immediate audible alerts",
      "Designed specifically for real-world accessibility assistance",
    ],
    challengesSolved: [
      "Translating continuous visual detections into timely, understandable audible alerts in real time.",
    ],
    verifiedLinks: {
      note: "Add verified GitHub repository URL in src/data/portfolio.ts if public.",
    },
    samplePreview: {
      title: "Real-Time Vision-to-Audio Pipeline",
      disclaimer: "Illustrative architecture flow based on project specifications.",
      kind: "object-detection",
    },
  },
];

export const OTHER_ENGINEERING_WORK: ProjectCaseStudy[] = [
  {
    id: "full-stack-devops-qspiders",
    slug: "full-stack-devops-engineering",
    title: "End-to-End Full Stack & DevOps Engineering Projects",
    subtitle: "Scalable Web Applications, CI/CD Pipelines & Release Automation",
    organization: "QSpiders",
    category: "Engineering Track",
    problem:
      "Building applications that move reliably from local development to automated testing and repeatable deployment workflows.",
    role:
      "Full Stack Development with DevOps Intern (Jan 2026 – Apr 2026) — developed full-stack web applications and configured version control and CI/CD deployment workflows.",
    technicalDecisions: [
      "Structured frontend and backend modules for clean API separation and maintainability.",
      "Integrated Git-based version control with CI/CD pipelines for consistent build and release workflows.",
    ],
    technologies: ["React", "Node.js", "Express.js", "Python", "SQL", "Git", "CI/CD"],
    features: [
      "End-to-end full-stack applications across frontend UI, REST APIs, and relational databases",
      "Automated CI/CD build and deployment workflows",
    ],
    challengesSolved: [
      "Standardizing environment setup and deployment repeatability across full-stack projects.",
    ],
    verifiedLinks: {
      note: "Add verified GitHub repository links in src/data/portfolio.ts if applicable.",
    },
  },
  {
    id: "llm-workflow-system-tron",
    slug: "llm-workflow-automation",
    title: "Generative AI & Prompt Engineering Workflow Automation",
    subtitle: "LLM-Powered Task Automation & Prompt Optimization",
    organization: "System Tron",
    category: "Engineering Track",
    problem:
      "Manual repetitive text and operational workflows slow down teams when unstructured inputs require consistent structured outputs.",
    role:
      "Generative AI Intern (Sep 2025 – Nov 2025) — built LLM-based automation solutions and applied prompt engineering to improve model reliability.",
    technicalDecisions: [
      "Iterated systematically on prompt structure and constraints to improve output consistency and model performance.",
      "Focused on practical workflow optimization use cases for generative AI.",
    ],
    technologies: ["LLMs", "OpenAI API", "Prompt Engineering", "Python"],
    features: [
      "LLM-driven workflow automation prototypes",
      "Structured prompt engineering patterns for higher accuracy",
    ],
    challengesSolved: [
      "Reducing output variance in generative AI workflows through targeted prompt engineering.",
    ],
    verifiedLinks: {
      note: "Internship project deliverables.",
    },
  },
  {
    id: "data-analytics-future-interns",
    slug: "data-analytics-predictive-reporting",
    title: "Multi-Dataset Analytics, Dashboards & Predictive Modeling",
    subtitle: "EDA, Predictive Models & Automated Reporting Pipelines",
    organization: "Future Interns",
    category: "Engineering Track",
    problem:
      "Raw datasets require systematic cleaning, exploratory analysis, and automated reporting to drive clear operational decisions.",
    role:
      "Data Science & Analytics Intern (July 2025 – Aug 2025) — analyzed 3+ datasets, built dashboards, developed predictive models, and automated reporting workflows.",
    technicalDecisions: [
      "Used Pandas and NumPy for reproducible exploratory data analysis (EDA) and feature preparation.",
      "Paired predictive modeling with visual dashboards and automated reporting outputs.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "EDA", "Data Visualization"],
    features: [
      "Exploratory data analysis across 3+ datasets",
      "Decision-support data visualizations and dashboards",
      "Predictive models and automated reporting workflows",
    ],
    challengesSolved: [
      "Turning raw, multi-source tabular datasets into repeatable automated reports.",
    ],
    verifiedLinks: {
      note: "Internship analytics deliverables.",
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Agentic & Generative AI",
    key: "agentic_and_generative_ai",
    items: ["OpenAI API", "AI Agents", "LLM Applications", "Prompt Engineering"],
  },
  {
    category: "Automation & Integration",
    key: "automation_and_integration",
    items: ["Workflow & Report Automation", "API Integration (Wialon)"],
  },
  {
    category: "AI & Machine Learning",
    key: "ai_and_machine_learning",
    items: [
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Deep Learning",
      "Computer Vision",
      "CNN",
    ],
  },
  {
    category: "Programming Languages",
    key: "programming_languages",
    items: ["Python", "JavaScript", "C", "Java", "C++"],
  },
  {
    category: "Frontend & Backend",
    key: "frontend_and_backend",
    items: ["React", "FastAPI", "Node.js", "Express.js", "Flutter", "HTML", "CSS", "REST APIs"],
  },
  {
    category: "Databases",
    key: "databases",
    items: ["PostgreSQL", "Supabase", "SQLite", "MySQL", "MongoDB", "SQL"],
  },
  {
    category: "Cloud & DevOps",
    key: "cloud_and_devops",
    items: [
      "AWS EC2",
      "Docker",
      "Docker Compose",
      "Caddy",
      "CI/CD",
      "Staging & Production",
    ],
  },
  {
    category: "Data Analysis",
    key: "data_analysis",
    items: ["Pandas", "NumPy", "EDA", "Data Visualization", "Predictive Modeling"],
  },
  {
    category: "Tools & Technologies",
    key: "tools_and_technologies",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Vitest",
      "Streamlit",
      "Microsoft Excel",
      "PowerPoint",
    ],
  },
  {
    category: "Currently Learning",
    key: "currently_learning",
    items: ["LangGraph", "RAG", "n8n", "Local LLMs (Ollama)"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.E – Computer Science - Artificial Intelligence & Machine Learning",
    institution: "MITE (Mangalore Institute of Technology & Engineering)",
    period: "Nov 2022 – May 2026",
    score: "CGPA: 8.18",
  },
  {
    degree: "AISSCE (CBSE)",
    institution: "APS Cannanore",
    period: "Aug 2020 – Apr 2022",
    score: "Grade: 81.2%",
  },
  {
    degree: "AISSE (CBSE)",
    institution: "APS Cannanore",
    period: "Jul 2018 – Feb 2020",
    score: "Grade: 86.4%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "One Million Prompters",
    date: "June 2026",
    category: "Generative AI & Prompting",
  },
  {
    title: "Full Stack Python Development",
    date: "Jan 2026",
    category: "Full Stack Engineering",
  },
  {
    title: "The Complete Prompt Engineering for AI Bootcamp",
    date: "Sep 2025",
    category: "Generative AI & Prompting",
  },
  {
    title: "Core Concepts of C",
    date: "Feb 2024",
    category: "Programming Foundations",
  },
];

export const EXTENSIONS_STACK = [
  {
    id: "openai-agents",
    name: "OpenAI & Agentic Workflows",
    publisher: "rizvi.ai-stack",
    version: "Production",
    description: "Natural-language reasoning, tool calling, live Wialon API lookups, and grounded fleet Q&A.",
    tags: ["OpenAI API", "AI Agents", "Prompt Engineering"],
  },
  {
    id: "fastapi-python",
    name: "Python + FastAPI Backend",
    publisher: "rizvi.backend",
    version: "Production",
    description: "REST APIs, multi-tenant backend services, automated reporting pipelines, and CNN inference serving.",
    tags: ["Python", "FastAPI", "REST APIs"],
  },
  {
    id: "react-nextjs",
    name: "React & Modern Frontend",
    publisher: "rizvi.frontend",
    version: "Production",
    description: "Customer-facing fleet intelligence interfaces, dashboards, and responsive TypeScript web apps.",
    tags: ["React", "JavaScript", "HTML/CSS"],
  },
  {
    id: "supabase-postgres",
    name: "PostgreSQL & Supabase Vault",
    publisher: "rizvi.data",
    version: "Production",
    description: "Multi-tenant schemas, database migrations across staging/production, and encrypted token storage.",
    tags: ["PostgreSQL", "Supabase", "SQLite"],
  },
  {
    id: "aws-docker-caddy",
    name: "AWS EC2 + Docker Compose + Caddy",
    publisher: "rizvi.devops",
    version: "Production",
    description: "End-to-end containerized deployments with staging/prod parity and 800+ pre-release tests.",
    tags: ["AWS EC2", "Docker", "Caddy", "CI/CD"],
  },
  {
    id: "cv-dl",
    name: "TensorFlow, Keras & Computer Vision",
    publisher: "rizvi.ml",
    version: "Applied",
    description: "CNN diagnostic models for medical imaging and real-time object detection with TTS alerts.",
    tags: ["TensorFlow", "Keras", "CNN"],
  },
];
