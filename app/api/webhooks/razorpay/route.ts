import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getEditingPlan } from "@/lib/editing-plans";
import { escapeHtml, emailConfigured, sendEmail, notifyAdmin, logLead } from "@/lib/leads";

function verifyRazorpaySignature(rawBody: string, signature: string, secret: string): boolean {
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const sigHeader = request.headers.get("x-razorpay-signature") || "";

  if (webhookSecret && !verifyRazorpaySignature(rawBody, sigHeader, webhookSecret)) {
    return NextResponse.json({ error: "Invalid Razorpay signature" }, { status: 400 });
  }

  let event: {
    event?: string;
    payload?: {
      payment_link?: { entity?: Record<string, unknown> };
      payment?: { entity?: Record<string, unknown> };
    };
  };

  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (event.event === "payment_link.paid" || event.event === "payment.captured") {
    const linkEntity = event.payload?.payment_link?.entity || {};
    const paymentEntity = event.payload?.payment?.entity || {};
    const notes =
      (linkEntity.notes as Record<string, string> | undefined) ||
      (paymentEntity.notes as Record<string, string> | undefined) ||
      {};
    const customer = (linkEntity.customer as Record<string, string> | undefined) || {};

    const customerEmail =
      customer.email ||
      notes.customerEmail ||
      (paymentEntity.email as string | undefined) ||
      "";
    const customerName = customer.name || notes.customerName || "there";
    const plan = getEditingPlan(notes.planId || "");
    const linkId = (linkEntity.id as string | undefined) || (paymentEntity.id as string | undefined) || "";

    if (customerEmail) {
      const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://anuj4u.in";
      const deliveryUrl = `${origin}/editing-system/delivery?razorpay_payment_link_id=${encodeURIComponent(
        (linkEntity.id as string | undefined) || ""
      )}&razorpay_payment_link_status=paid`;
      const pdfUrl = `${origin}/resources/anuj-youtube-growth-playbook.pdf`;
      const bundleUrl = process.env.EDITING_SYSTEM_DOWNLOAD_URL || "";
      const bookingUrl =
        process.env.NEXT_PUBLIC_BOOKING_URL ||
        `${origin}/contact?service=editing-system-${plan?.id || "setup"}`;

      await logLead({
        source: "razorpay-purchase",
        planId: plan?.id || "unknown",
        planName: plan?.name || "Editing System",
        email: customerEmail,
        name: customerName,
        referenceId: linkId,
        status: "paid",
      });

      if (emailConfigured()) {
        await notifyAdmin(
          `Razorpay Payment Received: ${plan?.name || "Editing System"} (${plan?.price || ""})`,
          `<p><b>Customer:</b> ${escapeHtml(customerName)} (${escapeHtml(customerEmail)})</p>
           <p><b>Plan:</b> ${escapeHtml(plan?.name || "Editing System")}</p>
           <p><b>Reference ID:</b> ${escapeHtml(linkId)}</p>`
        );

        await sendEmail({
          to: [customerEmail],
          subject: `Your ${plan?.name || "Editing System"} Files & Access Are Ready`,
          html: `<!DOCTYPE html><html><body style="margin:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;color:#111827;">
          <div style="background:linear-gradient(135deg,#111827,#1f2937);padding:32px 24px;text-align:center;color:#fff;">
            <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#a5b4fc;">Payment Confirmed</p>
            <h1 style="margin:0 0 6px;font-size:22px;font-weight:700;">Welcome to ${escapeHtml(plan?.name || "The Editing System")}</h1>
            <p style="margin:0;font-size:14px;color:#d1d5db;">Your downloadable files and onboarding links are below.</p>
          </div>
          <div style="max-width:580px;margin:0 auto;padding:24px;">
            <p style="font-size:14px;color:#374151;line-height:1.6;margin-top:0;">
              Hey ${escapeHtml(customerName)}, thank you for your purchase! Access your delivery page anytime here:
            </p>
            <div style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:20px;margin:16px 0;text-align:center;">
              <a href="${escapeHtml(deliveryUrl)}" style="display:inline-block;background:#4936e6;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 24px;border-radius:10px;margin-bottom:10px;">Open Your Delivery &amp; Files Page →</a>
              <div style="margin-top:10px;">
                <a href="${escapeHtml(pdfUrl)}" style="color:#4936e6;font-size:13px;font-weight:600;">Download Growth &amp; Packaging Playbook (PDF) ↓</a>
              </div>
              ${
                bundleUrl
                  ? `<div style="margin-top:8px;"><a href="${escapeHtml(bundleUrl)}" style="color:#047857;font-size:13px;font-weight:700;">Download Editing System Skill Bundle ↓</a></div>`
                  : ""
              }
            </div>
            ${
              plan?.includesCall
                ? `<div style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:12px;padding:16px;text-align:center;margin-bottom:16px;">
                    <p style="margin:0 0 8px;font-size:13.5px;font-weight:700;color:#111827;">Next Step: Book Your Private Setup Call</p>
                    <a href="${escapeHtml(bookingUrl)}" style="display:inline-block;background:#111827;color:#fff;text-decoration:none;font-weight:600;font-size:13px;padding:10px 20px;border-radius:8px;">Schedule Your Setup Call →</a>
                  </div>`
                : ""
            }
            <p style="font-size:12px;color:#6b7280;text-align:center;">Need help? Reply to this email or write to <a href="mailto:contact@anuj4u.in" style="color:#4936e6;">contact@anuj4u.in</a>.</p>
          </div></body></html>`,
        }).catch((e) => console.error("[razorpay-webhook] email failed:", e));
      }
    }
  }

  return NextResponse.json({ received: true });
}
