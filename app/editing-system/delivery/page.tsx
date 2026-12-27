import React from "react";
import Link from "next/link";
import { getEditingPlan } from "@/lib/editing-plans";

export const dynamic = "force-dynamic";

interface VerifiedOrder {
  paid: boolean;
  email: string | null;
  planName: string;
  includesCall: boolean;
  planId: string;
}

async function verifyRazorpayPaymentLink(linkId: string): Promise<VerifiedOrder | null> {
  const rzpKey = process.env.RAZORPAY_KEY_ID;
  const rzpSecret = process.env.RAZORPAY_KEY_SECRET;
  if (!rzpKey || !rzpSecret || !linkId) return null;

  try {
    const auth = Buffer.from(`${rzpKey}:${rzpSecret}`).toString("base64");
    const res = await fetch(`https://api.razorpay.com/v1/payment_links/${encodeURIComponent(linkId)}`, {
      headers: { Authorization: `Basic ${auth}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    const plan = getEditingPlan(data?.notes?.planId || "");
    return {
      paid: data?.status === "paid",
      email: data?.customer?.email || data?.notes?.customerEmail || null,
      planName: plan?.name || "Anuj Editing System",
      includesCall: plan?.includesCall ?? true,
      planId: plan?.id || "setup",
    };
  } catch {
    return null;
  }
}

async function verifyStripeSession(sessionId: string): Promise<VerifiedOrder | null> {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey || !sessionId) return null;

  try {
    const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      headers: { Authorization: `Bearer ${stripeKey}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    const plan = getEditingPlan(data?.metadata?.planId || "");
    return {
      paid: data?.payment_status === "paid",
      email: data?.customer_email || data?.customer_details?.email || null,
      planName: plan?.name || "Anuj Editing System",
      includesCall: plan?.includesCall ?? true,
      planId: plan?.id || "setup",
    };
  } catch {
    return null;
  }
}

export default async function EditingSystemDeliveryPage({
  searchParams,
}: {
  searchParams: {
    session_id?: string;
    razorpay_payment_link_id?: string;
  };
}) {
  const rzpLinkId = searchParams?.razorpay_payment_link_id || "";
  const sessionId = searchParams?.session_id || "";

  const order = rzpLinkId
    ? await verifyRazorpayPaymentLink(rzpLinkId)
    : sessionId
    ? await verifyStripeSession(sessionId)
    : null;

  const bundleUrl = process.env.EDITING_SYSTEM_DOWNLOAD_URL || "";
  const bookingUrl =
    process.env.NEXT_PUBLIC_BOOKING_URL ||
    `/contact?service=editing-system-${order?.planId || "setup"}`;

  return (
    <div className="min-h-screen bg-surface py-16 px-5 sm:px-6 max-w-[760px] mx-auto">
      {order?.paid ? (
        <div className="glass-card rounded-3xl p-8 md:p-10 border border-emerald-500/25">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 text-xs font-bold mb-4">
            <span className="material-symbols-outlined text-base">verified</span>
            Payment Confirmed
          </div>
          <h1 className="text-3xl font-bold text-on-surface mb-2">
            Your {order.planName} Files Are Ready
          </h1>
          <p className="text-sm text-on-surface-variant mb-7 leading-relaxed">
            {order.email ? (
              <>
                We also sent a copy of these download links to <strong>{order.email}</strong>.
              </>
            ) : (
              "Download your guide and onboarding files below."
            )}
          </p>

          <div className="space-y-3 mb-7">
            {bundleUrl ? (
              <a
                href={bundleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined">folder_zip</span>
                  Download Editing System Skill Bundle
                </span>
                <span className="material-symbols-outlined">download</span>
              </a>
            ) : (
              <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant/40 text-sm text-on-surface-variant">
                Your private skill bundle access link is being provisioned and sent to your email by Anuj (within a few hours—or reply to your confirmation email anytime).
              </div>
            )}

            <a
              href="/resources/anuj-youtube-growth-playbook.pdf"
              download="Anuj-Mishra-YouTube-Growth-Playbook.pdf"
              className="flex items-center justify-between p-4 rounded-2xl bg-surface-container border border-outline-variant/50 text-on-surface font-semibold text-sm hover:bg-surface-container-high transition-all"
            >
              <span className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary">picture_as_pdf</span>
                YouTube Growth &amp; Packaging Playbook (PDF)
              </span>
              <span className="material-symbols-outlined text-primary">download</span>
            </a>

            <Link
              href="/resources"
              className="flex items-center justify-between p-4 rounded-2xl bg-surface-container border border-outline-variant/50 text-on-surface font-semibold text-sm hover:bg-surface-container-high transition-all"
            >
              <span className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary">menu_book</span>
                Open Full Creator Resource Hub
              </span>
              <span className="material-symbols-outlined text-primary">arrow_forward</span>
            </Link>
          </div>

          {order.includesCall && (
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 text-center">
              <h2 className="font-bold text-on-surface text-base mb-1">
                Book Your 1-on-1 Setup Call
              </h2>
              <p className="text-xs text-on-surface-variant mb-4">
                Grab a slot on Anuj&apos;s calendar so we can install everything and edit your first video together.
              </p>
              <a
                href={bookingUrl}
                className="inline-flex items-center gap-2 bg-[#1d1d1f] text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-black transition-all"
              >
                Schedule Setup Call →
              </a>
            </div>
          )}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-8 md:p-10 text-center border border-outline-variant/40">
          <span className="material-symbols-outlined text-4xl text-primary mb-3 block">lock</span>
          <h1 className="text-2xl font-bold text-on-surface mb-2">Order Verification Required</h1>
          <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
            We couldn&apos;t verify a completed checkout session from this link. If you just completed payment, check your email for your delivery link or write to{" "}
            <a href="mailto:contact@anuj4u.in" className="text-primary font-semibold">
              contact@anuj4u.in
            </a>
            .
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/editing-system#pricing"
              className="bg-primary text-white font-semibold px-6 py-3 rounded-full text-sm"
            >
              Back to Editing System
            </Link>
            <Link
              href="/resources"
              className="glass-card text-on-surface font-semibold px-6 py-3 rounded-full text-sm border border-outline-variant/50"
            >
              Free PDF &amp; Resources
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
