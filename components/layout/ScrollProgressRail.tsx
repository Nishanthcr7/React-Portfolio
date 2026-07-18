"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  "hero",
  "about",
  "experience",
  "projects",
  "skills",
  "techstack",
  "achievements",
  "github",
  "contact",
];

export default function ScrollProgressRail() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      let current = "hero";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            current = id;
          }
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed right-[26px] top-1/2 -translate-y-1/2 z-[400] hidden md:flex flex-col gap-[14px]">
      {SECTIONS.map((id) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          className={`w-[7px] h-[7px] rounded-full transition-all duration-300 ${
            active === id
              ? "bg-[var(--ink)] scale-150"
              : "bg-[var(--line-2)] hover:bg-[var(--ink)]"
          }`}
          aria-label={`Scroll to ${id}`}
        />
      ))}
    </div>
  );
}
