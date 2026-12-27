"use client";

import type { IconType } from "react-icons";
import {
  SiExpress,
  SiDrizzle,
  SiGraphql,
  SiMaterialdesign,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TECH_STACK } from "@/lib/data";

const TOOL_ICONS: Record<string, { Icon: IconType; color: string }> = {
  React: { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#F3F3F5" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  Python: { Icon: SiPython, color: "#FFD43B" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
  "Material UI": { Icon: SiMaterialdesign, color: "#007FFF" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  Express: { Icon: SiExpress, color: "#F3F3F5" },
  GraphQL: { Icon: SiGraphql, color: "#E10098" },
  "Drizzle ORM": { Icon: SiDrizzle, color: "#C5F74F" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  Redis: { Icon: SiRedis, color: "#FF4438" },
};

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
        {TECH_STACK.map((t) => (
          <article
            key={t.name}
            className="bg-[var(--bg)] p-[38px_20px] flex flex-col gap-[14px] items-start min-h-[150px] justify-between transition-colors duration-350 hover:bg-[var(--bg-2)] relative overflow-hidden group"
          >
            <div className="transition-transform duration-400 ease-[var(--ease)] group-hover:-translate-y-[6px] group-hover:scale-110">
              {(() => {
                const { Icon, color } = TOOL_ICONS[t.name];
                return <Icon aria-hidden="true" size={31} color={color} />;
              })()}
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
          </article>
        ))}
      </div>
    </>
  );
}
