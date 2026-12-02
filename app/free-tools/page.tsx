import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import BrandIcon, { type Brand } from "@/components/BrandIcon";
import { EmailCapture } from "@/components/EmailCapture";

export const metadata: Metadata = {
  title: "Free Tools",
  description: "Three free tools built from real client work: a LinkedIn funnel planner, a reel hook generator, and a YouTube channel audit. No signup, no fluff.",
  alternates: { canonical: "/free-tools" },
  openGraph: {
    title: "Free Tools | Anuj Mishra",
    description: "Three free tools built from real client work.",
    url: "https://anuj4u.in/free-tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Tools | Anuj Mishra",
    description: "Three free tools built from real client work.",
  },
};

const tools = [
  {
    title: "YouTube Channel Audit",
    desc: "AI analyzes your public uploads, scores 5 growth factors, and builds a 30-day action plan around your channel.",
    href: "/youtube-funnel",
    brand: "youtube" as Brand,
    bullets: [
      "Score on 5 growth levers",
      "30-day channel action plan",
      "Priority fixes for CTR & retention",
    ],
    cta: "Audit my channel",
  },
  {
    title: "LinkedIn Funnel Planner",
    desc: "Get a 3-step funnel plan for your LinkedIn profile in under 2 minutes. Built for consultants, coaches, and founders.",
    href: "/linkedin-funnel",
    brand: "linkedin" as Brand,
    bullets: [
      "Profile and headline rewrite prompt",
      "3 content pillars for your ICP",
      "Sample post built from your offer",
    ],
    cta: "Plan my LinkedIn funnel",
  },
  {
    title: "Reel Hooks Generator",
    desc: "Generate 10 scroll-stopping hook ideas for your next short-form video, built from proven client structures.",
    href: "/reel-hooks",
    brand: "instagram" as Brand,
    bullets: [
      "10 hook ideas in 30 seconds",
      "Curiosity, contrarian, and proof hooks",
      "Save your favorites for later",
    ],
    cta: "Generate hooks",
  },
];

export default function FreeToolsPage() {
  return (
    <div className="relative overflow-hidden min-h-screen w-full">
      <div className="aurora aurora-a w-[540px] h-[540px] -top-36 -left-36 opacity-45 pointer-events-none" />
      <div className="aurora aurora-b w-[480px] h-[480px] top-1/3 -right-36 opacity-35 pointer-events-none" />

      <div className="py-12 md:py-16 px-5 sm:px-6 lg:px-10 max-w-[1200px] mx-auto relative z-10">
        {/* Hero */}
        <section className="text-center mb-14 max-w-3xl mx-auto pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold text-xs tracking-wide uppercase mb-6">
            <span className="material-symbols-outlined text-base">bolt</span>
            Free tools
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface mb-5 leading-tight">
            Try before you <span className="gradient-text">buy.</span>
          </h1>
          <p className="text-base md:text-lg text-on-surface-variant leading-relaxed">
            Three free tools built from real client work. Get an actionable result in under 2 minutes.
          </p>
        </section>

        {/* Tools Grid */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <article
                key={tool.title}
                className="card-glow spotlight rounded-[28px] p-7 sm:p-8 flex flex-col border border-white/80"
              >
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-black/[0.06] flex items-center justify-center mb-5">
                  <BrandIcon brand={tool.brand} size={28} />
                </div>
                <h2 className="text-xl font-bold text-on-surface mb-2">
                  {tool.title}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                  {tool.desc}
                </p>
                <ul className="space-y-2 mb-7">
                  {tool.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-on-surface">
                      <span className="material-symbols-outlined text-primary text-base shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={tool.href}
                  className="btn btn-glow mt-auto inline-flex items-center justify-center gap-2 text-sm font-semibold"
                >
                  {tool.cta}
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Email capture */}
        <section className="max-w-xl mx-auto mb-16">
          <EmailCapture source="free-tools" variant="inline" />
        </section>

        {/* Cross-sell */}
        <section className="max-w-3xl mx-auto">
          <div className="card-glow spotlight rounded-[32px] p-8 md:p-12 text-center border border-white/80">
            <p className="eyebrow mb-2">Want this run for you?</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface mb-3">
              I run these systems for clients every week.
            </h2>
            <p className="text-on-surface-variant text-base mb-8 max-w-xl mx-auto">
              The tools are the free version. Book a call if you want me to manage your content, editing, and channel growth end-to-end.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact" className="btn btn-glow inline-flex items-center gap-2">
                Book a strategy call
                <span className="material-symbols-outlined text-base">event</span>
              </Link>
              <Link href="/services" className="btn btn-secondary inline-flex items-center gap-2">
                See services &amp; pricing
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
