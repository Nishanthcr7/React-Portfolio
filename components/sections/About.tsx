"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import aboutPic from "@/public/images/about-portrait.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

function AnimatedStat({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    
    let obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => setVal(Math.floor(obj.v)),
        });
      },
    });
  }, { scope: ref, dependencies: [target] });

  return (
    <div ref={ref} className="stat reveal opacity-0 translate-y-[36px]">
      <b className="font-[var(--font-display)] text-[clamp(30px,3.4vw,46px)] font-bold grad-text block">
        {val}
        {suffix}
      </b>
      <span className="text-[var(--ink-faint)] text-[12.5px] tracking-[.06em] uppercase mt-[8px] block">
        Years Experience
      </span>
    </div>
  );
}

export default function About() {
  const photoPanelRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Generic reveals
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });

    // Photo reveal panel
    if (photoPanelRef.current) {
      gsap.to(photoPanelRef.current, {
        scaleY: 0,
        duration: 1.1,
        ease: "power4.inOut",
        scrollTrigger: { trigger: photoPanelRef.current, start: "top 75%" },
      });
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="about" className="section">
      <div className="grid grid-cols-1 md:grid-cols-[.85fr_1.15fr] gap-[60px] md:gap-[6vw] items-center">
        <div className="relative rounded-[22px] overflow-hidden aspect-[4/5] border border-[var(--line)] reveal opacity-0 translate-y-[36px]">
          <Image
            src={aboutPic}
            alt="Nishanth R"
            fill
            className="object-cover object-[50%_58%] grayscale-[0.15] contrast-[1.05]"
          />
          <div className="absolute inset-0 mix-blend-overlay bg-[linear-gradient(160deg,rgba(59,108,255,.16),transparent_40%,rgba(138,92,246,.14))]" />
          <div
            ref={photoPanelRef}
            className="absolute inset-0 bg-[var(--bg-2)] z-[3] origin-top"
          />
        </div>

        <div>
          <div className="eyebrow">About</div>
          <div className="reveal opacity-0 translate-y-[36px]">
            <p className="text-[var(--ink-dim)] font-light text-[16.5px] leading-[1.85] mb-[18px]">
              I am a dedicated and adaptable full stack developer with a passion
              for building efficient and user-friendly web applications. As a
              Junior Software Developer, I have experience working with the MERN
              stack, including React, Node.js, Express and MongoDB, along with
              SQL Server. My journey into web development began with a curiosity
              about how software works, and it has grown into a career focused
              on continuous learning and problem-solving.
            </p>
            <p className="text-[var(--ink-dim)] font-light text-[16.5px] leading-[1.85] mb-[18px]">
              I enjoy working in collaborative environments, tackling complex
              challenges, and delivering high-quality solutions — let&apos;s
              collaborate and build something amazing.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-[24px] sm:gap-[36px] mt-[56px] border-t border-[var(--line)] pt-[40px]">
            <AnimatedStat target={2} suffix="+" />
            {/* Hardcoded text for each stat label in Original HTML - I will adapt them slightly */}
            <div className="stat reveal opacity-0 translate-y-[36px]">
              <b className="font-[var(--font-display)] text-[clamp(30px,3.4vw,46px)] font-bold grad-text block">
                <AnimatedValue target={6} />
              </b>
              <span className="text-[var(--ink-faint)] text-[12.5px] tracking-[.06em] uppercase mt-[8px] block">
                Projects Shipped
              </span>
            </div>
            <div className="stat reveal opacity-0 translate-y-[36px]">
              <b className="font-[var(--font-display)] text-[clamp(30px,3.4vw,46px)] font-bold grad-text block">
                <AnimatedValue target={10} />
              </b>
              <span className="text-[var(--ink-faint)] text-[12.5px] tracking-[.06em] uppercase mt-[8px] block">
                Technologies
              </span>
            </div>
            <div className="stat reveal opacity-0 translate-y-[36px]">
              <b className="font-[var(--font-display)] text-[clamp(30px,3.4vw,46px)] font-bold grad-text block">
                <AnimatedValue target={300} suffix="+" />
              </b>
              <span className="text-[var(--ink-faint)] text-[12.5px] tracking-[.06em] uppercase mt-[8px] block">
                GitHub Contributions
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// A simpler AnimatedValue component for the other stats to keep code clean
function AnimatedValue({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    let obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => setVal(Math.floor(obj.v)),
        });
      },
    });
  }, { scope: ref, dependencies: [target] });

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}
