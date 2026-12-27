"use client";

import { useState } from "react";

function formatUsd(n: number) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export default function SavingsCalculator() {
  const [videosPerMonth, setVideosPerMonth] = useState(4);
  const [costPerVideo, setCostPerVideo] = useState(300);

  const editorFirstYear = videosPerMonth * costPerVideo * 12;
  const claudePlan = videosPerMonth > 4 ? 100 : 20;
  const systemFirstYear = 499 + claudePlan * 12;
  const saved = Math.max(0, editorFirstYear - systemFirstYear);
  const maxVal = Math.max(editorFirstYear, systemFirstYear);

  return (
    <div className="card-soft p-6 sm:p-8 lg:p-10 text-left">
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[0.88fr_1.12fr] gap-8 md:gap-12 lg:gap-16 items-center">
        <div>
          <label className="block font-semibold text-on-surface mb-6 text-[15.5px]">
            <span>Videos a month</span>
            <output className="float-right text-[24px] font-bold tracking-[-0.02em] tabular-nums leading-none text-primary">
              {videosPerMonth}
            </output>
            <input
              type="range"
              min={1}
              max={12}
              step={1}
              value={videosPerMonth}
              onChange={(e) => setVideosPerMonth(Number(e.target.value))}
              className="es-range mt-2"
            />
          </label>

          <label className="block font-semibold text-on-surface text-[15.5px]">
            <span>What you pay per video</span>
            <output className="float-right text-[24px] font-bold tracking-[-0.02em] tabular-nums leading-none text-primary">
              {formatUsd(costPerVideo)}
            </output>
            <input
              type="range"
              min={100}
              max={800}
              step={50}
              value={costPerVideo}
              onChange={(e) => setCostPerVideo(Number(e.target.value))}
              className="es-range mt-2"
            />
          </label>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-1.5">
              <span className="text-[14.5px] font-semibold text-on-surface-variant">
                Paying an editor, year&nbsp;1
              </span>
              <strong className="text-[26px] sm:text-[34px] font-bold tracking-[-0.03em] tabular-nums text-on-surface shrink-0">
                {formatUsd(editorFirstYear)}
              </strong>
            </div>
            <div className="h-[18px] rounded-full bg-white/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#e8503c] transition-[width] duration-200"
                style={{ width: `${(editorFirstYear / maxVal) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4 mb-1.5">
              <span className="text-[14.5px] font-semibold text-on-surface-variant">
                Your own system, year&nbsp;1
              </span>
              <strong className="text-[26px] sm:text-[34px] font-bold tracking-[-0.03em] tabular-nums text-primary shrink-0">
                {formatUsd(systemFirstYear)}
              </strong>
            </div>
            <div className="h-[18px] rounded-full bg-white/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-primary min-w-[10px] transition-[width] duration-200"
                style={{ width: `${(systemFirstYear / maxVal) * 100}%` }}
              />
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[14px]">
            <span className="text-on-surface-variant">
              ${499} setup + ${claudePlan}/mo Claude plan.
            </span>
            {saved > 0 && (
              <span className="font-bold text-primary tabular-nums">
                Save ~{formatUsd(saved)} in year 1
              </span>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .es-range {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 40px;
          background: none;
          cursor: pointer;
          display: block;
        }
        .es-range::-webkit-slider-runnable-track {
          height: 8px;
          border-radius: 999px;
          background: #d5cdff;
        }
        .es-range::-moz-range-track {
          height: 8px;
          border-radius: 999px;
          background: #d5cdff;
        }
        .es-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 28px;
          height: 28px;
          margin-top: -10px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4936e6, #7c4df0);
          border: 4px solid #fff;
          box-shadow: 0 3px 12px rgba(73, 54, 230, 0.45);
        }
        .es-range::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4936e6, #7c4df0);
          border: 4px solid #fff;
          box-shadow: 0 3px 12px rgba(73, 54, 230, 0.45);
        }
      `}</style>
    </div>
  );
}
