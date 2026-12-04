"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";

const CAL_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "https://cal.com/anuj-4u/15min";

const TIME_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "2:00 PM",
  "4:00 PM",
  "6:30 PM",
  "8:00 PM",
];

function getNextBusinessDays(count = 7) {
  const days: { iso: string; dayName: string; dateLabel: string }[] = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (days.length < count) {
    const dow = d.getDay();
    if (dow !== 0) {
      days.push({
        iso: d.toISOString().slice(0, 10),
        dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
        dateLabel: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
}

export default function BookPage() {
  const days = useMemo(() => getNextBusinessDays(6), []);
  const [selectedDay, setSelectedDay] = useState(days[0]?.iso ?? "");
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [channel, setChannel] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "booked" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const timezone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "Local Time";
    } catch {
      return "Local Time";
    }
  }, []);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setStatus("sending");
    setErrorMsg("");

    try {
      const dayObj = days.find((d) => d.iso === selectedDay);
      const formattedDate = dayObj ? `${dayObj.dayName}, ${dayObj.dateLabel} (${selectedDay})` : selectedDay;

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: `Strategy Call Request: ${formattedDate} at ${selectedTime}`,
          message: [
            `Preferred Slot: ${formattedDate} at ${selectedTime} (${timezone})`,
            channel.trim() ? `Channel / Profile: ${channel.trim()}` : "",
            notes.trim() ? `Notes: ${notes.trim()}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "Could not book slot. Please try again.");
      }
      setStatus("booked");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email contact@anuj4u.in."
      );
    }
  };

  return (
    <div className="relative overflow-hidden min-h-screen w-full">
      <div className="aurora aurora-a w-[540px] h-[540px] -top-36 -left-36 opacity-45 pointer-events-none" />
      <div className="aurora aurora-b w-[480px] h-[480px] top-1/4 -right-36 opacity-35 pointer-events-none" />

      <div className="max-w-[1040px] mx-auto px-5 sm:px-6 lg:px-10 pt-10 md:pt-14 pb-16 relative z-10">
        <header className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow mb-2">Calendar</p>
          <h1 className="text-[34px] sm:text-[46px] md:text-[54px] display text-on-surface mb-3">
            Book a <span className="gradient-text">Free Strategy Call.</span>
          </h1>
          <p className="text-[16px] md:text-[17.5px] text-on-surface-variant leading-relaxed">
            Pick a 15-minute slot to review your channel, content strategy, editing, or LinkedIn growth.
          </p>
        </header>

        {CAL_URL ? (
          <div className="card-glow spotlight rounded-[28px] p-3 sm:p-5 border border-white/80">
            <div className="rounded-[20px] overflow-hidden bg-white min-h-[640px]">
              <iframe
                src={CAL_URL.includes("?") ? `${CAL_URL}&embed=true` : `${CAL_URL}?embed=true`}
                title="Book a Strategy Call with Anuj Mishra"
                className="w-full h-[680px] border-0"
                loading="lazy"
              />
            </div>
            <div className="text-center pt-4 pb-2">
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
        ) : (
          <div className="card-glow spotlight rounded-[28px] p-6 sm:p-9 border border-white/80">
            {status === "booked" ? (
              <div className="text-center py-10 max-w-md mx-auto">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-3xl">event_available</span>
                </div>
                <h2 className="text-2xl font-bold text-on-surface mb-2">Call Request Confirmed</h2>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  Thanks, <strong>{name}</strong>! Your slot request for{" "}
                  <strong>{selectedDay}</strong> at <strong>{selectedTime}</strong> ({timezone}) has been sent. You&apos;ll receive a calendar invite at <strong>{email}</strong> shortly.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setNotes("");
                    }}
                    className="btn btn-secondary text-sm"
                  >
                    Book another time
                  </button>
                  <Link href="/work" className="btn btn-glow text-sm">
                    Explore Portfolio
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBook} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Date & Time Picker */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                      1. Select a Day
                    </p>
                    <div className="grid grid-cols-3 gap-2.5">
                      {days.map((d) => {
                        const active = selectedDay === d.iso;
                        return (
                          <button
                            key={d.iso}
                            type="button"
                            onClick={() => setSelectedDay(d.iso)}
                            className={`rounded-2xl py-3 px-2 text-center border transition-all ${
                              active
                                ? "bg-primary text-white border-primary shadow-md shadow-primary/25"
                                : "bg-white/80 text-on-surface border-black/[0.08] hover:border-primary/40"
                            }`}
                          >
                            <span className={`block text-[11px] font-semibold uppercase ${active ? "text-white/80" : "text-on-surface-variant"}`}>
                              {d.dayName}
                            </span>
                            <span className="block text-sm font-bold mt-0.5">{d.dateLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-primary">
                        2. Select a Time (20 min)
                      </p>
                      <span className="text-[11px] text-on-surface-variant font-mono">{timezone}</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`rounded-xl py-2.5 px-3 text-xs font-semibold border transition-all ${
                              active
                                ? "bg-primary text-white border-primary shadow-sm"
                                : "bg-white/80 text-on-surface border-black/[0.08] hover:border-primary/40"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right: Contact Details */}
                <div className="lg:col-span-6 space-y-4 bg-white/60 rounded-2xl p-5 sm:p-6 border border-black/[0.06]">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    3. Your Details
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl bg-white border border-black/[0.1] px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl bg-white border border-black/[0.1] px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface mb-1">
                      YouTube Channel or LinkedIn URL
                    </label>
                    <input
                      type="text"
                      placeholder="youtube.com/@yourchannel"
                      value={channel}
                      onChange={(e) => setChannel(e.target.value)}
                      className="w-full rounded-xl bg-white border border-black/[0.1] px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface mb-1">
                      What would you like to discuss?
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Editing, thumbnails, podcast production, or full channel growth..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl bg-white border border-black/[0.1] px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <p role="alert" className="text-xs text-rose-600 font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-glow w-full py-3.5 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {status === "sending" ? "Confirming..." : `Confirm ${selectedTime} Slot`}
                    <span className="material-symbols-outlined text-base">event_available</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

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
