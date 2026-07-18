"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SKILLS } from "@/lib/data";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiMui,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiGit,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

const getIcon = (name: string) => {
  switch (name) {
    case "React":
      return <SiReact color="#61DAFB" size={28} />;
    case "Next.js":
      return <SiNextdotjs color="#ffffff" size={28} />;
    case "TypeScript":
      return <SiTypescript color="#3178C6" size={28} />;
    case "Tailwind CSS":
      return <SiTailwindcss color="#06B6D4" size={28} />;
    case "Material UI":
      return <SiMui color="#007FFF" size={28} />;
    case "Node.js":
      return <SiNodedotjs color="#339933" size={28} />;
    case "Express":
      return <SiExpress color="#ffffff" size={28} />;
    case "REST APIs":
      return <TbApi color="#ffffff" size={28} />;
    case "PostgreSQL":
      return <SiPostgresql color="#4169E1" size={28} />;
    case "MongoDB":
      return <SiMongodb color="#47A248" size={28} />;
    case "Redis":
      return <SiRedis color="#DC382D" size={28} />;
    case "Git":
      return <SiGit color="#F05032" size={28} />;
    default:
      return (
        <span className="font-[var(--font-display)] text-[12px] font-bold text-[var(--ink)]">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
};

export default function Skills() {
  const [activeCat, setActiveCat] = useState("All");
  const stageRef = useRef<HTMLDivElement>(null);
  
  const cats = useMemo(() => ["All", ...Array.from(new Set(SKILLS.map((s) => s.cat)))], []);
  
  const items = activeCat === "All" ? SKILLS : SKILLS.filter((s) => s.cat === activeCat);

  useEffect(() => {
    let animationFrameId: number;
    let time = 0;
    const stage = stageRef.current;
    if (!stage) return;

    // Build items
    const outerSkills = SKILLS.slice(0, 6);
    const innerSkills = SKILLS.slice(6, 12);
    const ringRadii = [0.36, 0.5];
    
    // Resize handler
    let size = stage.clientWidth;
    const onResize = () => {
      size = stage.clientWidth;
    };
    window.addEventListener("resize", onResize);

    // Mouse parallax
    const onMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      
      gsap.to(stage, {
        x: x * 30,
        y: y * 30,
        duration: 0.8,
        ease: "power2.out",
      });
    };
    window.addEventListener("mousemove", onMouseMove);

    const animate = () => {
      time += 1;
      
      const animateRing = (arr: typeof SKILLS, radiusPercent: number, isOuter: boolean) => {
        arr.forEach((s, i) => {
          const angleOffset = (i / arr.length) * Math.PI * 2;
          const radius = size * radiusPercent;
          const speed = (0.15 + 0.05) * (isOuter ? 1 : -1); // Simplified random
          const angle = angleOffset + time * speed * 0.03;
          
          const el = document.getElementById(`orbit-item-${isOuter ? 'out' : 'in'}-${i}`);
          if (el) {
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            el.style.transform = `translate(${x}px, ${y}px)`;
          }
        });
      };

      animateRing(outerSkills, ringRadii[1], true);
      animateRing(innerSkills, ringRadii[0], false);
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animationFrameId = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <section id="skills" className="section">
      <div className="section-head">
        <div className="eyebrow">Capabilities</div>
        <h2 className="section-title">
          Skills, <span className="muted">orbiting a stack.</span>
        </h2>
        <p className="section-sub">
          Everything revolves around one goal — shipping fast, resilient full‑stack products.
        </p>
      </div>

      <div className="flex gap-[10px] flex-wrap mb-[30px]">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCat(c)}
            className={`py-[9px] px-[18px] border border-[var(--line-2)] rounded-[100px] text-[12.5px] transition-colors ${
              activeCat === c
                ? "bg-[var(--ink)] text-[#050505] border-[var(--ink)]"
                : "text-[var(--ink-dim)] hover:border-[var(--ink)]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex gap-[6vw] items-center flex-wrap">
        <div
          ref={stageRef}
          className="relative w-[88vw] h-[88vw] md:w-[min(46vw,480px)] md:h-[min(46vw,480px)] flex-none mx-auto"
        >
          {/* Rings */}
          <div
            className="absolute border border-dashed border-[var(--line)] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{ width: "100%", height: "100%" }}
          />
          <div
            className="absolute border border-dashed border-[var(--line)] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{ width: "72%", height: "72%" }}
          />

          <div className="absolute inset-0 m-auto w-[110px] h-[110px] rounded-full border border-[var(--line-2)] flex items-center justify-center font-[var(--font-display)] font-extrabold text-[13px] tracking-[.06em] text-center z-[5] shadow-[0_0_60px_rgba(59,108,255,.25)] bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,.12),rgba(255,255,255,0)_60%),var(--color-panel)]">
            FULL
            <br />
            STACK
          </div>

          {/* Orbit Items */}
          {SKILLS.slice(0, 6).map((s, i) => (
            <div
              key={`out-${i}`}
              id={`orbit-item-out-${i}`}
              title={s.name}
              className="absolute top-1/2 left-1/2 w-[64px] h-[64px] mt-[-32px] ml-[-32px] rounded-[16px] bg-[var(--panel)] border border-[var(--line-2)] flex items-center justify-center transition-[border-color,transform] duration-300 hover:border-[var(--cyan)] hover:scale-115 hover:!scale-[1.15]"
            >
              <div className="pointer-events-none drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
                {getIcon(s.name)}
              </div>
            </div>
          ))}
          {SKILLS.slice(6, 12).map((s, i) => (
            <div
              key={`in-${i}`}
              id={`orbit-item-in-${i}`}
              title={s.name}
              className="absolute top-1/2 left-1/2 w-[64px] h-[64px] mt-[-32px] ml-[-32px] rounded-[16px] bg-[var(--panel)] border border-[var(--line-2)] flex items-center justify-center transition-[border-color,transform] duration-300 hover:border-[var(--cyan)] hover:scale-115 hover:!scale-[1.15]"
            >
              <div className="pointer-events-none drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
                {getIcon(s.name)}
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1 min-w-[260px]">
          {items.map((s, i) => (
            <div
              key={i}
              className="py-[18px] border-b border-[var(--line)] flex justify-between items-center gap-[20px]"
            >
              <span className="font-[var(--font-display)] font-semibold text-[17px]">
                {s.name}
              </span>
              <div className="flex-1 max-w-[220px] h-[2px] bg-[var(--line)] relative ml-[20px]">
                <i
                  className="absolute left-0 top-0 h-full bg-[var(--grad)]"
                  style={{ width: `${s.level}%` }}
                />
              </div>
              <span className="text-[12.5px] text-[var(--ink-faint)] w-[38px] text-right">
                {s.level}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
