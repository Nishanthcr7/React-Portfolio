"use client";

import MagneticButton from "../ui/MagneticButton";

export default function Navbar() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[500] flex items-center justify-between py-[26px] px-[8vw] mix-blend-difference">
      <div className="font-[var(--font-display)] font-extrabold text-[20px] tracking-[-0.02em] text-[var(--ink)]">
        N·R
      </div>
      <nav className="hidden md:flex gap-[36px]">
        {["about", "experience", "projects", "skills", "github", "contact"].map(
          (item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={(e) => scrollTo(e, `#${item}`)}
              className="text-[13.5px] tracking-[0.02em] text-[var(--ink-dim)] relative pb-[4px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[var(--ink)] after:transition-[width] after:duration-[350ms] after:ease-[var(--ease)] hover:after:w-full hover:text-[var(--ink)] transition-colors"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          )
        )}
      </nav>
      <MagneticButton
        href="#contact"
        onClick={(e) => scrollTo(e as any, "#contact")}
        className="hidden md:inline-flex border border-[var(--line-2)] py-[10px] px-[20px] rounded-[100px] text-[13px] text-[var(--ink-dim)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
      >
        Let&apos;s talk
      </MagneticButton>
    </header>
  );
}
