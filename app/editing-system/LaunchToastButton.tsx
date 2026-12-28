"use client";

import React, { useState } from "react";
import Link from "next/link";
import { EDITING_PLANS, EditingPlan } from "@/lib/editing-plans";

export function PricingGrid() {
  const [selectedPlan, setSelectedPlan] = useState<EditingPlan | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [manualMessage, setManualMessage] = useState("");

  const openModal = (plan: EditingPlan) => {
    if (plan.isCustom) {
      window.location.href = "/contact?service=editing-system-custom";
      return;
    }
    setSelectedPlan(plan);
    setError("");
    setManualMessage("");
  };

  const closeModal = () => {
    setSelectedPlan(null);
    setError("");
    setManualMessage("");
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId: selectedPlan.id, name, email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || "Unable to continue. Please try again.");
        setLoading(false);
        return;
      }
      if (data?.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      setManualMessage(
        data?.message ||
          `Request received for ${selectedPlan.name}. Check ${email} for your PDF guide and payment link.`
      );
      setLoading(false);
    } catch {
      setError("Network error. Please check your connection and try again.");
      setLoading(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.12fr_1fr] gap-5 items-stretch mt-8 sm:mt-10 text-left max-w-[540px] lg:max-w-none mx-auto">
        {EDITING_PLANS.map((plan) => (
          <article
            key={plan.id}
            className={`relative rounded-[24px] p-6 sm:p-8 flex flex-col overflow-hidden ${
              plan.featured
                ? "text-white lg:-my-3 lg:py-11 order-first lg:order-none shadow-[0_34px_70px_-28px_rgba(73,54,230,0.72)] border border-white/25"
                : "glass-card text-on-surface"
            }`}
            style={
              plan.featured
                ? {
                    background:
                      "radial-gradient(95% 75% at 10% 0%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 58%), linear-gradient(145deg, #4936e6 0%, #6545ec 52%, #8b5cf6 100%)",
                  }
                : undefined
            }
          >
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[20px] font-bold tracking-[-0.015em] leading-snug">
                  {plan.name}
                </h3>
                <div className="flex items-center gap-1.5">
                  {plan.discountBadge && (
                    <span
                      className={`text-[11px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full whitespace-nowrap ${
                        plan.featured
                          ? "bg-emerald-400/20 text-emerald-100 border border-emerald-300/30"
                          : "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20"
                      }`}
                    >
                      {plan.discountBadge}
                    </span>
                  )}
                  {plan.featured && (
                    <span className="text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm border border-white/25 whitespace-nowrap">
                      Most chosen
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-baseline gap-2.5 mt-3 mb-2">
                <strong className="text-[44px] sm:text-[52px] xl:text-[56px] font-extrabold tracking-[-0.045em] leading-none tabular-nums">
                  {plan.price}
                </strong>
                {plan.originalPrice && (
                  <span
                    className={`text-[20px] sm:text-[22px] font-semibold line-through tabular-nums ${
                      plan.featured ? "text-white/60" : "text-on-surface-variant/60"
                    }`}
                  >
                    {plan.originalPrice}
                  </span>
                )}
              </div>
              <p
                className={`text-[15.5px] ${
                  plan.featured ? "text-white/85" : "text-on-surface-variant"
                }`}
              >
                {plan.tagline}
              </p>
              <ul className="list-none p-0 my-6 space-y-2.5">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-[15px] leading-snug"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`shrink-0 mt-0.5 ${
                        plan.featured ? "text-white" : "text-primary"
                      }`}
                      aria-hidden="true"
                    >
                      <path d="m4 11 4 4 8-10" />
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openModal(plan)}
                className={`mt-auto w-full min-h-[50px] rounded-full font-semibold text-[15.5px] transition-all active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  plan.featured
                    ? "bg-white text-[#1d1d1f] hover:bg-[#f5f3ff] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] focus-visible:outline-white"
                    : "btn btn-glow w-full focus-visible:outline-primary"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedPlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Checkout for ${selectedPlan.name}`}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative text-left">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close checkout"
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>

            <p className="text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
              Instant File &amp; Access Delivery
            </p>
            <h3 className="text-xl font-bold text-slate-900">
              {selectedPlan.name} · {selectedPlan.price}
            </h3>
            <p className="text-xs text-slate-600 mt-1 mb-5">
              Enter your email to receive your files and setup instructions right after payment.
            </p>

            {manualMessage ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
                  {manualMessage}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/resources"
                    className="inline-flex items-center gap-1.5 bg-primary text-white font-semibold px-4 py-2.5 rounded-xl text-xs"
                  >
                    Open Free Resources &amp; PDF
                  </Link>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 text-slate-700"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCheckout} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                {error && (
                  <p role="alert" className="text-xs text-red-600">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3.5 rounded-xl text-sm transition-all disabled:opacity-60"
                >
                  {loading ? "Preparing checkout…" : `Continue to Payment (${selectedPlan.price}) →`}
                </button>
                <p className="text-[11px] text-slate-500 text-center">
                  Files are emailed automatically and unlocked on the delivery page after payment.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function SampleEditButton({ label = "Send my raw clip" }: { label?: string }) {
  return (
    <Link
      href="/contact?service=production-pod"
      className="btn btn-glow min-h-[52px] px-7 text-[15.5px] font-semibold w-full sm:w-auto inline-flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {label}
    </Link>
  );
}
