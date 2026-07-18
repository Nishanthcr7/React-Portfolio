"use client";

export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11.5px] py-[6px] px-[13px] border border-[var(--line-2)] rounded-[100px] text-[var(--ink-dim)]">
      {children}
    </span>
  );
}
