import type { Metadata } from "next";
import CompareSlider from "./CompareSlider";
import WorkflowVisual from "./WorkflowVisual";
import BeforeAfterGallery from "./BeforeAfterGallery";
import SavingsCalculator from "./SavingsCalculator";
import { PricingGrid, SampleEditButton } from "./LaunchToastButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Editing System | Anuj Mishra",
  description:
    "Put in raw footage and get an edited video back. My editing system, running in Claude on your Mac.",
  robots: {
    index: false,
    follow: false,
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
          "linear-gradient(180deg, #f6f4ff 0%, #ffffff 18%, #f8f6ff 48%, #ffffff 74%, #f5f2ff 100%)",
      }}
    >
      {/* 1. Hero — glossy white-purple gradient with immediate offer anchor + real proof */}
      <section className="relative pt-10 sm:pt-14 pb-14 sm:pb-20 px-5 sm:px-6 lg:px-10 overflow-hidden">
        {/* Subtle site-signature aurora blobs */}
        <div
          aria-hidden="true"
          className="aurora aurora-a w-[520px] h-[520px] -top-48 -left-40 opacity-35"
        />
        <div
          aria-hidden="true"
          className="aurora aurora-b w-[460px] h-[460px] top-12 -right-36 opacity-35"
        />

        <div className="relative z-10 max-w-[1160px] mx-auto text-center">
          <span className="eyebrow mb-2">Built from 500+ edits for 20+ creators</span>
          <h1 className="display text-[36px] sm:text-[54px] lg:text-[72px] text-on-surface max-w-[14ch] mx-auto">
            Your own video editor.{" "}
            <span className="gradient-text">One-time investment.</span>
          </h1>
          <p className="text-[17.5px] sm:text-[20px] leading-[1.45] text-on-surface-variant max-w-[33em] mx-auto mt-5">
            Drop in raw footage and get a clean, branded cut in minutes. Built from my 500-video playbook and backed by my personal support.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-7">
            <a
              href="#free"
              className="btn btn-glow min-h-[52px] px-7 text-[15.5px] font-semibold"
            >
              Get a free 1-minute test edit
            </a>
            <a
              href="#price"
              className="btn btn-secondary min-h-[52px] px-7 text-[15.5px] font-semibold"
            >
              See plans (from $199)
            </a>
          </div>

          <p className="text-[13.5px] font-medium text-on-surface-variant mt-4">
            No monthly retainer &middot; Own it for life &middot; Free test edit first
          </p>

          <div className="max-w-[1040px] mx-auto mt-9 sm:mt-11">
            <CompareSlider
              videoSrc="/editing-system/private/compare.mp4"
              posterSrc="/editing-system/private/compare.jpg"
              initialPosition={28}
              autoSweep
            />
          </div>
        </div>
      </section>

      {/* 2. How it works — single transforming real video frame */}
      <section
        id="how"
        className="relative py-14 sm:py-20 px-5 sm:px-6 lg:px-10 scroll-mt-20"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="text-center">
            <h2 className="display text-[32px] sm:text-[44px] lg:text-[54px] text-on-surface">
              Raw clip in. Finished video out.
            </h2>
            <p className="text-[17px] sm:text-[19px] text-on-surface-variant mt-3 max-w-[34em] mx-auto">
              Click any step to watch the exact same frame change from raw recording to clean, branded cut.
            </p>
          </div>
          <WorkflowVisual />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mt-8">
            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-primary mb-1.5">
                Save Time
              </p>
              <h3 className="text-[17px] font-bold text-on-surface mb-1.5">
                Ready right after you record
              </h3>
              <p className="text-[14px] text-on-surface-variant leading-relaxed">
                No uploading huge files or waiting days to see a first draft. Run it right when you finish filming.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-primary mb-1.5">
                Automate It
              </p>
              <h3 className="text-[17px] font-bold text-on-surface mb-1.5">
                Trigger in seconds or schedule it
              </h3>
              <p className="text-[14px] text-on-surface-variant leading-relaxed">
                Hit run in a few seconds, or schedule it to process automatically on your upload days.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-primary mb-1.5">
                Easy Revisions
              </p>
              <h3 className="text-[17px] font-bold text-on-surface mb-1.5">
                Review it or hand it to your editor
              </h3>
              <p className="text-[14px] text-on-surface-variant leading-relaxed">
                Ask for quick changes in plain English, or pass the skill to your editor so they only polish the final 10%.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Proof */}
      <section
        id="proof"
        className="relative py-14 sm:py-20 px-5 sm:px-6 lg:px-10 scroll-mt-20"
      >
        <div className="max-w-[1160px] mx-auto text-center">
          <h2 className="display text-[32px] sm:text-[44px] lg:text-[54px] text-on-surface max-w-[18ch] mx-auto">
            I&apos;ve helped 20+ creators ship faster.
          </h2>
          <p className="text-[17px] sm:text-[19px] text-on-surface-variant max-w-[34em] mx-auto mt-3">
            Slide the reel to compare raw and edited, and watch finished videos below.
          </p>

          <BeforeAfterGallery />

          {/* Verified client proof strip (about Anuj's editing work) */}
          <div className="mt-14 sm:mt-16 text-left">
            <p className="text-center text-[13px] font-semibold uppercase tracking-[0.12em] text-on-surface-variant mb-5">
              What founders say after working with me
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

      {/* 4. About Anuj + Human Support (builds trust right before pricing) */}
      <section className="py-12 sm:py-16 px-5 sm:px-6 lg:px-10">
        <div className="max-w-[1160px] mx-auto">
          <div className="text-center max-w-[36em] mx-auto mb-9 sm:mb-11">
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-primary mb-2">
              Everything Included
            </p>
            <h2 className="display text-[30px] sm:text-[42px] lg:text-[48px] text-on-surface">
              What you get the moment you join
            </h2>
            <p className="text-[16.5px] sm:text-[18px] text-on-surface-variant mt-3">
              No fluff or locked upsells. Every file, prompt, and brand template you need to go from raw clip to finished video.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                num: "01",
                title: "1-Click Setup Skill",
                desc: "Checks your system and installs the free editing tools automatically so nothing breaks.",
              },
              {
                num: "02",
                title: "Your Custom Brand Skill",
                desc: "Locks in your fonts, colors, logo, and caption style so every export looks like your channel.",
              },
              {
                num: "03",
                title: "Full Long-Form Editing Skill",
                desc: "Cuts dead air, adds punch-ins, cleans audio, and drops in titles and pacing fixes.",
              },
              {
                num: "04",
                title: "Shorts & Reels Extractor",
                desc: "Pulls the sharpest vertical moments from any long video with captions ready to post.",
              },
              {
                num: "05",
                title: "Copy-Paste Prompts & Practice Clip",
                desc: "Ready prompts plus a sample clip so you can test and see your first result in minutes.",
              },
              {
                num: "06",
                title: "Direct Human Support",
                desc: "Email help on every plan, plus live 1-on-1 setup calls and custom branding on setup tiers.",
              },
            ].map((item) => (
              <div key={item.num} className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.12em] text-primary">
                    {item.num}
                  </span>
                  <h3 className="text-[17px] font-bold text-on-surface mt-1.5 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 glass-card rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/editing-system/anuj.jpg"
                alt="Anuj Mishra"
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-white shadow-sm shrink-0"
              />
              <p className="text-[14px] text-on-surface-variant">
                <strong className="text-on-surface">Backed by Anuj Mishra:</strong> Need help installing or tuning your style? Pick a setup tier for a live call where we edit your first video together.
              </p>
            </div>
            <a
              href="#price"
              className="btn btn-glow px-5 py-2.5 text-[13.5px] font-semibold shrink-0"
            >
              Choose your plan
            </a>
          </div>
        </div>
      </section>

      {/* 5. The Offer — ROI Calculator + Pricing together */}
      <section
        id="price"
        className="relative py-16 sm:py-22 px-5 sm:px-6 lg:px-10 scroll-mt-20 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="aurora aurora-a w-[460px] h-[460px] top-16 -right-40 opacity-25"
        />
        <div className="relative z-10 max-w-[1160px] mx-auto text-center">
          <h2 className="display text-[32px] sm:text-[44px] lg:text-[56px] text-on-surface">
            A one-time investment. <span className="gradient-text">Yours for life.</span>
          </h2>
          <p className="text-[17px] sm:text-[19px] text-on-surface-variant max-w-[35em] mx-auto mt-3">
            Replace $2,000/month editing retainers with a system you own forever. Your only ongoing cost is your own Claude plan (from $20/mo).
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

      {/* 6. Free sample edit — signature glossy purple gradient CTA card */}
      <section
        id="free"
        className="py-12 sm:py-16 px-5 sm:px-6 lg:px-10 scroll-mt-20"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="cta-card px-6 pt-7 pb-9 sm:p-11 lg:p-14 grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-9 md:gap-14 items-center">
            <div className="relative z-10">
              <h2 className="display text-[30px] sm:text-[42px] lg:text-[48px] text-on-surface">
                Still skeptical? Watch it edit your own footage first.
              </h2>
              <p className="text-[17px] sm:text-[19px] leading-[1.45] text-[#3a3554] mt-4 max-w-[28em]">
                Send me 60 seconds of raw video. I&apos;ll run it through the system and send back the finished cut so you can judge the quality with zero risk.
              </p>
              <div className="mt-7">
                <SampleEditButton label="Send my raw clip" />
              </div>
            </div>

            <div className="relative z-10 pr-[14%] pb-[17%] mb-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/editing-system/private/raw.jpg"
                alt="Raw clip"
                className="w-full rounded-[16px] block shadow-[0_22px_50px_-18px_rgba(43,31,138,0.45)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/editing-system/private/fin.jpg"
                alt="The same clip edited"
                className="absolute right-0 bottom-0 w-[78%] rounded-[16px] border-4 sm:border-[5px] border-white shadow-[0_26px_54px_-18px_rgba(43,31,138,0.55)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Collapsed questions */}
      <section
        id="more"
        className="py-14 sm:py-20 px-5 sm:px-6 lg:px-10"
      >
        <div className="max-w-[840px] mx-auto text-center">
          <h2 className="display text-[32px] sm:text-[44px] lg:text-[52px] text-on-surface">
            Before you buy
          </h2>

          <div className="mt-9 sm:mt-11 space-y-3 text-left">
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
