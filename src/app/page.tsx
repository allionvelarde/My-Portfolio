"use client";

import React, { useState } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

interface SystemCaseStudy {
  id: string;
  title: string;
  domain: string;
  impactMetric: string;
  problem: string;
  solution: string;
  stack: string[];
  pipelineTrace: string;
}

const SHIPPED_SYSTEMS: SystemCaseStudy[] = [
  {
    id: "ai-revenue-pipeline",
    title: "Autonomous Lead Qualification & Calendar Booking Engine",
    domain: "B2B Agencies & SaaS",
    impactMetric: "< 3.5s response latency • 14+ manual triage hrs/wk saved",
    problem:
      "Inbound leads from web forms and chat channels waited hours for qualification and manual calendar back-and-forth, causing high drop-off rates.",
    solution:
      "Built a Next.js and TypeScript webhook backend using Zod schema validation and structured LLM outputs to score lead intent, query live Google Calendar slots, book confirmed meetings automatically, and push real-time CRM and alert dispatches with retry logic.",
    stack: ["Next.js", "TypeScript", "OpenAI / Gemini API", "Google Calendar API", "Firestore", "Resend"],
    pipelineTrace:
      "Webhook Payload → Zod Schema Guard → LLM Intent & Fit Classifier → Live Calendar Slot Resolver → Automated Booking + CRM Sync + Instant Alert.",
  },
  {
    id: "order-vendor-orchestrator",
    title: "Real-Time Order Sync & Vendor Dispatch Pipeline",
    domain: "Commerce & Supply Ops",
    impactMetric: "45+ vendor accounts synced • Zero manual spreadsheet copy-paste",
    problem:
      "Order status updates, vendor notifications, and operational sheets were updated manually across disconnected tools, leading to delays and data drift.",
    solution:
      "Engineered event-driven webhook listeners and idempotent dispatch pipelines in Python and Node.js to synchronize order states, trigger transactional notifications, and maintain clean operational logs.",
    stack: ["Python", "Node.js", "Webhooks", "Brevo / Email APIs", "Google Sheets API", "SQLite"],
    pipelineTrace:
      "Order Event Trigger → Payload Normalizer & Deduplicator → Automated Email/Webhook Dispatch → Operational Ledger & Status Sync.",
  },
  {
    id: "ai-ops-workspace",
    title: "Role-Based Client & Internal Operations Portal",
    domain: "Lean Teams & Service Ops",
    impactMetric: "RBAC permissions • Real-time state sync across active teams",
    problem:
      "Client deliverables, task handoffs, and internal workflows were scattered across chats with no structured permissions or live status tracking.",
    solution:
      "Developed a full-stack React and TypeScript workspace with role-based access control, real-time database listeners, and structured workflow states tailored for fast-moving teams.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Firebase Auth", "Cloud Firestore"],
    pipelineTrace:
      "Authenticated Session → Role-Based Policy Check → Real-Time State Mutation → Instant UI & Activity Log Sync.",
  },
];

const ENGAGEMENT_MODELS = [
  {
    title: "Contract / Embedded AI & Full-Stack Engineer",
    tag: "Async & Overlap Friendly",
    description:
      "Plug straight into your team's workflow to ship production AI automations, API integrations, and Next.js/React features reliably.",
  },
  {
    title: "Rapid Sprint Build (1–2 Weeks)",
    tag: "Fixed Scope • Fast Ship",
    description:
      "End-to-end build of a custom automation pipeline, internal ops tool, or high-converting web app from architecture to deployment.",
  },
];

const EXPERIENCE = [
  {
    role: "Founder & Principal AI Systems Engineer",
    company: "Kinetix Automations",
    type: "AI Workflows & Full-Stack Systems",
    period: "2026 — Present",
    accent: "#171614",
    summary:
      "Architecting custom AI pipelines, webhook automations, and full-stack web applications that replace repetitive manual operations for businesses.",
    bullets: [
      "Built code-first automation backends and custom API integrations using TypeScript, Python, and LLM APIs for higher reliability and custom logic control.",
      "Delivered automated lead intake, scheduling, and notification workflows connected to calendar, email, and database services.",
    ],
  },
  {
    role: "Backend Developer",
    company: "Taste Central",
    type: "Freelance • Remote",
    period: "Nov 2025 — Feb 2026",
    accent: "#C85A32",
    summary:
      "Maintained backend API integrations and automated email dispatch systems (Brevo) to manage vendor communication across 45+ vendor accounts. Built scalable data pipelines to track lead status and sync vendor data.",
    bullets: [
      "Tags: Artificial Intelligence (AI) • Software Development • API Integration • Brevo",
    ],
  },
  {
    role: "Automation Specialist",
    company: "HappyFresh",
    type: "Contract • Remote",
    period: "Nov 2025 — Jan 2026",
    accent: "#2E5A44",
    summary:
      "Designed and tested automated order-processing workflows using custom Webhooks and Google Sheets integrations to streamline operational efficiency and data synchronization.",
    bullets: [
      "Tags: Autotask • Workflow Automation • Webhooks • Google Sheets Integration",
    ],
  },
  {
    role: "Creative Lead & Full-Stack Builder",
    company: "Digilux Studio",
    type: "Web Platforms & Brand Systems",
    period: "2026 — Present",
    accent: "#4A4740",
    summary:
      "Built clean, fast-loading web applications and cohesive digital brand assets for startups and small businesses.",
    bullets: [
      "Shipped responsive Next.js and React web properties focused on performance, clarity, and direct conversion.",
    ],
  },
];

