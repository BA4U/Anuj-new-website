"use client";

import { useEffect, useState } from "react";

const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export function RevenueCalculator() {
  const [diy, setDiy] = useState(6);
  const [setup, setSetup] = useState(8);
  const [month, setMonth] = useState(5);
  const [conv, setConv] = useState(25);

  const total = diy * 199 + setup * 499 + month * 1000;
  const samples = Math.ceil(((setup + month) * 100) / conv);
  const hours = Math.round(diy * 0.5 + setup * 3.5 + month * 9 + samples * 0.5);
  const rate = hours ? Math.round(total / hours) : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-center">
      <div className="space-y-4">
        <label className="block">
          <div className="flex justify-between text-[14px] font-semibold text-on-surface mb-1">
            <span>The System ($199 DIY)</span>
            <span className="text-primary tabular-nums text-[16px]">{diy}</span>
          </div>
          <input
            type="range"
            min={0}
            max={30}
            value={diy}
            onChange={(e) => setDiy(Number(e.target.value))}
            className="w-full accent-[#4936e6] cursor-pointer"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-[14px] font-semibold text-on-surface mb-1">
            <span>Set up with me ($499 Hero)</span>
            <span className="text-primary tabular-nums text-[16px]">{setup}</span>
          </div>
          <input
            type="range"
            min={0}
            max={20}
            value={setup}
            onChange={(e) => setSetup(Number(e.target.value))}
            className="w-full accent-[#4936e6] cursor-pointer"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-[14px] font-semibold text-on-surface mb-1">
            <span>Setup + 1 month ($1,000)</span>
            <span className="text-primary tabular-nums text-[16px]">{month}</span>
          </div>
          <input
            type="range"
            min={0}
            max={12}
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="w-full accent-[#4936e6] cursor-pointer"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-[14px] font-semibold text-on-surface mb-1">
            <span>Sample → Paid Setup rate</span>
            <span className="text-primary tabular-nums text-[16px]">{conv}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={50}
            step={5}
            value={conv}
            onChange={(e) => setConv(Number(e.target.value))}
            className="w-full accent-[#4936e6] cursor-pointer"
          />
        </label>
      </div>

      <div
        className="rounded-[20px] p-6 text-white shadow-[0_24px_48px_-22px_rgba(73,54,230,0.68)]"
        style={{
          background:
            "radial-gradient(90% 80% at 10% 0%, rgba(255,255,255,0.22), transparent 58%), linear-gradient(145deg, #4936e6, #7c4df0)",
        }}
      >
        <div className="text-[13px] text-white/90">Projected monthly revenue</div>
        <strong className="block text-[40px] sm:text-[46px] font-extrabold tracking-[-0.04em] leading-none mt-1 tabular-nums">
          {usd(total)}
        </strong>
        <div className="text-[13.5px] text-white/90 mt-2">
          {total >= 10000
            ? `${diy + setup + month} buyers · Goal reached!`
            : `${diy + setup + month} buyers · ${usd(10000 - total)} short of $10,000`}
        </div>

        <div className="grid grid-cols-3 gap-2 mt-5">
          <div className="bg-white/15 border border-white/20 rounded-xl p-2.5">
            <b className="block text-[18px] leading-tight tabular-nums">{samples}</b>
            <small className="text-[11px] text-white/85">samples/mo</small>
          </div>
          <div className="bg-white/15 border border-white/20 rounded-xl p-2.5">
            <b className="block text-[18px] leading-tight tabular-nums">{hours}h</b>
            <small className="text-[11px] text-white/85">your time</small>
          </div>
          <div className="bg-white/15 border border-white/20 rounded-xl p-2.5">
            <b className="block text-[18px] leading-tight tabular-nums">{usd(rate)}</b>
            <small className="text-[11px] text-white/85">per hour</small>
          </div>
        </div>
      </div>
    </div>
  );
}

