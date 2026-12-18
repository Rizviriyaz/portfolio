"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Mail, Phone, Send } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function ContactView() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setStatusMsg(`Email: ${PORTFOLIO_PROFILE.email}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setStatusMsg("Please fill in your name, email, and message before sending.");
      return;
    }

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatusMsg(
      `Opened your email client addressed to ${PORTFOLIO_PROFILE.email}. You can also copy the email directly above.`
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-8 animate-tab-enter">
      <header className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
          <Mail className="w-4 h-4" />
          <span>CONTACT / contact.md</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Get in Touch
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Open to discussing AI Engineer, Generative AI Engineer, Full Stack Developer, and Forward Deployed Engineer roles or engineering collaborations.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
              Direct Channels
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2 p-3 rounded border border-[var(--border-subtle)] bg-[var(--code-bg)]">
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-[var(--text-muted)]">EMAIL</div>
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="font-mono text-xs text-[var(--text-primary)] hover:text-[var(--accent)] truncate block"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded border border-[var(--border-subtle)] hover:border-[var(--accent)] text-[var(--accent)] transition-colors shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 p-3 rounded border border-[var(--border-subtle)] bg-[var(--code-bg)]">
                <div>
                  <div className="text-[10px] font-mono text-[var(--text-muted)]">PHONE</div>
                  <a
                    href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, "")}`}
                    className="font-mono text-xs text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    {PORTFOLIO_PROFILE.phone}
                  </a>
                </div>
                <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" />
              </div>

              <div className="p-3 rounded border border-[var(--border-subtle)] bg-[var(--code-bg)] space-y-2">
                <div className="text-[10px] font-mono text-[var(--text-muted)]">
                  SOCIAL & CODE PROFILES
                </div>

                {PORTFOLIO_PROFILE.githubUrl ? (
                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-xs font-mono text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="text-xs font-mono text-[var(--text-muted)]">
                    GitHub: [{PORTFOLIO_PROFILE.githubPlaceholder}]
                  </div>
                )}

                {PORTFOLIO_PROFILE.linkedinUrl ? (
                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-xs font-mono text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="text-xs font-mono text-[var(--text-muted)]">
                    LinkedIn: [{PORTFOLIO_PROFILE.linkedinPlaceholder}]
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Message Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-5 sm:p-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--editor-card)] space-y-4"
        >
          <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
            Send a Message
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-mono text-[var(--text-secondary)]">Name *</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full px-3 py-2 rounded border border-[var(--border-subtle)] focus:border-[var(--accent)] bg-[var(--code-bg)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-mono text-[var(--text-secondary)]">Email *</span>
              <input
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="jane@company.com"
                className="w-full px-3 py-2 rounded border border-[var(--border-subtle)] focus:border-[var(--accent)] bg-[var(--code-bg)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-mono text-[var(--text-secondary)]">Subject</span>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="AI Engineer / Full Stack Opportunity"
              className="w-full px-3 py-2 rounded border border-[var(--border-subtle)] focus:border-[var(--accent)] bg-[var(--code-bg)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-mono text-[var(--text-secondary)]">Message *</span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the role, team, or engineering problem..."
              className="w-full px-3 py-2 rounded border border-[var(--border-subtle)] focus:border-[var(--accent)] bg-[var(--code-bg)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none resize-y"
            />
          </label>

          {statusMsg && (
            <p className="text-xs font-mono text-[var(--accent)] bg-[var(--code-bg)] border border-[var(--border-subtle)] rounded p-2.5">
              {statusMsg}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#d6c3a5] hover:bg-[#e8ddcc] text-[#171717] text-sm font-medium transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Compose Email</span>
          </button>
        </form>
      </div>
    </div>
  );
}
