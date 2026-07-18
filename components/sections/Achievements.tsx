"use client";

const marqueeWords = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Tailwind CSS",
  "Material UI",
];

export default function Achievements() {
  const repeatedWords = [...marqueeWords, ...marqueeWords];

  return (
    <section id="achievements" className="section">
      <div className="section-head">
        <div className="eyebrow">Highlights</div>
        <h2 className="section-title">
          Milestones <span className="muted">along the way.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px] bg-[var(--line)] mt-[70px]">
        <div className="bg-[var(--bg)] p-[44px_34px]">
          <b className="font-[var(--font-display)] text-[38px] font-bold grad-text">
            04
          </b>
          <p className="mt-[14px] text-[var(--ink-dim)] font-light text-[14.5px] leading-[1.65]">
            Roles held across full stack, frontend and software engineering teams
            since 2020.
          </p>
        </div>
        <div className="bg-[var(--bg)] p-[44px_34px]">
          <b className="font-[var(--font-display)] text-[38px] font-bold grad-text">
            MERN
          </b>
          <p className="mt-[14px] text-[var(--ink-dim)] font-light text-[14.5px] leading-[1.65]">
            Core specialization — React, Node.js, Express and MongoDB shipped in
            production apps.
          </p>
        </div>
        <div className="bg-[var(--bg)] p-[44px_34px]">
          <b className="font-[var(--font-display)] text-[38px] font-bold grad-text">
            SQL + NoSQL
          </b>
          <p className="mt-[14px] text-[var(--ink-dim)] font-light text-[14.5px] leading-[1.65]">
            Comfortable across PostgreSQL, MongoDB, Redis and SQL Server for
            varied data needs.
          </p>
        </div>
      </div>

      <div className="overflow-hidden border-t border-b border-[var(--line)] py-[30px] mt-[20px]">
        <div className="flex gap-[60px] whitespace-nowrap w-max animate-[marquee_26s_linear_infinite]">
          {repeatedWords.map((w, i) => (
            <span
              key={i}
              className={`font-[var(--font-display)] text-[clamp(24px,3vw,40px)] font-bold flex items-center gap-[24px] ${
                i % 2 === 0 ? "text-[var(--ink)]" : "text-[var(--ink-faint)]"
              }`}
            >
              {w} <span className="opacity-30">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