const SCRIPTS = [
  {
    id: "s1",
    title: "1. Descript Public Comment (No link!)",
    body: `Ran into this same bottleneck editing client podcasts. I ended up building a local workflow on my Mac with Claude so I don't have to fight timeline exports or redo brand captions every time. Happy to share how I structured it or run a quick 1-min test clip through it if you want to compare.`,
  },
  {
    id: "s2",
    title: "2. Permission-Based DM (Descript User)",
    body: `Hey [Name] — saw your post about [specific issue: slow exports / caption styling / editing time]. Quick question: are you editing on a Mac (M1+)?\n\nI built a small editing skill that runs locally in Claude — raw clip in, cut + titled + captioned video out, no monthly fee to me. Not pitching anything, just curious if you'd want to see a 30-sec raw-vs-edited example?`,
  },
  {
    id: "s3",
    title: "3. Warm Past Client DM ($249 Beta Offer)",
    body: `Hey [Name]! Random question — I turned my editing process into a local Claude system that runs right on a Mac (raw footage in, edited video out, pay once instead of monthly retainers).\n\nBefore I launch it publicly, I'm offering a free 1-min test on your footage and 5 early setup spots at $249 (half off) for honest feedback. Want to test it on one of your upcoming clips?`,
  },
  {
    id: "s4",
    title: "4. Polite 48-Hr Follow-Up (Max 1×)",
    body: `No rush at all [Name] — if you're happy with your current setup for now, totally fine. Just let me know if you ever want to test that free 1-min clip.`,
  },
];

export function ScriptCards() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1600);
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {SCRIPTS.map((s) => (
        <div
          key={s.id}
          className="rounded-2xl border border-primary/15 bg-[#faf9ff] p-4 flex flex-col gap-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <b className="text-[14.5px] text-on-surface">{s.title}</b>
            <button
              type="button"
              onClick={() => handleCopy(s.id, s.body)}
              className="shrink-0 text-[12px] font-semibold px-3 py-1 rounded-full border border-primary/25 bg-white text-primary hover:bg-primary hover:text-white transition-colors"
            >
              {copiedId === s.id ? "Copied!" : "Copy"}
            </button>
          </div>
          <pre className="m-0 whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed text-[#2c2938] bg-white border border-[#ece9f8] rounded-xl p-3">
            {s.body}
          </pre>
        </div>
      ))}
    </div>
  );
}

const CHECKLIST_GROUPS = [
  {
    heading: "Week 1 · Prep & Warm Proof",
    items: [
      { key: "w1-1", text: "Get permission for 2–3 real raw/edited pairs (swap into lib/before-after.ts)" },
      { key: "w1-2", text: "Wire checkout + 4-field sample clip form (with Mac M1+ checkbox)" },
      { key: "w1-3", text: "Message 20 warm past clients / LinkedIn contacts with $249 beta offer" },
    ],
  },
  {
    heading: "Week 2 · Deliver & Community DMs",
    items: [
      { key: "w2-1", text: "Deliver free 1-min sample edits within 48 hrs + 60s Loom" },
      { key: "w2-2", text: "Run daily quota: 5 warm DMs + 5 Descript community replies" },
      { key: "w2-3", text: "Close first 3–5 beta setups at $249 & capture testimonials" },
    ],
  },
  {
    heading: "Week 3 · Public Launch",
    items: [
      { key: "w3-1", text: "Remove private preview gate on /editing-system & add to Navbar" },
      { key: "w3-2", text: "Publish YouTube launch video + 3 Shorts + 3 LinkedIn posts" },
      { key: "w3-3", text: "Launch Free Rough Cut skill + turn on 5-email nurture sequence" },
    ],
  },
  {
    heading: "Week 4 · Raise Prices & Retarget",
    items: [
      { key: "w4-1", text: "Fill 5 beta spots → move to full $499 / $1,000 pricing" },
      { key: "w4-2", text: "Turn on $15–$20/day Meta retargeting to site visitors" },
      { key: "w4-3", text: "Double down on top channel bringing qualified Mac M1+ samples" },
    ],
  },
];

export function ActionChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const next: Record<string, boolean> = {};
    for (const group of CHECKLIST_GROUPS) {
      for (const item of group.items) {
        next[item.key] = window.localStorage.getItem("es_plan_" + item.key) === "1";
      }
    }
    setChecked(next);
  }, []);

  const toggle = (key: string) => {
    setChecked((prev) => {
      const val = !prev[key];
      window.localStorage.setItem("es_plan_" + key, val ? "1" : "0");
      return { ...prev, [key]: val };
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {CHECKLIST_GROUPS.map((group) => (
        <div key={group.heading}>
          <h3 className="text-[16px] font-bold text-on-surface mb-2.5">
            {group.heading}
          </h3>
          <ul className="space-y-2 list-none p-0 m-0">
            {group.items.map((item) => {
              const isDone = Boolean(checked[item.key]);
              return (
                <li key={item.key}>
                  <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#faf9ff] border border-[#ece9f8] cursor-pointer text-[14px]">
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => toggle(item.key)}
                      className="mt-1 accent-[#4936e6]"
                    />
                    <span className={isDone ? "line-through text-on-surface-variant" : "text-on-surface"}>
                      {item.text}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
