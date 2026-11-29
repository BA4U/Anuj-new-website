import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import VideoTile from "@/components/VideoTile";
import { LONG_FORM, DEMO_LAUNCH_VIDEOS, SHORT_FORM, THUMBNAILS } from "@/lib/work-data";

export const metadata: Metadata = {
  title: "Portfolio | Anuj Mishra",
  description: "Podcasts, long-form YouTube tutorials, SaaS product videos, short videos, and thumbnails by Anuj Mishra.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Portfolio | Anuj Mishra",
    description: "Real edits across podcasts, YouTube tutorials, SaaS demos, Shorts, and thumbnails.",
    url: "https://anuj4u.in/work",
    type: "website",
  },
};

export default function WorkPage() {
  const podcastRow = [
    LONG_FORM.find((v) => v.id === "-SYqXdaZXl8"),
    LONG_FORM.find((v) => v.id === "S0_avIHBPMQ"),
    LONG_FORM.find((v) => v.id === "bq7SuBjjDwQ"),
  ].filter(Boolean) as typeof LONG_FORM;

  const tutorialRow = [
    LONG_FORM.find((v) => v.id === "mHOLzwe4sMQ"),
    LONG_FORM.find((v) => v.id === "pcfFzxnhwUE"),
    LONG_FORM.find((v) => v.id === "y11b_rVHcyg"),
  ].filter(Boolean) as typeof LONG_FORM;

  const saasRow = [
    DEMO_LAUNCH_VIDEOS.find((v) => v.id === "1nT4g9VeJDk"),
    DEMO_LAUNCH_VIDEOS.find((v) => v.id === "gnGOXdqNk3Y"),
    DEMO_LAUNCH_VIDEOS.find((v) => v.id === "en4d7bBsduQ"),
  ].filter(Boolean) as typeof DEMO_LAUNCH_VIDEOS;

  const shortRow = SHORT_FORM.slice(0, 3);
  const thumbRow = THUMBNAILS.slice(0, 3);

  return (
    <div className="relative overflow-hidden w-full min-h-screen">
      <div className="aurora aurora-a w-[520px] h-[520px] -top-40 -left-40 opacity-45 pointer-events-none" />
      <div className="aurora aurora-b w-[460px] h-[460px] top-20 right-[-140px] opacity-35 pointer-events-none" />

      <div className="max-w-[1180px] mx-auto px-5 sm:px-6 lg:px-10 pt-10 md:pt-14 pb-14 md:pb-20 relative">
        <header className="text-center max-w-xl mx-auto mb-10">
          <h1 className="text-[34px] sm:text-[46px] md:text-[52px] display text-on-surface mb-2.5">
            Real Edits. <span className="gradient-text">Real Channels.</span>
          </h1>
          <p className="text-[15.5px] md:text-[17px] text-on-surface-variant">
            Podcasts, YouTube tutorials, SaaS product videos, Shorts, and thumbnails.
          </p>
        </header>

        <div className="space-y-12 md:space-y-14">
          {/* 1. Podcasts */}
          <section>
            <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight text-on-surface mb-5">
              Podcasts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {podcastRow.map((v) => (
                <VideoTile key={v.id} id={v.id} title={v.title} client={v.client} />
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link href="/work/long-form#podcast" className="btn btn-secondary text-[13.5px] inline-flex items-center gap-1.5">
                View more podcasts
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </section>

          {/* 2. Long-Form YouTube Tutorials & Videos */}
          <section>
            <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight text-on-surface mb-5">
              Long-Form YouTube Tutorials &amp; Videos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {tutorialRow.map((v) => (
                <VideoTile key={v.id} id={v.id} title={v.title} client={v.client} />
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link href="/work/long-form" className="btn btn-secondary text-[13.5px] inline-flex items-center gap-1.5">
                View more long-form videos
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </section>

          {/* 3. SaaS Product Videos */}
          <section>
            <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight text-on-surface mb-5">
              SaaS Product Videos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {saasRow.map((v) => (
                <VideoTile key={v.id} id={v.id} title={v.title} client={v.client} />
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link href="/work/demo-videos" className="btn btn-secondary text-[13.5px] inline-flex items-center gap-1.5">
                View more SaaS &amp; demo videos
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </section>

          {/* 4. Short Videos */}
          <section>
            <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight text-on-surface mb-5">
              Short Videos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {shortRow.map((v) => (
                <VideoTile key={v.id} id={v.id} title={v.title} client={v.client} />
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link href="/work/short-form" className="btn btn-secondary text-[13.5px] inline-flex items-center gap-1.5">
                View more short videos
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </section>

          {/* 5. Thumbnails */}
          <section>
            <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight text-on-surface mb-5">
              Thumbnails
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {thumbRow.map((t) => (
                <Link
                  key={t.slug}
                  href="/work/thumbnails"
                  className="group block card-glow spotlight p-0 overflow-hidden"
                >
                  <div className="relative aspect-video overflow-hidden bg-surface-container">
                    <Image
                      src={`/thumbnails/${t.slug}.webp`}
                      alt={t.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant mb-0.5">
                      {t.client}
                    </p>
                    <h3 className="text-[14.5px] font-semibold text-on-surface line-clamp-1">
                      {t.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link href="/work/thumbnails" className="btn btn-secondary text-[13.5px] inline-flex items-center gap-1.5">
                View all thumbnails
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </section>
        </div>

        {/* Bottom CTA */}
        <div className="card-glow p-8 md:p-10 text-center max-w-2xl mx-auto mt-14 flex flex-col items-center">
          <h2 className="text-[24px] md:text-[32px] display text-on-surface mb-2">
            Want your channel here?
          </h2>
          <p className="text-[15.5px] text-on-surface-variant leading-relaxed mb-6 max-w-md">
            Start with a free audit of your last 10 videos or book a strategy call.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/youtube-funnel" className="btn btn-glow">Audit my channel</Link>
            <Link href="/contact" className="btn btn-secondary">Book a call</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
