"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { parseChannelUrl } from "@/lib/youtube";
import BrandIcon from "@/components/BrandIcon";

interface ChannelFactor {
  id: "packaging" | "outliers" | "cadence" | "hygiene" | "niche";
  label: string;
  score: number;
  status: "strong" | "warning" | "critical";
  metric: string;
  insight: string;
}

interface InspectedChannel {
  name: string;
  handle: string;
  avatar: string | null;
  description: string;
  channelId: string | null;
  subscriberCount?: string | null;
  totalVideos?: string | null;
  overallScore?: number;
  factors?: ChannelFactor[];
  topVideo?: { title: string; views: number; published: string } | null;
  recentVideos: Array<{ title: string; published: string; views?: number }>;
  detectedTopics: string[];
  packagingNotes: string[];
}

const ANALYSIS_STEPS = [
  { label: "Verifying YouTube channel handle…", icon: "play_circle" },
  { label: "Fetching public uploads & metadata…", icon: "person_search" },
  { label: "AI scanning video titles & packaging…", icon: "psychology" },
  { label: "Scoring retention & topic signals…", icon: "category" },
  { label: "Building 30-day growth roadmap…", icon: "calendar_month" },
  { label: "Finalizing audit report", icon: "check_circle" },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: "link",
    title: "Paste Your Channel Link",
    desc: "Enter your YouTube URL or @handle. The tool verifies your channel and reads your public uploads in real time.",
  },
  {
    step: "02",
    icon: "auto_awesome",
    title: "AI Audits Your Channel",
    desc: "AI analyzes your recent titles, upload cadence, niche focus, and packaging patterns to score what is working and what is holding views back.",
  },
  {
    step: "03",
    icon: "mark_email_read",
    title: "Get Your 30-Day Plan",
    desc: "Review your instant score breakdown on screen, then get the full 30-day roadmap with title ideas and hook fixes sent to your inbox.",
  },
];

const FAQS = [
  {
    q: "How does the free channel audit work?",
    a: "When you paste your channel URL or @handle, our automated analyzer fetches your public channel metadata and recent uploads, then AI scores 5 core growth factors and builds a 30-day action plan around your actual videos.",
  },
  {
    q: "What is included in the 30-day roadmap?",
    a: "You get a structured breakdown of your strongest and weakest areas, title and thumbnail packaging suggestions, hook improvements for your first 30 seconds, and topic ideas tailored to your niche.",
  },
  {
    q: "Is it really free?",
    a: "Yes, 100% free with no credit card required. If you want a personal 1-on-1 review of your private YouTube Studio analytics or ongoing editing and channel management afterward, you can book a call.",
  },
];

