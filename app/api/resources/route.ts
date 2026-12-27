import { NextRequest, NextResponse } from "next/server";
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
    if (rateLimited(ip, 10, 60 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests. Please try again in an hour." }, { status: 429 });
    }

    const body = await request.json().catch(() => ({}));
    const { email: rawEmail, name: rawName, website } = body as Record<string, string>;

    if (website) return NextResponse.json({ ok: true });

    const email = (rawEmail || "").trim();
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const name = (rawName || "").trim();
    const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://anuj4u.in";
    const pdfUrl = `${origin}/resources/anuj-youtube-growth-playbook.pdf`;
    const resourcesUrl = `${origin}/resources`;
    const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || `${origin}/contact?service=content-engine`;

    const sheetOk = await logLead({
      source: "resources-hub",
      email,
      name: name || "Creator",
      status: "resources-sent",
    });

    if (!emailConfigured()) {
      if (sheetOk) return NextResponse.json({ ok: true, pdfUrl });
      return NextResponse.json(
        { error: "Our email service is currently unavailable. You can still download the PDF directly on this page." },
        { status: 503 }
      );
    }

    await notifyAdmin(
      `New Resource Pack Download: ${email}`,
      `<p><b>Email:</b> ${escapeHtml(email)}</p>
       ${name ? `<p><b>Name:</b> ${escapeHtml(name)}</p>` : ""}
       <p><b>Resource:</b> YouTube Growth &amp; Packaging Playbook (PDF) + Creator Hub</p>`
    );

    const html = `<!DOCTYPE html><html><body style="margin:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;color:#111827;">
    <div style="background:linear-gradient(135deg,#111827,#1f2937);padding:34px 24px;text-align:center;color:#fff;">
      <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#a5b4fc;">Your Creator Resource Pack</p>
      <h1 style="margin:0 0 6px;font-size:22px;font-weight:700;">The YouTube Growth &amp; Packaging Playbook</h1>
      <p style="margin:0;font-size:14px;color:#d1d5db;">PDF Guide + Title Formulas + 30-Second Hook Framework</p>
    </div>
    <div style="max-width:580px;margin:0 auto;padding:24px;">
      <p style="font-size:14px;color:#374151;line-height:1.65;margin-top:0;">
        Hey${name ? ` ${escapeHtml(name)}` : ""}! Here is your direct link to download the full PDF playbook and access all creator templates:
      </p>
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:20px;margin:18px 0;text-align:center;">
        <p style="margin:0 0 12px;font-size:14px;font-weight:700;color:#111827;">The YouTube Growth &amp; Packaging Playbook (PDF)</p>
        <a href="${escapeHtml(pdfUrl)}" style="display:inline-block;background:#4936e6;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 24px;border-radius:10px;margin-bottom:10px;">Download PDF Guide ↓</a>
        <p style="margin:10px 0 0;font-size:12px;color:#6b7280;">
          Or view all templates &amp; tools anytime at <a href="${escapeHtml(resourcesUrl)}" style="color:#4936e6;">${escapeHtml(resourcesUrl)}</a>
        </p>
      </div>
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:18px;margin-bottom:18px;">
        <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:#4936e6;text-transform:uppercase;letter-spacing:0.6px;">What&apos;s Included</p>
        <ul style="margin:0;padding-left:18px;font-size:13px;color:#374151;line-height:1.7;">
          <li><b>6 High-CTR Title Formulas</b> + the 52-character mobile rule</li>
          <li><b>Thumbnail 3-Element Rule</b> &amp; 10% zoom-out legibility test</li>
          <li><b>First-30-Second Hook Script</b> to stop early drop-offs</li>
          <li><b>2.0x Outlier Framework</b> + Description SEO &amp; Chapters checklist</li>
        </ul>
      </div>
      <div style="background:linear-gradient(135deg,#111827,#1f2937);border-radius:16px;padding:24px;text-align:center;color:#fff;">
        <h2 style="font-size:17px;font-weight:700;margin:0 0 8px;color:#fff;">Want me to apply this to your channel 1-on-1?</h2>
        <p style="font-size:13px;color:#d1d5db;margin:0 0 16px;line-height:1.6;">Book a free 15-minute call with me and we&apos;ll map out your next 4 titles, thumbnails, and intros together.</p>
        <a href="${escapeHtml(bookingUrl)}" style="display:inline-block;background:#4936e6;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 24px;border-radius:10px;">Book a 1-on-1 Call with Anuj →</a>
      </div>
      <p style="margin-top:20px;font-size:13px;color:#6b7280;text-align:center;">Anuj Mishra · Solo Growth Partner · <a href="mailto:contact@anuj4u.in" style="color:#4936e6;">contact@anuj4u.in</a></p>
    </div></body></html>`;

    await sendEmail({
      to: [email],
      subject: "Your YouTube Growth Playbook (PDF) + Creator Resources",
      html,
    });

    return NextResponse.json({ ok: true, pdfUrl });
  } catch (err) {
    console.error("[api/resources] error:", err);
    return NextResponse.json({ error: "Could not send resources email. Please download the PDF directly below." }, { status: 500 });
  }
}
