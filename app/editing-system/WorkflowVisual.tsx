"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { KEYNOTE_KEPT_SEGMENTS, KEYNOTE_TOTAL_SECONDS } from "@/lib/before-after";

type Step = {
  id: number;
  title: string;
  caption: string;
};

const STEPS: Step[] = [
  { id: 0, title: "1. Raw footage in", caption: "Drop your unedited clip" },
  { id: 1, title: "2. Claude Code + my rules", caption: "Cuts dead air & tangents" },
  { id: 2, title: "3. Brand & pacing pass", caption: "Punch-ins, captions, sound" },
  { id: 3, title: "4. Output + Anuj's support", caption: "Ready to post, 1-on-1 backed" },
];

const STEP_DURATION_MS = 3600;

type SegmentBlock = {
  start: number;
  end: number;
  keep: boolean;
  widthPct: number;
  leftPct: number;
};

/**
 * One real video frame transforming through the 4 stages inside a glossy white-purple glass card:
 * 1. Raw footage (wide shot, full timeline)
 * 2. My editing skill (unwanted segments turn coral and drop out, gaps close)
 * 3. Claude edits it (punch-in on speaker, title/caption/sound layers attach)
 * 4. Finished video (edited clip plays, tidy short timeline)
 */
export default function WorkflowVisual() {
  const [step, setStep] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [inView, setInView] = useState<boolean>(false);
  const [cycleKey, setCycleKey] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const finImgRef = useRef<HTMLImageElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const { blocks, keptSummary } = useMemo(() => {
    const list: SegmentBlock[] = [];
    let cursor = 0;
    for (const [start, end] of KEYNOTE_KEPT_SEGMENTS) {
      if (start > cursor) {
        list.push({
          start: cursor,
          end: start,
          keep: false,
          leftPct: (cursor / KEYNOTE_TOTAL_SECONDS) * 100,
          widthPct: ((start - cursor) / KEYNOTE_TOTAL_SECONDS) * 100,
        });
      }
      list.push({
        start,
        end,
        keep: true,
        leftPct: (start / KEYNOTE_TOTAL_SECONDS) * 100,
        widthPct: ((end - start) / KEYNOTE_TOTAL_SECONDS) * 100,
      });
      cursor = end;
    }
    if (cursor < KEYNOTE_TOTAL_SECONDS) {
      list.push({
        start: cursor,
        end: KEYNOTE_TOTAL_SECONDS,
        keep: false,
        leftPct: (cursor / KEYNOTE_TOTAL_SECONDS) * 100,
        widthPct: ((KEYNOTE_TOTAL_SECONDS - cursor) / KEYNOTE_TOTAL_SECONDS) * 100,
      });
    }
    return { blocks: list, keptSummary: list.filter((b) => b.keep) };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
      setStep(3);
      setAutoPlay(false);
    } else {
      setAutoPlay(true);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlay || !inView || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setStep((s) => (s + 1) % STEPS.length);
      setCycleKey((k) => k + 1);
    }, STEP_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [autoPlay, inView, reducedMotion, step]);

  useEffect(() => {
    const img = new Image();
    img.src = "/editing-system/private/fin.jpg";
    finImgRef.current = img;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const renderFrame = () => {
      if (video.readyState >= 2) {
        ctx.drawImage(video, 0, 540, 960, 540, 0, 0, 960, 540);
      } else if (finImgRef.current && finImgRef.current.naturalWidth > 0) {
        ctx.drawImage(finImgRef.current, 0, 0, 960, 540);
      }
      if (!video.paused) {
        rafRef.current = requestAnimationFrame(renderFrame);
      }
    };

    img.onload = () => {
      if (step === 3 && video.readyState < 2) {
        ctx.drawImage(img, 0, 0, 960, 540);
      }
    };

    if (step === 3 && !reducedMotion && inView) {
      video
        .play()
        .then(() => {
          rafRef.current = requestAnimationFrame(renderFrame);
        })
        .catch(() => {
          renderFrame();
        });
    } else {
      video.pause();
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      renderFrame();
    }

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [step, reducedMotion, inView]);

  const handleSelectStep = (idx: number) => {
    setStep(idx);
    setAutoPlay(false);
    setCycleKey((k) => k + 1);
  };

  const toggleAuto = () => {
    if (reducedMotion) return;
    setAutoPlay((prev) => !prev);
    setCycleKey((k) => k + 1);
  };

  const isCutStage = step === 1;
  const isClaudeStage = step === 2;
  const isFinishedStage = step === 3;

  return (
    <div ref={containerRef} className="mt-10 sm:mt-12">
      <div className="max-w-[960px] mx-auto">
        <div className="glass-card rounded-[24px] p-3.5 sm:p-5">
          {/* Minimal header above the frame */}
          <div className="flex items-center justify-between gap-3 mb-3 px-1">
            <div className="flex items-center gap-2.5 min-w-0">
              {isClaudeStage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src="/editing-system/claude.svg"
                  alt="Claude"
                  width={20}
                  height={20}
                  className="w-5 h-5 shrink-0"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors duration-300 ${
                    step === 0
                      ? "bg-[#9a96ad]"
                      : step === 1
                        ? "bg-[#e8503c]"
                        : "bg-[#4936e6]"
                  }`}
                />
              )}
              <span className="text-[14px] sm:text-[15px] font-semibold text-on-surface truncate">
                {STEPS[step].title}
              </span>
              <span className="hidden sm:inline text-[14px] text-on-surface-variant">
                {STEPS[step].caption}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[13px] font-medium tabular-nums text-on-surface-variant">
                {step === 0 && "Raw clip"}
                {step === 1 && "Cutting"}
                {step === 2 && "Finalising"}
                {step === 3 && "Done"}
              </span>
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={toggleAuto}
                  aria-label={autoPlay ? "Pause step autoplay" : "Play step autoplay"}
                  className="relative z-10 w-8 h-8 rounded-full border border-black/[0.08] bg-white/90 hover:bg-primary-fixed text-on-surface flex items-center justify-center transition-colors shadow-sm"
                >
                  {autoPlay ? (
                    <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
                      <rect x="1" y="1" width="2.8" height="10" rx="0.8" fill="currentColor" />
                      <rect x="6.2" y="1" width="2.8" height="10" rx="0.8" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
                      <path d="M1.5 1 9 6 1.5 11Z" fill="currentColor" />
                    </svg>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* The ONE video frame that visibly transforms */}
          <div className="relative aspect-video w-full rounded-[16px] overflow-hidden bg-[#1a1824] shadow-[0_14px_34px_-18px_rgba(27,26,34,0.5)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/editing-system/private/raw.jpg"
              alt="Wide raw shot of speaker on stage"
              className={`absolute inset-0 w-full h-full object-cover transition-[transform,opacity] duration-700 ease-out ${
                step === 0
                  ? "scale-100 opacity-100"
                  : step === 1
                    ? "scale-[1.03] opacity-100"
                    : step === 2
                      ? "scale-[1.18] opacity-30"
                      : "scale-[1.18] opacity-0"
              }`}
            />

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/editing-system/private/fin.jpg"
              alt="Edited close-up of the speaker with a title"
              className={`absolute inset-0 w-full h-full object-cover transition-[transform,opacity] duration-700 ease-out ${
                isClaudeStage || isFinishedStage
                  ? "scale-100 opacity-100"
                  : "scale-[0.96] opacity-0"
              }`}
            />

            <canvas
              ref={canvasRef}
              width={960}
              height={540}
              aria-hidden={!isFinishedStage}
              className={`absolute inset-0 w-full h-full block transition-opacity duration-500 ${
                isFinishedStage ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            />
            <video
              ref={videoRef}
              src="/editing-system/private/compare.mp4"
              muted
              loop
              playsInline
              preload="auto"
              className="absolute w-px h-px opacity-0 pointer-events-none"
            />

            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 pointer-events-none">
              <span
                className={`px-3 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors duration-300 shadow-sm ${
                  isFinishedStage || isClaudeStage
                    ? "bg-gradient-primary text-white"
                    : isCutStage
                      ? "bg-[#e8503c] text-white"
                      : "bg-white/95 text-[#1d1d1f]"
                }`}
              >
                {step === 0 && "Unedited"}
                {step === 1 && "Trimming"}
                {step === 2 && "Framing + layers"}
                {step === 3 && "Final cut"}
              </span>
            </div>

            <div
              aria-hidden="true"
              className={`absolute inset-5 sm:inset-8 rounded-lg border-2 border-white/75 pointer-events-none transition-opacity duration-500 ${
                isClaudeStage ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          {/* Synchronized transforming timeline directly under the frame */}
          <div className="mt-4 pt-3 border-t border-primary/10">
            <div className="flex items-center gap-3">
              <span className="w-[62px] sm:w-[70px] shrink-0 text-[12px] font-medium text-on-surface-variant">
                Video
              </span>
              <div className="relative flex-1 h-9 rounded-xl bg-white/90 border border-primary/10 overflow-hidden shadow-inner">
                {/* Raw full bar view (step 0) */}
                <div
                  className={`absolute inset-0 flex transition-opacity duration-500 ${
                    step === 0 ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="w-full h-full bg-[#e4e0f7] relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-45"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(90deg, #b8b2d6 0px, #b8b2d6 2px, transparent 2px, transparent 10px)",
                      }}
                    />
                  </div>
                </div>

                {/* Cut view: unwanted parts turn coral and drop out (step 1) */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isCutStage ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  {blocks.map((b, i) => (
                    <span
                      key={i}
                      style={{
                        left: `${b.leftPct}%`,
                        width: `${Math.max(b.widthPct, 0.35)}%`,
                      }}
                      className={`absolute top-0 bottom-0 transition-all duration-500 ${
                        b.keep
                          ? "bg-[#4936e6]"
                          : "bg-[#e8503c]/90 translate-y-[42%] opacity-65"
                      }`}
                    />
                  ))}
                </div>

                {/* Closing gaps view (step 2 & step 3) */}
                <div
                  className={`absolute inset-0 flex items-center px-1.5 transition-opacity duration-500 ${
                    isClaudeStage || isFinishedStage
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <div
                    className={`h-6 rounded-lg bg-gradient-primary flex items-center gap-[2px] px-1 overflow-hidden transition-all duration-700 ease-out ${
                      isClaudeStage ? "w-[58%]" : "w-[36%]"
                    }`}
                  >
                    {keptSummary.map((_, i) => (
                      <span
                        key={i}
                        className="h-full flex-1 rounded-[2px] bg-white/25"
                      />
                    ))}
                  </div>
                  {isFinishedStage && (
                    <span className="ml-2.5 text-[12px] font-semibold text-primary whitespace-nowrap">
                      Ready to post
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Extra layers: Title, Captions, Sound */}
            <div
              className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-out ${
                isClaudeStage || isFinishedStage
                  ? "grid-rows-[1fr] opacity-100 mt-2"
                  : "grid-rows-[0fr] opacity-0 mt-0"
              }`}
            >
              <div className="overflow-hidden space-y-1.5">
                {[
                  {
                    label: "Title",
                    color: "bg-gradient-to-r from-[#8b5cf6] to-[#a78bfa]",
                    width: isFinishedStage ? "w-[14%]" : "w-[22%]",
                    offset: "ml-[1%]",
                  },
                  {
                    label: "Captions",
                    color: "bg-gradient-to-r from-[#4936e6] to-[#7c4df0]",
                    width: isFinishedStage ? "w-[34%]" : "w-[54%]",
                    offset: "ml-[1%]",
                  },
                  {
                    label: "Sound",
                    color: "bg-[#2f9f7d]",
                    width: isFinishedStage ? "w-[36%]" : "w-[58%]",
                    offset: "ml-0",
                  },
                ].map((track) => (
                  <div key={track.label} className="flex items-center gap-3">
                    <span className="w-[62px] sm:w-[70px] shrink-0 text-[12px] font-medium text-on-surface-variant">
                      {track.label}
                    </span>
                    <div className="relative flex-1 h-3.5 rounded-md bg-white/85 border border-primary/10 overflow-hidden flex items-center px-1">
                      <span
                        className={`h-2 rounded-full ${track.color} ${track.width} ${track.offset} transition-all duration-700 ease-out`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clickable 4-step strip */}
        <div
          role="tablist"
          aria-label="Editing workflow steps"
          className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mt-4"
        >
          {STEPS.map((s, idx) => {
            const active = step === idx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectStep(idx)}
                className={`relative text-left rounded-2xl px-3.5 py-3 sm:px-4 sm:py-3.5 transition-all overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  active
                    ? "bg-gradient-to-br from-primary-fixed/90 to-white border border-primary/35 shadow-[0_12px_28px_-14px_rgba(73,54,230,0.45)]"
                    : "bg-white/75 backdrop-blur-md border border-black/[0.06] hover:bg-white hover:border-primary/25"
                }`}
              >
                <span className="block text-[12px] font-bold tabular-nums text-primary mb-0.5">
                  0{idx + 1}
                </span>
                <span className="block text-[14px] sm:text-[15px] font-semibold leading-snug text-on-surface whitespace-nowrap">
                  {s.title}
                </span>
                <span className="block text-[13px] text-on-surface-variant leading-snug mt-0.5">
                  {s.caption}
                </span>
                {active && autoPlay && !reducedMotion && inView && (
                  <span
                    key={cycleKey}
                    aria-hidden="true"
                    className="absolute left-0 bottom-0 h-[3px] bg-gradient-to-r from-primary to-purple-400 wf-progress"
                    style={{ animationDuration: `${STEP_DURATION_MS}ms` }}
                  />
                )}
                {active && (!autoPlay || reducedMotion || !inView) && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[3px] bg-gradient-to-r from-primary to-purple-400"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .wf-progress {
          width: 100%;
          transform-origin: 0 50%;
          animation-name: wfFill;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        @keyframes wfFill {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </div>
  );
}
