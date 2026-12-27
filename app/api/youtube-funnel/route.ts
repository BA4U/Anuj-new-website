import { NextRequest, NextResponse } from "next/server";
import { parseChannelUrl, EMAIL_RE } from "@/lib/youtube";
import { inspectYouTubeChannel, YouTubeChannelData } from "@/lib/youtube-server";
import {
  escapeHtml,
  emailConfigured,
  sendEmail,
  notifyAdmin,
  logLead,
  geminiJson,
  rateLimited,
} from "@/lib/leads";

export const maxDuration = 60;

interface PlanDay {
  day: number;
  type: string;
  pillar: string;
  fix: string;
  title_ideas: string[];
  thumbnail_direction: string;
  why: string;
  metric_to_watch: string;
}

interface StrategyResponse {
  whatsWorking?: string[];
  problemsFound?: string[];
  auditSummary: string;
  plan: PlanDay[];
}

function buildPrompt(channel: YouTubeChannelData, channelUrl: string) {
  const recentTitlesFormatted =
    channel.recentVideos.length > 0
      ? channel.recentVideos
          .slice(0, 10)
          .map(
            (v, i) =>
              `${i + 1}. "${v.title}" (${v.published?.slice(0, 10)}${
                typeof v.views === "number" ? ` · ${v.views.toLocaleString()} views` : ""
              })`
          )
          .join("\n")
      : "No public recent uploads found in RSS feed.";

  const factorLines = channel.factors
    .map((f) => `- ${f.label}: ${f.score}/100 (${f.metric}) — ${f.insight}`)
    .join("\n");

  return `You are Anuj Mishra, an expert YouTube growth partner, thumbnail/packaging strategist, and retention editor.
Perform an HONEST, grounded, custom 30-day YouTube growth audit and plan for this specific creator.

CHANNEL METADATA AUDITED:
- Channel Name: ${channel.name}
- Channel Handle: ${channel.handle}
- Channel URL: ${channelUrl}
- Subscribers: ${channel.subscriberCount || "Unknown"} · Total Videos: ${channel.totalVideos || "Unknown"}
- Overall Channel Health Score: ${channel.overallScore}/100
- Channel Bio / About: ${channel.description || "No bio provided."}
- Detected Topics: ${channel.detectedTopics.join(", ") || "General"}
- Top Outlier Video: ${channel.topVideo ? `"${channel.topVideo.title}" (${channel.topVideo.views.toLocaleString()} views)` : "N/A"}

MULTI-FACTOR DIAGNOSTICS:
${factorLines}

RECENT UPLOADS (${channel.recentVideos.length} scanned):
${recentTitlesFormatted}

CRITICAL VALUE & HONESTY RULES:
1. BE HONEST AND NICHE-AWARE: If something is genuinely strong for their niche (e.g., consistent cadence, punchy title length, strong outlier format, good CTA links), explicitly appreciate and credit it in "whatsWorking". Do NOT invent fake flaws.
2. PINPOINT REAL PROBLEMS: In "problemsFound", call out the real bottlenecks holding back clicks and watch time — specifically across:
   - Titles (e.g., mobile truncation, missing curiosity gap/open loop, overly descriptive phrasing)
   - Thumbnails & visual packaging (contrast, focal point, text-to-title complementarity — and note where professional thumbnail design can lift CTR)
   - Intros & first 30 seconds (slow warmups/preambles vs immediate payoff & curiosity tension)
   - Cadence, chapters, or topic positioning gaps
3. Ground every day of the 30-day plan in their ACTUAL niche, recent video titles, view outliers, and weakest factor scores.
4. Provide original title ideas and concrete thumbnail directions specifically designed for this channel's audience.
5. Return ONLY a valid JSON object matching this schema, no markdown or extra commentary:

{
  "whatsWorking": [
    "Specific strength observed from their real channel/niche/metrics",
    "Another genuine strength worth doubling down on"
  ],
  "problemsFound": [
    "Specific title/thumbnail/intro/retention problem observed from their channel data",
    "Another concrete bottleneck and how fixing it (or delegating thumbnail design / retention editing) unlocks growth"
  ],
  "auditSummary": "2-3 sentences summarizing the honest verdict: what they are doing right for their niche, the #1 packaging/intro/retention bottleneck, and their highest-leverage growth move.",
  "plan": [
    {
      "day": 1,
      "type": "Hook Fix | Thumbnail + Title | New Video | Shorts | Community | Audit",
      "pillar": "Retention | Packaging | Discovery | Audience | Consistency",
      "fix": "Actionable 1-2 sentence instruction specifically relevant to their channel's themes",
      "title_ideas": ["Specific title 1 tailored to their niche", "Specific title 2 tailored to their niche"],
      "thumbnail_direction": "Concrete visual layout, subject framing, and 3-word overlay text",
      "why": "1-2 sentences on how this moves average view duration or click-through rate",
      "metric_to_watch": "Specific metric e.g. CTR, Average percentage viewed, First 30s retention"
    }
  ]
}

Ensure the "plan" array contains exactly 30 unique, progressively structured days.`;
}

