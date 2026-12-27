import type { Metadata } from "next";
import SavingsCalculator from "./SavingsCalculator";
import { PricingGrid, SampleEditButton } from "./LaunchToastButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Editing System | Anuj Mishra",
  description:
    "Your own video editor. One-time investment. Turn raw footage into long-form, Shorts, and branded edits with Claude.",
  robots: {
    index: false,
    follow: false,
  },
};

const FAQ_ITEMS: { q: string; content: React.ReactNode }[] = [
  {
    q: "Will it work on my computer?",
    content: (
      <p>
        You need a Mac with an Apple chip (M1 or newer), macOS 13 or later, and a paid Claude plan. 16 GB of memory is best. It is not ready for Windows yet, and it does not run on a phone or tablet.
      </p>
    ),
  },
  {
    q: "What exactly do I get?",
    content: (
      <ul className="list-disc pl-5 space-y-1.5">
        <li>A setup skill that checks your Mac and installs the free tools it needs</li>
        <li>A brand skill that stores your logo, colours, font and caption style</li>
        <li>The editing skill: cuts, titles, captions, graphics and sound</li>
        <li>A Shorts skill that turns long videos into vertical clips</li>
        <li>Ready prompts and a practice clip</li>
      </ul>
    ),
  },
  {
    q: "Do I need to know how to code or edit?",
    content: (
      <p>
        No. You paste a prompt, watch the result and ask for changes in plain words. If installing software worries you, choose a setup call.
      </p>
    ),
  },
  {
    q: "Is the first version perfect?",
    content: (
      <p>
        Not always. Treat it like a first cut from an editor. You will usually ask for a few changes.
      </p>
    ),
  },
  {
    q: "What videos is it best for?",
    content: (
      <p>
        People talking: founder videos, talks, podcasts, tutorials and the Shorts cut from them. Films, music videos and multi-camera shoots still need a human editor.
      </p>
    ),
  },
  {
    q: "Is my footage uploaded anywhere?",
    content: (
      <p>
        The video is edited on your Mac. The transcript and some still frames go to Claude so it can decide what to cut.
      </p>
    ),
  },
  {
    q: "I am an editor. Can I use it for clients?",
    content: (
      <p>
        Yes. Use it on as many client videos as you like. You can&apos;t resell or share the system itself.
      </p>
    ),
  },
  {
    q: "What if it doesn't work for me?",
    content: (
      <p>
        The System: a refund within 14 days if it will not run on a supported Mac and I can&apos;t fix it. Setup calls: a full refund if we can&apos;t get an edited video from your footage.
      </p>
    ),
  },
];

