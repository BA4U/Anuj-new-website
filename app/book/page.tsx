"use client";

import React, { useEffect } from "react";
import Link from "next/link";

const CAL_LINK = "anuj-4u/15min";
const CAL_URL = process.env.NEXT_PUBLIC_BOOKING_URL || `https://cal.com/${CAL_LINK}`;

declare global {
  interface Window {
    Cal?: ((...args: unknown[]) => void) & {
      ns?: Record<string, (...args: unknown[]) => void>;
      loaded?: boolean;
      q?: unknown[];
    };
  }
}

export default function BookPage() {
  useEffect(() => {
    (function (C: Window, A: string, L: string) {
      const p = function (a: { q?: unknown[] }, ar: unknown) {
        a.q = a.q || [];
        a.q.push(ar);
      };
      const d = C.document;
      C.Cal =
        C.Cal ||
        function (...args: unknown[]) {
          const cal = C.Cal!;
          const ar = args;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            d.head.appendChild(d.createElement("script")).src = A;
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api = function (...nsArgs: unknown[]) {
              p(api as { q?: unknown[] }, nsArgs);
            } as ((...args: unknown[]) => void) & { q?: unknown[] };
            const namespace = ar[1] as string;
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns = cal.ns || {};
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace] as { q?: unknown[] }, ar);
              p(cal, ["initNamespace", namespace]);
            } else p(cal, ar);
            return;
          }
          p(cal, ar);
        };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    window.Cal?.("init", "15min", { origin: "https://app.cal.com" });

    window.Cal?.ns?.["15min"]?.("inline", {
      elementOrSelector: "#my-cal-inline",
      config: { layout: "month_view", theme: "light" },
      calLink: CAL_LINK,
    });

    window.Cal?.ns?.["15min"]?.("ui", {
      theme: "light",
      styles: { branding: { brandColor: "#4936e6" } },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }, []);

  return (
    <div className="relative overflow-hidden min-h-screen w-full">
      <div className="aurora aurora-a w-[540px] h-[540px] -top-36 -left-36 opacity-45 pointer-events-none" />
      <div className="aurora aurora-b w-[480px] h-[480px] top-1/4 -right-36 opacity-35 pointer-events-none" />

      <div className="max-w-[1060px] mx-auto px-5 sm:px-6 lg:px-10 pt-10 md:pt-14 pb-16 relative z-10">
        <header className="text-center max-w-2xl mx-auto mb-8">
          <p className="eyebrow mb-2">Calendar</p>
          <h1 className="text-[34px] sm:text-[46px] md:text-[54px] display text-on-surface mb-3">
            Book a <span className="gradient-text">Free 15-Min Call.</span>
          </h1>
          <p className="text-[16px] md:text-[17.5px] text-on-surface-variant leading-relaxed">
            Pick a date and time below to review your channel, content strategy, editing, or LinkedIn growth.
          </p>
        </header>

        <div className="card-glow spotlight rounded-[28px] p-3 sm:p-5 border border-white/80">
          <div
            id="my-cal-inline"
            className="w-full min-h-[620px] rounded-[20px] overflow-hidden bg-white"
          />
          <div className="text-center pt-4 pb-1">
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              Open calendar in a new tab
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-on-surface-variant">
            Prefer to send a quick message instead?{" "}
            <Link href="/contact" className="text-primary font-semibold hover:underline">
              Use the contact form
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