function getLetterGrade(score: number): string {
  if (score >= 90) return "A";
  if (score >= 82) return "B+";
  if (score >= 74) return "B";
  if (score >= 65) return "C+";
  return "C";
}

function planEmailHtml(
  channel: YouTubeChannelData,
  channelUrl: string,
  auditSummary: string,
  plan: PlanDay[],
  whatsWorking: string[] = [],
  problemsFound: string[] = []
) {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "https://anuj4u.in/book";
  const sortedFactors = [...channel.factors].sort((a, b) => a.score - b.score);
  const weakestFactorLabel = sortedFactors[0]?.label || "Title & Packaging CTR";
  const grade = getLetterGrade(channel.overallScore);
  const titleIdeas = buildTitleSuggestions(channel);

  const videosWithViews = channel.recentVideos.filter((v) => typeof v.views === "number");
  const sortedByViews = [...videosWithViews].sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
  const bestRecent = sortedByViews[0];
  const lowestRecent = sortedByViews.length > 1 ? sortedByViews[sortedByViews.length - 1] : null;

  const factorTableRows = channel.factors
    .map((f) => {
      const statusColor = f.score >= 75 ? "#047857" : f.score >= 55 ? "#b45309" : "#b91c1c";
      const statusBg = f.score >= 75 ? "#ecfdf5" : f.score >= 55 ? "#fffbeb" : "#fef2f2";
      const statusLabel = f.score >= 75 ? "Strong" : f.score >= 55 ? "Needs Work" : "Priority Fix";
      return `
      <tr>
        <td style="padding:12px 10px;border-bottom:1px solid #e2e8f0;vertical-align:top;">
          <div style="font-size:13px;font-weight:700;color:#0f172a;">${escapeHtml(f.label)}</div>
          <div style="font-size:11px;color:#64748b;font-family:monospace;margin-top:2px;">${escapeHtml(f.metric)}</div>
        </td>
        <td style="padding:12px 10px;border-bottom:1px solid #e2e8f0;vertical-align:top;white-space:nowrap;text-align:right;">
          <span style="font-size:13px;font-weight:700;color:#0f172a;">${f.score}/100</span><br/>
          <span style="display:inline-block;margin-top:3px;font-size:10px;font-weight:700;padding:2px 7px;border-radius:4px;background:${statusBg};color:${statusColor};">${statusLabel}</span>
        </td>
        <td style="padding:12px 10px;border-bottom:1px solid #e2e8f0;vertical-align:top;font-size:12.5px;color:#334155;line-height:1.5;">
          ${escapeHtml(f.insight)}
        </td>
      </tr>`;
    })
    .join("");

  const actionRows = plan
    .slice(0, 7)
    .map(
      (d, idx) => `
    <div style="border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin-bottom:12px;background:#ffffff;">
      <div style="font-size:11px;font-weight:700;color:#4936e6;text-transform:uppercase;letter-spacing:0.6px;margin-bottom:8px;">
        Priority ${idx + 1} · ${escapeHtml(d.type)} (${escapeHtml(d.pillar)})
      </div>
      <ul style="margin:0;padding-left:18px;font-size:13px;color:#1e293b;line-height:1.65;">
        <li style="margin-bottom:4px;"><b>What should you do?</b> ${escapeHtml(d.fix)}</li>
        <li style="margin-bottom:4px;"><b>Why does this matter?</b> ${escapeHtml(d.why)}</li>
        ${
          d.title_ideas?.length
            ? `<li style="margin-bottom:4px;"><b>Title ideas to test:</b> ${d.title_ideas.map((t) => `&ldquo;${escapeHtml(t)}&rdquo;`).join(" &nbsp;|&nbsp; ")}</li>`
            : ""
        }
        <li style="margin-bottom:4px;"><b>Packaging / execution:</b> ${escapeHtml(d.thumbnail_direction)}</li>
        <li><b>What metric to track?</b> ${escapeHtml(d.metric_to_watch)}</li>
      </ul>
    </div>`
    )
    .join("");

  const avatarSnippet = channel.avatar
    ? `<img src="${escapeHtml(channel.avatar)}" alt="${escapeHtml(channel.name)}" style="width:48px;height:48px;border-radius:50%;border:1px solid #e2e8f0;object-fit:cover;" />`
    : "";

  const strongestFactor = sortedFactors[sortedFactors.length - 1];
  const weakestFactor = sortedFactors[0];
  const qaOverviewHtml = `
    <div style="border:1px solid #e2e8f0;border-radius:8px;padding:16px 18px;margin-bottom:16px;background:#f8fafc;">
      <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.8px;">Q&amp;A Audit Summary</p>
      <ul style="margin:0;padding-left:18px;font-size:13px;color:#1e293b;line-height:1.65;">
        <li style="margin-bottom:5px;"><b>How is the channel rated overall?</b> ${channel.overallScore}/100 (Grade ${grade}) based on ${channel.recentVideos.length} recent uploads.</li>
        ${
          strongestFactor
            ? `<li style="margin-bottom:5px;"><b>What is the strongest area?</b> ${escapeHtml(strongestFactor.label)} (${strongestFactor.score}/100) — ${escapeHtml(strongestFactor.metric)}.</li>`
            : ""
        }
        ${
          weakestFactor
            ? `<li style="margin-bottom:5px;"><b>What is the #1 bottleneck?</b> ${escapeHtml(weakestFactor.label)} (${weakestFactor.score}/100) — ${escapeHtml(weakestFactor.insight)}</li>`
            : ""
        }
        ${
          bestRecent && lowestRecent && bestRecent.title !== lowestRecent.title
            ? `<li><b>How wide is the view gap?</b> Top upload &ldquo;${escapeHtml(bestRecent.title)}&rdquo; hit <b>${(bestRecent.views ?? 0).toLocaleString()} views</b> vs. <b>${(lowestRecent.views ?? 0).toLocaleString()} views</b> on &ldquo;${escapeHtml(lowestRecent.title)}&rdquo;.</li>`
            : ""
        }
      </ul>
    </div>`;

  const strengthsHtml =
    whatsWorking.length > 0
      ? `<div style="border-left:3px solid #059669;background:#f8fafc;padding:12px 16px;margin-bottom:14px;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;color:#047857;text-transform:uppercase;letter-spacing:0.8px;">Q: What Is Already Working Well?</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:#1e293b;line-height:1.6;">
            ${whatsWorking.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}
          </ul>
        </div>`
      : "";

  const problemsHtml =
    problemsFound.length > 0
      ? `<div style="border-left:3px solid #dc2626;background:#f8fafc;padding:12px 16px;margin-bottom:18px;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;color:#b91c1c;text-transform:uppercase;letter-spacing:0.8px;">Q: What Actually Needs Fixing?</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:#1e293b;line-height:1.6;">
            ${problemsFound.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
          </ul>
        </div>`
      : "";

  const videoSpreadHtml = "";

  const titleIdeasHtml =
    titleIdeas.length > 0
      ? `<div style="border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin-bottom:18px;">
          <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.8px;">Title Rewrites Based on Your Recent Uploads</p>
          ${titleIdeas
            .map(
              (idea) => `<div style="padding:8px 0;border-top:1px solid #f1f5f9;">
                <p style="margin:0 0 3px;font-size:12px;color:#64748b;"><b>Current:</b> &ldquo;${escapeHtml(idea.original)}&rdquo;</p>
                <p style="margin:0 0 3px;font-size:13px;color:#0f172a;"><b>Test instead:</b> <span style="color:#4936e6;font-weight:700;">&ldquo;${escapeHtml(idea.suggestion)}&rdquo;</span></p>
                <p style="margin:0;font-size:12px;color:#475569;line-height:1.5;">${escapeHtml(idea.why)}</p>
              </div>`
            )
            .join("")}
        </div>`
      : "";

  return `<!DOCTYPE html><html><body style="margin:0;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#0f172a;padding:24px 12px;">
  <div style="max-width:660px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
    <div style="padding:24px 28px;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:16px;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align:middle;width:56px;">${avatarSnippet}</td>
          <td style="vertical-align:middle;padding-left:12px;">
            <div style="font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#4936e6;">YouTube Channel Audit Report</div>
            <h1 style="margin:2px 0 2px;font-size:20px;font-weight:700;color:#0f172a;">${escapeHtml(channel.name)}</h1>
            <div style="font-size:12.5px;color:#64748b;">${escapeHtml(channel.handle)}${channel.subscriberCount ? ` · ${escapeHtml(channel.subscriberCount)}` : ""} · ${channel.recentVideos.length} uploads reviewed</div>
          </td>
          <td style="vertical-align:middle;text-align:right;white-space:nowrap;">
            <div style="display:inline-block;border:1px solid #e2e8f0;border-radius:8px;padding:8px 14px;background:#f8fafc;text-align:center;">
              <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#64748b;">Rating</div>
              <div style="font-size:22px;font-weight:800;color:#0f172a;line-height:1.1;">${channel.overallScore}<span style="font-size:12px;font-weight:600;color:#64748b;">/100</span></div>
              <div style="font-size:11px;font-weight:700;color:#4936e6;">Grade ${grade}</div>
            </div>
          </td>
        </tr>
      </table>
    </div>
    <div style="padding:24px 28px;">
      ${qaOverviewHtml}
      ${strengthsHtml}
      ${problemsHtml}
      ${videoSpreadHtml}

      <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.8px;">Channel Scorecard</p>
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0;border-radius:8px;border-collapse:collapse;margin-bottom:20px;">
        <thead>
          <tr style="background:#f8fafc;">
            <th align="left" style="padding:9px 10px;border-bottom:1px solid #e2e8f0;font-size:11px;text-transform:uppercase;color:#64748b;">Factor</th>
            <th align="right" style="padding:9px 10px;border-bottom:1px solid #e2e8f0;font-size:11px;text-transform:uppercase;color:#64748b;">Rating</th>
            <th align="left" style="padding:9px 10px;border-bottom:1px solid #e2e8f0;font-size:11px;text-transform:uppercase;color:#64748b;">Assessment</th>
          </tr>
        </thead>
        <tbody>
          ${factorTableRows}
        </tbody>
      </table>

      ${titleIdeasHtml}

      <p style="margin:0 0 10px;font-size:11px;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.8px;">Priority Action Plan</p>
      ${actionRows}

      <div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:8px;padding:16px 18px;margin-top:20px;text-align:center;">
        <p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#4936e6;text-transform:uppercase;letter-spacing:0.6px;">Free Bonus Resource Pack</p>
        <p style="margin:0 0 10px;font-size:13.5px;font-weight:700;color:#0f172a;">Download the YouTube Growth &amp; Packaging Playbook (PDF)</p>
        <a href="https://anuj4u.in/resources/anuj-youtube-growth-playbook.pdf" style="display:inline-block;background:#4936e6;color:#ffffff;text-decoration:none;font-weight:600;font-size:12.5px;padding:9px 16px;border-radius:6px;margin-right:6px;">Download PDF Guide ↓</a>
        <a href="https://anuj4u.in/resources" style="display:inline-block;background:#ffffff;color:#4936e6;border:1px solid #c7d2fe;text-decoration:none;font-weight:600;font-size:12.5px;padding:8px 14px;border-radius:6px;">Open Resource Hub</a>
      </div>

      <div style="border:1px solid #e2e8f0;background:#f8fafc;border-radius:8px;padding:18px 20px;margin-top:20px;">
        <p style="margin:0 0 4px;font-size:14px;font-weight:700;color:#0f172a;">Want me to walk through ${escapeHtml(channel.name)} 1-on-1?</p>
        <p style="margin:0 0 12px;font-size:13px;color:#475569;line-height:1.55;">I work directly with creators to fix their #1 bottleneck (${escapeHtml(weakestFactorLabel)}), redesign thumbnails, and tighten retention editing. Grab a free 15-minute slot to review your next 3 videos together.</p>
        <a href="${escapeHtml(bookingUrl)}" style="display:inline-block;background:#0f172a;color:#ffffff;text-decoration:none;font-weight:600;font-size:13px;padding:10px 18px;border-radius:6px;">Book Free 15-Min Teardown →</a>
      </div>

      <p style="font-size:12px;color:#64748b;margin:20px 0 0;text-align:center;">
        Anuj Mishra · <a href="https://anuj4u.in" style="color:#4936e6;text-decoration:none;">anuj4u.in</a> · <a href="mailto:contact@anuj4u.in" style="color:#4936e6;text-decoration:none;">contact@anuj4u.in</a> · <a href="${escapeHtml(channelUrl)}" style="color:#64748b;text-decoration:none;">Channel Link</a>
      </p>
    </div>
  </div>
  </body></html>`;
}

interface TitleIdea {
  original: string;
  suggestion: string;
  why: string;
}

function buildTitleSuggestions(channel: YouTubeChannelData): TitleIdea[] {
  const videos = channel.recentVideos.slice(0, 6);
  const ideas: TitleIdea[] = [];
  const niche = channel.detectedTopics[0] && channel.detectedTopics[0] !== "General Content"
    ? channel.detectedTopics[0]
    : "your niche";

  for (const v of videos) {
    if (ideas.length >= 2) break;
    const t = v.title.trim();
    if (!t) continue;

    if (t.length > 56) {
      const shortened = t.split(/[:|\-–—]/)[0].trim();
      const base = shortened.length >= 18 && shortened.length <= 46 ? shortened : t.slice(0, 44).trim();
      ideas.push({
        original: t,
        suggestion: `${base} (What Actually Happened)`,
        why: `Your original is ${t.length} chars and gets cut off on mobile browse feeds. Trimming under 52 chars + adding an open loop preserves the core payoff.`,
      });
    } else if (!t.includes("?") && !/\b(why|how|secret|truth|mistake|never|stop|tested|worth|actually|vs)\b/i.test(t)) {
      const isFirstPerson = /^(I'm|I |My |We )/i.test(t);
      const hasColon = t.includes(":");
      const suggestion = isFirstPerson
        ? `${t} (What Nobody Tells You)`
        : hasColon
        ? `${t.split(":")[0].trim()}: What Actually Matters`
        : `Why ${t} Matters More Than You Think`;
      ideas.push({
        original: t,
        suggestion,
        why: "The current title is clear and mobile-safe, which is great—testing a curiosity/stakes angle like this gives casual browse viewers a stronger reason to click.",
      });
    }
  }

  if (ideas.length === 0 && videos[0]) {
    ideas.push({
      original: videos[0].title,
      suggestion: `The Honest Truth About ${videos[0].title.slice(0, 36).trim()}…`,
      why: "Your recent titles already have solid punchy length for mobile. If you want to push CTR further, try A/B testing a direct, opinionated hook against your usual framing.",
    });
  }

  return ideas;
}

function reviewEmailHtml(channel: YouTubeChannelData, channelUrl: string) {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "https://anuj4u.in/book";
  const sortedFactors = [...channel.factors].sort((a, b) => a.score - b.score);
  const weakest = sortedFactors[0];
  const strongFactors = channel.factors.filter((f) => f.score >= 75);
  const titleIdeas = buildTitleSuggestions(channel);
  const nicheLabel = channel.detectedTopics.slice(0, 2).join(" & ") || "your niche";

  const factorRows = channel.factors
    .map((f) => {
      const badgeBg = f.status === "strong" ? "#ecfdf5" : f.status === "warning" ? "#fffbeb" : "#fef2f2";
      const badgeText = f.status === "strong" ? "#047857" : f.status === "warning" ? "#b45309" : "#b91c1c";
      return `<div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:14px 16px;margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <b style="font-size:13px;color:#111827;">${escapeHtml(f.label)}</b>
          <span style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:${badgeBg};color:${badgeText};">${f.score}/100</span>
        </div>
        <div style="font-size:11px;color:#6b7280;font-family:monospace;margin-bottom:4px;">${escapeHtml(f.metric)}</div>
        <div style="font-size:13px;color:#374151;line-height:1.5;">${escapeHtml(f.insight)}</div>
      </div>`;
    })
    .join("");

  const titleIdeasHtml =
    titleIdeas.length > 0
      ? `<div style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:18px;margin:18px 0;">
          <p style="margin:0 0 10px;font-size:11px;font-weight:700;color:#4936e6;text-transform:uppercase;letter-spacing:0.8px;">Title Ideas You Can Try Next</p>
          ${titleIdeas
            .map(
              (idea) => `<div style="padding:10px 0;border-top:1px solid #f3f4f6;">
                <p style="margin:0 0 4px;font-size:12px;color:#6b7280;"><b>Current:</b> &ldquo;${escapeHtml(idea.original)}&rdquo;</p>
                <p style="margin:0 0 4px;font-size:13px;color:#111827;"><b>Try Instead:</b> <span style="color:#4936e6;font-weight:700;">&ldquo;${escapeHtml(idea.suggestion)}&rdquo;</span></p>
                <p style="margin:0;font-size:12px;color:#4b5563;line-height:1.5;">${escapeHtml(idea.why)}</p>
              </div>`
            )
            .join("")}
        </div>`
      : "";

  return `<!DOCTYPE html><html><body style="margin:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;color:#111827;">
  <div style="background:linear-gradient(135deg,#111827,#1f2937);padding:34px 24px;text-align:center;color:#fff;">
    <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#a5b4fc;">Honest Channel Audit</p>
    <h1 style="margin:0 0 6px;font-size:22px;font-weight:700;">${escapeHtml(channel.name)} (${escapeHtml(channel.handle)})</h1>
    <p style="margin:0;font-size:14px;color:#d1d5db;">Overall Channel Score: <b>${channel.overallScore}/100</b>${channel.subscriberCount ? ` · ${escapeHtml(channel.subscriberCount)}` : ""}</p>
  </div>
  <div style="max-width:600px;margin:0 auto;padding:24px;">
    <p style="font-size:14px;color:#374151;line-height:1.65;margin-top:0;">
      Hey! I ran an honest, multi-factor audit on <b>${escapeHtml(channel.name)}</b> (<a href="${escapeHtml(channelUrl)}" style="color:#4936e6;">${escapeHtml(channel.handle)}</a>) across ${channel.recentVideos.length} recent uploads in <b>${escapeHtml(nicheLabel)}</b>. Here is what&apos;s genuinely working, where you&apos;re leaving views on the table, and a few concrete tweaks you can try on your next upload:
    </p>
    ${
      strongFactors.length > 0
        ? `<div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:12px;padding:15px 16px;margin-bottom:12px;">
            <p style="margin:0 0 6px;font-size:11px;font-weight:700;color:#047857;text-transform:uppercase;letter-spacing:0.6px;">What's Already Working Well (Keep Doing This)</p>
            <ul style="margin:0;padding-left:18px;font-size:13px;color:#065f46;line-height:1.6;">
              ${strongFactors.map((f) => `<li><b>${escapeHtml(f.label)} (${f.score}/100):</b> ${escapeHtml(f.insight)}</li>`).join("")}
            </ul>
          </div>`
        : ""
    }
    ${
      weakest
        ? `<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:12px;padding:15px 16px;margin-bottom:16px;">
            <p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#b91c1c;text-transform:uppercase;letter-spacing:0.6px;">#1 Opportunity to Unlock More Views (${weakest.score}/100)</p>
            <p style="margin:0;font-size:13px;color:#7f1d1d;line-height:1.55;"><b>${escapeHtml(weakest.label)}:</b> ${escapeHtml(weakest.insight)}</p>
          </div>`
        : ""
    }
    ${titleIdeasHtml}
    <div style="background:#fff;border-left:4px solid #4936e6;border-radius:12px;padding:14px 16px;margin-bottom:18px;">
      <p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#4936e6;text-transform:uppercase;letter-spacing:0.6px;">Quick Intro &amp; Retention Tip</p>
      <p style="margin:0;font-size:13px;color:#374151;line-height:1.55;">On your next video, skip any channel greeting or setup preamble—open in the first 8 seconds by confirming the exact promise of your title/thumbnail, then introduce one curiosity loop before the 30-second mark.</p>
    </div>
    ${factorRows}
    <div style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:14px;padding:18px;margin:18px 0;text-align:center;">
      <p style="margin:0 0 6px;font-size:11px;font-weight:700;color:#4936e6;text-transform:uppercase;letter-spacing:0.8px;">Free Bonus Resource Pack</p>
      <p style="margin:0 0 12px;font-size:14px;font-weight:700;color:#111827;">Download the YouTube Growth &amp; Packaging Playbook (PDF)</p>
      <a href="https://anuj4u.in/resources/anuj-youtube-growth-playbook.pdf" style="display:inline-block;background:#4936e6;color:#fff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 20px;border-radius:8px;margin-right:8px;">Download PDF Guide ↓</a>
      <a href="https://anuj4u.in/resources" style="display:inline-block;background:#fff;color:#4936e6;border:1px solid #c7d2fe;text-decoration:none;font-weight:600;font-size:13px;padding:9px 18px;border-radius:8px;">Open Resource Hub</a>
    </div>
    <div style="background:linear-gradient(135deg,#111827,#1f2937);border-radius:16px;padding:24px;margin-top:20px;text-align:center;color:#fff;">
      <p style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#a5b4fc;margin:0 0 6px;">Personalized Walkthrough</p>
      <h2 style="font-size:18px;font-weight:700;margin:0 0 8px;color:#fff;">Want a custom teardown of your titles, thumbnails &amp; intros?</h2>
      <p style="font-size:13px;color:#d1d5db;margin:0 0 18px;line-height:1.6;">Book a free 15-minute call with me. We&apos;ll review your packaging live and map out the exact thumbnail &amp; hook changes to scale your next uploads.</p>
      <a href="${escapeHtml(bookingUrl)}" style="display:inline-block;background:#4936e6;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 26px;border-radius:10px;">Book a 1-on-1 Call with Anuj →</a>
    </div>
    <p style="font-size:13px;color:#374151;margin-top:18px;line-height:1.6;">
      <b>P.S.</b> If you&apos;d like us to handle your thumbnail design, title packaging, or retention editing so you can focus purely on filming, <a href="${escapeHtml(bookingUrl)}" style="color:#4936e6;font-weight:600;">grab a quick slot on my calendar here</a>.
    </p>
    <p style="margin-top:20px;font-size:13px;color:#6b7280;text-align:center;">Anuj Mishra · Solo Growth Partner · <a href="mailto:contact@anuj4u.in" style="color:#4936e6;">contact@anuj4u.in</a></p>
  </div></body></html>`;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (rateLimited(ip, 10, 60 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests. Please try again in an hour." }, { status: 429 });
    }

    const body = await request.json().catch(() => ({}));
    const { channelUrl: rawUrl, email: rawEmail, website } = body as Record<string, string>;

    // Honeypot check
    if (website) return NextResponse.json({ ok: true, mode: "review" });

    const parsed = parseChannelUrl(rawUrl);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

    const email = (rawEmail || "").trim();
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    // 1) Real YouTube Channel Inspection & Verification
    const inspection = await inspectYouTubeChannel(parsed.url);
    if (!inspection.ok) {
      return NextResponse.json({ error: inspection.error }, { status: 400 });
    }
    const channel = inspection.channel;

    // 2) Generate tailored plan via Gemini with actual channel context
    const aiResponse = await geminiJson<StrategyResponse | PlanDay[]>(buildPrompt(channel, parsed.url));
    let plan: PlanDay[] = [];
    let auditSummary = "";
    let whatsWorking: string[] = [];
    let problemsFound: string[] = [];

    if (Array.isArray(aiResponse)) {
      plan = aiResponse;
    } else if (aiResponse && typeof aiResponse === "object") {
      plan = Array.isArray(aiResponse.plan) ? aiResponse.plan : [];
      auditSummary = typeof aiResponse.auditSummary === "string" ? aiResponse.auditSummary : "";
      whatsWorking = Array.isArray(aiResponse.whatsWorking) ? aiResponse.whatsWorking : [];
      problemsFound = Array.isArray(aiResponse.problemsFound) ? aiResponse.problemsFound : [];
    }

    // Data-driven fallback if Gemini is unavailable: focus strictly on what matters for THIS channel
    if (!Array.isArray(plan) || plan.length < 4) {
      const sortedFactors = [...channel.factors].sort((a, b) => a.score - b.score);
      const weakFactors = sortedFactors.filter((f) => f.score < 75);
      const strongFactors = sortedFactors.filter((f) => f.score >= 75);
      const weakest = sortedFactors[0];
      const secondWeakest = sortedFactors[1];
      const strongest = sortedFactors[sortedFactors.length - 1];
      const topic = channel.detectedTopics[0] && channel.detectedTopics[0] !== "General Content"
        ? channel.detectedTopics[0]
        : "your core topic";
      const latestTitle = channel.recentVideos[0]?.title || `your latest ${topic} upload`;
      const secondTitle = channel.recentVideos[1]?.title || `your recent ${topic} upload`;
      const sortedByViews = [...channel.recentVideos]
        .filter((v) => typeof v.views === "number")
        .sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
      const bestRecent = sortedByViews[0];
      const lowestRecent = sortedByViews.length > 1 ? sortedByViews[sortedByViews.length - 1] : null;

      whatsWorking = strongFactors.length > 0
        ? strongFactors.map((f) => `${f.label} (${f.score}/100): ${f.insight}`)
        : [
            strongest
              ? `${strongest.label} (${strongest.score}/100) is your highest-scoring area: ${strongest.insight}`
              : `Consistent focus around ${topic}`,
          ];
      if (bestRecent) {
        whatsWorking.push(
          `Outlier proof: "${bestRecent.title}" reached ${(bestRecent.views ?? 0).toLocaleString()} views.`
        );
      }

      problemsFound = weakFactors.length > 0
        ? weakFactors.slice(0, 3).map((f) => `${f.label} (${f.score}/100): ${f.insight}`)
        : [
            weakest
              ? `No critical red flags, but ${weakest.label} (${weakest.score}/100) is your lowest lever: ${weakest.insight}`
              : `Focus on testing higher-contrast thumbnail concepts to push browse CTR higher.`,
          ];

      auditSummary = `${channel.name} scored ${channel.overallScore}/100 (${getLetterGrade(channel.overallScore)}). ${
        strongFactors.length > 0
          ? `${strongest?.label} (${strongest?.score}/100) is already in good shape, so don't over-optimize it.`
          : `Every core factor has room to tighten.`
      } Your main growth lever right now is ${weakest?.label || "Packaging"} (${weakest?.score ?? 0}/100)${
        lowestRecent && bestRecent && bestRecent.title !== lowestRecent.title
          ? ` — closing the gap between "${bestRecent.title.slice(0, 40)}" (${(bestRecent.views ?? 0).toLocaleString()} views) and "${lowestRecent.title.slice(0, 40)}" (${(lowestRecent.views ?? 0).toLocaleString()} views)`
          : ""
      }.`;

      const fallbackActions: PlanDay[] = [];
      if (weakest) {
        fallbackActions.push({
          day: 1,
          type: weakest.label,
          pillar: "Priority #1",
          fix: `Address ${weakest.label} (${weakest.score}/100): ${weakest.insight}`,
          title_ideas: [
            `Why ${topic} Results Stall (And What Fixed Mine)`,
            `${latestTitle.slice(0, 42)} — Breakdown`,
          ],
          thumbnail_direction: `Clean focal subject + 2–3 word contrast overlay that adds a curiosity gap rather than repeating the title.`,
          why: `Fixing your lowest-scoring factor (${weakest.score}/100) removes the biggest drag on impressions and early clicks.`,
          metric_to_watch: weakest.metric,
        });
      }
      if (secondWeakest && secondWeakest.score < 80) {
        fallbackActions.push({
          day: 2,
          type: secondWeakest.label,
          pillar: "Priority #2",
          fix: `Improve ${secondWeakest.label} (${secondWeakest.score}/100): ${secondWeakest.insight}`,
          title_ideas: [
            `What Actually Worked in ${topic} This Month`,
            `${secondTitle.slice(0, 44)}`,
          ],
          thumbnail_direction: `Use a before/after or clear visual proof frame instead of text-heavy graphics.`,
          why: `Strengthening ${secondWeakest.label} compounds with your primary fix on browse & suggested feeds.`,
          metric_to_watch: secondWeakest.metric,
        });
      }
      if (bestRecent) {
        fallbackActions.push({
          day: 3,
          type: "Double Down",
          pillar: "Winner Replication",
          fix: `Build a follow-up or part-2 angle around "${bestRecent.title}" (${(bestRecent.views ?? 0).toLocaleString()} views) — your audience already validated this topic.`,
          title_ideas: [
            `Part 2: ${bestRecent.title.slice(0, 40)}`,
            `The Next Step After ${topic}`,
          ],
          thumbnail_direction: `Keep the visual framing consistent with "${bestRecent.title.slice(0, 30)}" so returning viewers recognize it instantly.`,
          why: `Replicating proven outliers beats guessing new topics from scratch.`,
          metric_to_watch: "Returning viewers & 24h view velocity",
        });
      }
      fallbackActions.push({
        day: 4,
        type: "Intro Retention",
        pillar: "First 30s",
        fix: `On your next upload, cut any channel greeting and confirm the title's promise within the first 10 seconds.`,
        title_ideas: [],
        thumbnail_direction: `Ensure the opening frame visually matches the thumbnail promise immediately.`,
        why: `Lifting 30-second retention above 65% signals YouTube to expand browse distribution.`,
        metric_to_watch: "First 30s audience retention",
      });
      plan = fallbackActions;
    }

    const hasPlan = Array.isArray(plan) && plan.length >= 3;

    // 3) Log verified lead with real channel details
    const sheetOk = await logLead({
      source: "youtube-funnel",
      email,
      channelUrl: parsed.url,
      channelName: channel.name,
      channelHandle: channel.handle,
      recentUploadCount: channel.recentVideos.length,
      topics: channel.detectedTopics.join(", "),
      status: hasPlan ? "plan-generated" : "needs-manual-review",
    });

    if (!emailConfigured()) {
      if (sheetOk) return NextResponse.json({ ok: true, mode: "review", channel });
      console.error("[youtube-funnel] No RESEND_API_KEY and no GOOGLE_SHEETS_WEBHOOK_URL, lead NOT captured:", email, parsed.url);
      return NextResponse.json(
        { error: "Our email service is currently unavailable. Please email contact@anuj4u.in directly with your channel link." },
        { status: 503 }
      );
    }

    // 4) Notify Anuj of real verified lead
    await notifyAdmin(
      `New YouTube Audit Lead: ${channel.name} (${channel.handle})`,
      `<p><b>Email:</b> ${escapeHtml(email)}</p>
       <p><b>Channel:</b> <a href="${escapeHtml(parsed.url)}">${escapeHtml(channel.name)}</a> (${escapeHtml(channel.handle)})</p>
       <p><b>Recent Uploads Scanned:</b> ${channel.recentVideos.length}</p>
       <p><b>Detected Topics:</b> ${escapeHtml(channel.detectedTopics.join(", "))}</p>
       ${auditSummary ? `<p><b>Audit:</b> ${escapeHtml(auditSummary)}</p>` : ""}
       <p><b>Plan Generated:</b> ${hasPlan ? "Yes (30 days sent)" : "Needs manual follow up"}</p>`
    );

    // 5) Send customized email to the creator (BCC admin so you get an exact copy)
    const adminEmail = process.env.ADMIN_EMAIL;
    try {
      await sendEmail({
        to: [email],
        bcc: adminEmail ? [adminEmail] : undefined,
        subject: hasPlan
          ? `Your 30-Day YouTube Growth Plan for ${channel.name}`
          : `Auditing ${channel.name}: Your YouTube Plan is Coming`,
        html: hasPlan
          ? planEmailHtml(channel, parsed.url, auditSummary, plan, whatsWorking, problemsFound)
          : reviewEmailHtml(channel, parsed.url),
      });
    } catch (e) {
      console.error("[youtube-funnel] lead email failed:", e);
      return NextResponse.json(
        { error: "We could not deliver the email. Please check your email address or write to contact@anuj4u.in." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: hasPlan ? "plan" : "review",
      channel: {
        name: channel.name,
        handle: channel.handle,
        avatar: channel.avatar,
        detectedTopics: channel.detectedTopics,
        recentCount: channel.recentVideos.length,
      },
    });
  } catch (err) {
    console.error("[youtube-funnel] error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
