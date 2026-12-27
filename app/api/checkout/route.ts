import { NextRequest, NextResponse } from "next/server";
import { getEditingPlan } from "@/lib/editing-plans";
import { EMAIL_RE } from "@/lib/youtube";
import {
  escapeHtml,
  emailConfigured,
  sendEmail,
  notifyAdmin,
  logLead,
  rateLimited,
} from "@/lib/leads";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (rateLimited(ip, 15, 60 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests. Please wait a bit and try again." }, { status: 429 });
    }

    const body = await request.json().catch(() => ({}));
    const { planId, name: rawName, email: rawEmail } = body as Record<string, string>;

    const plan = getEditingPlan(planId || "");
    if (!plan) {
      return NextResponse.json({ error: "Invalid plan selected." }, { status: 400 });
    }

    const name = (rawName || "").trim();
    const email = (rawEmail || "").trim();
    if (!name || !EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter your name and a valid email address." }, { status: 400 });
    }

    const origin =
      request.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://anuj4u.in";

    // 0) Direct Payment Links (Lemon Squeezy, PayPal, Gumroad, Wise, etc.)
    const directLinks: Record<string, string | undefined> = {
      system: process.env.CHECKOUT_URL_SYSTEM,
      setup: process.env.CHECKOUT_URL_SETUP,
      month: process.env.CHECKOUT_URL_MONTH,
    };
    const directUrl = directLinks[plan.id];
    if (directUrl) {
      await logLead({
        source: "editing-system-checkout",
        planId: plan.id,
        planName: plan.name,
        price: plan.price,
        name,
        email,
        status: "redirected-to-payment-link",
      });
      if (emailConfigured()) {
        await notifyAdmin(
          `Checkout Started: ${plan.name} (${plan.price})`,
          `<p><b>Customer:</b> ${escapeHtml(name)} (${escapeHtml(email)})</p>
           <p><b>Plan:</b> ${escapeHtml(plan.name)} — ${escapeHtml(plan.price)}</p>`
        );
      }
      const sep = directUrl.includes("?") ? "&" : "?";
      const checkoutUrl = `${directUrl}${sep}checkout[email]=${encodeURIComponent(email)}&checkout[name]=${encodeURIComponent(name)}`;
      return NextResponse.json({ ok: true, mode: "link", checkoutUrl });
    }

    // 1) Primary: Razorpay Payment Link (supports International Cards in USD + Apple Pay + UPI)
    const rzpKey = process.env.RAZORPAY_KEY_ID;
    const rzpSecret = process.env.RAZORPAY_KEY_SECRET;
    if (rzpKey && rzpSecret) {
      const auth = Buffer.from(`${rzpKey}:${rzpSecret}`).toString("base64");
      const res = await fetch("https://api.razorpay.com/v1/payment_links", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: plan.amountCents,
          currency: "USD",
          accept_partial: false,
          description: `Anuj Editing System — ${plan.name}`,
          customer: { name, email },
          notify: { sms: false, email: true },
          reminder_enable: false,
          notes: {
            planId: plan.id,
            planName: plan.name,
            customerName: name,
            customerEmail: email,
          },
          callback_url: `${origin}/editing-system/delivery?plan=${encodeURIComponent(plan.id)}`,
          callback_method: "get",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.short_url) {
        console.error("[checkout] Razorpay error:", data);
        return NextResponse.json(
          { error: data?.error?.description || "Unable to start Razorpay checkout right now." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "razorpay", checkoutUrl: data.short_url });
    }

    // 2) Secondary: Stripe Checkout Session if configured
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (stripeKey) {
      const params = new URLSearchParams();
      params.set("mode", "payment");
      params.set("customer_email", email);
      params.set("line_items[0][price_data][currency]", "usd");
      params.set("line_items[0][price_data][unit_amount]", String(plan.amountCents));
      params.set("line_items[0][price_data][product_data][name]", `Anuj Editing System — ${plan.name}`);
      params.set("line_items[0][price_data][product_data][description]", plan.tagline);
      params.set("line_items[0][quantity]", "1");
      params.set("metadata[planId]", plan.id);
      params.set("metadata[customerName]", name);
      params.set("success_url", `${origin}/editing-system/delivery?session_id={CHECKOUT_SESSION_ID}`);
      params.set("cancel_url", `${origin}/editing-system#pricing`);

      const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${stripeKey}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });

      const session = await res.json().catch(() => ({}));
      if (!res.ok || !session?.url) {
        console.error("[checkout] Stripe error:", session);
        return NextResponse.json(
          { error: session?.error?.message || "Unable to start checkout right now. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "stripe", checkoutUrl: session.url });
    }

    // 3) Fallback when payment keys are not yet configured
    await logLead({
      source: "editing-system-checkout",
      planId: plan.id,
      planName: plan.name,
      price: plan.price,
      name,
      email,
      status: "awaiting-payment-link",
    });

    if (emailConfigured()) {
      await notifyAdmin(
        `New Editing System Order Request: ${plan.name} (${plan.price})`,
        `<p><b>Customer:</b> ${escapeHtml(name)} (${escapeHtml(email)})</p>
         <p><b>Plan:</b> ${escapeHtml(plan.name)} — ${escapeHtml(plan.price)}</p>
         <p><i>Note: Add RAZORPAY_KEY_ID &amp; RAZORPAY_KEY_SECRET in Vercel to enable instant checkout.</i></p>`
      );

      const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || `${origin}/contact?service=editing-system-${plan.id}`;
      await sendEmail({
        to: [email],
        subject: `Your ${plan.name} Request + Free YouTube Growth Playbook (PDF)`,
        html: `<!DOCTYPE html><html><body style="margin:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;color:#111827;">
        <div style="max-width:560px;margin:0 auto;padding:24px;">
          <div style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:24px;">
            <h2 style="margin:0 0 8px;color:#111827;">Thanks, ${escapeHtml(name)}!</h2>
            <p style="font-size:14px;color:#374151;line-height:1.6;">
              I received your request for <b>${escapeHtml(plan.name)} (${escapeHtml(plan.price)})</b>. I&apos;ll send your direct payment link and onboarding access shortly.
            </p>
            <p style="font-size:14px;color:#374151;line-height:1.6;">
              In the meantime, here is your free copy of <b>The YouTube Growth &amp; Packaging Playbook (PDF)</b>:
            </p>
            <p style="margin:18px 0;">
              <a href="${escapeHtml(origin)}/resources/anuj-youtube-growth-playbook.pdf" style="display:inline-block;background:#4936e6;color:#fff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 18px;border-radius:8px;margin-right:8px;">Download PDF Guide ↓</a>
              <a href="${escapeHtml(bookingUrl)}" style="display:inline-block;background:#111827;color:#fff;text-decoration:none;font-weight:600;font-size:13px;padding:10px 18px;border-radius:8px;">Book Setup Call →</a>
            </p>
            <p style="font-size:12px;color:#6b7280;margin:0;">Anuj Mishra · contact@anuj4u.in</p>
          </div>
        </div></body></html>`,
      }).catch((e) => console.warn("[checkout] fallback email failed:", e));
    }

    return NextResponse.json({
      ok: true,
      mode: "manual",
      message: `Request received for ${plan.name} (${plan.price}). Check ${email} for confirmation and your free PDF guide—I'll send your payment link shortly.`,
    });
  } catch (err) {
    console.error("[api/checkout] error:", err);
    return NextResponse.json({ error: "Something went wrong starting checkout." }, { status: 500 });
  }
}
