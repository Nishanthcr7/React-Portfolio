"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EXPERIENCES } from "@/lib/data";

export default function Experience() {
  const containerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".section-title, .section-sub, .eyebrow").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>(".t-item").forEach((item) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top 65%",
        onEnter: () => item.classList.add("in"),
      });
      gsap.fromTo(
        item,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 85%" },
        }
      );
    });

    if (progressRef.current) {
      gsap.to(progressRef.current, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: "#timeline",
          start: "top 60%",
          end: "bottom 80%",
          scrub: 0.6,
        },
      });
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="experience" className="section">
      <div className="section-head">
        <div className="eyebrow">Career Path</div>
        <h2 className="section-title">
          Where I&apos;ve <span className="muted">built things.</span>
        </h2>
        <p className="section-sub">
          A timeline of roles that shaped how I build, ship and think about
          software.
        </p>
      </div>

      <div
        id="timeline"
        className="relative max-w-[880px] mx-auto before:content-[''] before:absolute before:left-[14px] before:top-[6px] before:bottom-[6px] before:w-[1px] before:bg-[linear-gradient(var(--color-line-2),var(--color-line-2))]"
      >
        <div
          id="tProgress"
          ref={progressRef}
          className="absolute left-[14px] top-[6px] w-[1px] h-0 bg-[linear-gradient(var(--color-blue),var(--color-purple),var(--color-cyan))]"
        />

        {EXPERIENCES.map((exp, i) => (
          <div
            key={i}
            className="t-item relative pb-[76px] pl-[62px] last:pb-0 group"
          >
            <div className="t-dot absolute left-[6px] top-[4px] w-[17px] h-[17px] rounded-full bg-[var(--bg)] border border-[var(--line-2)] z-[2]">
              <i className="absolute inset-[4px] rounded-full bg-[var(--ink-faint)] scale-0 transition-all duration-400 ease-[var(--ease)] group-[.in]:scale-100 group-[.in]:bg-[var(--cyan)] group-[.in]:shadow-[0_0_14px_2px_rgba(60,228,214,0.6)]" />
            </div>
            <div className="text-[12.5px] tracking-[.15em] text-[var(--ink-faint)] uppercase mb-[10px]">
              {exp.year}
            </div>
            <div className="font-[var(--font-display)] font-bold text-[clamp(22px,2.6vw,30px)] tracking-[-.01em]">
              {exp.role}
            </div>
            <div className="text-[var(--cyan)] font-medium text-[15px] mt-[4px]">
              {exp.company}
            </div>
            <ul className="text-[var(--ink-dim)] font-light mt-[16px] max-w-[620px] text-[15px] leading-[1.75] list-none p-0">
              {exp.bullets.map((b, j) => (
                <li
                  key={j}
                  className="relative pl-[20px] mb-[10px] before:content-['—'] before:absolute before:left-0 before:top-0 before:text-[var(--cyan)] before:opacity-70"
                >
                  {b}
                </li>
              ))}
            </ul>

            {exp.highlights.length > 0 && (
              <div className="flex flex-col gap-[16px] mt-[22px] max-w-[640px]">
                {exp.highlights.map((h, j) => (
                  <div
                    key={j}
                    className="border-l-2 border-[var(--line-2)] py-[4px] pl-[20px]"
                  >
                    <div className="font-[var(--font-display)] font-bold text-[14.5px] text-[var(--ink)]">
                      {h.name}
                    </div>
                    <div className="text-[var(--ink-dim)] font-light text-[13.5px] mt-[6px] leading-[1.65]">
                      {h.desc}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-[10px] flex-wrap mt-[20px]">
              {exp.tech.map((t, j) => (
                <span
                  key={j}
                  className="text-[11.5px] py-[6px] px-[13px] border border-[var(--line-2)] rounded-[100px] text-[var(--ink-dim)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