export default function YouTubeFunnelPage() {
  const [channelUrl, setChannelUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [pageState, setPageState] = useState<"input" | "analyzing" | "preview">("input");
  const [analysisStep, setAnalysisStep] = useState(0);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [urlTipOpen, setUrlTipOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [emailState, setEmailState] = useState<"idle" | "sending" | "sent">("idle");
  const [emailError, setEmailError] = useState("");
  const [sentMode, setSentMode] = useState<"plan" | "review">("plan");
  const [honey, setHoney] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [inspectedChannel, setInspectedChannel] = useState<InspectedChannel | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setUrlError("");

    const parsed = parseChannelUrl(channelUrl);
    if (!parsed.ok) {
      setUrlError(parsed.error);
      return;
    }
    setChannelUrl(parsed.url);

    setPageState("analyzing");
    setAnalysisStep(0);
    setAnalysisProgress(15);

    try {
      const inspectPromise = fetch("/api/youtube-funnel/inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channelUrl: parsed.url }),
      });

      setAnalysisStep(1);
      setAnalysisProgress(35);
      await new Promise((r) => setTimeout(r, 600));

      setAnalysisStep(2);
      setAnalysisProgress(60);

      const res = await inspectPromise;
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.ok) {
        setPageState("input");
        setUrlError(
          data?.error ||
            "Could not verify this YouTube channel. Please check the handle or link and make sure the channel is public."
        );
        return;
      }

      setInspectedChannel(data.channel);
      setAnalysisStep(4);
      setAnalysisProgress(85);

      await new Promise((r) => setTimeout(r, 600));
      setAnalysisStep(5);
      setAnalysisProgress(100);

      await new Promise((r) => setTimeout(r, 400));
      setPageState("preview");
    } catch {
      setPageState("input");
      setUrlError("Connection issue while inspecting channel. Please check your connection and try again.");
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");
    setEmailState("sending");
    try {
      const res = await fetch("/api/youtube-funnel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channelUrl, email, website: honey }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setEmailError(data?.error || "Something went wrong. Please try again.");
        setEmailState("idle");
        return;
      }
      setSentMode(data?.mode === "review" ? "review" : "plan");
      setEmailState("sent");
    } catch {
      setEmailError("Network problem, please check your connection and try again.");
      setEmailState("idle");
    }
  };

  const latestUploadTitle = inspectedChannel?.recentVideos?.[0]?.title;
  const secondUploadTitle = inspectedChannel?.recentVideos?.[1]?.title;
  const weakestFactor = inspectedChannel?.factors?.length
    ? [...inspectedChannel.factors].sort((a, b) => a.score - b.score)[0]
    : null;

  return (
    <div className="relative overflow-hidden min-h-screen w-full">
      {/* Full-bleed Ambient Auroras (matching site Apple-glass theme) */}
      <div className="aurora aurora-a w-[560px] h-[560px] -top-36 -left-36 opacity-45 pointer-events-none" />
      <div className="aurora aurora-b w-[500px] h-[500px] top-1/4 -right-36 opacity-35 pointer-events-none" />

      {/* HERO */}
      <section className="relative pt-10 md:pt-14 pb-8 px-5 sm:px-6 lg:px-10 max-w-[1140px] mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold text-xs tracking-wide uppercase mb-6">
            <BrandIcon brand="youtube" size={18} />
            Free AI Channel Audit
          </div>

          <h1 className="text-[34px] sm:text-[46px] md:text-[54px] display text-on-surface mb-4">
            A 30-day YouTube growth plan,{" "}
            <span className="gradient-text">built around your channel.</span>
          </h1>

          <p className="text-[16px] md:text-[18px] text-on-surface-variant leading-relaxed max-w-2xl mx-auto mb-7">
            Paste your YouTube channel link or @handle. AI analyzes your public uploads, titles, and packaging to generate an instant channel score and 30-day roadmap.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-[13.5px] text-on-surface-variant">
            {[
              { icon: "auto_awesome", text: "AI-powered channel analysis" },
              { icon: "schedule", text: "Ready in ~60 seconds" },
              { icon: "lock_open", text: "100% free · No password needed" },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">{b.icon}</span>
                {b.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* URL INPUT / ANALYZING */}
      {pageState !== "preview" && (
        <section className="px-5 sm:px-6 lg:px-10 pb-14 max-w-[1140px] mx-auto relative z-10">
          <div className="max-w-2xl mx-auto">
            {pageState === "input" && (
              <div className="card-glow spotlight rounded-[28px] p-7 sm:p-9 border border-white/80">
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-purple-500 text-white flex items-center justify-center shrink-0 shadow-md">
                    <span className="material-symbols-outlined text-[22px]">youtube_activity</span>
                  </div>
                  <div>
                    <h2 className="text-[18px] font-bold text-on-surface leading-tight">
                      Enter Your YouTube Channel URL or @Handle
                    </h2>
                    <p className="text-[13.5px] text-on-surface-variant">
                      AI scans your public uploads and gives you an honest breakdown
                    </p>
                  </div>
                </div>

                <form onSubmit={handleAnalyze} className="space-y-4">
                  <div>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary text-[20px]">
                        search
                      </span>
                      <input
                        type="text"
                        inputMode="url"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        required
                        placeholder="youtube.com/@yourchannel or @yourhandle"
                        value={channelUrl}
                        onChange={(e) => {
                          setChannelUrl(e.target.value);
                          setUrlError("");
                        }}
                        className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white/80 border border-black/[0.08] text-on-surface placeholder:text-on-surface-variant/45 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all text-sm font-medium"
                      />
                    </div>

                    {urlError && (
                      <p className="text-xs text-rose-600 flex items-center gap-1 mt-2 font-medium">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {urlError}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => setUrlTipOpen((p) => !p)}
                      className="flex items-center gap-1 text-xs text-primary/80 font-medium mt-2.5 hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">info</span>
                      How to find your channel link
                      <span
                        className={`material-symbols-outlined text-sm transition-transform duration-200 ${urlTipOpen ? "rotate-180" : ""}`}
                      >
                        expand_more
                      </span>
                    </button>

                    {urlTipOpen && (
                      <div className="mt-3 p-4 rounded-2xl bg-primary/[0.04] border border-primary/15 space-y-1.5">
                        {[
                          "Open YouTube and go to your channel page.",
                          "Copy the URL from your address bar (e.g. youtube.com/@yourchannel).",
                          "Or simply type your handle: @yourchannel",
                        ].map((tip, i) => (
                          <div key={i} className="flex gap-2 text-xs text-on-surface-variant">
                            <span className="text-primary font-bold">{i + 1}.</span>
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!channelUrl.trim()}
                    className="btn btn-glow w-full py-4 rounded-2xl font-bold text-[15px] inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                    Run Free AI Audit
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </button>

                  <p className="text-center text-xs text-on-surface-variant/70">
                    Public channel data only · No login or password required
                  </p>
                </form>
              </div>
            )}

            {pageState === "analyzing" && (
              <div className="card-glow spotlight rounded-[28px] p-8 sm:p-10 text-center border border-white/80">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-purple-500 text-white flex items-center justify-center mx-auto mb-5 shadow-lg">
                  <span className="material-symbols-outlined text-[28px] animate-pulse">auto_awesome</span>
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-1.5">
                  Analyzing Channel in Real Time
                </h3>
                <p className="text-sm text-on-surface-variant mb-6">
                  {ANALYSIS_STEPS[analysisStep]?.label}
                </p>

                <div className="w-full h-2 bg-primary/10 rounded-full overflow-hidden mb-6">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-purple-500 transition-all duration-700"
                    style={{ width: `${analysisProgress}%` }}
                  />
                </div>

                <div className="flex flex-wrap justify-center gap-2">
                  {ANALYSIS_STEPS.map((step, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full transition-all ${
                        i < analysisStep
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : i === analysisStep
                          ? "bg-primary/10 text-primary font-semibold"
                          : "bg-black/[0.04] text-on-surface-variant/50"
                      }`}
                    >
                      {i < analysisStep && <span className="material-symbols-outlined text-sm">check</span>}
                      {step.label.replace("…", "")}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* HOW IT WORKS */}
      {pageState !== "preview" && (
        <section className="py-10 md:py-14 px-5 sm:px-6 lg:px-10 max-w-[1140px] mx-auto relative z-10">
          <div className="text-center mb-10">
            <p className="eyebrow mb-2">How It Works</p>
            <h2 className="text-[28px] md:text-[38px] display text-on-surface">
              Three steps to your <span className="gradient-text">channel roadmap.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS.map((step) => (
              <div
                key={step.step}
                className="card-glow spotlight rounded-[24px] p-6 sm:p-7 text-center flex flex-col items-center relative"
              >
                <span className="absolute top-4 right-4 text-[12px] font-bold tracking-[0.14em] text-primary/45">
                  {step.step}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-purple-500 text-white flex items-center justify-center mb-4 shadow-md">
                  <span className="material-symbols-outlined text-[24px]">{step.icon}</span>
                </div>
                <h3 className="text-[18px] font-bold text-on-surface mb-2">{step.title}</h3>
                <p className="text-[14px] text-on-surface-variant leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* STRUCTURED AUDIT OUTPUT PREVIEW */}
      {pageState === "preview" && (
        <section className="py-8 md:py-12 px-5 sm:px-6 lg:px-10 max-w-[1040px] mx-auto relative z-10 space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-xs mb-3">
              <span className="material-symbols-outlined text-base">verified</span>
              AI Audit Complete
            </div>
            <h2 className="text-[26px] md:text-[38px] display text-on-surface mb-2">
              {inspectedChannel ? `Audit Report: ${inspectedChannel.name}` : "Your Channel Audit"}
            </h2>
            <p className="text-sm text-on-surface-variant max-w-xl mx-auto">
              Generated from your public uploads. Enter your email below to receive the full 30-day action plan.
            </p>
          </div>

          {/* 1. Channel Summary + Overall Score */}
          {inspectedChannel && (
            <div className="card-glow spotlight rounded-[28px] p-6 sm:p-8 border border-white/80 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b border-black/[0.06]">
                <div className="flex items-center gap-4 min-w-0">
                  {inspectedChannel.avatar ? (
                    <Image
                      src={inspectedChannel.avatar}
                      alt={inspectedChannel.name}
                      width={64}
                      height={64}
                      className="w-16 h-16 rounded-full object-cover ring-2 ring-white shadow-md shrink-0"
                      unoptimized
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl shrink-0">
                      YT
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="text-[20px] font-bold text-on-surface truncate">{inspectedChannel.name}</h3>
                    <p className="text-xs text-on-surface-variant font-mono mt-0.5">
                      {inspectedChannel.handle}
                      {inspectedChannel.subscriberCount ? ` · ${inspectedChannel.subscriberCount}` : ""}
                      {inspectedChannel.totalVideos ? ` · ${inspectedChannel.totalVideos}` : ""}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                        {inspectedChannel.recentVideos.length} Uploads Analyzed
                      </span>
                      {inspectedChannel.detectedTopics.slice(0, 4).map((topic) => (
                        <span
                          key={topic}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-black/[0.05] text-on-surface-variant"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {typeof inspectedChannel.overallScore === "number" && (
                  <div className="rounded-2xl bg-white/80 border border-primary/15 px-5 py-3.5 text-center shrink-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                      Overall Score
                    </p>
                    <p className="text-[32px] font-extrabold gradient-text leading-none mt-1">
                      {inspectedChannel.overallScore}
                      <span className="text-sm font-semibold text-on-surface-variant">/100</span>
                    </p>
                  </div>
                )}
              </div>

              {/* Top Recent Video */}
              {inspectedChannel.topVideo && (
                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/70 p-4 flex items-center justify-between gap-3 flex-wrap">
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-700">
                      Strongest Recent Video
                    </p>
                    <p className="text-sm font-semibold text-on-surface truncate mt-0.5">
                      &ldquo;{inspectedChannel.topVideo.title}&rdquo;
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-white px-3 py-1 rounded-full border border-emerald-200 shrink-0">
                    {inspectedChannel.topVideo.views.toLocaleString()} views
                  </span>
                </div>
              )}

              {/* 2. 5-Factor Breakdown */}
              {inspectedChannel.factors && inspectedChannel.factors.length > 0 ? (
                <div>
                  <p className="eyebrow mb-3">5-Factor Scorecard</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {inspectedChannel.factors.map((f) => {
                      const badgeColor =
                        f.status === "strong"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : f.status === "warning"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-rose-50 text-rose-700 border-rose-200";
                      const barColor =
                        f.status === "strong"
                          ? "bg-emerald-500"
                          : f.status === "warning"
                          ? "bg-amber-500"
                          : "bg-rose-500";
                      return (
                        <div
                          key={f.id}
                          className="rounded-2xl bg-white/75 border border-black/[0.06] p-4 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13.5px] font-bold text-on-surface">{f.label}</span>
                            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badgeColor}`}>
                              {f.score}/100
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-black/[0.06] rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${barColor}`} style={{ width: `${f.score}%` }} />
                          </div>
                          <p className="text-[11px] font-mono text-on-surface-variant">{f.metric}</p>
                          <p className="text-[12.5px] text-on-surface-variant leading-relaxed">{f.insight}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                inspectedChannel.packagingNotes.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="eyebrow mb-2">Packaging Notes</p>
                    {inspectedChannel.packagingNotes.map((note, idx) => (
                      <p key={idx} className="text-xs text-on-surface-variant flex items-start gap-1.5">
                        <span className="material-symbols-outlined text-xs text-primary mt-0.5">arrow_right</span>
                        {note}
                      </p>
                    ))}
                  </div>
                )
              )}
            </div>
          )}

          {/* 3. Priority Fix + Email Capture */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Day 1 Priority + Teaser */}
            <div className="lg:col-span-7 space-y-4">
              <div className="glass-card rounded-[24px] p-6 border border-white/80 space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                    Day 1 · Top Priority Fix
                  </span>
                  <span className="text-xs text-on-surface-variant">AI Recommendation</span>
                </div>

                <div className="rounded-xl p-4 bg-primary/[0.04] border-l-[3px] border-primary">
                  <p className="text-[11px] font-bold text-primary uppercase tracking-wider mb-1">
                    {weakestFactor
                      ? `${weakestFactor.label} (${weakestFactor.score}/100)`
                      : latestUploadTitle
                      ? `Latest upload: "${latestUploadTitle.slice(0, 48)}..."`
                      : "Opening Hook & Retention"}
                  </p>
                  <p className="text-sm font-medium text-on-surface leading-relaxed">
                    {weakestFactor
                      ? weakestFactor.insight
                      : "Cut the intro warmup and deliver the title's promise within the first 15–30 seconds to lift early retention."}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl bg-white/70 border border-black/[0.06] p-3.5">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                      Day 7 · Packaging Test
                    </p>
                    <p className="text-xs font-semibold text-on-surface line-clamp-2">
                      {secondUploadTitle
                        ? `Title & thumbnail variations for "${secondUploadTitle.slice(0, 38)}..."`
                        : "3 high-CTR title + thumbnail pairings for your next upload"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/70 border border-black/[0.06] p-3.5">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                      Days 14–30 · Full Roadmap
                    </p>
                    <p className="text-xs font-semibold text-on-surface line-clamp-2">
                      Topic calendar, hook scripts, and Shorts bridge strategy
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Send Plan to Email */}
            <div className="lg:col-span-5">
              {emailState === "sent" ? (
                <div className="card-glow spotlight rounded-[24px] p-6 text-center border border-emerald-200 bg-emerald-50/50">
                  <span className="material-symbols-outlined text-4xl text-emerald-500 mb-2 block">
                    check_circle
                  </span>
                  <h3 className="font-bold text-on-surface mb-1">
                    {sentMode === "plan" ? "Check your inbox" : "Request received"}
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    Your 30-day roadmap is on its way to <strong>{email}</strong>.
                  </p>
                </div>
              ) : (
                <div className="card-glow spotlight rounded-[24px] p-6 border border-primary/20">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-primary text-xl">mark_email_read</span>
                    <h3 className="font-bold text-on-surface text-base">
                      Send the full 30-day plan
                    </h3>
                  </div>
                  <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                    Get all 30 days—title ideas, hook outlines, and packaging fixes—emailed to you free.
                  </p>
                  <form onSubmit={handleEmailSubmit} className="space-y-3">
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
                      id="plan-email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-black/[0.08] text-on-surface placeholder:text-on-surface-variant/45 focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={emailState === "sending"}
                      className="btn btn-glow w-full py-3 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-1.5 disabled:opacity-60"
                    >
                      {emailState === "sending" ? "Sending..." : "Email My 30-Day Plan"}
                      <span className="material-symbols-outlined text-base">send</span>
                    </button>
                  </form>
                  {emailError && (
                    <p role="alert" className="text-xs text-rose-600 mt-2.5 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {emailError}
                    </p>
                  )}
                  <p className="text-[11px] text-on-surface-variant/70 mt-2.5 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">lock</span>
                    No spam. Only your audit and roadmap.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 4. Optional Human Review CTA */}
          <div className="card-glow spotlight rounded-[28px] p-7 sm:p-9 text-center max-w-2xl mx-auto border border-white/80">
            <h3 className="text-xl md:text-2xl font-bold text-on-surface mb-2">
              Want a personal review from Anuj?
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6 max-w-lg mx-auto">
              Book a free 20-minute call if you want me to look at your YouTube Studio retention graphs and discuss editing or channel management.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact" className="btn btn-glow text-sm">
                Book a Strategy Call
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
              <Link href="/case-studies" className="btn btn-secondary text-sm">
                View Case Studies
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* FAQS */}
      <section className="py-12 md:py-16 px-5 sm:px-6 lg:px-10 max-w-[800px] mx-auto relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold text-on-surface text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="glass-card rounded-2xl p-5 border border-white/80">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between text-left font-semibold text-on-surface text-sm gap-4"
              >
                {faq.q}
                <span className={`material-symbols-outlined text-base text-primary transition-transform shrink-0 ${openFaq === i ? "rotate-180" : ""}`}>
                  expand_more
                </span>
              </button>
              {openFaq === i && (
                <p className="mt-3 text-sm text-on-surface-variant leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
