import type { Metadata } from "next";
import { ActionChecklist, RevenueCalculator, ScriptCards } from "./PlanClient";

export const metadata: Metadata = {
  title: "Editing System Plan & Playbook",
  description: "Private internal launch plan and sales playbook.",
  robots: {
    index: false,
    follow: false,
  },
};

const NAV_LINKS = [
  { href: "#goal", label: "Revenue Math" },
  { href: "#audience", label: "Audience" },
  { href: "#objections", label: "Why Buy / Not Buy" },
  { href: "#magnets", label: "Lead Magnets" },
  { href: "#dm", label: "Descript & DMs" },
  { href: "#content", label: "Content & Email" },
  { href: "#ads", label: "Ads Plan" },
  { href: "#roadmap", label: "30-Day Checklist" },
];

export default function EditingSystemPlanPage() {
  return (
    <div
      className="relative text-on-surface overflow-x-clip pb-20"
      style={{
        background:
          "linear-gradient(180deg, #f5f2ff 0%, #ffffff 16%, #f8f6ff 52%, #f4f1ff 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="aurora aurora-a w-[480px] h-[480px] -top-40 -left-36 opacity-30"
      />
      <div
        aria-hidden="true"
        className="aurora aurora-b w-[420px] h-[420px] top-10 -right-32 opacity-30"
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        {/* Sticky Jump Bar */}
        <nav
          aria-label="Plan sections"
          className="flex flex-wrap gap-1.5 p-2 rounded-2xl sm:rounded-full bg-white/85 backdrop-blur-xl border border-primary/15 shadow-[0_12px_32px_-18px_rgba(73,54,230,0.35)] mb-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-semibold text-on-surface-variant hover:text-primary hover:bg-primary-fixed px-3 py-1.5 rounded-full transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Cover */}
        <header
          className="rounded-[26px] p-7 sm:p-10 text-white shadow-[0_28px_60px_-28px_rgba(73,54,230,0.65)] mb-7"
          style={{
            background:
              "radial-gradient(90% 80% at 10% 0%, rgba(255,255,255,0.24), transparent 55%), linear-gradient(135deg, #4936e6 0%, #6d3ff0 55%, #8b5cf6 100%)",
          }}
        >
          <span className="inline-block text-[11.5px] font-bold tracking-[0.1em] uppercase bg-white/20 border border-white/25 px-3 py-1 rounded-full mb-3.5">
            Unlisted Strategy Board · Not in menu
          </span>
          <h1 className="text-[30px] sm:text-[44px] font-extrabold leading-[1.06] tracking-[-0.03em]">
            The Editing System — Plan to $10,000/mo
          </h1>
          <p className="mt-3 text-[16.5px] sm:text-[18px] text-white/90 max-w-[60ch] leading-relaxed">
            Shift from selling done-for-you editing hours to selling your local Claude editing system for Apple Silicon Macs: raw footage in, edited video out, pay once.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {[
              { val: "$10,000+", label: "Monthly revenue target" },
              { val: "19 buyers", label: "6 DIY · 8 Setup · 5 Month" },
              { val: "$249 beta", label: "First 5 setups for proof" },
              { val: "12 / week", label: "Max free sample edits" },
            ].map((k) => (
              <div
                key={k.label}
                className="bg-white/15 border border-white/20 rounded-2xl p-3.5 backdrop-blur-sm"
              >
                <b className="block text-[22px] sm:text-[24px] leading-tight tracking-[-0.02em]">
                  {k.val}
                </b>
                <span className="block text-[12px] text-white/85 mt-1">{k.label}</span>
              </div>
            ))}
          </div>
        </header>

        <div className="space-y-6">
          {/* 1. Revenue Math */}
          <section id="goal" className="glass-card rounded-[24px] p-6 sm:p-8 scroll-mt-24">
            <div className="relative z-10">
              <h2 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.02em]">
                Revenue Ladder &amp; Interactive Mix
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1 mb-5">
                Slide the levers to see how many free sample edits and hours each $10K/month mix requires.
              </p>

              <RevenueCalculator />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
                <div className="rounded-2xl p-4 bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <h3 className="text-[14.5px] font-bold mb-1">$0 · Free Sample</h3>
                  <p className="text-[13.5px] leading-snug">
                    1 raw minute edited. Proves it on <em>their</em> face and voice. Cap: 12/week.
                  </p>
                </div>
                <div className="rounded-2xl p-4 bg-blue-50 border border-blue-200 text-blue-900">
                  <h3 className="text-[14.5px] font-bold mb-1">$199 · The System</h3>
                  <p className="text-[13.5px] leading-snug">
                    Full skill set + setup video for editors and DIYers (~$398/hr effective).
                  </p>
                </div>
                <div className="rounded-2xl p-4 bg-[#f0eefc] border border-[#d6cffb] text-[#2b1f7a]">
                  <h3 className="text-[14.5px] font-bold mb-1">$499 · Set up with me</h3>
                  <p className="text-[13.5px] leading-snug">
                    90-min call + brand style + 1st video together. <strong>Main profit offer.</strong>
                  </p>
                </div>
                <div className="rounded-2xl p-4 bg-amber-50 border border-amber-200 text-amber-900">
                  <h3 className="text-[14.5px] font-bold mb-1">$1,000 · Setup + 1 mo</h3>
                  <p className="text-[13.5px] leading-snug">
                    4 weekly calls + 30-day support + 2nd style. Cap at 5/month.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Target Audience */}
          <section id="audience" className="glass-card rounded-[24px] p-6 sm:p-8 scroll-mt-24">
            <div className="relative z-10">
              <h2 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.02em]">
                Target Audience (Who Buys vs. Who Doesn&apos;t)
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1 mb-5">
                Spend 80% of your effort on people who already record talking-head videos on a Mac.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl p-5 bg-[#f0eefc] border border-[#d6cffb] text-[#2b1f7a]">
                  <h3 className="text-[15px] font-bold mb-2">Primary · Founders &amp; Business Owners</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                    <li>SaaS founders, coaches, agencies, advisors ($10K–$100K+/mo)</li>
                    <li>Record 2–8 videos/mo (YouTube, LinkedIn, podcasts, webinars)</li>
                    <li>Pain: $300+/edit or slow freelancers</li>
                    <li><strong>Buys:</strong> $499 Setup or $1,000 Month</li>
                  </ul>
                </div>
                <div className="rounded-2xl p-5 bg-blue-50 border border-blue-200 text-blue-900">
                  <h3 className="text-[15px] font-bold mb-2">Secondary · Solo Editors &amp; Descript Users</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                    <li>Freelance editors &amp; content assistants paying monthly tool fees</li>
                    <li>Frustrated with slow exports, repetitive captions &amp; rough cuts</li>
                    <li>Can use it on unlimited client videos</li>
                    <li><strong>Buys:</strong> $199 The System (DIY)</li>
                  </ul>
                </div>
                <div className="rounded-2xl p-5 bg-red-50 border border-red-200 text-red-900">
                  <h3 className="text-[15px] font-bold mb-2">Skip · Anti-Personas</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                    <li>Windows-only users (disqualify early!)</li>
                    <li>People who haven&apos;t recorded a video yet</li>
                    <li>Music video / multi-cam filmmakers</li>
                    <li>Freebie hunters with no budget</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Objections */}
          <section id="objections" className="glass-card rounded-[24px] p-6 sm:p-8 scroll-mt-24">
            <div className="relative z-10">
              <h2 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.02em]">
                Why People Buy vs. Why They Hesitate
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1 mb-5">
                Every hesitation is mapped directly to a fix on your <code>/editing-system</code> sales page.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-primary/15">
                <table className="w-full text-left border-collapse text-[14px] bg-white">
                  <thead>
                    <tr className="bg-[#f6f4ff] text-on-surface-variant text-[12px] uppercase tracking-[0.06em]">
                      <th className="py-3 px-4">Buyer Hesitation</th>
                      <th className="py-3 px-4">What Solves It</th>
                      <th className="py-3 px-4">Where It Lives</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#efedf7]">
                    <tr>
                      <td className="py-3 px-4 font-medium">&ldquo;Is this cheesy AI slop?&rdquo;</td>
                      <td className="py-3 px-4">Real draggable raw/edited footage + curated founder edits + free 1-min sample on their clip.</td>
                      <td className="py-3 px-4 text-on-surface-variant">Hero, Gallery, Free Sample CTA</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium">&ldquo;I&apos;m not technical / I can&apos;t code.&rdquo;</td>
                      <td className="py-3 px-4">Plain-English prompts + <strong>$499 Set up with me</strong> highlighted as the default choice.</td>
                      <td className="py-3 px-4 text-on-surface-variant">Workflow visual, Pricing, FAQ</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium">&ldquo;Why pay $499 upfront?&rdquo;</td>
                      <td className="py-3 px-4">Year 1 math: <strong>$14,400</strong> hiring an editor vs <strong>$739</strong> owning the system (4 vids/mo).</td>
                      <td className="py-3 px-4 text-on-surface-variant">Savings Calculator above Pricing</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium">&ldquo;Will it run on my computer?&rdquo;</td>
                      <td className="py-3 px-4">Apple Silicon Mac (M1+) + paid Claude plan stated plainly up front.</td>
                      <td className="py-3 px-4 text-on-surface-variant">Hero sub-line &amp; FAQ #1</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium">&ldquo;What if it doesn&apos;t work for me?&rdquo;</td>
                      <td className="py-3 px-4">Free test clip <em>before</em> paying + 14-day refund if setup fails on a supported Mac.</td>
                      <td className="py-3 px-4 text-on-surface-variant">Pricing reassurance + Free Sample card</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 4. Lead Magnets */}
          <section id="magnets" className="glass-card rounded-[24px] p-6 sm:p-8 scroll-mt-24">
            <div className="relative z-10">
              <h2 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.02em]">
                3 Lead Magnets (Match the Magnet to the Buyer)
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1 mb-5">
                Give cold traffic a zero-risk taste before ever asking for $199–$1,000.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl p-5 bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <h3 className="text-[15px] font-bold mb-2">1. Free 1-Min Sample Edit</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                    <li>For <strong>founders</strong> who already record video</li>
                    <li>4 fields: Name, Email, Footage link, <strong>Mac M1+ checkbox</strong></li>
                    <li>Deliver within 2 working days + 60s Loom walkthrough</li>
                    <li>Hard cap: 12 samples/week</li>
                  </ul>
                </div>
                <div className="rounded-2xl p-5 bg-[#f0eefc] border border-[#d6cffb] text-[#2b1f7a]">
                  <h3 className="text-[15px] font-bold mb-2">2. Free &ldquo;Rough Cut&rdquo; Skill</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                    <li>For <strong>editors &amp; Descript users</strong></li>
                    <li>Auto-removes pauses + adds clean captions</li>
                    <li>Zero time per lead — great email capture for <code>/free-tools</code></li>
                    <li>Doubles as a YouTube tutorial topic</li>
                  </ul>
                </div>
                <div className="rounded-2xl p-5 bg-amber-50 border border-amber-200 text-amber-900">
                  <h3 className="text-[15px] font-bold mb-2">3. &ldquo;5 Prompts&rdquo; One-Pager</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                    <li>For LinkedIn / IG <em>&ldquo;Comment EDIT&rdquo;</em> posts</li>
                    <li>Plain-English prompts to turn raw video into posts</li>
                    <li>Links directly to your savings calculator</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Descript & DM Scripts */}
          <section id="dm" className="glass-card rounded-[24px] p-6 sm:p-8 scroll-mt-24">
            <div className="relative z-10">
              <h2 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.02em]">
                Descript Community &amp; DM Scripts
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1 mb-4">
                Rule: <strong>Help publicly → Ask permission → DM → Offer free proof.</strong> Never drop a cold sales link in DM #1.
              </p>

              <div className="rounded-2xl p-4 bg-amber-50 border border-amber-200 text-amber-900 text-[14px] mb-5">
                <strong>Where to look inside Descript groups (Discord, FB, Circle, Slack):</strong>{" "}
                Search posts containing <strong>&ldquo;slow&rdquo; · &ldquo;export&rdquo; · &ldquo;crashed&rdquo; · &ldquo;captions&rdquo; · &ldquo;pricing&rdquo; · &ldquo;alternative&rdquo; · &ldquo;paying too much&rdquo; · &ldquo;template&rdquo;</strong>.
                Daily quota: <strong>5 warm DMs + 5 community replies/day</strong>.
              </div>

              <ScriptCards />
            </div>
          </section>

          {/* 6. Content & Email */}
          <section id="content" className="glass-card rounded-[24px] p-6 sm:p-8 scroll-mt-24">
            <div className="relative z-10">
              <h2 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.02em]">
                Weekly Content Engine &amp; 5-Email Follow-Up
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1 mb-5">
                Show the transformation visually every week. Don&apos;t explain features — show raw → finished.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-primary/15 mb-4">
                <table className="w-full text-left border-collapse text-[14px] bg-white">
                  <thead>
                    <tr className="bg-[#f6f4ff] text-on-surface-variant text-[12px] uppercase tracking-[0.06em]">
                      <th className="py-3 px-4">Channel</th>
                      <th className="py-3 px-4">Cadence</th>
                      <th className="py-3 px-4">High-Converting Topics</th>
                      <th className="py-3 px-4">CTA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#efedf7]">
                    <tr>
                      <td className="py-3 px-4 font-semibold">YouTube</td>
                      <td className="py-3 px-4">1× / week</td>
                      <td className="py-3 px-4">&ldquo;I built my own video editor in Claude (Raw → Final)&rdquo; · &ldquo;Descript vs. Local Claude Editing System&rdquo;</td>
                      <td className="py-3 px-4">Free 1-min sample or Rough Cut skill</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">LinkedIn</td>
                      <td className="py-3 px-4">3× / week</td>
                      <td className="py-3 px-4">Split-screen raw vs edited + $14,400 vs $739 math · build logs · beta client results</td>
                      <td className="py-3 px-4">&ldquo;Comment EDIT and I&apos;ll DM the demo&rdquo;</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">Shorts / Reels</td>
                      <td className="py-3 px-4">3–4× / week</td>
                      <td className="py-3 px-4">15–30s fast wipe transitions (raw → cut → titled → final) + timer</td>
                      <td className="py-3 px-4">Link in bio → Free 1-min test</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">Newsletter</td>
                      <td className="py-3 px-4">1× / week</td>
                      <td className="py-3 px-4">1 real edit breakdown + time/money saved</td>
                      <td className="py-3 px-4">Soft link to /editing-system</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <details className="rounded-2xl border border-primary/15 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-[15px] text-on-surface">
                  View 5-Email Automated Nurture Sequence (Stops when they buy)
                </summary>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-[14px]">
                  <div className="rounded-xl p-3.5 bg-[#f0eefc] text-[#2b1f7a]">
                    <strong>Day 0 — Delivery:</strong> Your edited clip (or Rough Cut skill) + 60s Loom.
                  </div>
                  <div className="rounded-xl p-3.5 bg-[#f0eefc] text-[#2b1f7a]">
                    <strong>Day 1 — Proof:</strong> How that raw clip went from messy to ready to post.
                  </div>
                  <div className="rounded-xl p-3.5 bg-[#f0eefc] text-[#2b1f7a]">
                    <strong>Day 3 — Cost Math:</strong> What video editing costs over 12 months (Calculator link).
                  </div>
                  <div className="rounded-xl p-3.5 bg-[#f0eefc] text-[#2b1f7a]">
                    <strong>Day 5 — Honest Limits:</strong> Mac M1+, Claude plan, and what it won&apos;t do.
                  </div>
                  <div className="rounded-xl p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 sm:col-span-2">
                    <strong>Day 7 — 3 Ways to Start:</strong> $199 DIY / $499 Setup / $1,000 Month + 15-min Q&amp;A link.
                  </div>
                </div>
              </details>
            </div>
          </section>

          {/* 7. Paid Ads */}
          <section id="ads" className="glass-card rounded-[24px] p-6 sm:p-8 scroll-mt-24">
            <div className="relative z-10">
              <h2 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.02em]">
                Paid Ads Strategy (When, Where &amp; Kill Rules)
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1 mb-5">
                Do not burn cold ad cash until 5–10 real paid sales validate the message. Start with warm retargeting first.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="rounded-2xl p-4 bg-blue-50 border border-blue-200 text-blue-900 text-[14px]">
                  <h3 className="font-bold mb-1">1. Meta Ads (IG / FB)</h3>
                  <p>Best CPMs for raw-to-edited proof. <strong>Phase 1:</strong> $15–$20/day retargeting visitors &amp; video viewers for 14 days.</p>
                </div>
                <div className="rounded-2xl p-4 bg-[#f0eefc] border border-[#d6cffb] text-[#2b1f7a] text-[14px]">
                  <h3 className="font-bold mb-1">2. YouTube Shorts / In-Stream</h3>
                  <p>Target viewers watching <em>&ldquo;Descript tutorial&rdquo;</em>, <em>&ldquo;AI video editing&rdquo;</em>, and <em>&ldquo;Claude Code&rdquo;</em>.</p>
                </div>
                <div className="rounded-2xl p-4 bg-amber-50 border border-amber-200 text-amber-900 text-[14px]">
                  <h3 className="font-bold mb-1">3. LinkedIn Ads (Phase 2)</h3>
                  <p>Too expensive cold ($8–$15 CPC). Use <strong>only for retargeting</strong> founders who visited your page.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="rounded-2xl p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 text-[14px]">
                  <h3 className="font-bold mb-1">Ad Hook A · Visual Proof</h3>
                  <p>&ldquo;Stop paying $300 per edit. Raw footage in, this out — on your Mac.&rdquo;</p>
                </div>
                <div className="rounded-2xl p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 text-[14px]">
                  <h3 className="font-bold mb-1">Ad Hook B · Descript Angle</h3>
                  <p>&ldquo;Still paying monthly for slow editing apps? Try my local Claude system free on 1 minute.&rdquo;</p>
                </div>
                <div className="rounded-2xl p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 text-[14px]">
                  <h3 className="font-bold mb-1">Ad Hook C · ROI Math</h3>
                  <p>&ldquo;$14,400/yr hiring an editor vs $739/yr owning your system. Calculate yours.&rdquo;</p>
                </div>
              </div>

              <div className="rounded-2xl p-4 bg-red-50 border border-red-200 text-red-900 text-[14px]">
                <h3 className="font-bold mb-1">Strict Kill Rules</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Always send cold clicks to the <strong>Free 1-min Sample / Rough Cut Skill</strong> — never cold checkout.</li>
                  <li>Target: Hook rate &gt;30% · CTR &gt;1.2% · Qualified Mac M1+ sample &lt;$25–$35.</li>
                  <li>Kill any ad set that spends <strong>$150+ with 0 qualified leads</strong> or CPA &gt;$150 on a $499 sale.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 8. 30-day Checklist */}
          <section id="roadmap" className="glass-card rounded-[24px] p-6 sm:p-8 scroll-mt-24">
            <div className="relative z-10">
              <h2 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.02em]">
                First 30 Days Action Checklist
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1 mb-5">
                Check items off as you go — progress saves automatically in your browser.
              </p>

              <ActionChecklist />
            </div>
          </section>
        </div>

        <p className="text-center text-[13px] text-on-surface-variant mt-8">
          Unlisted page (<code>noindex, nofollow</code>) · Not linked in the menu, footer, or sitemap.
        </p>
      </div>
    </div>
  );
}
