"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface CompareSliderProps {
  videoSrc: string;
  posterSrc: string;
  rawLabel?: string;
  editedLabel?: string;
  initialPosition?: number;
  autoSweep?: boolean;
  className?: string;
  ariaLabel?: string;
  glossyFrame?: boolean;
}

/**
 * Draggable raw vs edited comparison using a single stacked MP4
 * (raw clip in the top half y:0..540, edited clip in the bottom half y:540..1080)
 * so both halves never drift out of sync.
 */
export default function CompareSlider({
  videoSrc,
  posterSrc,
  rawLabel = "Raw footage",
  editedLabel = "Edited",
  initialPosition = 28,
  autoSweep = true,
  className = "",
  ariaLabel = "The same keynote moment: raw wide shot on the left, edited close-up with titles on the right",
  glossyFrame = true,
}: CompareSliderProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const sweepRef = useRef<boolean>(autoSweep);
  const sliderValRef = useRef<number>(initialPosition);
  const t0Ref = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const [sliderValue, setSliderValue] = useState(initialPosition);
  const [paused, setPaused] = useState(true);

  const draw = useCallback((val?: number) => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const img = imageRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const currentVal = val ?? sliderValRef.current;
    sliderValRef.current = currentVal;

    if (handleRef.current) {
      handleRef.current.style.left = `${currentVal}%`;
    }

    const source =
      video && video.readyState >= 2
        ? video
        : img && img.naturalWidth > 0
          ? img
          : null;
    if (!source) return;

    const rectW = canvas.clientWidth || 960;
    const rectH = canvas.clientHeight || 540;
    const ratio = rectW / rectH;
    const srcW = Math.min(960, 540 * ratio);
    const offsetX = (960 - srcW) / 2;
    const splitPx = (currentVal / 100) * 960;
    const k = splitPx / 960;

    // Bottom half = edited
    ctx.drawImage(source, offsetX, 540, srcW, 540, 0, 0, 960, 540);
    // Top half = raw (clipped to split position)
    if (splitPx > 0) {
      ctx.drawImage(source, offsetX, 0, srcW * k, 540, 0, 0, splitPx, 540);
    }
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sweepRef.current = autoSweep && !reduced;
    t0Ref.current = performance.now();

    const img = new Image();
    img.src = posterSrc;
    img.onload = () => draw();
    imageRef.current = img;

    const video = videoRef.current;
    if (!video) return;

    const loop = () => {
      if (sweepRef.current) {
        const nextVal = 46 - 26 * Math.cos((performance.now() - t0Ref.current) / 1800);
        sliderValRef.current = nextVal;
        setSliderValue(nextVal);
        draw(nextVal);
      } else {
        draw();
      }
      if (!video.paused) {
        rafRef.current = requestAnimationFrame(loop);
      }
    };

    const onPlay = () => {
      setPaused(false);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };

    const onPause = () => {
      setPaused(true);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const onLoadedData = () => draw();
    const onResize = () => draw();

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("loadeddata", onLoadedData);
    window.addEventListener("resize", onResize);

    if (!reduced) {
      video.play().catch(() => {
        setPaused(true);
      });
    } else {
      sliderValRef.current = initialPosition;
      setSliderValue(initialPosition);
      draw(initialPosition);
    }

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("loadeddata", onLoadedData);
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [autoSweep, draw, initialPosition, posterSrc]);

  const stopSweep = () => {
    sweepRef.current = false;
  };

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    stopSweep();
    const nextVal = Number(e.target.value);
    sliderValRef.current = nextVal;
    setSliderValue(nextVal);
    draw(nextVal);
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const inner = (
    <div
      className={`relative w-full aspect-video rounded-[14px] sm:rounded-[18px] overflow-hidden bg-[#1a1824] group ${className}`}
    >
      <canvas
        ref={canvasRef}
        width={960}
        height={540}
        role="img"
        aria-label={ariaLabel}
        className="w-full h-full block"
      />
      <video
        ref={videoRef}
        src={videoSrc}
        muted
        loop
        playsInline
        preload="auto"
        className="absolute w-px h-px opacity-0 pointer-events-none"
      />

      <span className="absolute z-10 bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 bg-white/95 backdrop-blur-sm text-[#1d1d1f] font-semibold text-[12px] sm:text-[14px] px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full pointer-events-none shadow-sm border border-black/[0.06]">
        {rawLabel}
      </span>
      <span className="absolute z-10 bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 bg-gradient-primary text-white font-semibold text-[12px] sm:text-[14px] px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full pointer-events-none shadow-sm">
        {editedLabel}
      </span>

      <div
        ref={handleRef}
        style={{ left: `${sliderValue}%` }}
        className="absolute z-[5] top-0 bottom-0 w-[3px] -ml-[1.5px] bg-white/95 pointer-events-none shadow-[0_0_12px_rgba(0,0,0,0.28)]"
      >
        <div className="absolute top-1/2 left-1/2 w-[42px] h-[42px] sm:w-[54px] sm:h-[54px] -ml-[21px] -mt-[21px] sm:-ml-[27px] sm:-mt-[27px] rounded-full bg-white flex items-center justify-center shadow-[0_6px_22px_rgba(0,0,0,0.35)] border border-primary/15 group-focus-within:outline group-focus-within:outline-4 group-focus-within:outline-[#8b7dff]">
          <svg
            width="22"
            height="14"
            viewBox="0 0 26 16"
            fill="none"
            stroke="#4936e6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 2 2 8l6 6M18 2l6 6-6 6" />
          </svg>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={0.1}
        value={sliderValue}
        onChange={handleRangeChange}
        onPointerDown={stopSweep}
        onKeyDown={stopSweep}
        aria-label="Drag to compare raw and edited"
        className="absolute z-[15] inset-0 w-full h-full m-0 opacity-0 cursor-ew-resize touch-pan-y"
      />

      <button
        type="button"
        onClick={togglePlayback}
        aria-label={paused ? "Play video" : "Pause video"}
        className="absolute z-20 top-3 left-3 sm:top-3.5 sm:left-3.5 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md text-white flex items-center justify-center transition-colors border border-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {paused ? (
          <svg width="14" height="16" viewBox="0 0 18 20" aria-hidden="true">
            <path d="M2 1 17 10 2 19Z" fill="#fff" />
          </svg>
        ) : (
          <svg width="14" height="16" viewBox="0 0 18 20" aria-hidden="true">
            <path d="M2 1h5v18H2zM11 1h5v18h-5z" fill="#fff" />
          </svg>
        )}
      </button>
    </div>
  );

  if (!glossyFrame) return inner;

  return (
    <div className="glass-card rounded-[20px] sm:rounded-[26px] p-1.5 sm:p-2 shadow-[0_32px_70px_-32px_rgba(73,54,230,0.45)]">
      {inner}
    </div>
  );
}
