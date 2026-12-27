"use client";

import React, { useEffect, useState } from "react";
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

const GOALS = [
  { id: "views", label: "More Views & Subscribers", icon: "trending_up" },
  { id: "leads", label: "Inbound Leads & Clients", icon: "ads_click" },
  { id: "ctr", label: "Higher CTR & Thumbnails", icon: "imagesmode" },
  { id: "shorts", label: "Scale Shorts & Reels", icon: "bolt" },
] as const;

type GoalId = (typeof GOALS)[number]["id"];

function getGoalPlaybook(goal: GoalId, channelName: string, topic?: string, latestTitle?: string) {
  const niche = topic ? `#${topic}` : "your niche";
  if (goal === "leads") {
    return {
      title: `Client Acquisition Playbook for ${channelName}`,
      summary: `Turn ${niche} viewers into booked calls by pairing problem-aware tutorials with a clear mid-roll & pinned-comment CTA.`,
      actions: [
        "Open every tutorial with the exact business outcome your ideal client wants.",
        "Add a 15-second mid-roll bridge pointing to a free resource or booking link.",
        "Pin a comment on your top 5 videos linking to your calendar or lead magnet.",
      ],
    };
  }
  if (goal === "ctr") {
    return {
      title: `CTR & Packaging Upgrade for ${channelName}`,
      summary: latestTitle
        ? `Tighten curiosity gaps on uploads like "${latestTitle.slice(0, 42)}..." so viewers immediately feel the stakes before clicking.`
        : `Pair 3-word visual thumbnails with outcome-driven titles to lift browse & suggested click-through rate.`,
      actions: [
        "Keep thumbnail text to 2–4 high-contrast words that complement—not repeat—the title.",
        "Test 2 thumbnail concepts per upload using YouTube's Test & Compare feature.",
        "Front-load numbers, timeframes, or clear contrasts in the first 45 characters of your title.",
      ],
    };
  }
  if (goal === "shorts") {
    return {
      title: `Shorts & Multi-Platform System for ${channelName}`,
      summary: `Extract 3–4 punchy vertical clips from every long-form upload in ${niche} to feed YouTube Shorts, Instagram Reels, and LinkedIn.`,
      actions: [
        "Start every Short with a 2-second visual or spoken pattern interrupt—never a greeting.",
        "Use clean kinetic captions and tight 1.5-second pacing cuts to hold 80%+ retention.",
        "Link each Short back to the full long-form episode via Related Video.",
      ],
    };
  }
  return {
    title: `Audience & Algorithm Momentum for ${channelName}`,
    summary: `Double down on proven ${niche} topics and eliminate early 30-second intro drop-off to trigger wider browse recommendations.`,
    actions: [
      "Deliver on the title's promise within the first 20 seconds—skip channel intros.",
      "Repeat formats from your top-performing recent uploads with fresh angles.",
      "Maintain a predictable weekly upload cadence with cohesive packaging.",
    ],
  };
}

