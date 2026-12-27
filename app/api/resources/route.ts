import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE } from "@/lib/youtube";
import { getResourceById, RESOURCE_PLAYBOOKS } from "@/lib/resources";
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
      return NextResponse.json({ error: "Too many requests. Please try again in an hour." }, { status: 429 });
    }

    const body = await request.json().catch(() => ({}));
    const { resourceId, email: rawEmail, name: rawName, website } = body as Record<string, string>;

    if (website) return NextResponse.json({ ok: true });

    const email = (rawEmail || "").trim();
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const resource = getResourceById(resourceId || "") || RESOURCE_PLAYBOOKS[0];
    const name = (rawName || "").trim();
    const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://anuj4u.in";
    const pdfUrl = `${origin}${resource.pdfPath}`;
    const resourcesUrl = `${origin}/resources`;
    const bookingUrl =
      process.env.NEXT_PUBLIC_BOOKING_URL ||
      `${origin}/contact?service=${encodeURIComponent(resource.bookingService)}`;

    const sheetOk = await logLead({
      source: "resources-hub",
      resourceId: resource.id,
      resourceTitle: resource.title,
      email,
      name: name || "Creator",
      status: "resources-sent",
    });

    if (!emailConfigured()) {
      if (sheetOk) return NextResponse.json({ ok: true, pdfUrl });
      return NextResponse.json(
        { error: "Our email service is currently unavailable. You can still download the PDF directly below." },
        { status: 503 }
      );
    }

    await notifyAdmin(
      `New Resource Download: ${resource.title}`,
      `<p><b>Email:</b> ${escapeHtml(email)}</p>
       ${name ? `<p><b>Name:</b> ${escapeHtml(name)}</p>` : ""}
       <p><b>Playbook:</b> ${escapeHtml(resource.title)}</p>`
    );

    const highlightsHtml = resource.highlights
      .map((h) => `<li style="margin-bottom:4px;">${escapeHtml(h)}</li>`)
      .join("");

    const html = `<!DOCTYPE html><html><body style="margin:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;color:#111827;">
    <div style="background:linear-gradient(135deg,#111827,#1f2937);padding:34px 24px;text-align:center;color:#fff;">
      <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#a5b4fc;">Your Free Playbook</p>
      <h1 style="margin:0 0 6px;font-size:22px;font-weight:700;">${escapeHtml(resource.title)}</h1>
      <p style="margin:0;font-size:14px;color:#d1d5db;">Ready to download and apply right away</p>
    </div>
    <div style="max-width:580px;margin:0 auto;padding:24px;">
      <p style="font-size:14px;color:#374151;line-height:1.65;margin-top:0;">
        Hey${name ? ` ${escapeHtml(name)}` : ""}! Here is your free copy of <b>${escapeHtml(resource.title)}</b>:
      </p>
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:22px;margin:18px 0;text-align:center;">
        <p style="margin:0 0 12px;font-size:14px;font-weight:700;color:#111827;">${escapeHtml(resource.title)} (PDF)</p>
        <a href="${escapeHtml(pdfUrl)}" style="display:inline-block;background:#4936e6;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 24px;border-radius:10px;margin-bottom:10px;">Download PDF Guide ↓</a>
        <p style="margin:10px 0 0;font-size:12px;color:#6b7280;">
          Browse all free playbooks anytime at <a href="${escapeHtml(resourcesUrl)}" style="color:#4936e6;">${escapeHtml(resourcesUrl)}</a>
        </p>
      </div>
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:18px;margin-bottom:18px;">
        <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:#4936e6;text-transform:uppercase;letter-spacing:0.6px;">Inside This Guide</p>
        <ul style="margin:0;padding-left:18px;font-size:13px;color:#374151;line-height:1.65;">
          ${highlightsHtml}
        </ul>
      </div>
      <div style="background:linear-gradient(135deg,#111827,#1f2937);border-radius:16px;padding:24px;text-align:center;color:#fff;">
        <h2 style="font-size:17px;font-weight:700;margin:0 0 8px;color:#fff;">Want me to apply this to your channel or videos?</h2>
        <p style="font-size:13px;color:#d1d5db;margin:0 0 16px;line-height:1.6;">Book a free 15-minute call with me and we will map out your next uploads together.</p>
        <a href="${escapeHtml(bookingUrl)}" style="display:inline-block;background:#4936e6;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 24px;border-radius:10px;">Book a 1-on-1 Call with Anuj →</a>
      </div>
      <p style="margin-top:20px;font-size:13px;color:#6b7280;text-align:center;">Anuj Mishra · Solo Growth Partner · <a href="mailto:contact@anuj4u.in" style="color:#4936e6;">contact@anuj4u.in</a></p>
    </div></body></html>`;

    const adminEmail = process.env.ADMIN_EMAIL;
    await sendEmail({
      to: [email],
      bcc: adminEmail ? [adminEmail] : undefined,
      subject: resource.emailSubject,
      html,
    });

    return NextResponse.json({ ok: true, pdfUrl });
  } catch (err) {
    console.error("[api/resources] error:", err);
    return NextResponse.json({ error: "Could not send email right now. You can download the PDF directly." }, { status: 500 });
  }
}
