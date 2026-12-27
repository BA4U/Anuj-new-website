"use client";

import React, { useState } from "react";
import Link from "next/link";

const RESOURCES = [
  {
    icon: "title",
    badge: "Template",
    title: "6 High-CTR Title Formulas",
    desc: "Copy-paste title frameworks built around curiosity gaps, stakes, and the 52-character mobile browse rule.",
    highlights: ["Contrarian Truth & Mistake Audits", "Tested / Proof & Before-After Hooks", "Mobile truncation checklist"],
  },
  {
    icon: "image",
    badge: "Checklist",
    title: "Thumbnail 3-Element Architecture",
    desc: "How to pair 1–3 word thumbnail text with your title without repeating it, plus the 10% zoom-out legibility test.",
    highlights: ["Focal subject & contrast rules", "Title-to-thumbnail curiosity gap", "Pre-publish A/B test criteria"],
  },
  {
    icon: "movie",
    badge: "Script",
    title: "First-30-Second Hook Framework",
    desc: "A second-by-second opening structure (0–8s payoff, 8–20s stakes, 20–30s open loop) to stop early retention drops.",
    highlights: ["Eliminate slow greeting preambles", "Visual proof in the first 5 seconds", "Retention cliff diagnostics"],
  },
  {
    icon: "analytics",
    badge: "Playbook",
    title: "2.0x Outlier & Description SEO System",
    desc: "Spot breakout topics in your catalog, double down within 14 days, and structure chapters & above-the-fold CTAs.",
    highlights: ["Median vs outlier ratio formula", "0:00 Key Moments chapter template", "First-2-lines funnel link placement"],
  },
];

const FREE_TOOLS = [
  {
    href: "/youtube-funnel",
    icon: "play_circle",
    title: "YouTube Channel Analyzer",
    desc: "Run a 5-factor audit on any public YouTube channel and get custom title & packaging fixes.",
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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, website: honey }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || "Could not send email. You can still download the PDF directly.");
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setError("Network error. You can still download the PDF directly using the button.");
      setStatus("idle");
    }
  };

  return (
    <div className="min-h-screen bg-surface overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="ambient-glow top-[-80px] left-[10%] opacity-60" />
        <div className="ambient-glow-2 bottom-[15%] right-[-5%] opacity-40" />
      </div>

      {/* HERO + FEATURED PDF */}
      <section className="relative pt-12 pb-12 px-5 sm:px-6 lg:px-10 xl:px-14 max-w-[1160px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold text-xs tracking-wide uppercase mb-6">
            <span className="material-symbols-outlined text-base">menu_book</span>
            Free Creator Resource Hub
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold text-on-surface leading-[1.18] mb-4 text-balance">
            The YouTube Growth &amp;{" "}
            <span className="gradient-text">Packaging Playbook</span>
          </h1>
          <p className="text-base md:text-lg text-on-surface-variant leading-relaxed">
            Download the complete multi-page PDF guide, copy our title and hook frameworks, or send the entire resource pack straight to your inbox.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Direct PDF Download Card */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-7 md:p-9 border border-primary/20 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-[#7c4df0] to-indigo-400" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 text-xs font-bold mb-4">
                <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
                PDF Guide · Free Instant Download
              </div>
              <h2 className="text-2xl font-bold text-on-surface mb-2">
                2026 YouTube Growth &amp; Packaging Playbook
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                A structured, 5-chapter field guide covering the exact packaging, thumbnail, and first-30-second retention systems we use to scale creator channels.
              </p>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-7">
                {[
                  "6 proven high-CTR title templates + the 52-character mobile rule",
                  "Thumbnail 3-element architecture & 10% zoom-out test",
                  "Second-by-second 0–30s intro script framework",
                  "2.0x outlier replication & Descript + Claude + Canva workflow",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary text-base shrink-0 mt-0.5">
                      check_circle
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/resources/anuj-youtube-growth-playbook.pdf"
                download="Anuj-Mishra-YouTube-Growth-Playbook.pdf"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg text-sm"
              >
                <span className="material-symbols-outlined text-lg">download</span>
                Download PDF Guide
              </a>
              <a
                href="/resources/anuj-youtube-growth-playbook.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 glass-card hover:bg-surface-container text-on-surface font-semibold px-5 py-3.5 rounded-xl border border-outline-variant/50 transition-all text-sm"
              >
                <span className="material-symbols-outlined text-lg">open_in_new</span>
                Preview in Browser
              </a>
            </div>
          </div>

          {/* Email Resource Pack Card */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-7 md:p-8 border border-outline-variant/40 flex flex-col justify-center">
            {status === "sent" ? (
              <div className="text-center py-4">
                <span className="material-symbols-outlined text-4xl text-emerald-500 mb-3 block">
                  mark_email_read
                </span>
                <h3 className="font-bold text-lg text-on-surface mb-1">Sent to your inbox!</h3>
                <p className="text-sm text-on-surface-variant mb-4">
                  We emailed the PDF guide and resource links to <strong>{email}</strong>. You can also download it directly on the left anytime.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Send to another email
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-primary text-xl">forward_to_inbox</span>
                  <h3 className="font-bold text-lg text-on-surface">Send Resources to Your Email</h3>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-5">
                  Want a copy saved in your inbox with all direct links? Enter your email below and we&apos;ll send the PDF guide + templates right away.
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
                    placeholder="Your first name (optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/50 text-on-surface placeholder:text-on-surface-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/50 text-on-surface placeholder:text-on-surface-variant/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full flex items-center justify-center gap-2 bg-[#1d1d1f] hover:bg-black text-white font-bold py-3.5 rounded-xl transition-all text-sm disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Email Me the PDF &amp; Resources
                        <span className="material-symbols-outlined text-base">send</span>
                      </>
                    )}
                  </button>
                  {error && (
                    <p role="alert" className="text-xs text-red-600 mt-2">
                      {error}
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* TEMPLATES & FRAMEWORKS */}
      <section className="py-12 px-5 sm:px-6 lg:px-10 xl:px-14 max-w-[1160px] mx-auto">
        <div className="mb-8">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Included Inside</p>
          <h2 className="text-2xl md:text-3xl font-bold text-on-surface">
            Creator Frameworks &amp; Checklists
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {RESOURCES.map((res) => (
            <div key={res.title} className="glass-card rounded-2xl p-6 border border-outline-variant/30">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">{res.icon}</span>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant">
                  {res.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-1.5">{res.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-4">{res.desc}</p>
              <ul className="space-y-1.5 text-xs text-on-surface-variant">
                {res.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-primary text-sm">arrow_right</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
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
            Book a free 15-minute call and we&apos;ll walk through your channel live—or check out the self-serve AI Editing System.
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
              Explore the AI Editing System
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