export default function YouTubeFunnelPage() {
  const [channelUrl, setChannelUrl] = useState("");
  const [selectedGoal, setSelectedGoal] = useState<GoalId>("views");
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
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [inspectedChannel, setInspectedChannel] = useState<InspectedChannel | null>(null);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("channel");
    if (param) setChannelUrl(param);
  }, []);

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
  const sortedFactors = inspectedChannel?.factors?.length
    ? [...inspectedChannel.factors].sort((a, b) => a.score - b.score)
    : [];
  const weakestFactor = sortedFactors[0] ?? null;
  const strongFactors = sortedFactors.filter((f) => f.score >= 75);
  const bottleneckFactors = sortedFactors.filter((f) => f.score < 75);
  const videosWithViews = (inspectedChannel?.recentVideos ?? []).filter(
    (v) => typeof v.views === "number"
  );
  const sortedVideosByViews = [...videosWithViews].sort(
    (a, b) => (b.views ?? 0) - (a.views ?? 0)
  );
  const bestVideo = sortedVideosByViews[0] ?? inspectedChannel?.topVideo ?? null;
  const lowestVideo =
    sortedVideosByViews.length > 1
      ? sortedVideosByViews[sortedVideosByViews.length - 1]
      : null;

  const overallGrade =
    typeof inspectedChannel?.overallScore === "number"
      ? inspectedChannel.overallScore >= 90
        ? "A"
        : inspectedChannel.overallScore >= 82
        ? "B+"
        : inspectedChannel.overallScore >= 74
        ? "B"
        : inspectedChannel.overallScore >= 65
        ? "C+"
        : "C"
      : "—";

  const goalPlaybook = inspectedChannel
    ? getGoalPlaybook(
        selectedGoal,
        inspectedChannel.name,
        inspectedChannel.detectedTopics?.[0],
        latestUploadTitle
      )
    : null;

  const handleCopySummary = () => {
    if (!inspectedChannel) return;
    const lines = [
      `YouTube Channel Audit: ${inspectedChannel.name} (${inspectedChannel.handle})`,
      typeof inspectedChannel.overallScore === "number"
        ? `Overall Score: ${inspectedChannel.overallScore}/100`
        : "",
      `Focus Goal: ${GOALS.find((g) => g.id === selectedGoal)?.label}`,
      weakestFactor
        ? `Priority #1 Fix: ${weakestFactor.label} (${weakestFactor.score}/100) — ${weakestFactor.insight}`
        : "",
      goalPlaybook ? `Next Steps:\n- ${goalPlaybook.actions.join("\n- ")}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    navigator.clipboard?.writeText(lines).then(() => {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    });
  };

  return (
    <div className="relative overflow-hidden min-h-screen w-full">
      {/* Full-bleed Ambient Auroras (matching site Apple-glass theme) */}
      <div className="aurora aurora-a w-[560px] h-[560px] -top-36 -left-36 opacity-45 pointer-events-none print:hidden" />
      <div className="aurora aurora-b w-[500px] h-[500px] top-1/4 -right-36 opacity-35 pointer-events-none print:hidden" />

      {/* HERO */}
      <section className="relative pt-10 md:pt-14 pb-8 px-5 sm:px-6 lg:px-10 max-w-[1140px] mx-auto print:hidden">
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

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2.5">
                      What is your #1 goal right now?
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {GOALS.map((g) => {
                        const active = selectedGoal === g.id;
                        return (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => setSelectedGoal(g.id)}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all ${
                              active
                                ? "bg-primary/10 text-primary border-primary/40 shadow-sm"
                                : "bg-white/70 text-on-surface-variant border-black/[0.08] hover:border-primary/30"
                            }`}
                          >
                            <span className="material-symbols-outlined text-[16px] shrink-0">{g.icon}</span>
                            <span className="truncate">{g.label}</span>
                          </button>
                        );
                      })}
                    </div>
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
            <p className="text-sm text-on-surface-variant max-w-xl mx-auto mb-4">
              Tailored to your goal (<strong>{GOALS.find((g) => g.id === selectedGoal)?.label}</strong>) using your public uploads.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold py-2 px-4 transition-colors"
              >
                <span className="material-symbols-outlined text-[15px]">picture_as_pdf</span>
                Save as PDF
              </button>
              <button
                type="button"
                onClick={handleCopySummary}
                className="btn btn-secondary text-xs py-2 px-4 inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[15px]">
                  {copiedSummary ? "check" : "content_copy"}
                </span>
                {copiedSummary ? "Copied Summary" : "Copy Audit Summary"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPageState("input");
                  setInspectedChannel(null);
                  setEmailState("idle");
                }}
                className="text-xs font-semibold text-primary hover:underline px-3 py-2"
              >
                Audit another channel
              </button>
            </div>
          </div>

          {/* 1. Structured PDF-Style Channel Audit Report */}
          {inspectedChannel && (
            <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print:border-0 print:shadow-none">
              {/* Document Header */}
              <div className="px-6 sm:px-8 py-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-slate-50/70">
                <div className="flex items-center gap-4 min-w-0">
                  {inspectedChannel.avatar ? (
                    <Image
                      src={inspectedChannel.avatar}
                      alt={inspectedChannel.name}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-full object-cover border border-slate-200 shrink-0"
                      unoptimized
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-lg shrink-0">
                      YT
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-widest text-primary">
                      YouTube Channel Audit Report
                    </p>
                    <h3 className="text-[20px] font-bold text-slate-900 truncate mt-0.5">
                      {inspectedChannel.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">
                      {inspectedChannel.handle}
                      {inspectedChannel.subscriberCount ? ` · ${inspectedChannel.subscriberCount}` : ""}
                      {inspectedChannel.totalVideos ? ` · ${inspectedChannel.totalVideos}` : ""}
                      {` · ${inspectedChannel.recentVideos.length} recent uploads`}
                    </p>
                  </div>
                </div>

                {typeof inspectedChannel.overallScore === "number" && (
                  <div className="rounded-xl bg-white border border-slate-200 px-5 py-3 text-center shrink-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Channel Rating
                    </p>
                    <p className="text-[28px] font-extrabold text-slate-900 leading-none mt-1">
                      {inspectedChannel.overallScore}
                      <span className="text-xs font-semibold text-slate-400">/100</span>
                    </p>
                    <p className="text-[11px] font-bold text-primary mt-1">Grade {overallGrade}</p>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 space-y-7">
                {/* Honest Verdict: Only What Matters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-200 border-l-[3px] border-l-emerald-600 bg-slate-50/50 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2">
                      What&apos;s Already Working
                    </p>
                    {strongFactors.length > 0 ? (
                      <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                        {strongFactors.map((f) => (
                          <li key={f.id}>
                            <strong className="text-slate-900">
                              {f.label} ({f.score}/100):
                            </strong>{" "}
                            {f.insight}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {bestVideo
                          ? `Your strongest recent signal is "${bestVideo.title}" (${(bestVideo.views ?? 0).toLocaleString()} views). Double down on this angle.`
                          : "Consistent topic presence across your recent uploads."}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-slate-200 border-l-[3px] border-l-rose-600 bg-slate-50/50 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-rose-700 mb-2">
                      What Actually Needs Fixing
                    </p>
                    {bottleneckFactors.length > 0 ? (
                      <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                        {bottleneckFactors.slice(0, 3).map((f) => (
                          <li key={f.id}>
                            <strong className="text-slate-900">
                              {f.label} ({f.score}/100):
                            </strong>{" "}
                            {f.insight}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {weakestFactor
                          ? `No major red flags. Your highest-upside lever is ${weakestFactor.label} (${weakestFactor.score}/100): ${weakestFactor.insight}`
                          : "Fundamentals are solid — focus on thumbnail contrast testing for higher browse CTR."}
                      </p>
                    )}
                  </div>
                </div>

                {/* Real Upload Performance Spread */}
                {bestVideo && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                      Recent Upload Performance Spread
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-white border border-slate-200 rounded-lg p-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                          Top Performer
                        </span>
                        <p className="text-xs font-semibold text-slate-900 mt-0.5 line-clamp-2">
                          &ldquo;{bestVideo.title}&rdquo;
                        </p>
                        {typeof bestVideo.views === "number" && (
                          <p className="text-[11px] font-mono text-slate-500 mt-1">
                            {bestVideo.views.toLocaleString()} views
                          </p>
                        )}
                      </div>
                      {lowestVideo && lowestVideo.title !== bestVideo.title && (
                        <div className="bg-white border border-slate-200 rounded-lg p-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                            Lowest Recent
                          </span>
                          <p className="text-xs font-semibold text-slate-900 mt-0.5 line-clamp-2">
                            &ldquo;{lowestVideo.title}&rdquo;
                          </p>
                          {typeof lowestVideo.views === "number" && (
                            <p className="text-[11px] font-mono text-slate-500 mt-1">
                              {lowestVideo.views.toLocaleString()} views
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 2. Structured Scorecard Table */}
                {inspectedChannel.factors && inspectedChannel.factors.length > 0 ? (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Detailed Factor Ratings
                    </p>
                    <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200">
                      {inspectedChannel.factors.map((f) => {
                        const badgeColor =
                          f.score >= 75
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : f.score >= 55
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : "bg-rose-50 text-rose-700 border-rose-200";
                        const barColor =
                          f.score >= 75
                            ? "bg-emerald-600"
                            : f.score >= 55
                            ? "bg-amber-500"
                            : "bg-rose-600";
                        return (
                          <div
                            key={f.id}
                            className="p-4 bg-white grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
                          >
                            <div className="md:col-span-4">
                              <div className="flex items-center justify-between md:justify-start gap-2">
                                <span className="text-sm font-bold text-slate-900">{f.label}</span>
                                <span
                                  className={`text-[11px] font-bold px-2 py-0.5 rounded border ${badgeColor}`}
                                >
                                  {f.score}/100
                                </span>
                              </div>
                              <p className="text-[11px] font-mono text-slate-500 mt-1">{f.metric}</p>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-2">
                                <div
                                  className={`h-full rounded-full ${barColor}`}
                                  style={{ width: `${f.score}%` }}
                                />
                              </div>
                            </div>
                            <p className="md:col-span-8 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                              {f.insight}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  inspectedChannel.packagingNotes.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Packaging Notes
                      </p>
                      {inspectedChannel.packagingNotes.map((note, idx) => (
                        <p key={idx} className="text-xs text-slate-700 flex items-start gap-1.5">
                          <span className="material-symbols-outlined text-xs text-primary mt-0.5">
                            arrow_right
                          </span>
                          {note}
                        </p>
                      ))}
                    </div>
                  )
                )}

                {/* Goal-Aligned Next Steps */}
                {goalPlaybook && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        {goalPlaybook.title}
                      </p>
                      <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded bg-white text-slate-700 border border-slate-200">
                        Goal Focus
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{goalPlaybook.summary}</p>
                    <ul className="space-y-1.5 pt-1">
                      {goalPlaybook.actions.map((act) => (
                        <li key={act} className="flex items-start gap-2 text-xs text-slate-800">
                          <span className="material-symbols-outlined text-primary text-[15px] mt-0.5 shrink-0">
                            check_circle
                          </span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          )}

          {/* 3. Priority Fix + Email Capture */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start print:hidden">
            {/* Left: #1 Priority Fix */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-900 bg-slate-100 px-3 py-1 rounded">
                    #1 Bottleneck to Fix Next
                  </span>
                  <span className="text-xs text-slate-500">Channel-Specific Priority</span>
                </div>

                <div className="rounded-xl p-4 bg-slate-50 border-l-[3px] border-primary">
                  <p className="text-[11px] font-bold text-primary uppercase tracking-wider mb-1">
                    {weakestFactor
                      ? `${weakestFactor.label} (${weakestFactor.score}/100)`
                      : latestUploadTitle
                      ? `Latest upload: "${latestUploadTitle.slice(0, 48)}..."`
                      : "Opening Hook & Retention"}
                  </p>
                  <p className="text-sm font-medium text-slate-900 leading-relaxed">
                    {weakestFactor
                      ? weakestFactor.insight
                      : "Cut the intro warmup and deliver the title's promise within the first 15–30 seconds to lift early retention."}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Want the full breakdown, recent upload spread, title rewrites, and prioritized action plan in your inbox? Send the report on the right or click <strong>Save as PDF</strong> above.
                </p>
              </div>
            </div>

            {/* Right: Send Report to Email */}
            <div className="lg:col-span-5">
              {emailState === "sent" ? (
                <div className="bg-white rounded-2xl p-6 text-center border border-emerald-200 shadow-sm">
                  <span className="material-symbols-outlined text-4xl text-emerald-600 mb-2 block">
                    check_circle
                  </span>
                  <h3 className="font-bold text-slate-900 mb-1">
                    {sentMode === "plan" ? "Report sent" : "Request received"}
                  </h3>
                  <p className="text-sm text-slate-600">
                    Your structured audit report is on its way to <strong>{email}</strong>.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <Link
                      href="/resources"
                      className="inline-flex items-center gap-1.5 bg-primary text-white font-semibold px-4 py-2 rounded-xl text-xs hover:bg-primary/90 transition-all"
                    >
                      <span className="material-symbols-outlined text-sm">menu_book</span>
                      Open Creator Resources
                    </Link>
                    <a
                      href="/resources/anuj-youtube-growth-playbook.pdf"
                      download="Anuj-Mishra-YouTube-Growth-Playbook.pdf"
                      className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-800 font-semibold px-4 py-2 rounded-xl text-xs border border-slate-200 hover:bg-slate-200/70 transition-all"
                    >
                      <span className="material-symbols-outlined text-sm">download</span>
                      Download PDF Guide
                    </a>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-primary text-xl">mark_email_read</span>
                    <h3 className="font-bold text-slate-900 text-base">
                      Email the Full Audit Report
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                    Get the complete scorecard, title rewrites, and priority action plan formatted cleanly in your inbox.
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
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={emailState === "sending"}
                      className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-1.5 disabled:opacity-60 transition-colors"
                    >
                      {emailState === "sending" ? "Sending..." : "Send Audit Report"}
                      <span className="material-symbols-outlined text-base">send</span>
                    </button>
                  </form>
                  {emailError && (
                    <p role="alert" className="text-xs text-rose-600 mt-2.5 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {emailError}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-500 mt-2.5 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">lock</span>
                    No spam. Only your audit report.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 4. Optional Human Review CTA */}
          <div className="bg-white rounded-2xl p-7 sm:p-9 text-center max-w-2xl mx-auto border border-slate-200 shadow-sm print:hidden">
            <h3 className="text-xl md:text-2xl font-bold text-on-surface mb-2">
              Want a personal review from Anuj?
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6 max-w-lg mx-auto">
              Book a free 20-minute call if you want me to look at your YouTube Studio retention graphs and discuss editing or channel management.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/book" className="btn btn-glow text-sm">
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
      <section className="py-12 md:py-16 px-5 sm:px-6 lg:px-10 max-w-[800px] mx-auto relative z-10 print:hidden">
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
