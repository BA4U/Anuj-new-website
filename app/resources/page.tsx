"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RESOURCE_PLAYBOOKS, ResourcePlaybook } from "@/lib/resources";

const FREE_TOOLS = [
  {
    href: "/youtube-funnel",
    icon: "play_circle",
    title: "YouTube Channel Analyzer",
    desc: "Run a 5-factor audit on any public YouTube channel and get custom title and packaging fixes.",
  },
  {
    href: "/reel-hooks",
    icon: "bolt",
    title: "Reel Hooks Generator",
    desc: "Generate scroll-stopping short-form hooks tailored to your niche.",
  },
  {
    href: "/linkedin-funnel",
    icon: "calendar_month",
    title: "LinkedIn Content Funnel",
    desc: "Build a 30-day authority calendar around your LinkedIn profile.",
  },
  {
    href: "/ad-roi-calculator",
    icon: "calculate",
    title: "Ad ROI Calculator",
    desc: "Diagnose where paid clicks are leaking before checkout.",
  },
];

export default function ResourcesPage() {
  const [selected, setSelected] = useState<ResourcePlaybook | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const openModal = (resource: ResourcePlaybook) => {
    setSelected(resource);
    setStatus("idle");
    setError("");
  };

  const closeModal = () => {
    setSelected(null);
    setStatus("idle");
    setError("");
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resourceId: selected.id,
          name,
          email,
          website: honey,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || "Could not send email right now. You can download the PDF below.");
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setError("Network error. You can still download the PDF directly below.");
      setStatus("idle");
    }
  };

  return (
    <div className="min-h-screen bg-surface overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="ambient-glow top-[-80px] left-[10%] opacity-60" />
        <div className="ambient-glow-2 bottom-[15%] right-[-5%] opacity-40" />
      </div>

      {/* HERO */}
      <section className="relative pt-12 pb-8 px-5 sm:px-6 lg:px-10 xl:px-14 max-w-[1160px] mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold text-xs tracking-wide uppercase mb-6">
            <span className="material-symbols-outlined text-base">menu_book</span>
            Free Creator Playbooks &amp; Guides
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold text-on-surface leading-[1.18] mb-4 text-balance">
            Creator Playbooks &amp;{" "}
            <span className="gradient-text">Free PDF Guides</span>
          </h1>
          <p className="text-base md:text-lg text-on-surface-variant leading-relaxed">
            Pick any playbook below to get the full PDF guide sent straight to your inbox and unlocked for instant download.
          </p>
        </div>
      </section>

      {/* RESOURCE CARDS GRID (2-3 in a row, scales cleanly as more resources are added) */}
      <section className="relative py-6 pb-14 px-5 sm:px-6 lg:px-10 xl:px-14 max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {RESOURCE_PLAYBOOKS.map((res) => (
            <article
              key={res.id}
              className="glass-card rounded-3xl p-7 border border-primary/15 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-[#7c4df0] to-indigo-400" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl">{res.icon}</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700">
                    {res.badge}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-on-surface leading-snug mb-2">
                  {res.title}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                  {res.description}
                </p>

                <ul className="space-y-2 text-xs text-on-surface-variant mb-6">
                  {res.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary text-base shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openModal(res)}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold px-5 py-3.5 rounded-xl transition-all shadow-md text-sm"
              >
                <span>Get the playbook for free</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* FREE TOOLS */}
      <section className="py-10 px-5 sm:px-6 lg:px-10 xl:px-14 max-w-[1160px] mx-auto">
        <h2 className="text-xl md:text-2xl font-bold text-on-surface mb-5">Free Interactive Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FREE_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="glass-card rounded-2xl p-5 border border-outline-variant/30 hover:border-primary/40 transition-all group"
            >
              <span className="material-symbols-outlined text-primary text-2xl mb-3 block group-hover:scale-110 transition-transform">
                {tool.icon}
              </span>
              <h3 className="font-bold text-sm text-on-surface mb-1">{tool.title}</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">{tool.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="py-14 px-5 sm:px-6 lg:px-10 xl:px-14 max-w-[900px] mx-auto">
        <div className="glass-card rounded-3xl p-8 md:p-10 text-center border border-primary/20">
          <h2 className="text-2xl md:text-3xl font-semibold text-on-surface mb-2">
            Want us to handle your packaging, thumbnails &amp; editing?
          </h2>
          <p className="text-sm text-on-surface-variant max-w-xl mx-auto mb-6 leading-relaxed">
            Book a free 15-minute call and we will walk through your channel live, or check out the self-serve AI Editing System.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact?service=content-engine"
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all"
            >
              Book a 1-on-1 Call with Anuj →
            </Link>
            <Link
              href="/editing-system"
              className="glass-card hover:bg-surface-container text-on-surface font-semibold px-6 py-3 rounded-full text-sm border border-outline-variant/40 transition-all"
            >
              Explore the Editing System
            </Link>
          </div>
        </div>
      </section>

      {/* EMAIL + PDF MODAL */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Get ${selected.title}`}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative text-left">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>

            {status === "sent" ? (
              <div className="text-center py-2">
                <span className="material-symbols-outlined text-5xl text-emerald-500 mb-3 block">
                  mark_email_read
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Congratulations! I just sent it to you.
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  Check your email (<strong>{email}</strong>) for <strong>{selected.title}</strong>. You can also download or preview the PDF right here:
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={selected.pdfPath}
                    download={selected.pdfFileName}
                    className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold px-5 py-3 rounded-xl text-sm"
                  >
                    <span className="material-symbols-outlined text-base">download</span>
                    Download PDF Now
                  </a>
                  <a
                    href={selected.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold px-5 py-3 rounded-xl text-sm"
                  >
                    <span className="material-symbols-outlined text-base">open_in_new</span>
                    Open PDF in Browser
                  </a>
                </div>
              </div>
            ) : (
              <>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                  Free PDF Playbook
                </span>
                <h3 className="text-xl font-bold text-slate-900 leading-snug">
                  Where should I send {selected.title}?
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 mb-5 leading-relaxed">
                  Enter your email and I will send the PDF straight to your inbox and unlock the download right here.
                </p>

                <form onSubmit={handleSend} className="space-y-3">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={honey}
                    onChange={(e) => setHoney(e.target.value)}
                    className="hidden"
                  />
                  <input
                    type="text"
                    placeholder="Your name (optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  {error && (
                    <div className="space-y-2">
                      <p role="alert" className="text-xs text-red-600">
                        {error}
                      </p>
                      <a
                        href={selected.pdfPath}
                        download={selected.pdfFileName}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                      >
                        Download PDF directly →
                      </a>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3.5 rounded-xl text-sm transition-all disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending to your inbox…" : "Send Me the Playbook →"}
                  </button>
                  <p className="text-[11px] text-slate-500 text-center">
                    Instant email + PDF download. Zero spam.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
