"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PROJECTS } from "@/lib/data";
import Tag from "../ui/Tag";
import ProjectModal from "../ui/ProjectModal";

export default function Projects() {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLElement>(null);
  const [modalProject, setModalProject] = useState<number | null>(null);

  useGSAP(() => {
    // Wait for layout to settle before initializing horizontal scroll
    const timer = setTimeout(() => {
      const track = trackRef.current;
      if (!track) return;

      const trackWidth = track.scrollWidth;
      const distance = trackWidth - window.innerWidth;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: ".projects-pin",
          start: "top top",
          end: () => `+=${distance}`,
          scrub: 0.7,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.width = `${self.progress * 100}%`;
            }
          },
        },
      });
    }, 300);
    
    return () => clearTimeout(timer);
  }, { scope: containerRef });

  return (
    <>
      <section id="projects" ref={containerRef}>
        <div className="projects-pin h-[100vh] relative overflow-hidden">
          <div
            id="projectsTrack"
            ref={trackRef}
            className="absolute top-0 left-0 h-full flex items-center will-change-transform"
          >
            <div className="w-[88vw] md:w-[46vw] flex-none pr-[6vw] h-full flex flex-col justify-center pl-[8vw]">
              <div className="eyebrow">Selected Work</div>
              <h2 className="section-title">
                Projects worth
                <br />
                <span className="muted">a second look.</span>
              </h2>
              <p className="section-sub">
                Scroll to explore — three builds spanning real-time data, smart
                meal planning and interactive play.
              </p>
            </div>

            {PROJECTS.map((p, i) => (
              <article
                key={p.title}
                className="w-[84vw] md:w-[52vw] flex-none mr-[4vw] h-[78%] self-center border border-[var(--line)] rounded-[22px] relative overflow-hidden bg-[linear-gradient(160deg,rgba(255,255,255,0.045),rgba(255,255,255,0.01))] backdrop-blur-[6px] flex flex-col group"
              >
                <div className="relative flex-1 min-h-0 overflow-hidden bg-[radial-gradient(circle_at_center,rgba(59,108,255,.13),transparent_62%),var(--bg-2)] p-[12px]">
                  <Image
                    src={p.image}
                    alt={`${p.title} preview`}
                    fill
                    sizes="(max-width: 768px) 84vw, 52vw"
                    className="object-contain"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(5,5,5,.36))]" />
                  <span className="absolute top-[24px] left-[26px] text-[12px] text-[var(--ink-faint)] tracking-[.1em]">
                    0{i + 1} / 0{PROJECTS.length}
                  </span>
                  <span className="absolute right-[26px] bottom-[18px] font-[var(--font-display)] font-extrabold text-[min(7vw,82px)] tracking-[-.03em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.3)] opacity-70 transition-transform duration-[600ms] ease-[var(--ease)] group-hover:scale-[1.06] group-hover:-rotate-1">
                    {p.glyph}
                  </span>
                </div>
                <div className="p-[28px_30px_32px] border-t border-[var(--line)]">
                  <div className="font-[var(--font-display)] font-bold text-[26px] tracking-[-.01em]">
                    {p.title}
                  </div>
                  <div className="text-[var(--ink-dim)] font-light text-[14.5px] mt-[10px] max-w-[520px] leading-[1.65]">
                    {p.desc}
                  </div>
                  <div className="flex gap-[8px] flex-wrap mt-[18px]">
                    {p.tech.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <div className="flex gap-[22px] mt-[22px] text-[13px]">
                    <a
                      href="https://github.com/Nishanthcr7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ink-dim)] flex items-center gap-[6px] border-b border-transparent hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
                    >
                      GitHub ↗
                    </a>
                    <button
                      onClick={() => setModalProject(i)}
                      className="text-[var(--ink-dim)] flex items-center gap-[6px] border-b border-transparent hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors p-0"
                    >
                      View Case Study →
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* Trailing spacer */}
            <div className="w-[6vw] flex-none" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--line)]">
            <i
              ref={progressRef}
              className="absolute left-0 top-0 h-full bg-[var(--grad)] w-0"
            />
          </div>
        </div>
      </section>

      <ProjectModal
        projectIndex={modalProject}
        onClose={() => setModalProject(null)}
      />
    </>
  );
}
