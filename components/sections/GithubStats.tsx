"use client";

import { useEffect, useState } from "react";

export default function GithubStats() {
  const [dots, setDots] = useState<number[]>([]);

  useEffect(() => {
    // Generate static contribution graph for visual effect
    const newDots = [];
    for (let i = 0; i < 365; i++) {
      const level =
        Math.random() > 0.7
          ? Math.floor(Math.random() * 4) + 1
          : Math.random() > 0.9
          ? 1
          : 0;
      newDots.push(level);
    }
    setDots(newDots);
  }, []);

  return (
    <section id="github" className="section">
      <div className="section-head">
        <div className="eyebrow">Open Source</div>
        <h2 className="section-title">
          Code pushed, <span className="muted">problems solved.</span>
        </h2>
        <p className="section-sub">
          A glimpse into my recent GitHub activity — consistent commits and
          continuous iterations.
        </p>
      </div>

      <div className="mt-[60px] p-[30px] rounded-[22px] border border-[var(--line)] bg-[var(--panel)] overflow-x-auto">
        <div className="flex items-end gap-[16px] mb-[26px]">
          <div className="font-[var(--font-display)] font-bold text-[36px] tracking-[-.01em]">
            300+
          </div>
          <div className="text-[var(--ink-dim)] pb-[6px]">
            contributions in the last year
          </div>
        </div>

        <div className="min-w-[700px] flex gap-[4px]">
          {/* Group into weeks */}
          {Array.from({ length: 52 }).map((_, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-[4px]">
              {Array.from({ length: 7 }).map((_, dayIdx) => {
                const i = weekIdx * 7 + dayIdx;
                if (i >= 365) return null;
                const level = dots[i] || 0;
                let bg = "bg-[rgba(255,255,255,0.04)]";
                if (level === 1) bg = "bg-[rgba(59,108,255,0.4)]";
                if (level === 2) bg = "bg-[rgba(59,108,255,0.7)]";
                if (level === 3) bg = "bg-[var(--blue)]";
                if (level === 4) bg = "bg-[var(--cyan)]";
                return (
                  <div
                    key={dayIdx}
                    className={`w-[12px] h-[12px] rounded-[3px] ${bg} transition-colors duration-300 hover:bg-[var(--purple)]`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
