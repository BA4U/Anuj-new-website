import Link from "next/link";
import type { ReactNode } from "react";

/** Shared centered shell for the Work pages. */
export default function WorkShell({
  pill,
  title,
  accent,
  desc,
  children,
  ctaTitle,
  ctaText,
}: {
  pill: string;
  title: string;
  accent: string;
  desc: string;
  children: ReactNode;
  ctaTitle: string;
  ctaText: string;
}) {
  return (
    <div className="relative overflow-hidden w-full min-h-screen">
      <div className="aurora aurora-a w-[520px] h-[520px] -top-40 -left-40 opacity-45 pointer-events-none" />
      <div className="aurora aurora-b w-[460px] h-[460px] top-24 right-[-140px] opacity-35 pointer-events-none" />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 pt-8 md:pt-12 pb-14 md:pb-20 relative">
        <header className="text-center max-w-2xl mx-auto mb-8 md:mb-10 flex flex-col items-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-on-surface-variant hover:text-primary transition-colors mb-4"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            All work
          </Link>
          <h1 className="text-[32px] sm:text-[44px] md:text-[52px] display text-on-surface mb-2.5">
            {title} <span className="gradient-text">{accent}</span>
          </h1>
          <p className="text-[15.5px] md:text-[17px] text-on-surface-variant leading-relaxed">{desc}</p>
        </header>

        {children}

        <section className="mt-16 md:mt-24">
          <div className="card-glow p-8 md:p-12 text-center max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-[26px] md:text-[36px] display text-on-surface mb-3">{ctaTitle}</h2>
            <p className="text-[16px] text-on-surface-variant leading-relaxed mb-7 max-w-lg">{ctaText}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/youtube-funnel" className="btn btn-glow">
                Audit my channel
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Book a call
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