const CAPABILITIES = [
  {
    category: "AI & Workflow Systems",
    items: [
      "LLM APIs (OpenAI, Gemini, Anthropic)",
      "Structured Outputs & Tool Calling",
      "Custom Webhook Orchestration",
      "Automated Email & CRM Pipelines",
      "Local Inference (Ollama)",
    ],
  },
  {
    category: "Backend & Data",
    items: [
      "Python & Node.js / TypeScript",
      "REST APIs & Data Pipelines",
      "Firebase Auth & Firestore",
      "Google Sheets & Calendar APIs",
      "SQLite & Relational Data",
    ],
  },
  {
    category: "Frontend & Deployment",
    items: [
      "Next.js (App Router) & React",
      "TypeScript & Tailwind CSS",
      "Role-Based Access Control",
      "Clean Editorial UI Systems",
      "Vercel & Git Workflows",
    ],
  },
];

export default function PortfolioPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTraceId, setActiveTraceId] = useState<string | null>(null);

  const email = "allionvelarde24@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div
      className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-[#FAF7F2] text-[#171614] font-sans antialiased selection:bg-[#171614] selection:text-[#FAF7F2]`}
    >
      {/* Top accent bar */}
      <div className="h-1.5 w-full bg-[#C85A32]" />

      <div className="mx-auto max-w-[1240px] px-4 py-6 sm:px-8 sm:py-10">
        <div className="overflow-hidden rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] shadow-[0_1px_3px_rgba(23,22,20,0.03),0_12px_32px_rgba(23,22,20,0.04)] lg:grid lg:grid-cols-[315px_1fr]">
          {/* LEFT STICKY IDENTITY RAIL */}
          <aside className="flex flex-col justify-between border-b border-[#E5DFD5] bg-[#F3EFE8] p-7 lg:sticky lg:top-0 lg:h-[calc(100vh-5rem)] lg:max-h-[920px] lg:border-b-0 lg:border-r lg:p-8">
            <div>
              {/* Avatar Photo + Status */}
              <div className="flex items-start justify-between">
                <div className="h-[88px] w-[88px] overflow-hidden rounded-xl border border-[#DCD5C9] bg-[#E5DFD5] shadow-xs">
                  <img
                    src="/allion-pic.png"
                    alt="Allion Velarde"
                    className="h-full w-full scale-110 object-cover object-top"
                  />
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#DCD5C9] bg-[#FAF7F2] px-3 py-1 font-mono text-[11px] font-medium text-[#2E5A44]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2E5A44]" />
                  Open to Work
                </span>
              </div>

              {/* Name & Pitch */}
              <div className="mt-6">
                <h1 className="text-[22px] font-semibold tracking-[-0.025em] text-[#171614]">
                  Allion Velarde
                </h1>
                <p className="mt-0.5 text-[13px] font-medium text-[#6B675E]">
                  AI Automation &amp; Full-Stack Engineer
                </p>
                <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4A4740]">
                  Building production AI workflows, backend API integrations, and full-stack web apps that save hours of manual work.
                </p>
              </div>

              {/* Custom Signature SVG matching reference stroke + "Velarde" */}
              <div className="mt-4 border-b border-[#E5DFD5] pb-5">
                <svg
                  viewBox="0 0 240 82"
                  className="h-16 w-48 text-[#1C1B19]"
                  fill="none"
                  aria-label="Velarde Signature"
                >
                  {/* Large sweeping J hook facing left + loop */}
                  <path
                    d="M52 12C68 5 84 11 86 30C88 49 78 72 54 75C30 78 14 64 19 46C24 28 60 26 98 30C106 31 108 38 114 39C120 40 124 33 130 35C134 36 122 52 126 54C130 56 146 34 152 36C156 38 148 54 154 55C160 56 172 44 182 47C190 50 194 58 214 56"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Handwritten "Velarde" above the loop */}
                  <path
                    d="M114 14L118 28L126 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M131 23C135 23 137 20 135 19C133 18 130 21 131 25C132 28 136 28 140 25"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M145 14L144 27"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M155 21C153 20 150 22 150 25C150 27 153 28 155 25L156 21L157 27"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M162 27V20C164 19 166 19 168 20"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M177 14V27M177 21C175 20 172 21 172 24C172 27 175 28 177 26"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M183 23C187 23 189 20 187 19C185 18 182 21 183 25C184 28 188 28 192 25"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Quick Hiring Details */}
              <ul className="mt-5 space-y-2.5 text-[12.5px] text-[#57534A]">
                <li className="flex items-center gap-2.5">
                  <svg className="h-3.5 w-3.5 shrink-0 text-[#7A756B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>Remote (UTC+8) • Flexible Overlap</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <svg className="h-3.5 w-3.5 shrink-0 text-[#7A756B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="20" height="14" x="2" y="7" rx="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                  <span>Contract, Sprint, or Full-Time</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <svg className="h-3.5 w-3.5 shrink-0 text-[#7A756B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                  <span>Ready to start immediately</span>
                </li>
              </ul>
            </div>

            {/* Bottom Socials + Contact & Action Controls */}
            <div className="mt-8 pt-4">
              <div className="mb-3.5 flex items-center gap-2">
                <a
                  href="https://github.com/allionvelarde"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCD5C9] bg-[#FAF7F2] text-[#4A4740] transition hover:border-[#171614] hover:text-[#171614]"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/allion-velarde"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCD5C9] bg-[#FAF7F2] text-[#4A4740] transition hover:border-[#171614] hover:text-[#171614]"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href="https://www.kinetixautomations.online"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 items-center gap-1.5 rounded-lg border border-[#DCD5C9] bg-[#FAF7F2] px-2.5 font-mono text-[11px] text-[#4A4740] transition hover:border-[#171614] hover:text-[#171614]"
                >
                  <span>kinetix.online</span>
                  <span>↗</span>
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${email}?subject=Role%20%2F%20Automation%20Inquiry%20—%20Allion%20Velarde`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#171614] px-4 py-2.5 text-[13px] font-medium text-[#FAF7F2] transition hover:bg-[#2E2C28]"
                >
                  <span>Hire / Contact Me</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copy email address"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#DCD5C9] bg-[#FAF7F2] text-[#171614] transition hover:border-[#171614]"
                >
                  {copiedEmail ? (
                    <svg className="h-4 w-4 text-[#2E5A44]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  )}
                </button>
              </div>
              {copiedEmail && (
                <p className="mt-2 font-mono text-[11px] text-[#2E5A44]">
                  Copied: {email}
                </p>
              )}
            </div>
          </aside>

          {/* RIGHT MAIN EDITORIAL CONTENT */}
          <main className="px-6 py-7 sm:px-12 sm:py-10">
            {/* Top Navigation Bar */}
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE4DA] pb-6">
              <nav className="flex items-center gap-6 text-[13px] font-medium text-[#6B675E]">
                <a href="#systems" className="transition hover:text-[#171614]">
                  Systems
                </a>
                <a href="#experience" className="transition hover:text-[#171614]">
                  Experience
                </a>
                <a href="#engagement" className="transition hover:text-[#171614]">
                  Engagement
                </a>
                <a href="#stack" className="transition hover:text-[#171614]">
                  Stack
                </a>
              </nav>

              <a
                href={`mailto:${email}?subject=Interview%20%2F%20Project%20Discussion`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#171614] px-3.5 py-2 text-[12.5px] font-medium text-[#FAF7F2] transition hover:bg-[#2E2C28]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#C85A32]" />
                <span>Book a Call</span>
              </a>
            </header>

            {/* Centered Editorial Hero */}
            <section className="mx-auto max-w-[660px] py-14 text-center sm:py-16">
              <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#E5DFD5] bg-[#F3EFE8] px-3.5 py-1 font-mono text-[11.5px] text-[#4A4740]">
                <span className="text-[#C85A32]">●</span>
                <span>AI Automation • Backend APIs • Full-Stack Engineering</span>
              </div>

              <h2 className="text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#171614] sm:text-[38px]">
                I build AI systems &amp; full-stack apps that automate operations.
              </h2>
              <p className="mx-auto mt-4 max-w-[540px] text-[15px] leading-[1.65] text-[#57534A]">
                Custom webhook pipelines, LLM-powered workflows, and clean Next.js/React applications designed for speed, reliability, and measurable operational savings.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#systems"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#171614] px-5 py-2.5 text-[13px] font-medium text-[#FAF7F2] transition hover:bg-[#2E2C28]"
                >
                  <span>Explore Systems</span>
                  <span>↓</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DCD5C9] bg-[#F3EFE8] px-4 py-2.5 font-mono text-[12px] font-medium text-[#171614] transition hover:border-[#171614]"
                >
                  <span>{copiedEmail ? "Email Copied ✓" : email}</span>
                </button>
              </div>
            </section>

            <div className="mx-auto max-w-[680px] space-y-14">
              {/* SHIPPED SYSTEMS / CASE STUDIES */}
              <section id="systems" className="border-t border-[#EAE4DA] pt-10">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#171614]">
                    Systems &amp; Architecture Blueprints
                  </h3>
                  <span className="font-mono text-[11.5px] text-[#7A756B]">
                    Toggle &quot;Trace Flow&quot; to inspect execution
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  {SHIPPED_SYSTEMS.map((system) => {
                    const isOpen = activeTraceId === system.id;
                    return (
                      <article
                        key={system.id}
                        className="rounded-xl border border-[#E5DFD5] bg-[#F6F2EB]/70 p-5 transition hover:border-[#CFC7B9]"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#171614]">
                                {system.title}
                              </h4>
                              <span className="rounded bg-[#EAE3D7] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#4A4740]">
                                {system.domain}
                              </span>
                            </div>
                            <p className="mt-1 font-mono text-[11.5px] font-medium text-[#2E5A44]">
                              {system.impactMetric}
                            </p>
                          </div>

                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setActiveTraceId((prev) => (prev === system.id ? null : system.id))
                            }
                            className="cursor-pointer rounded-lg border border-[#DCD5C9] bg-[#FAF7F2] px-3 py-1.5 font-mono text-[11.5px] font-medium text-[#171614] transition hover:border-[#171614]"
                          >
                            {isOpen ? "Hide Trace" : "Trace Flow"}
                          </button>
                        </div>

                        <div className="mt-3.5 space-y-2 text-[13.5px] leading-[1.6] text-[#4A4740]">
                          <p>
                            <strong className="font-medium text-[#171614]">Bottleneck:</strong>{" "}
                            {system.problem}
                          </p>
                          <p>
                            <strong className="font-medium text-[#171614]">Implementation:</strong>{" "}
                            {system.solution}
                          </p>
                        </div>

                        {isOpen && (
                          <div className="mt-4 rounded-lg border border-[#C85A32]/30 bg-[#FAF7F2] p-3.5 font-mono text-[12px] leading-[1.6] text-[#2C2A26]">
                            <span className="mb-1 block text-[10px] uppercase tracking-wider text-[#C85A32]">
                              Execution Flow
                            </span>
                            {system.pipelineTrace}
                          </div>
                        )}

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {system.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#E5DFD5] bg-[#FAF7F2] px-2 py-0.5 font-mono text-[11px] text-[#57534A]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* EXPERIENCE SECTION */}
              <section id="experience" className="border-t border-[#EAE4DA] pt-10">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#171614]">
                  Experience
                </h3>

                <div className="mt-6 space-y-7">
                  {EXPERIENCE.map((item) => (
                    <div key={`${item.company}-${item.role}`} className="flex gap-4">
                      <div
                        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-[12px] font-semibold text-[#FAF7F2]"
                        style={{ backgroundColor: item.accent }}
                      >
                        {item.company.slice(0, 2).toUpperCase()}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div>
                            <h4 className="text-[14.5px] font-semibold text-[#171614]">
                              {item.role}
                            </h4>
                            <p className="text-[12.5px] text-[#6B675E]">
                              {item.company} • {item.type}
                            </p>
                          </div>
                          <span className="font-mono text-[11.5px] tabular-nums text-[#7A756B]">
                            {item.period}
                          </span>
                        </div>

                        <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4A4740]">
                          {item.summary}
                        </p>

                        {item.bullets.length > 0 && (
                          <ul className="mt-2.5 space-y-1.5 text-[13px] leading-[1.55] text-[#57534A]">
                            {item.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C867A]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ENGAGEMENT MODELS */}
              <section id="engagement" className="border-t border-[#EAE4DA] pt-10">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#171614]">
                  Engagement Models
                </h3>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {ENGAGEMENT_MODELS.map((model) => (
                    <div
                      key={model.title}
                      className="rounded-xl border border-[#E5DFD5] bg-[#F3EFE8]/70 p-5"
                    >
                      <span className="font-mono text-[11px] font-medium text-[#C85A32]">
                        {model.tag}
                      </span>
                      <h4 className="mt-1 text-[15px] font-semibold text-[#171614]">
                        {model.title}
                      </h4>
                      <p className="mt-2 text-[13px] leading-[1.6] text-[#4A4740]">
                        {model.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* TECHNICAL STACK */}
              <section id="stack" className="border-t border-[#EAE4DA] pt-10 pb-6">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#171614]">
                  Technical Stack
                </h3>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {CAPABILITIES.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-xl border border-[#E5DFD5] bg-[#F3EFE8]/60 p-4"
                    >
                      <h4 className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#171614]">
                        {group.category}
                      </h4>
                      <ul className="mt-3 space-y-1.5 text-[13px] text-[#4A4740]">
                        {group.items.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
