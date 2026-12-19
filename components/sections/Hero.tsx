"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import profilePic from "@/public/images/hero-portrait.jpg";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import MagneticButton from "../ui/MagneticButton";
import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const ROLES = [
  "Full Stack Developer",
  "React Developer",
  "Node Developer",
  "Problem Solver",
  "Creative Builder",
];

export default function Hero() {
  const [roleText, setRoleText] = useState("");
  const titleLinesRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    // Typewriter effect
    let rIdx = 0;
    let cIdx = 0;
    let deleting = false;
    let timeout: NodeJS.Timeout;

    const typeLoop = () => {
      const word = ROLES[rIdx];
      if (!deleting) {
        cIdx++;
        setRoleText(word.slice(0, cIdx));
        if (cIdx === word.length) {
          deleting = true;
          timeout = setTimeout(typeLoop, 1400);
          return;
        }
      } else {
        cIdx--;
        setRoleText(word.slice(0, cIdx));
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % ROLES.length;
        }
      }
      timeout = setTimeout(typeLoop, deleting ? 35 : 70);
    };

    timeout = setTimeout(typeLoop, 1600);

    return () => clearTimeout(timeout);
  }, []);

  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (titleLinesRef.current.length) {
      gsap.set(titleLinesRef.current, { yPercent: 120, rotate: 4 });
      gsap.to(titleLinesRef.current, {
        yPercent: 0,
        rotate: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
        delay: 0.8,
      });
    }
    
    gsap.fromTo(
      ".hero-kicker",
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.8, delay: 1.0 }
    );
    gsap.fromTo(
      ".hero-desc",
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.9, delay: 1.7 }
    );
    gsap.fromTo(
      ".hero-ctas",
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.9, delay: 1.85 }
    );
    gsap.fromTo(
      ".hero-foot",
      { opacity: 0 },
      { opacity: 1, duration: 1, delay: 2.1 }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-[8vw] overflow-hidden"
    >
      <HeroCanvas />

      <div className="absolute w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] rounded-full bg-[radial-gradient(circle,rgba(59,108,255,.22),rgba(138,92,246,.10)_45%,transparent_70%)] top-[-10%] left-1/2 -translate-x-1/2 blur-[10px] z-0 pointer-events-none" />

      {/* <div className="absolute top-[13%] right-[6vw] w-[min(18vw,220px)] h-[min(22vw,280px)] z-[1] rounded-[36%] overflow-hidden border border-[var(--line-2)] hidden md:block shadow-[0_20px_60px_rgba(59,108,255,.16)]">
        <Image
          src={profilePic}
          alt="Nishanth R"
          fill
          className="object-cover object-[50%_30%] grayscale-[0.05] contrast-[1.05]"
          priority
        />
        <div className="absolute inset-[-14px] rounded-[36%] -z-10 bg-[conic-gradient(from_0deg,var(--color-blue),var(--color-purple),var(--color-cyan),var(--color-blue))] blur-[18px] opacity-55 animate-[spinglow_6s_linear_infinite]" />
      </div> */}

      <div className="relative z-[2] pt-[120px]">
        <div className="hero-kicker text-[13px] tracking-[.25em] uppercase text-[var(--ink-faint)] flex items-center gap-[10px] mb-[26px] overflow-hidden">
          <span>Full Stack Developer</span>
          <span>·</span>
          <span>Coimbatore, IN</span>
        </div>
        <h1 className="font-[var(--font-display)] font-bold tracking-[-0.035em] text-[clamp(46px,9.2vw,132px)] leading-[.98]">
          <span className="block overflow-hidden">
            <span
              className="inline-block will-change-transform"
              ref={(el) => {
                if (el) titleLinesRef.current[0] = el;
              }}
            >
              Nishanth
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              className="grad-text inline-block will-change-transform"
              ref={(el) => {
                if (el) titleLinesRef.current[1] = el;
              }}
            >
              R.
            </span>
          </span>
        </h1>
        <div className="mt-[28px] flex items-center gap-[14px] text-[clamp(17px,2vw,24px)] text-[var(--ink-dim)] font-light">
          <span>{roleText}</span>
          <span className="w-[2px] h-[1.1em] bg-[var(--cyan)] inline-block animate-[blink_1s_step-end_infinite]" />
        </div>
        <p className="hero-desc max-w-[520px] mt-[34px] text-[var(--ink-dim)] font-light text-[15.5px] leading-[1.7]">
          Full stack developer crafting scalable, efficient web applications with
          the MERN stack, React, Node.js and Express — from clean UI to solid
          backend architecture across MongoDB, PostgreSQL and Redis.
        </p>
        <div className="hero-ctas flex gap-[16px] mt-[46px] flex-wrap">
          <MagneticButton href="#projects" className="btn btn-primary">
            <span>View Projects</span>
          </MagneticButton>
          <MagneticButton
            href="/resume.pdf"
            download="Nishanth_R_Resume.pdf"
            className="btn btn-ghost"
          >
            <span>Download Resume</span>
          </MagneticButton>
          <MagneticButton href="#contact" className="btn btn-ghost">
            <span>Contact Me</span>
          </MagneticButton>
        </div>
      </div>

      <div className="hero-foot absolute bottom-[38px] left-[8vw] right-[8vw] flex justify-between items-end z-[2]">
        <div className="flex gap-[20px]">
          <a
            href="https://www.linkedin.com/in/nishanthr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-faint)] text-[13px] border-b border-transparent hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Nishanthcr7"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-faint)] text-[13px] border-b border-transparent hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-faint)] text-[13px] border-b border-transparent hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            Twitter
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-faint)] text-[13px] border-b border-transparent hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            Instagram
          </a>
        </div>
        <div className="flex flex-col items-center gap-[10px] text-[var(--ink-faint)] text-[11px] tracking-[.2em] uppercase">
          <span>Scroll</span>
          <div className="w-[1px] h-[44px] bg-[var(--line-2)] relative overflow-hidden">
            <i className="absolute top-[-100%] left-0 w-full h-full bg-[var(--cyan)] animate-[scrolldrop_1.8s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>
    </section>
  );
}
