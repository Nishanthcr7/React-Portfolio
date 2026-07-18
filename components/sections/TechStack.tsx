"use client";

import { TECH_STACK } from "@/lib/data";

export default function TechStack() {
  return (
    <>
      <section id="techstack" className="section pb-0">
        <div className="section-head">
          <div className="eyebrow">Toolbox</div>
          <h2 className="section-title">
            The stack <span className="muted">behind it all.</span>
          </h2>
        </div>
      </section>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[1px] bg-[var(--line)] border border-[var(--line)]">
        {TECH_STACK.map((t, i) => (
          <div
            key={i}
            className="bg-[var(--bg)] p-[38px_20px] flex flex-col gap-[14px] items-start min-h-[150px] justify-between transition-colors duration-350 hover:bg-[var(--bg-2)] relative overflow-hidden group"
          >
            <div className="text-[28px] transition-transform duration-400 ease-[var(--ease)] group-hover:-translate-y-[6px] group-hover:scale-110">
              {t.icon}
            </div>
            <div>
              <div className="font-[var(--font-display)] font-bold text-[14.5px]">
                {t.name}
              </div>
              <div className="text-[11px] text-[var(--ink-faint)] uppercase tracking-[.08em]">
                {t.cat}
              </div>
            </div>
            <div className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--grad)] scale-x-0 origin-left transition-transform duration-400 ease-[var(--ease)] group-hover:scale-x-100" />
          </div>
        ))}
      </div>
    </>
  );
}
