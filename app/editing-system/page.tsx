import type { Metadata } from "next";
import Link from "next/link";
import BeforeAfterGallery from "./BeforeAfterGallery";
import PipelineShowcase from "./PipelineShowcase";
import SavingsCalculator from "./SavingsCalculator";
import { PricingGrid, SampleEditButton } from "./LaunchToastButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AI Editing System | Anuj Mishra",
  description:
    "Your own video editor, running in Claude on your Mac. Turn raw footage into long-form, Shorts, and branded first cuts — or book a call and I'll build your custom skill with you.",
  alternates: { canonical: "/editing-system" },
  robots: {
    index: true,
    follow: true,
  },
};

const PROOF_QUOTES = [
  {
    name: "Victor Chan",
    role: "Founder, Launch Excel",
    photo: "/testimonials/victor-chan.jpg",
    quote:
      "Anuj has been a game-changer for my video production, handling both long-form YouTube edits and sales-page VSLs with excellent results.",
  },
  {
    name: "Dr. Maurice Maurer",
    role: "Founder, Training Scientists",
    photo: "/testimonials/maurice-maurer.jpg",
    quote:
      "He did an excellent job, always responds very quickly and produces great results.",
  },
  {
    name: "Ross Zeiger",
    role: "Founder, Descript Mastery",
    photo: "/testimonials/ross-zeiger.jpg",
    quote: "Anuj is great! Professional, fast, and easy to work with.",
  },
];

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
        No. You paste a prompt, watch the result and ask for changes in plain words. If installing software worries you, choose a setup call and I&apos;ll build it with you live.
      </p>
    ),
  },
  {
    q: "Is the first version perfect?",
    content: (
      <p>
        Not always. Treat it like a strong first cut from an editor — you&apos;ll usually ask for a few quick tweaks in plain English before exporting.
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
          "linear-gradient(180deg, #f6f4ff 0%, #ffffff 20%, #f8f6ff 52%, #ffffff 78%, #f5f2ff 100%)",
      }}
    >
      {/* 1. Hero — crisp 2-line H1, Book a Call primary CTA, Claude workflow diagram */}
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
          <span className="eyebrow mb-3">Built from 540+ real client edits</span>
          <h1 className="display text-[36px] sm:text-[54px] lg:text-[70px] text-on-surface leading-[1.08] mx-auto">
            Your own video editor.
            <br />
            <span className="gradient-text">One-time investment.</span>
          </h1>
          <p className="text-[17px] sm:text-[19.5px] leading-[1.45] text-on-surface-variant max-w-[35em] mx-auto mt-5">
            Drop in raw footage. Claude runs my editing skill and delivers a first cut — long-form, Shorts, and branded edits tailored to your style.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-7">
            <Link
              href="/book"
              className="btn btn-glow min-h-[52px] px-7 text-[15.5px] font-semibold"
            >
              Book a 15-min call
            </Link>
            <a
              href="#price"
              className="btn btn-secondary min-h-[52px] px-7 text-[15.5px] font-semibold"
            >
              See plans (from $97)
            </a>
          </div>

          <p className="text-[13.5px] font-medium text-on-surface-variant mt-4">
            Apple Silicon Mac (M1+) &middot; No monthly fee to me &middot; 14-day setup guarantee
          </p>

          {/* Real-video dotted workflow pipeline */}
          <PipelineShowcase />
        </div>
      </section>

      {/* 2. Real Output Proof & Verified Client Feedback */}
      <section
        id="proof"
        className="relative py-12 sm:py-16 px-5 sm:px-6 lg:px-10 scroll-mt-20"
      >
        <div className="max-w-[1160px] mx-auto text-center">
          <h2 className="display text-[30px] sm:text-[42px] lg:text-[52px] text-on-surface">
            Real output across <span className="gradient-text">different brands</span>
          </h2>
          <p className="text-[16.5px] sm:text-[18.5px] text-on-surface-variant max-w-[34em] mx-auto mt-3">
            This is the standard I build your custom editing skill around — founder videos, podcasts, and Shorts.
          </p>

          <BeforeAfterGallery />

          {/* Verified client proof strip */}
          <div className="mt-12 sm:mt-14 text-left">
            <p className="text-center text-[12.5px] font-semibold uppercase tracking-[0.12em] text-on-surface-variant mb-5">
              Client feedback on my editing work
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
              {PROOF_QUOTES.map((item) => (
                <figure
                  key={item.name}
                  className="glass-card rounded-[22px] p-5 sm:p-6 m-0 flex flex-col justify-between"
                >
                  <blockquote className="relative z-10 text-[15px] leading-relaxed text-on-surface">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="relative z-10 flex items-center gap-3 mt-5 pt-4 border-t border-primary/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.photo}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover shrink-0 bg-primary-fixed ring-2 ring-white shadow-sm"
                    />
                    <div className="min-w-0">
                      <div className="text-[14px] font-bold text-on-surface">
                        {item.name}
                      </div>
                      <div className="text-[12.5px] text-on-surface-variant">
                        {item.role}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pricing + ROI Calculator */}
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
            A one-time investment. <span className="gradient-text">Yours to keep.</span>
          </h2>
          <p className="text-[17px] sm:text-[19px] text-on-surface-variant max-w-[34em] mx-auto mt-3">
            Stop paying monthly editing retainers. Your only ongoing cost is your own Claude plan (from $20/mo).
          </p>

          <div className="max-w-[980px] mx-auto mt-8 sm:mt-10">
            <SavingsCalculator />
          </div>

          <PricingGrid />

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-on-surface-variant">
            <span>Apple Silicon Mac (M1+)</span>
            <span>&middot;</span>
            <span>No coding required</span>
            <span>&middot;</span>
            <span>14-day refund if setup fails</span>
          </div>

          <p className="mt-4 text-[15px] text-on-surface-variant">
            Not sure which option fits your Mac or brand?{" "}
            <Link
              href="/book"
              className="font-semibold text-primary hover:underline"
            >
              Book a free 15-min call &rarr;
            </Link>
          </p>
        </div>
      </section>

      {/* 4. Who builds it — Direct Human Credibility */}
      <section className="py-8 sm:py-12 px-5 sm:px-6 lg:px-10">
        <div className="max-w-[1060px] mx-auto glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/editing-system/anuj.jpg"
              alt="Anuj Mishra"
              width={64}
              height={64}
              className="w-16 h-16 rounded-full object-cover ring-2 ring-white shadow-md shrink-0"
            />
            <div>
              <h3 className="text-[18px] font-bold text-on-surface">
                Built personally by Anuj Mishra (540+ videos edited)
              </h3>
              <p className="text-[14.5px] text-on-surface-variant mt-1 max-w-[44em]">
                On setup &amp; custom tiers, I hop on a call with you, configure your brand colors, fonts, and caption rules inside Claude, and edit your first video together.
              </p>
            </div>
          </div>
          <Link
            href="/book"
            className="btn btn-glow px-6 py-3 text-[14.5px] font-semibold shrink-0"
          >
            Book a call
          </Link>
        </div>
      </section>

      {/* 5. Free 1-minute sample edit */}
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

      {/* 6. FAQ */}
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
