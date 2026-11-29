"use client";

import React, { useState } from "react";
import Image from "next/image";
import YtThumb from "@/components/YtThumb";

interface VideoTestimonialProps {
  videoId?: string;
  thumbnailUrl?: string;
  clientName?: string;
  clientRole?: string;
  companyName?: string;
  avatarUrl?: string;
  headline?: string;
  metric?: string;
  metricLabel?: string;
  quote?: string;
  duration?: string;
  tags?: string[];
  categoryLabel?: string;
}

export default function VideoTestimonial({
  videoId = "TbP5kY8BXUI",
  thumbnailUrl,
  clientName = "YouTube Client",
  clientRole = "AI & Tutorial Creator",
  companyName = "",
  avatarUrl = "",
  headline = "Client Testimonial",
  quote = "Consistent editing, packaging, and strategy scaled my YouTube channel and inbound leads.",
}: VideoTestimonialProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const activeVideoId = videoId || "TbP5kY8BXUI";

  return (
    <div className="relative group rounded-[28px] overflow-hidden border border-black/[0.08] bg-[#0c0c12] text-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)] transition-all duration-500 hover:shadow-[0_28px_80px_-20px_rgba(73,54,230,0.35)]">
      {/* Subtle ambient lighting */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/25 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/40 transition-colors duration-700" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
        {/* Video Preview / Hover-to-Play Inline Player column (7 cols) */}
        <div
          className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[380px] bg-black overflow-hidden flex items-center justify-center"
          onMouseEnter={() => setIsPlaying(true)}
          onMouseLeave={() => setIsPlaying(false)}
        >
          {isPlaying ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?autoplay=1&rel=0`}
              title={`${clientName}: ${headline}`}
              className="absolute inset-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="relative w-full h-full block cursor-pointer group/btn focus:outline-none"
              aria-label={`Play client testimonial: ${clientName}`}
            >
              {thumbnailUrl ? (
                <Image
                  src={thumbnailUrl}
                  alt={headline}
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover object-center opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
              ) : (
                <YtThumb
                  id={activeVideoId}
                  alt={headline}
                  className="opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
              )}
            </button>
          )}
        </div>

        {/* Minimal 1-2 Line Quote & Author Column (5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-6 relative z-10 bg-[#0e0e16]/85 backdrop-blur-md border-t lg:border-t-0 lg:border-l border-white/10">
          <p className="text-neutral-100 text-[16px] sm:text-[18px] leading-relaxed font-medium">
            &ldquo;{quote}&rdquo;
          </p>

          {/* Author Footer */}
          <div className="pt-5 border-t border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-500 text-white font-bold flex items-center justify-center text-xs shadow-md ring-2 ring-white/10 overflow-hidden shrink-0">
              {avatarUrl ? (
                <Image src={avatarUrl} alt={clientName} width={40} height={40} className="object-cover" />
              ) : (
                clientName
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")
              )}
            </div>
            <div>
              <h4 className="text-sm font-bold text-white tracking-tight">{clientName}</h4>
              <p className="text-xs text-neutral-400">
                {clientRole}
                {companyName ? `, ${companyName}` : ""}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