export default function EditingSystemPage() {
  return (
    <div
      className="relative text-on-surface overflow-x-clip"
      style={{
        background:
          "linear-gradient(180deg, #f6f4ff 0%, #ffffff 22%, #f8f6ff 55%, #ffffff 80%, #f5f2ff 100%)",
      }}
    >
      {/* 1. Hero — crisp 2-line H1 + Claude sideways workflow diagram */}
      <section className="relative pt-10 sm:pt-14 pb-12 sm:pb-16 px-5 sm:px-6 lg:px-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="aurora aurora-a w-[520px] h-[520px] -top-48 -left-40 opacity-35"
        />
        <div
          aria-hidden="true"
          className="aurora aurora-b w-[460px] h-[460px] top-12 -right-36 opacity-35"
        />

        <div className="relative z-10 max-w-[1160px] mx-auto text-center">
          <span className="eyebrow mb-3">Built from 500+ edits</span>
          <h1 className="display text-[36px] sm:text-[54px] lg:text-[70px] text-on-surface leading-[1.08] mx-auto">
            Your own video editor.
            <br />
            <span className="gradient-text">One-time investment.</span>
          </h1>
          <p className="text-[17px] sm:text-[19.5px] leading-[1.45] text-on-surface-variant max-w-[33em] mx-auto mt-5">
            Drop in raw footage. Claude runs my editing skill and outputs long-form, Shorts, and branded cuts in minutes.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-7">
            <a
              href="#price"
              className="btn btn-glow min-h-[52px] px-7 text-[15.5px] font-semibold"
            >
              See plans (from $199)
            </a>
            <a
              href="#free"
              className="btn btn-secondary min-h-[52px] px-7 text-[15.5px] font-semibold"
            >
              Get a free 1-minute test edit
            </a>
          </div>

          <p className="text-[13.5px] font-medium text-on-surface-variant mt-4">
            No monthly retainer &middot; Own it for life &middot; 14-day setup guarantee
          </p>

          {/* Horizontal Claude + Dotted Arrow Workflow Visual */}
          <div className="max-w-[1060px] mx-auto mt-10 sm:mt-12 glass-card rounded-[28px] p-6 sm:p-9 lg:p-10 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.15fr_auto_1.15fr] gap-5 lg:gap-4 items-center">
              {/* Step 1: Raw Footage */}
              <div className="rounded-2xl bg-white/85 border border-primary/15 p-5 text-center shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                  <span className="material-symbols-outlined text-2xl">videocam</span>
                </div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Input
                </p>
                <h2 className="text-[16px] font-bold text-on-surface mt-0.5">
                  Raw Footage
                </h2>
                <p className="text-[13px] text-on-surface-variant mt-1">
                  Talking head, podcast, or Loom recording
                </p>
              </div>

              {/* Dotted Arrow 1 */}
              <div className="flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
                <div className="hidden lg:flex items-center w-14">
                  <div className="w-full border-t-2 border-dotted border-primary/50" />
                  <span className="material-symbols-outlined text-primary text-lg -ml-2">arrow_forward</span>
                </div>
                <span className="material-symbols-outlined text-primary text-xl lg:hidden">arrow_downward</span>
              </div>

              {/* Step 2: Big Claude Icon + My Editing Skill */}
              <div
                className="rounded-2xl p-6 text-center text-white shadow-[0_24px_50px_-20px_rgba(73,54,230,0.65)] border border-white/20"
                style={{
                  background: "linear-gradient(145deg, #4936e6 0%, #6545ec 55%, #8b5cf6 100%)",
                }}
              >
                <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center mx-auto mb-3.5 shadow-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/editing-system/claude.svg"
                    alt="Claude"
                    width={38}
                    height={38}
                    className="w-9 h-9"
                  />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                  Engine
                </p>
                <h2 className="text-[18px] font-bold mt-0.5">
                  Claude + My Editing Skill
                </h2>
                <p className="text-[13px] text-white/85 mt-1">
                  Cuts dead air, adds punch-ins, sound &amp; brand style
                </p>
              </div>

              {/* Dotted Arrow 2 */}
              <div className="flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
                <div className="hidden lg:flex items-center w-14">
                  <div className="w-full border-t-2 border-dotted border-primary/50" />
                  <span className="material-symbols-outlined text-primary text-lg -ml-2">arrow_forward</span>
                </div>
                <span className="material-symbols-outlined text-primary text-xl lg:hidden">arrow_downward</span>
              </div>

              {/* Step 3: Output Variants */}
              <div className="space-y-2.5">
                {[
                  {
                    icon: "smart_display",
                    title: "Long-Form YouTube",
                    desc: "Tight pacing, punch-ins, clean audio",
                  },
                  {
                    icon: "smartphone",
                    title: "Short-Form & Reels",
                    desc: "Vertical 9:16 cuts with captions",
                  },
                  {
                    icon: "palette",
                    title: "Your Brand Variants",
                    desc: "Custom fonts, colors, and logo baked in",
                  },
                ].map((out) => (
                  <div
                    key={out.title}
                    className="rounded-xl bg-white/90 border border-primary/15 px-4 py-3 flex items-center gap-3 shadow-sm"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-lg">{out.icon}</span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[14px] font-bold text-on-surface leading-tight">
                        {out.title}
                      </h3>
                      <p className="text-[12px] text-on-surface-variant leading-snug">
                        {out.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pricing + ROI Calculator (Front and Center, zero blockers) */}
      <section
        id="price"
        className="relative py-12 sm:py-16 px-5 sm:px-6 lg:px-10 scroll-mt-20 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="aurora aurora-a w-[460px] h-[460px] top-16 -right-40 opacity-25"
        />
        <div className="relative z-10 max-w-[1160px] mx-auto text-center">
          <h2 className="display text-[32px] sm:text-[44px] lg:text-[54px] text-on-surface">
            A one-time investment. <span className="gradient-text">Yours for life.</span>
          </h2>
          <p className="text-[17px] sm:text-[19px] text-on-surface-variant max-w-[34em] mx-auto mt-3">
            Stop paying monthly editing retainers. Your only ongoing cost is your own Claude plan (from $20/mo).
          </p>

          <div className="max-w-[980px] mx-auto mt-8 sm:mt-10">
            <SavingsCalculator />
          </div>

          <PricingGrid />

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-on-surface-variant">
            <span>Works on any 2020+ Mac (M1 or newer)</span>
            <span>&middot;</span>
            <span>No coding required</span>
            <span>&middot;</span>
            <span>14-day refund if setup fails</span>
          </div>
        </div>
      </section>

      {/* 3. Backed by Human Support + Compact Deliverables */}
      <section className="py-8 sm:py-12 px-5 sm:px-6 lg:px-10">
        <div className="max-w-[1060px] mx-auto glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/editing-system/anuj.jpg"
              alt="Anuj Mishra"
              width={56}
              height={56}
              className="w-14 h-14 rounded-full object-cover ring-2 ring-white shadow-md shrink-0"
            />
            <div>
              <h3 className="text-[17px] font-bold text-on-surface">
                Every plan includes the full skill set + direct support
              </h3>
              <p className="text-[14px] text-on-surface-variant mt-1">
                Setup skill, brand style skill, long-form + Shorts skills, ready prompts, and 1-on-1 setup help from Anuj Mishra on setup tiers.
              </p>
            </div>
          </div>
          <a
            href="#price"
            className="btn btn-glow px-6 py-3 text-[14px] font-semibold shrink-0"
          >
            Choose a plan
          </a>
        </div>
      </section>

      {/* 4. Free 1-minute sample edit */}
      <section
        id="free"
        className="py-10 sm:py-14 px-5 sm:px-6 lg:px-10 scroll-mt-20"
      >
        <div className="max-w-[1060px] mx-auto">
          <div className="cta-card px-6 py-8 sm:p-11 lg:p-12 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <div className="relative z-10">
              <h2 className="display text-[28px] sm:text-[38px] lg:text-[44px] text-on-surface">
                Want to test it on your own footage first?
              </h2>
              <p className="text-[16.5px] sm:text-[18px] leading-[1.45] text-[#3a3554] mt-3 max-w-[28em]">
                Send me 60 seconds of raw video. I&apos;ll run it through the system and send back the finished cut so you can judge the quality with zero risk.
              </p>
              <div className="mt-6">
                <SampleEditButton label="Send my raw clip" />
              </div>
            </div>

            <div className="relative z-10 grid gap-3">
              {[
                { step: "1", text: "Send 1 minute of your raw clip" },
                { step: "2", text: "We run it through Claude + the editing skill" },
                { step: "3", text: "You get the finished cut back, free" },
              ].map((s) => (
                <div
                  key={s.step}
                  className="bg-white/85 backdrop-blur-sm rounded-2xl px-4 py-3.5 border border-white flex items-center gap-3 shadow-sm"
                >
                  <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {s.step}
                  </span>
                  <span className="text-[14px] font-semibold text-on-surface">{s.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section
        id="more"
        className="py-12 sm:py-16 px-5 sm:px-6 lg:px-10"
      >
        <div className="max-w-[840px] mx-auto text-center">
          <h2 className="display text-[32px] sm:text-[44px] lg:text-[50px] text-on-surface">
            Before you buy
          </h2>

          <div className="mt-8 sm:mt-10 space-y-3 text-left">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group glass-card rounded-2xl overflow-hidden"
              >
                <summary className="relative z-10 cursor-pointer list-none px-5 sm:px-6 py-4 sm:py-5 text-[16.5px] sm:text-[18px] font-semibold tracking-[-0.01em] text-on-surface flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-[24px] leading-none font-normal text-primary shrink-0 group-open:hidden"
                  >
                    +
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[24px] leading-none font-normal text-primary shrink-0 hidden group-open:inline"
                  >
                    &minus;
                  </span>
                </summary>
                <div className="relative z-10 px-5 sm:px-6 pb-5 pt-1 text-[15.5px] leading-relaxed text-on-surface-variant border-t border-primary/10">
                  {item.content}
                </div>
              </details>
            ))}
          </div>

          <p className="text-[13px] text-on-surface-variant mt-12">
            Not affiliated with Anthropic. Claude is a trademark of Anthropic.
          </p>
        </div>
      </section>
    </div>
  );
}
